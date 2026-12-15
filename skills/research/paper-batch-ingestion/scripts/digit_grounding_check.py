#!/usr/bin/env python3
"""Digit-multiset grounding check for freshly ingested article pages.

Why this exists: `tooling/scripts/verify-number-grounding.py --changed` reports
"0 with numbers to review" for pages that were just staged, so a clean run on a
fresh batch is a skip, not a pass. This script does the comparison directly:
every numeric token in the article body must appear literally in the paper's raw
text, allowing the usual formatting variants (decimal comma vs point, thousands
separator, leading zero on a p value).

Usage (from the wiki repo root):
    python3 scripts/digit_grounding_check.py <slug> [<slug> ...]

Exit 0 = every token found, 1 = tokens missing from the raw copy, 2 = inputs
missing. A missing token is either a typo in the page, a rounded value, a value
the page computed itself, or a figure that only exists in the abstract metadata
(DOI, arXiv id) -- read each one rather than assuming the script is wrong.
"""

import os
import re
import sys

ART_DIR = 'content/en/articles'
RAW_DIR = 'raw/papers'


def norm(tok: str) -> str:
    """Formatting-insensitive form of a numeric token."""
    t = tok.strip().rstrip('.,;:%)')
    t = t.lstrip('.\u2212-')
    if t.startswith('0') and len(t) > 2 and t[1] not in '.,':
        t = t[1:]
    return t.replace(',', '.')


def variants(tok: str):
    base = norm(tok)
    yield base
    yield base.replace('.', ',')
    # 1,477 in prose vs 1477 in the source, and the reverse
    if '.' not in base:
        yield f'{int(base):,}' if base.isdigit() else base
    if base.startswith('0.') or base.startswith('.'):
        yield base.lstrip('0').lstrip('.')


def body_of(path: str) -> str:
    text = open(path, encoding='utf-8').read()
    parts = text.split('\n---\n', 1)
    return parts[1] if len(parts) == 2 else text


def main(slugs):
    if not slugs:
        print(__doc__)
        return 2
    worst = 0
    for slug in slugs:
        art = os.path.join(ART_DIR, f'{slug}.md')
        raw = os.path.join(RAW_DIR, f'{slug}.md')
        if not os.path.exists(raw):
            print(f'{slug}: NO RAW SOURCE at {raw} -- cannot verify')
            worst = max(worst, 2)
            continue
        if not os.path.exists(art):
            print(f'{slug}: no article page at {art}')
            worst = max(worst, 2)
            continue
        body = body_of(art)
        source = open(raw, encoding='utf-8').read()
        tokens = re.findall(r'\d+(?:[.,]\d+)?', body)
        missing = []
        for tok in set(tokens):
            if any(v in source for v in variants(tok)):
                continue
            missing.append(tok)
        missing.sort()
        print(f'{slug}: {len(tokens)} numeric tokens, {len(set(tokens))} distinct, '
              f'{len(missing)} not literal in the raw text')
        for tok in missing:
            print(f'    {tok}')
        if missing:
            worst = max(worst, 1)
    return worst


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
