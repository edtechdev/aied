---
name: unattended-ingest-collisions
description: "Use when a batch collides with cron-written pages."
category: research
---

# When another writer already landed your batch

A manual batch and the unattended papers cron write into the same `content/en/articles/`. The cron does
not reliably write `source_url`, so a DOI probe over frontmatter returns nothing for papers it already
ingested, and every paper in the batch looks new. This is the normal case for a batch of recent journal
papers, not an edge case.

## When to Use

- A batch of PDFs arrives that overlaps a window the automated ingest already covered.
- A DOI dedupe says "new" for a paper whose title you half-recognize.
- Several papers in a batch come back "new" after the first check was DOI-only.

## Run the second probe over the whole batch, before drafting

For every PDF, grep the first ~40 lowercased characters of its page-1 title against the article pages:

```bash
grep -ril --include='*.md' -F '<first 40 chars of title>' content/en/articles/
```

A hit is the same paper when its own `## Citation` carries the same title. Do this for the batch first:
dedupe is free before prose exists and expensive afterwards. One batch split 7 DOI matches, 2 slug
matches and 6 title-only matches — 15 of 20 — and six finished drafts plus their concept weaves had to be
deleted after the fact.

## Cleaning up drafts written before the collision was found

1. Compare the existing page with the draft. If the existing page is thinner, enrich it; never keep two
   pages for one paper, and never keep the draft because it is longer.
2. Delete the draft page and its three archives (`pdf-sources/<slug>.pdf`, `.pdf.txt`, `raw/papers/<slug>.md`).
3. **Revert the weaves the draft prompted with `git checkout --` on the concept pages**, not by editing the
   paragraphs out. The earlier screen for that same paper already decided which pages it changes; a second
   independent decision is second-guessing a record you have not read. Remove the draft's screen entry from
   `concept-screen.yaml` too — a stale entry under a deleted slug keeps the gate comparing against a page
   that no longer exists.
4. Re-run the batch gates and the build after the deletions: `audit-article-sections.py --changed` counts
   only pages that exist, so a draft deleted late can leave a weave whose link now points nowhere.

## Subagents writing into the same tree

Drafting children and the parent both edit `content/en/`. Expect two failure modes and check for both
before committing:

- A child may restore a parent's edit or "fix" a file the parent has already replaced; confirm every page
  still carries the correction you made by grepping for the corrected phrase, not by re-reading the child's
  summary.
- A child dispatched against a page the parent then deletes does not error — it edits a path that no longer
  exists or recreates it. Check `git status` and `ls` the deleted slugs before the commit; a recreated
  duplicate shows up as a new untracked page.

## Report it as a number

The user counted the PDFs. Give the split explicitly — "twenty arrived, ten already in the corpus" — and
name the existing slug for each duplicate. "Ingested" without that accounting reads as twenty new pages and
is wrong.

## Related

Per-source triage and the three probes: `source-duplicate-triage`. Batch procedure and gates:
`paper-batch-ingestion`. Screen-record string forms: `gate-record-formatting`.
