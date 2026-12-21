#!/usr/bin/env python3
"""Report duplicate English article pages by DOI and exact normalized title.

Usage:
    python3 scripts/check_duplicate_articles.py [--wiki <WIKI>]

Exit 1 when any duplicate group is present, 0 otherwise.

This is the post-install companion to check-ingested.py: once a new page exists,
check-ingested.py correctly reports its DOI as already ingested, so it cannot
prove the install created no duplicate.
"""
import argparse
import re
import sys
from collections import defaultdict
from pathlib import Path

try:
    import yaml
except ImportError:
    print('PyYAML is required', file=sys.stderr)
    sys.exit(2)


def norm_title(value):
    text = (value or '').lower()
    text = re.sub(r'[^a-z0-9]+', ' ', text)
    return ' '.join(text.split())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--wiki', default='<WIKI>')
    args = ap.parse_args()
    root = Path(args.wiki)
    articles = root / 'content' / 'en' / 'articles'
    if not articles.is_dir():
        print(f'not a wiki root: {root}', file=sys.stderr)
        return 2

    by_doi = defaultdict(list)
    by_title = defaultdict(list)
    scanned = 0
    for path in sorted(articles.glob('*.md')):
        text = path.read_text(errors='replace')
        if not text.startswith('---'):
            continue
        parts = text.split('---', 2)
        if len(parts) < 3:
            continue
        try:
            fm = yaml.safe_load(parts[1]) or {}
        except Exception:
            continue
        if not isinstance(fm, dict):
            continue
        scanned += 1
        doi = str(fm.get('doi') or '').strip().lower()
        title = norm_title(fm.get('title', ''))
        if doi:
            by_doi[doi].append(path.stem)
        if title:
            by_title[title].append(path.stem)

    doi_groups = {k: v for k, v in by_doi.items() if len(v) > 1}
    title_groups = {k: v for k, v in by_title.items() if len(v) > 1}
    print(f'English articles scanned: {scanned}')
    print(f'Duplicate DOI groups: {len(doi_groups)}')
    for doi, slugs in sorted(doi_groups.items()):
        print(f'  DOI {doi} -> {slugs}')
    print(f'Duplicate normalized-title groups: {len(title_groups)}')
    for title, slugs in sorted(title_groups.items()):
        print(f'  TITLE {title[:120]} -> {slugs}')
    return 1 if (doi_groups or title_groups) else 0


if __name__ == '__main__':
    sys.exit(main())
