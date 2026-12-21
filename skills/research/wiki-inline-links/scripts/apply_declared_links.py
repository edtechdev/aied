#!/usr/bin/env python3
"""Apply first-mention links surfaced by declared_unlinked_audit.py.

Usage:
  python3 scripts/apply_declared_links.py --wiki <WIKI> --audit audit.txt [--apply]

Reads the audit report, inserts one piped link at the first valid prose occurrence of each
reported phrase, updates connected_concepts, and writes a JSON log. Skips heading lines,
existing links, bold practice-bullet labels, and a small semantic reject list. Dry run by
default. Review the generated log before committing.
"""
import re, json, argparse
from pathlib import Path

REJECT_PAIRS = {
    ('governance', 'institutional'), ('critical-thinking', 'reasoning'),
    ('assessment-validity', 'validation'), ('assessment-validity', 'validity'),
    ('medical-education', 'clinical'), ('ai-technologies', 'technologies'),
    ('game-based-learning', 'gamified'), ('ai-literacy', 'responsible ai use'),
    ('educational-measurement', 'measurement'), ('academic-integrity', 'authorship'),
    ('generative-ai', 'chatgpt'),
}

ap = argparse.ArgumentParser()
ap.add_argument('--wiki', default='<WIKI>')
ap.add_argument('--audit', required=True)
ap.add_argument('--apply', action='store_true')
ap.add_argument('--log', default='declared_links_log.json')
args = ap.parse_args()
wiki = Path(args.wiki)
art = wiki / 'content/en/articles'

rows = []
cur = None
for line in Path(args.audit).read_text().splitlines():
    if line and not line.startswith(' '):
        cur = line.strip()
    elif line.startswith('  ') and not line.startswith('    ') and ' mention ' in line:
        m = re.match(r'\s*(\S+)\s+mention "([^"]+)"', line)
        if m:
            rows.append((cur, m.group(1), m.group(2)))

def inside_link(text, i):
    return text[:i].count('[[') > text[:i].count(']]')

def heading_line(text, i):
    ls = text.rfind('\n', 0, i) + 1
    le = text.find('\n', i)
    return text[ls:le if le >= 0 else len(text)].lstrip().startswith('#')

def bold_label_region(text, i):
    ls = text.rfind('\n', 0, i) + 1
    le = text.find('\n', i)
    line = text[ls:le if le >= 0 else len(text)]
    if not line.lstrip().startswith('- **'):
        return False
    rel = i - ls
    start = line.find('**')
    end = line.find('**', start + 2)
    return start <= rel <= end + 2

def find_phrase(narrative, phrase):
    pat = re.compile(r'(?<![\w-])' + re.escape(phrase) + r'(?![\w-])', re.I)
    for m in pat.finditer(narrative):
        i = m.start()
        if inside_link(narrative, i) or heading_line(narrative, i) or bold_label_region(narrative, i):
            continue
        return m
    return None

by_page = {}
for slug, target, phrase in rows:
    by_page.setdefault(slug, []).append((target, phrase))

log, skipped = [], []
for slug, items in by_page.items():
    path = art / (slug + '.md')
    raw = path.read_text()
    m = re.match(r'^---\n(.*?)\n---\n', raw, re.S)
    if not m:
        skipped.append((slug, '*', 'no frontmatter'))
        continue
    fm, body = m.group(1), raw[m.end():]
    if '## Citation' in body:
        narrative, after = body.split('## Citation', 1)
        after = '## Citation' + after
    else:
        narrative, after = body, ''
    added = []
    for target, phrase in items:
        if (target, phrase.lower()) in REJECT_PAIRS:
            skipped.append((slug, target, phrase + ' [semantic reject]'))
            continue
        mm = find_phrase(narrative, phrase)
        if not mm:
            skipped.append((slug, target, phrase))
            continue
        start, end = mm.span()
        disp = narrative[start:end]
        narrative = narrative[:start] + f'[[{target}|{disp}]]' + narrative[end:]
        added.append((target, phrase, disp))
        cm = re.search(r'^connected_concepts: \[(.*?)\]$', fm, re.M)
        if cm:
            vals = [x.strip() for x in cm.group(1).split(',') if x.strip()]
            if target not in vals:
                vals = sorted(vals + [target])
                fm = re.sub(r'^connected_concepts: \[.*?\]$', 'connected_concepts: [' + ', '.join(vals) + ']', fm, count=1, flags=re.M)
        else:
            fm += '\nconnected_concepts: [' + target + ']'
    if added:
        log.append({'slug': slug, 'links': added})
        if args.apply:
            path.write_text('---\n' + fm + '\n---\n' + narrative + after)

Path(args.log).write_text(json.dumps({'log': log, 'skipped': skipped}, ensure_ascii=False, indent=1))
print('planned pages', len(log), 'links', sum(len(x['links']) for x in log), 'skipped', len(skipped))
