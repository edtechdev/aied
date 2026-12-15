---
name: pdf-source-identification
description: "Use when incoming PDFs must be identified and deduped first."
category: research
---

# Identifying an incoming PDF before it becomes a page

Every ingest begins with two facts that are cheap to get right and expensive to get wrong: what the paper
actually is (title, authors, year) and whether the corpus already holds it. Both come from the PDF's own
front matter, not from the filename, and both must be settled before any drafting.

## When to Use

- A batch of PDFs arrives by chat or lands in a cache directory and has to be archived.
- A paper needs a slug, a citation string, or a duplicate check.
- A title extracted with `pdftotext` looks truncated, interleaved, or like an abstract sentence.

## Read the CITATION block in raw mode

`pdftotext -layout` is the right mode for the archived full text (grounding matches printed spacing) and the
wrong mode for identifying. On a two- or three-column publisher page it interleaves the title with the
editorial-board, reviewer and correspondence columns, so a parse yields fragments — a title cut at its first
line break, or a sentence lifted from the abstract.

```bash
pdfinfo <pdf> | grep Pages                       # page count for raw/papers/<slug>.md header
pdftotext -f 1 -l 1 <pdf> - | sed -n '/^CITATION/,/^Front\./p'
pdftotext -f 1 -l 1 <pdf> - | grep -m1 -oE '10\.[0-9]{4,5}/[^ ]{4,40}'
```

Frontiers prints the block as `Authors\n(2026) Full title.\nFront. Educ. 11:NNNNNN.`, which is the whole
title on clean lines. Wiley prints `Journal of Computer Assisted Learning, 2027; 43:e70378` above the
abstract — the issue year there is not the online year, so cite the year the volume line prints and keep it
the same everywhere (slug, `published:`, citation). Fall back to the visible title block only when there is
no citation block (books, reports, preprints).

Then read page 1 itself for the byline's full given names and the printed PUBLISHED date. Author lists in a
citation block are initials only, and a paper's first author on the byline is occasionally not the one the
citation abbreviates first.

## Dedupe on the DOI inside `## Citation`, not frontmatter, not the whole corpus

Both broader probes fail in opposite directions:

- **Too narrow:** pages written by an unattended ingest carry the DOI as a `https://doi.org/…` link in
  `## Citation` and leave `source_url:` empty, so a frontmatter-only probe calls every one of them new.
- **Too wide:** `grep -rl -F '<doi>' content/ raw/` matches every page whose reference list cites the paper.

```bash
for f in content/en/articles/*.md; do
  awk '/^## Citation/{c=1;next} c&&/^## /{c=0} c' "$f" | grep -q -F '<doi>' && echo "$f"
done
```

Two cheap fallbacks, in order: `test -f content/en/articles/<slug>.md` (an automated ingest converges on the
same `<author>-<claim>-<year>` slug shape, so a hit usually means the paper is already there), then the first
40 lowercased characters of the title. When a fallback hits and the DOI probe did not, read that page's
citation before inventing a different slug — the DOI may simply be printed in a form the grep missed.

## Report the split as numbers

The user counted the files. State how many arrived, how many were already present with the slug that holds
each, and how many are new. "Ingested" without that accounting reads as N new pages and is wrong; a batch of
twenty with nine already present has produced eleven pages, not twenty.

## Archive before drafting

Same step, all three files, because gates read them and their absence is silent:

```text
pdf-sources/<slug>.pdf          copy of the delivered file
pdf-sources/<slug>.pdf.txt      pdftotext -layout
raw/papers/<slug>.md            header (slug, PDF, pages, DOI) + the same extraction
```

## Pitfalls

- **The filename is not evidence.** `fpsyg-17-1992213.pdf` names a journal and an article number, not an
author or a title; two deliveries can share a filename suffix and be different papers.
- **Two files with the same title are often different papers** (a preprint and its published version, a
  conference abstract and the journal article), and two files of the same paper are often different
  filenames. Compare DOIs, not names.
- **A DOI printed across a line break loses its hyphen when parsed.** A layout extraction of
  `DOI: https://doi.org/10.63199/an-` / `nahdhah.v2i1.104` collapses to `...annahdhah...`, which 404s.
  Resolve every extracted DOI before archiving or citing:
  `curl -s -o /dev/null -m 20 -L -w '%{http_code}\n' -A 'Mozilla/5.0' 'https://doi.org/<doi>'`.
  A 404 on a DOI you copied from the PDF is usually a dropped wrap hyphen, so re-read the printed
  `DOI:` line and retry with it (here `10.63199/an-nahdhah.v2i1.104`) instead of recording the DOI as dead
  or dropping the link.
- **A round-trip through `yaml.safe_dump` reorders a large record file.** When the dedupe step rewrites
  `concept-screen.yaml` or a catalog, append the new entries to the loaded list and dump once; loading and
  redumping repeatedly is how an unrelated entry loses its key order.

## Related

Batch procedure and gates: `paper-batch-ingestion`. Collisions with an automated writer:
`unattended-ingest-collisions`. Counting and reconciliation of a delivered batch:
`batch-intake-reconciliation`. Chat-delivered intake paths: `chat-delivered-source-intake`.
