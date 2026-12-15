#!/usr/bin/env python3
"""Install staged FAQ or newsletter twins, which the concepts installer cannot reach.

The coverage campaign's concept installer validates against
``content/en/concepts/<slug>.md`` and writes into ``content/<loc>/concepts/``, so a
staged ``takeaways`` FAQ or a ``newsletters/<issue>`` twin either fails its path
check or lands nowhere. This runs the same checks with the collection as a
parameter: notice line first in body, ``source_updated`` byte-equal to the live
English ``updated``, ``translation_of``, exactly one ``ai_assist`` translation
entry, a title that is not the English title, equal ``##`` heading counts and an
equal wikilink multiset. It keeps an existing page's ``created`` (a rewrite of a
page's birth date is a provenance lie no date gate can see), stamps ``updated``,
and appends ``contributors: [editor]`` when the staged frontmatter lacks it.

Acceptance after installing:
  faqs        check-translation-parity.py --page <slug> --locales <loc>
  newsletters audit-newsletter-locales.py <issue> <loc>

Usage:
  install_staged_extras.py --repo <WIKI> --locale ms --collection faqs \
      --staging /path/staging/ms-faqs --note "<locale notice>" takeaways
  install_staged_extras.py ... --dry-run        # validate only
"""
from __future__ import annotations

import argparse
import datetime
import os
import re
import sys

import yaml


def split_frontmatter(text: str) -> tuple[str, str]:
    if not text.startswith('---\n'):
        raise ValueError('no frontmatter')
    head, body = text.split('\n---\n', 1)
    return head[4:], body


def check(args, slug: str):
    staged_path = os.path.join(args.staging, f'{slug}.md')
    if not os.path.exists(staged_path):
        return f'{slug}: no staged file at {staged_path}'
    english_path = os.path.join(args.repo, 'content', 'en', args.collection, f'{slug}.md')
    if not os.path.exists(english_path):
        return f'{slug}: no English page at {english_path}'

    st_fm, st_body = split_frontmatter(open(staged_path, encoding='utf-8').read())
    en_fm, en_body = split_frontmatter(open(english_path, encoding='utf-8').read())
    st, en = yaml.safe_load(st_fm), yaml.safe_load(en_fm)
    if not isinstance(st, dict) or not isinstance(en, dict):
        return f'{slug}: frontmatter does not parse as a mapping'

    if st.get('source_updated') != en.get('updated'):
        return f'{slug}: source_updated {st.get("source_updated")!r} != English updated {en.get("updated")!r}'
    if st.get('translation_of') != f'{args.collection}/{slug}':
        return f'{slug}: translation_of is {st.get("translation_of")!r}'
    if st.get('translation_note') != args.note:
        return f'{slug}: translation_note is not the locale string'
    entries = st.get('ai_assist') or []
    if len(entries) != 1 or entries[0].get('role') != 'translation':
        return f'{slug}: ai_assist must be exactly one role: translation entry'
    if st.get('title') == en.get('title') and not args.allow_english_title:
        return f'{slug}: title is still English (pass --allow-english-title to accept a corpus loanword)'

    first = next((line for line in st_body.split('\n') if line.strip()), '')
    if first.strip() != f'*{args.note}*':
        return f'{slug}: first body line is not the notice'

    st_h2 = len(re.findall(r'^## ', st_body, flags=re.M))
    en_h2 = len(re.findall(r'^## ', en_body, flags=re.M))
    if st_h2 != en_h2:
        return f'{slug}: {st_h2} H2 headings against English {en_h2}'

    st_links = re.findall(r'\[\[([^\]|#]+)', st_body)
    en_links = re.findall(r'\[\[([^\]|#]+)', en_body)
    if sorted(st_links) != sorted(en_links):
        return f'{slug}: link multiset differs ({len(st_links)} against {len(en_links)})'

    return st, st_fm, st_body


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--repo', default='<WIKI>')
    ap.add_argument('--locale', required=True)
    ap.add_argument('--collection', required=True, choices=['faqs', 'newsletters', 'resources', 'concepts'])
    ap.add_argument('--staging', required=True, help='directory holding <slug>.md staged twins')
    ap.add_argument('--note', required=True, help='the locale translation_note string, copied from an installed twin')
    ap.add_argument('--allow-english-title', action='store_true',
                    help='accept a title equal to English for a corpus loanword; evidence it by grepping the locale first')
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('slugs', nargs='+')
    args = ap.parse_args()

    now = datetime.datetime.now().astimezone().strftime('%Y-%m-%dT%H:%M:%S%z')
    now = now[:-2] + ':' + now[-2:]
    installed, rejected = 0, []
    for slug in args.slugs:
        result = check(args, slug)
        if isinstance(result, str):
            rejected.append(result)
            continue
        st, st_fm, st_body = result
        if args.dry_run:
            print(f'ok {args.locale}/{args.collection}/{slug} ({len(st_body.split())} words)')
            installed += 1
            continue
        dest = os.path.join(args.repo, 'content', args.locale, args.collection, f'{slug}.md')
        prior_created = None
        if os.path.exists(dest):
            match = re.search(r'^created: (.*)$', open(dest, encoding='utf-8').read(), flags=re.M)
            prior_created = match.group(1).strip() if match else None
        st_fm = re.sub(r'^created: .*$', f'created: {prior_created}' if prior_created else f'created: "{now}"',
                       st_fm, count=1, flags=re.M)
        st_fm = re.sub(r'^updated: .*$', f'updated: "{now}"', st_fm, count=1, flags=re.M)
        if not re.search(r'^contributors:', st_fm, flags=re.M):
            st_fm = st_fm.rstrip('\n') + '\ncontributors: [editor]'
        yaml.safe_load(st_fm)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        open(dest, 'w', encoding='utf-8').write('---\n' + st_fm + '\n---\n' + st_body)
        print(f'installed {args.locale}/{args.collection}/{slug}')
        installed += 1

    print(f'installed {installed} page(s), {len(rejected)} rejected')
    for line in rejected:
        print('  REJECT', line)
    return 0 if not rejected else 1


if __name__ == '__main__':
    sys.exit(main())
