#!/usr/bin/env python3
"""Rank recent unlinked articles against FAQ narratives for a batch FAQ screen.

Read-only. This is a candidate ranker, not a verdict: it uses title plus
synthesis and Key Findings from each article against the full FAQ text, and
excludes articles already linked in that FAQ. Read the top matches and the
full FAQ before deciding whether to revise an existing answer.

Examples:
  python3 rank_faq_candidates.py --since 2026-12-18 --top 4
  python3 rank_faq_candidates.py --slugs-file wave_slugs.txt --top 3
  python3 rank_faq_candidates.py --since 2026-12-18 --by-article
"""
from __future__ import annotations

import argparse
import collections
import glob
import math
import os
import re
from pathlib import Path

DEFAULT_REPO = '<WIKI>'
STOP = set('''
 a an and are as at be been being but by can could did do does done for from had has have
 having he her here his how i if in into is it its just may me might more most must my no
 nor not of on only or other our out over same should so some such than that the their them
 then there these they this those through to under up us very was we were what when where
 which while who whom why will with would you your about above across after again against
 all any because before below between both during each few further once own then too until
 while why this that these those not don t it's it’s
'''.split())


def tokens(text: str) -> list[str]:
    return [w for w in re.findall(r"[a-z][a-z\-]+", text.lower()) if len(w) > 2 and w not in STOP]


def freq(text: str) -> collections.Counter:
    return collections.Counter(tokens(text))


def read_page(path: Path) -> str:
    return path.read_text(encoding='utf-8', errors='replace')


def faq_docs(repo: Path):
    out = []
    for p in sorted((repo / 'content/en/faqs').glob('*.md')):
        text = read_page(p)
        title = re.search(r'^title:\s*"?([^\n\"]+)', text, re.M)
        body = text.split('\n---\n', 1)[-1]
        out.append((p.stem, title.group(1) if title else p.stem, title.group(1) if title else '', body))
    return out


def article_docs(repo: Path, since: str | None, slugs: set[str] | None):
    out = []
    for p in sorted((repo / 'content/en/articles').glob('*.md')):
        slug = p.stem
        if slugs is not None and slug not in slugs:
            continue
        text = read_page(p)
        if since:
            m = re.search(r'^created:\s*"?([0-9T:\-+]+)', text, re.M)
            if not m or m.group(1)[:10] < since:
                continue
        title = re.search(r'^title:\s*"?([^\n\"]+)', text, re.M)
        title = title.group(1) if title else slug
        body = text.split('\n---\n', 1)[-1]
        syn = re.search(r'> \*\*Synthesis:\*\*(.*)', body)
        kf = re.search(r'## Key Findings(.*?)(?=\n## )', body, re.S)
        focus = ' '.join([title, syn.group(1) if syn else '', kf.group(1) if kf else ''])
        out.append((slug, title, focus))
    return out


def tfidf_vector(counter: collections.Counter, df: collections.Counter, n: int):
    v = {w: (1 + math.log(c)) * math.log((n + 1) / (df[w] + 1)) for w, c in counter.items()}
    norm = math.sqrt(sum(x * x for x in v.values())) or 1.0
    return {w: x / norm for w, x in v.items()}


def cosine(a: dict, b: dict) -> float:
    if len(a) > len(b):
        a, b = b, a
    return sum(x * b.get(w, 0.0) for w, x in a.items())


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--repo', default=os.environ.get('WIKI_REPO', DEFAULT_REPO))
    ap.add_argument('--since', help='article created date on or after YYYY-MM-DD')
    ap.add_argument('--slugs-file', help='one article slug per line; use instead of a date window')
    ap.add_argument('--top', type=int, default=4)
    ap.add_argument('--min-score', type=float, default=0.07)
    ap.add_argument('--by-article', action='store_true', help='print top FAQs per article instead')
    args = ap.parse_args()

    if not args.since and not args.slugs_file:
        ap.error('supply --since or --slugs-file')

    repo = Path(args.repo)
    slugs = None
    if args.slugs_file:
        slugs = {ln.strip() for ln in Path(args.slugs_file).read_text().splitlines() if ln.strip() and not ln.startswith('#')}

    faqs = faq_docs(repo)
    articles = article_docs(repo, args.since, slugs)
    if not faqs or not articles:
        print('no FAQs or no articles in scope')
        return 0

    fdocs = []
    for slug, title, ftitle, body in faqs:
        fdocs.append((slug, title, freq(title + ' ' + title + ' ' + body), set(re.findall(r'\[\[([^\]|#]+)', body))))
    adocs = [(slug, title, freq(focus + ' ' + title)) for slug, title, focus in articles]

    n_docs = len(fdocs) + len(adocs)
    df = collections.Counter()
    for _, _, d, _ in fdocs:
        df.update(d.keys())
    for _, _, d in adocs:
        df.update(d.keys())

    fvecs = [tfidf_vector(d, df, n_docs) for _, _, d, _ in fdocs]
    avecs = [tfidf_vector(d, df, n_docs) for _, _, d in adocs]

    if args.by_article:
        for j, (aslug, atitle, _) in enumerate(adocs):
            hits = sorted(((cosine(fvecs[i], avecs[j]), fdocs[i][0]) for i in range(len(fdocs))
                           if aslug not in fdocs[i][3] and cosine(fvecs[i], avecs[j]) >= args.min_score), reverse=True)[:args.top]
            if hits:
                print(f'\n## {aslug} | {atitle[:90]}')
                for score, fslug in hits:
                    print(f'  {score:.3f} {fslug}')
        return 0

    for i, (fslug, ftitle, _, linked) in enumerate(fdocs):
        hits = sorted(((cosine(fvecs[i], avecs[j]), adocs[j][0], adocs[j][1]) for j in range(len(adocs))
                       if adocs[j][0] not in linked and cosine(fvecs[i], avecs[j]) >= args.min_score), reverse=True)[:args.top]
        if not hits:
            continue
        print(f'\n## {fslug} | {ftitle[:95]}')
        for score, aslug, atitle in hits:
            print(f'  {score:.3f} {aslug} | {atitle[:95]}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
