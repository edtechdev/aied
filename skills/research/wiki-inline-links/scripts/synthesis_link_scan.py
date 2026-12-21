#!/usr/bin/env python3
"""Report unlinked concept mentions inside `> **Synthesis:**` blockquotes.

Usage:
    python3 synthesis_link_scan.py <wiki_path> [--since YYYY-MM-DD] [slug ...]

Without slugs, scans every article page created on or after `--since` (frontmatter
`created` date). With slugs, scans exactly those articles. Prints one tab-separated
row per candidate: slug, screen status, target, matched phrase, context.

Screen status is `recorded` when the target is already in that article's
`concept-screen.yaml` entry (`integrated` or `no_change`), otherwise `unrecorded`.
That distinction is the decision boundary: a `recorded` link needs no new screen
record; an `unrecorded` link requires a reviewed `no_change` decision (or a weave).
"""
import importlib.util
import re
import sys
from pathlib import Path

import yaml


def load_scanner():
    here = Path(__file__).resolve().parent
    path = here / 'inline_link_scan.py'
    spec = importlib.util.spec_from_file_location('inline_link_scan', path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return 2
    wiki = Path(args[0])
    since = None
    slugs = []
    i = 1
    while i < len(args):
        if args[i] == '--since':
            since = args[i + 1]
            i += 2
        else:
            slugs.append(args[i])
            i += 1

    s = load_scanner()
    concepts = s.load_concepts(str(wiki))
    s.ALIASES = s.load_registry_aliases(str(wiki))
    term2slug = s.build_term2slug(concepts, '__scan_all__')
    s.build_term2slug = lambda c, slug: term2slug

    article_dir = wiki / 'content' / 'en' / 'articles'
    if slugs:
        pages = [article_dir / (slug + '.md') for slug in slugs]
    else:
        pages = sorted(article_dir.glob('*.md'))

    records = {}
    record_path = wiki / 'concept-screen.yaml'
    if record_path.exists():
        for entry in yaml.safe_load(record_path.read_text()) or []:
            records[entry['article']] = set(entry.get('integrated') or []) | set(entry.get('no_change') or [])

    rows = []
    for page in pages:
        if not page.exists():
            continue
        text = page.read_text()
        if since and not slugs:
            m = re.search(r'^created: "?([0-9-]{10})', text, re.M)
            if not m or m.group(1) < since:
                continue
        m = re.search(r'(?ms)^> \*\*Synthesis:\*\*.*?(?=\n\n|\Z)', text)
        if not m:
            continue
        syn = m.group(0)
        slug = page.stem
        s.REJECTED_HITS = []
        found = s.find_mentions(syn, slug, concepts, apply_mode=False)
        for target, hits in found.items():
            term, pos = hits[0]
            status = 'recorded' if target in records.get(slug, set()) else 'unrecorded'
            ctx = syn[max(0, pos - 70):pos + 110].replace('\n', ' ')
            rows.append((slug, status, target, term, ctx))

    print('pages_scanned\tcandidates')
    print(f'{len(pages)}\t{len(rows)}')
    for row in sorted(rows):
        print('\t'.join(row))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
