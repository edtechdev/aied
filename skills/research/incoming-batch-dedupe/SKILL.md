---
name: incoming-batch-dedupe
description: "Use when a paper batch may overlap existing pages."
category: research
---

# Proving a batch's papers are new before drafting

A batch of recent journal papers usually overlaps what the unattended ingest already published, and the
overlap is invisible to the obvious probe. Settle identity for every PDF before any prose exists: a duplicate
found late costs a finished page, a woven concept page and its screen record.

## When to Use

- A batch of PDFs arrives for ingestion, especially from the same journals an automated ingest follows.
- A dedupe pass says "new" for a paper whose title looks familiar.
- A drafted page turns out to share a DOI with an older slug.

## Probe: bare DOI across the page, confirmed by title

A page prints its own DOI in at least three forms — `https://doi.org/…` inside `## Citation`, `doi: …` as a
footnote, and bare inside a quoted citation — and pages written by the unattended ingest leave `source_url:`
empty. Any probe written around one field or one printed form under-reports duplicates.

```bash
for f in $(grep -l -F '<doi>' content/en/articles/*.md); do
  printf '%s  %s\n' "$f" "$(grep -m1 '^title:' "$f")"
done
```

Accept a hit only when that page's own `title:` matches the incoming paper. The title half is load-bearing:
a review that cites the paper is a hit and is not a duplicate, and `grep -rl '<doi>' content/ raw/` cannot
tell the two apart.

Two fallbacks catch what a DOI still misses: `test -f content/en/articles/<slug>.md` (an automated ingest
converges on the same `<author>-<claim>-<year>` shape), and the first 40 lowercased characters of the page-1
title. Run the whole batch through this before dispatching drafts, and report the split as numbers — how many
arrived, how many were already present with the slug holding each, how many are new.

## When a draft duplicates an existing page

Keep one page per DOI. Which one survives depends on what already points at it:

| Situation | Resolution |
| --- | --- |
| Existing page is thin, nothing links to it | Delete the draft and its archives; enrich the existing page. |
| Existing slug is linked from concept pages, newsletters and locale twins | Keep the slug, install the draft's body into it, delete the draft file. |

For the second case:

1. Write the draft's text to the existing slug's path, then delete the draft file.
2. Restore the existing page's `created:` and keep the drafted `updated:`. If that timestamp postdates the
   commit that first added the page, move `created:` a few minutes before that commit — the date gate compares
   the stamp against the adding commit, not against the file's mtime.
3. Repoint `sources:` to the existing slug's `raw/papers/` file, then delete the draft's `pdf-sources/` and
   `raw/papers/` copies. Two raws for one DOI is how a later dedupe pass sees a phantom second paper.
4. Drop the draft's screen entry before adding the surviving slug's: an entry against a deleted slug keeps the
   gate comparing against a page that no longer exists.
5. Record the translation debt — the twins of that slug still describe the old body — rather than leaving the
   divergence to be discovered during a release.

## Pitfalls

- **The title probe alone is not enough either.** Two papers on the same subject can share a 40-character
  prefix; two versions of one paper can differ in the title. DOI first, title as the confirmation.
- **A same-titled page in the corpus is not automatically the same publication.** Preprint and journal
  version, conference abstract and full article: compare DOIs, and if they differ, treat the pair as two
  sources and say so.
- **Deleting a page late leaves weaves pointing nowhere.** After any deletion, re-run the changed-set gates
  and the build; `audit-article-sections.py --changed` only counts pages that exist.

## Related

Identification from the PDF itself: `pdf-source-identification`. Collisions with the unattended writer and
its cleanup rules: `unattended-ingest-collisions`. Merge mechanics and redirects: `content-repo-duplicate-merge`.
Recording the screen decisions afterwards: `concept-screen-record-authoring`.
