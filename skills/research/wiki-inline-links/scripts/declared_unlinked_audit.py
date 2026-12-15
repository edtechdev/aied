#!/usr/bin/env python3
"""List articles whose declared facet concepts are never linked in the body narrative.

The first-mention gate (tooling/scripts/check-concept-first-mentions.py) checks only
foundations/pedagogy/technology/ethics/assessment/methods/institutions, only inside the
Synthesis blockquote, and only via multiword aliases. It therefore misses a study whose
`discipline: [math education]` never links [[math-education]] even though "mathematics"
runs through the prose, and the same for higher-ed, llm, language-learning, oral-assessment.

This audit resolves EVERY facet field (including discipline, level, audience) to a concept
slug and diffs it against the wikilink targets anywhere in the body before `## Citation`.
For each never-linked concept it reports whether a lexical mention (registry title / alias /
slug phrase) actually occurs in the prose, with a short context snippet, so an editor can
judge the candidate in its sentence. A facet value the prose never names is not a defect.

Usage (from the wiki root):
  python3 scripts/declared_unlinked_audit.py <WIKI> --since 2026-12-07
  python3 scripts/declared_unlinked_audit.py <WIKI> slug1 slug2
"""
import argparse
import os
import re
import sys

import yaml

FIELDS = ('foundations', 'pedagogy', 'technology', 'ethics', 'assessment', 'methods',
          'institutions', 'discipline', 'level', 'audience')

# Mirrors src/data/metadataLinks.ts for the level enum: a label like 'middle school' or
# 'secondary' resolves to its concept page even though the slugified label is not a slug.
LEVEL_LINKS = {
    'adult learning': 'adult-learning',
    'graduate': 'graduate-education',
    'higher ed': 'higher-ed',
    'k 12': 'k-12',
    'middle school': 'secondary-education',
    'preschool': 'early-childhood-elementary-ai-education',
    'primary education': 'primary-education',
    'secondary': 'secondary-education',
    'special education': 'special-education',
    'undergraduate': 'undergraduate-education',
}


def slugify(v):
    return re.sub(r'[^a-z0-9]+', '-', str(v).lower()).strip('-')


def inside_link(text, i):
    return text[:i].count('[[') > text[:i].count(']]')


def lexical_match(narrative, aliases):
    low = narrative.lower()
    for al in sorted(aliases, key=len, reverse=True):
        al_l = al.lower()
        start = 0
        while True:
            i = low.find(al_l, start)
            if i < 0:
                break
            start = i + 1
            if inside_link(narrative, i):
                continue
            if i > 0 and re.match(r'[\w-]', narrative[i - 1]):
                continue
            end = i + len(al_l)
            if end < len(narrative) and re.match(r'[\w-]', narrative[end]):
                continue
            ls = narrative.rfind('\n', 0, i) + 1
            le = narrative.find('\n', i)
            line = narrative[ls:le if le >= 0 else len(narrative)]
            if line.lstrip().startswith('#'):
                continue
            snip = narrative[max(0, i - 40):i + end + 40].replace('\n', ' ').strip()
            return al, snip
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('wiki', nargs='?', default='.')
    ap.add_argument('slugs', nargs='*')
    ap.add_argument('--since', help='only articles whose created date is on or after YYYY-MM-DD')
    args = ap.parse_args()

    wiki = os.path.abspath(args.wiki)
    with open(os.path.join(wiki, 'concepts.registry.yaml'), encoding='utf-8') as fh:
        registry = (yaml.safe_load(fh) or {}).get('concepts') or {}
    art_dir = os.path.join(wiki, 'content', 'en', 'articles')
    if args.slugs:
        names = [s + '.md' for s in args.slugs]
    else:
        names = sorted(n for n in os.listdir(art_dir) if n.endswith('.md'))

    total_pages = 0
    total_missing = 0
    no_mention = 0
    for name in names:
        path = os.path.join(art_dir, name)
        if not os.path.exists(path):
            continue
        raw = open(path, encoding='utf-8').read()
        m = re.match(r'^---\n(.*?)\n---\n', raw, re.S)
        if not m:
            continue
        try:
            front = yaml.safe_load(m.group(1)) or {}
        except Exception:
            continue
        if args.since and str(front.get('created') or '')[:10] < args.since:
            continue
        body = raw[m.end():]
        narrative = body.split('## Citation')[0]
        linked = {x.group(1) for x in re.finditer(r'\[\[([^\]|#]+)', narrative)}
        slug = name[:-3]
        declared = set()
        for field in FIELDS:
            val = front.get(field) or []
            if isinstance(val, str):
                val = [val]
            for x in val:
                c = LEVEL_LINKS.get(str(x).strip().lower(), x) if field == 'level' else x
                if c in registry:
                    declared.add(c)
                elif slugify(c) in registry:
                    declared.add(slugify(c))
        missing = sorted(declared - linked - {slug})
        if not missing:
            continue
        total_pages += 1
        print(name[:-3])
        for c in missing:
            total_missing += 1
            e = registry.get(c, {})
            aliases = set()
            if e.get('title'):
                aliases.add(str(e['title']))
            aliases.add(c.replace('-', ' '))
            for a in (e.get('aliases') or []):
                aliases.add(str(a))
            hit = lexical_match(narrative, aliases)
            if hit:
                print(f'  {c:38} mention "{hit[0]}"  ...{hit[1]}')
            else:
                no_mention += 1
                print(f'  {c:38} no lexical mention in prose (skip unless a synonym fits)')
    print(f'\n{total_pages} page(s) with never-linked declared concepts; '
          f'{total_missing} pairs ({no_mention} have no lexical mention).')


if __name__ == '__main__':
    main()
