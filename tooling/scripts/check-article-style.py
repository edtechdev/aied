#!/usr/bin/env python3
"""Gate: article openings, source links and number density follow house style.

Three rules a per-page shape audit does not see, each from a defect batch that
shipped green:

  1. The `> **Synthesis:**` blockquote opens by naming the study's authors. A page
     that begins "In an asynchronous statistics course..." does not tell a reader
     who did the work, and an author cited nowhere in the summary cannot be found
     by searching.
  2. The `## Citation` line links the article title to the source. A citation that
     prints a DOI as bare trailing text leaves the reader nothing to click.
  3. A summary is a summary, not a table flattened into prose. Numeric token density
     across the body and the average number of numeric tokens per Key Findings item
     are capped. The corpus median body density is ~3 per 100 words: a page above 8
     is a results dump, not a summary. Body detail belongs in the prose sections;
     Key Findings are 5-7 claims of 25-35 words.

WARN (report only) thresholds are half the FAIL thresholds, so a page is visible
before it crosses the line.

Usage:
    python3 tooling/scripts/check-article-style.py --changed
    python3 tooling/scripts/check-article-style.py --all
    python3 tooling/scripts/check-article-style.py slug-a slug-b
"""
from __future__ import annotations

import argparse
import glob
import os
import re
import subprocess
import sys

WIKI = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ARTICLES = os.path.join(WIKI, 'content', 'en', 'articles')

NUM = re.compile(r'\b\d+(?:\.\d+)?(?:%|pp)?\b')
LINK = re.compile(r'\[[^\]]+\]\(https?://[^)]+\)')
AUTHOR = re.compile(r"[A-ZÀ-Ý][\w'’\-]+")


def changed_slugs() -> list[str]:
    out = subprocess.run(['git', 'diff', '--name-only', 'HEAD'], cwd=WIKI,
                         capture_output=True, text=True).stdout
    out += subprocess.run(['git', 'ls-files', '--others', '--exclude-standard'],
                          cwd=WIKI, capture_output=True, text=True).stdout
    slugs = []
    for p in out.splitlines():
        if p.startswith('content/en/articles/') and p.endswith('.md'):
            slugs.append(os.path.basename(p)[:-3])
    return sorted(set(slugs))


def citation_of(text: str) -> str:
    m = re.search(r'^##\s+Citation\s*\n+(.*?)(?=\n##\s|\Z)', text, re.M | re.S)
    return ' '.join(m.group(1).split()) if m else ''


def synthesis_of(text: str) -> str:
    m = re.search(r'(?m)^>\s*\*\*Synthesis:\*\*\s*(.*)$', text)
    return m.group(1).strip() if m else ''


def body_of(text: str) -> str:
    parts = text.split('---', 2)
    body = parts[2] if len(parts) > 2 else text
    return re.split(r'^##\s+Citation', body, flags=re.M | re.S)[0]


def numeric_density(body: str) -> tuple[int, int, float]:
    plain = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', body)
    plain = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', plain)
    nums = len(NUM.findall(plain))
    words = len(plain.split())
    return nums, words, (nums / words * 100 if words else 0.0)


def key_finding_counts(text: str) -> list[int]:
    m = re.search(r'(?ms)^##\s+Key Findings\s*\n(.*?)(?=^##\s)', text)
    if not m:
        return []
    counts = []
    for line in m.group(1).splitlines():
        s = line.strip()
        if not re.match(r'^\d+\.\s', s):
            continue
        plain = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', s)
        counts.append(len(NUM.findall(plain)))
    return counts


def check(slug: str) -> tuple[list[str], list[str]]:
    path = os.path.join(ARTICLES, f'{slug}.md')
    if not os.path.exists(path):
        return [], [f'{slug}: page does not exist']
    text = open(path, encoding='utf-8').read()
    fails: list[str] = []
    warns: list[str] = []

    cit = citation_of(text)
    syn = synthesis_of(text)
    if not cit:
        fails.append(f'{slug}: no ## Citation section')
    if not syn:
        fails.append(f'{slug}: no > **Synthesis:** blockquote')
    if cit and syn:
        m = re.match(r'^(.*?)\((?:19|20)\d{2}[a-z]?\)', cit)
        pre = m.group(1) if m else ''
        names = [w for w in AUTHOR.findall(pre) if len(w) >= 2]
        first_sentence = re.split(r'(?<=[.!?])\s+', syn)[0]
        if names and not any(re.search(r'\b' + re.escape(n), first_sentence) for n in names):
            fails.append(f'{slug}: synthesis does not name an author in its first sentence')

    if cit and not LINK.search(cit):
        fm = re.match(r'(?ms)^---\n(.*?)\n---', text)
        fm = fm.group(1) if fm else ''
        has_url = ('http' in cit) or bool(re.search(r'(?m)^(source_url|doi):', fm))
        if has_url:
            fails.append(f'{slug}: citation prints a URL but does not hyperlink the title')
        else:
            warns.append(f'{slug}: citation has no link to the source')

    body = body_of(text)
    nums, words, density = numeric_density(body)
    if density > 8.0:
        fails.append(f'{slug}: body numeric density {density:.1f}/100 words (cap 8; {nums} numbers in {words} words)')
    elif density > 6.0:
        warns.append(f'{slug}: body numeric density {density:.1f}/100 words (median 3.0)')
    if syn:
        sn = len(NUM.findall(re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', syn)))
        if sn > 8:
            fails.append(f'{slug}: synthesis carries {sn} numbers (cap 8)')
        elif sn > 4:
            warns.append(f'{slug}: synthesis carries {sn} numbers')

    kf = key_finding_counts(text)
    if kf:
        avg = sum(kf) / len(kf)
        if avg > 4.0:
            fails.append(f'{slug}: Key Findings average {avg:.1f} numbers per item (cap 4.0)')
        elif avg > 2.5:
            warns.append(f'{slug}: Key Findings average {avg:.1f} numbers per item (median 2.0)')

    return fails, warns


def main() -> int:
    ap = argparse.ArgumentParser(description='Article style gate: author opening, source link, number density.')
    ap.add_argument('slugs', nargs='*')
    ap.add_argument('--all', action='store_true')
    ap.add_argument('--changed', action='store_true')
    args = ap.parse_args()

    if args.changed:
        slugs = changed_slugs()
    elif args.all:
        slugs = sorted(os.path.basename(p)[:-3] for p in glob.glob(os.path.join(ARTICLES, '*.md')))
    else:
        slugs = sorted(set(args.slugs))
    if not slugs:
        print('OK - no article pages in scope.')
        return 0

    fails: list[str] = []
    warns: list[str] = []
    for slug in slugs:
        f, w = check(slug)
        fails.extend(f)
        warns.extend(w)

    for line in warns:
        print('WARN', line)
    for line in fails:
        print('FAIL', line)
    if fails:
        print(f'FAIL - {len(fails)} article style defect(s) on {len(slugs)} page(s).')
        return 1
    print(f'OK - {len(slugs)} article page(s) pass style checks ({len(warns)} warning(s)).')
    return 0


if __name__ == '__main__':
    sys.exit(main())
