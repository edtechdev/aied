---
name: wiki-consolidate-duplicate-pages
description: "Merge two duplicate wiki article pages into one."
category: research
version: 2.0.0
metadata:
  <AGENT_KEY>:
    tags: [wiki, articles, dedupe, redirects]
    related_skills: [wiki-article-deletion, slug-retirement-link-migration, wiki-inline-links, incoming-batch-dedupe]
---

# Merge two pages for one source

Use when two `content/en/articles/` pages cover the **same work** and must become one. Standing rule:
every paper or article gets exactly one summary page. This is the consolidation layer, distinct from
plain deletion (`wiki-article-deletion`), where back-links are **stripped**; here they are
**repointed** to the survivor and the retired slug keeps working through a redirect.

## Decide first

1. **Match on identifiers, not topic.** Same `sources:` file, same DOI, same `source_url`, or an exact
   title match. Shared authors and a shared topic are not a duplicate: an essay and a trial from one
   lab are two works. When you ingest a distinct paper into a crowded area, say so in the report
   ("different paper: DOI X vs existing DOI Y") or the pair will read as duplicate ingestion. Grep the
   title and DOI once more to confirm there is no third page. Exact identifier scans miss preprint-vs-published
   pairs when the preprint has no DOI and the title differs only by spelling or casing (for example
   `Prioritise` vs `Prioritize`): normalize titles (lowercase, strip punctuation, normalize known spelling
   variants) and compare same-year token sets for Jaccard ≥0.85, then confirm by author, year and source URL.
2. **Survivor = the real article title**, the richer body, the most inbound links, and the page that
   can carry the better citation. If one page cites the published venue and the other a preprint, keep
   the published citation — after confirming the venue exists (proceedings page or a resolving DOI).
   Never preserve a venue that neither the PDF nor the landing page states.
3. **The retired slug gets a redirect, not a 404.** GitHub Pages cannot serve a 301, so the route is
   a 200 page carrying `<meta http-equiv="refresh" content="0;url=/aied/articles/<survivor>/">`.

## Merge

- **Compare the two `sources:` extractions before merging numbers.** The survivor's raw is often the
  short abstract-only copy while the deleted page points at the complete full text. Switch the
  survivor's `sources:` to the complete file first, then re-run the grounding gate (it reads that file).
- Fold in what the loser has and the survivor lacks: selection details, sample-flow counts, effect
  sizes, venue, extra audience or facet values, useful `— descriptor`s on Connected entries.
- Merge facets rather than keeping the survivor's narrower set; `personalized-learning`,
  `learning-analytics`, `learning-gains` and an `instructors` audience are typical losers' extras.
- Bump `updated` to a fresh quoted full timestamp with the real UTC offset.
- **Capture raw source paths before any slug replace.** A global slug replace also rewrites the
  retired page's `sources:` line to the survivor's raw filename; if you then delete the paths listed
  on the retired page, you delete the survivor's raw. Snapshot and delete each page's own raw file
  first, then repoint content, or compute deletions from the pre-replace file.
- Delete the duplicate page and add `'<retired>': '<survivor>'` to `src/data/articleRedirects.ts`.
- Repoint every back-link across every locale and collection (a global slug replace is semantically
  correct because both pages were one work), skip `.git`, `dist`, `raw`, `node_modules` and `log.md`.
- Then clean up what the repoint created: duplicate `- [[survivor]]` list lines in pages that linked
  to both, and self-links on the survivor in its own Connected lists and narrative.

## Gate records

- **The survivor is now a changed article, so the screen record is a live gate input.**
  `check-concept-screen.py --changed` demands an entry for it: `integrated: []` with a `reason:`, and
  every facet or inline-link candidate listed under `no_change`. If you do integrate, the reason needs
  the literal `was missing`; a dismissed `discipline:` or `level:` page needs `('keyword' N)`.
  Unioning the loser's facets creates new candidates: append them to the survivor's existing
  `no_change` list and add the required `slug ('keyword' N)` evidence to its existing reason; never
  append a second screen record for the same slug.
- `verify-number-grounding.py --changed` prints `[no raw source found - cannot verify]` for the deleted
  slug. That is benign and exits 0 — do not resurrect a page to silence it.
- A repo-wide gate may already be red for defects the merge did not cause (unescaped `$` in old
  translations is the common one). Fix the small pre-existing blockers in the same commit and say they
  were pre-existing; do not report a failed suite as the merge's result.

## Verify

- No dangling references to the retired slug outside `log.md`; no duplicate `- [[survivor]]` lines;
  no self-links on the survivor.
- 0 broken wikilinks across touched pages; link and numeral multisets not decreased against `HEAD`.
- Run the inline-link pass on the survivor (`wiki-inline-links`) and the list-formatting check.

## Ship

Gate suite green → site build → commit naming the consolidation → push with authorization → CI green
→ verify live: retired URL answers **200** with the refresh meta tag, survivor answers 200.
Do **not** regenerate llms, EPUB or PDF here; those are release-backed deliverables rebuilt only on
explicit request.

## Pitfalls

- Self-links and duplicated list lines appear only *after* the repoint — rescan the survivor afterwards.
- A raw file shared by both pages is the survivor's source; never delete it.
- The merge makes translated twins stale. Report that as queued translation work rather than leaving it
  silently behind.
