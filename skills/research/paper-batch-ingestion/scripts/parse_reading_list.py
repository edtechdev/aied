#!/usr/bin/env python3
"""Parse a bulleted reading-list PDF/text into a JSON array of article records.

Usage: python3 parse_reading_list.py 'Open Access Articles.pdf' > list.json
Input is either a PDF (extracted with pdftotext -layout) or a text file.
Recognizes bullets U+25CF or U+2022, wrapped lines, and the
'Title — Authors | Venue | Date | Direct link: URL | DOI: DOI' shape.
"""
import argparse
import json
import re
import subprocess
from pathlib import Path


def read_text(path: str) -> str:
    p = Path(path)
    if p.suffix.lower() == '.pdf':
        return subprocess.check_output(
            ['pdftotext', '-layout', str(p), '-'], text=True, errors='ignore'
        )
    return p.read_text(encoding='utf-8', errors='ignore')


def parse_entries(text: str):
    # Reading-list PDFs often use a filled circle plus a zero-width separator.
    chunks = re.split(r'\n?\s*[\u25cf\u2022][\u200b\s]*', text)
    records = []
    for chunk in chunks[1:]:
        s = ' '.join(chunk.split())
        if not s:
            continue
        if ' — ' in s:
            title, rest = s.split(' — ', 1)
        else:
            title, rest = re.sub(r'\s*\|\s*$', '', s), ''
        authors, venue, date, link, doi = [], '', '', '', ''
        if rest:
            segments = [x.strip() for x in rest.split(' | ')]
            authors = [a.strip() for a in segments[0].split(',') if a.strip()]
            for item in segments[1:]:
                low = item.lower()
                if low.startswith('direct link:'):
                    link = re.sub(r'\s+', '', item.split(':', 1)[1])
                elif low.startswith('doi:'):
                    doi = re.sub(r'\s+', '', item.split(':', 1)[1]).rstrip('.,;')
                elif not venue:
                    venue = item
                elif not date:
                    date = item
        if not link:
            m = re.search(r'https?://\S+', s)
            if m:
                link = re.sub(r'\s+', '', m.group(0))
        records.append({
            'title': title.strip(),
            'authors': authors,
            'venue': venue,
            'date': date,
            'link': link,
            'doi': doi,
        })
    return records


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('source', help='reading-list PDF or extracted text file')
    args = ap.parse_args()
    records = parse_entries(read_text(args.source))
    print(json.dumps(records, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
