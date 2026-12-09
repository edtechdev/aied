import re
import sys
from collections import Counter
from pathlib import Path

W = Path('/home/doug/wiki')
ART = W / 'content/en/articles'
DOI = re.compile(r'\b(10\.\d{4,9}/[^\s<>"\)\]]+)')
WRITE = '--write' in sys.argv


def clean(d):
    d = d.rstrip('.,;:')
    d = re.split(r'/full|/pdf|/abstract|\?', d)[0]
    return d


def pick(citation_text):
    for m in DOI.finditer(citation_text):
        d = clean(m.group(1))
        if d.startswith('10.13039'):      # Crossref funder identifiers, not papers
            continue
        return d
    return None


stats = Counter()
changes = []
for a in sorted(ART.glob('*.md')):
    text = a.read_text(encoding='utf-8')
    fm_end = text.find('\n---', 4)
    fm = text[:fm_end]
    if re.search(r'^doi:', fm, re.M):
        stats['already'] += 1
        continue
    if '## Citation' not in text:
        stats['no_citation'] += 1
        continue
    doi = pick(text.split('## Citation')[-1])
    if not doi:
        stats['no_doi'] += 1
        continue
    lines = fm.split('\n')
    idx = next((i for i, l in enumerate(lines) if l.startswith('source_url:')), None)
    if idx is None:
        idx = next((i for i, l in enumerate(lines) if l.startswith('venue:')), None)
    if idx is None:
        idx = next((i for i, l in enumerate(lines) if l.startswith('title:')), None)
    if idx is None:
        stats['no_anchor'] += 1
        continue
    lines.insert(idx + 1, f'doi: "{doi}"')
    new = '\n'.join(lines) + text[fm_end:]
    assert new.count(f'doi: "{doi}"') == 1
    if WRITE:
        a.write_text(new, encoding='utf-8')
    stats['added'] += 1
    changes.append((a.stem, doi))

print(dict(stats))
print('sample:', changes[:5])
if WRITE:
    (W / 'draft_work/doi_backfill.tsv').write_text('\n'.join(f'{s}\t{d}' for s, d in changes), encoding='utf-8')
