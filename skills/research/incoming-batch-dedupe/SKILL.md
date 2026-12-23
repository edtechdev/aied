---
name: incoming-batch-dedupe
description: "Use when a source or batch may already be ingested."
category: research
version: 2.0.0
metadata:
  <AGENT_KEY>:
    tags: [ingest, dedupe, doi, corpus]
    related_skills: [pdf-source-identification, paper-batch-ingestion, wiki-consolidate-duplicate-pages, unattended-ingest-collisions]
---

# Proving a source is new before drafting

Every ingest starts here, whether it is one PDF or a batch of twenty. Getting this wrong costs a full
article page, its archives, a concept screen entry and the cleanup — and the duplicate reads as good
work in the report, which is why it is worth three probes before any prose exists.

## Probes, in this order

1. **The repo's own checker.** `python3 tooling/scripts/check-ingested.py --slugs-file dois.txt` exits 1
   if any DOI is already ingested and names the owning page. It reads the article's `doi:` frontmatter
   first and falls back to the DOI in the head of `raw/papers/<slug>.md`.
2. **Bare DOI across the page, confirmed by title.** A page prints its DOI in at least three forms —
   inside the `## Citation` link, as a `doi:` field, and bare inside a quoted citation — and pages from
   the unattended ingest often leave `source_url:` empty. Grep the bare string, then keep only hits
   whose own `title:` matches the incoming paper. The title half is load-bearing: a review that cites
   the paper is a hit and is not a duplicate.
3. **A distinctive title fragment and a phrase from the finding.** A noun phrase from the title, then a
   number, named effect or result sentence grepped over `content/en/`. A hit inside a concept-page
   bullet is the strongest signal there is: the paper was ingested *and* woven, so report the existing
   slug and write nothing.

Step 3 is what catches the cases 1 and 2 lose. Two fallbacks also worth a glance: the expected
`<author>-<claim>-<year>` slug path, and the first 40 lowercased characters of the page-1 title.

## Why the DOI probe misses

- **Preprints ingested after publication.** The page carries the journal DOI while the input PDF is
  the preprint with a different or absent identifier.
- **Journals that print no DOI.** Some put the identifier only in the filename, so the page correctly
  cites without one and the DOI grep returns nothing.
- **Identifier variants.** `openpraxis.18.4.1322` and `10.55982/openpraxis.18.4.1322` are the same
  paper, as are `10.20944/preprints202611.0452` and `preprints202611.0452.v1`.
- **One work, two titles.** A revised preprint often prints a comment line naming the venue version under
  a different title ("revised version of a paper published at <venue> under the title '<other title>'");
  an arXiv abs page carries that line and the PDF rarely repeats it prominently. Search EVERY title the
  source names about itself — the comment-line title, the running header, the DOI landing page — before
  calling it new, and record both titles in the page's notes so the next dedupe pass matches either one.
  A single-title grep returns zero over a paper that is already ingested under its older name.
- **No frontmatter field at all.** Older pages carry only `sources: raw/papers/<slug>.md`, so a DOI
  query returns zero hits however many are ingested. Confirm the field exists before trusting a zero.

## Confirm before calling it a duplicate

A title hit is not proof. Open the candidate page and compare printed title, journal, volume and one
distinctive finding. Two papers on one subject can share a 40-character prefix; two versions of one
paper can differ in the title.

**Check the numbers, not only the metadata.** Grep the incoming PDF for the two or three figures the page
asserts — sample size, variance explained, a headline effect or path — because a page drafted from an
abstract passes title, DOI and venue while still misstating the study. Then say which figures you
compared: "already ingested, 231 participants and R² 35.4/32.7 confirmed against the PDF" is a different
claim from "title matches". Match a variance figure to the sentence that names its outcome and model,
not to the first `R2 =` hit: a paper prints one R² per alternative, subgroup and exploratory model
(17.7, 22.5, 13.8 here) before or after the main structural model's pair, and quoting the nearest number
reads as a contradiction the page does not have. Confirm the full text is archived as well (`wc -c raw/papers/<slug>.md`): a few
kilobytes is an abstract capture, and the PDF in hand is then the full text the page should be grounded on. If the DOIs differ — preprint versus journal version, conference
abstract versus full article — treat the pair as two sources and say so in the report rather than
merging them.

Report the split as numbers: how many arrived, how many were already present with the slug holding
each, and how many are new.

## When a draft duplicates an existing page

Keep one page per DOI.

| Situation | Resolution |
| --- | --- |
| Existing page is thin, nothing links to it | Delete the draft and its archives; enrich the existing page. |
| Existing slug is linked from concept pages, newsletters, locale twins | Keep the slug, install the draft's body into it, delete the draft file. |

For the second case:

1. Write the draft's text to the existing slug's path, then delete the draft file.
2. Restore the existing page's `created:` and keep the drafted `updated:`. If that stamp postdates the
   commit that added the page, move `created:` a few minutes before that commit — the date gate compares
   against the adding commit, not the mtime.
3. Repoint `sources:` to the existing slug's `raw/papers/` file, then delete the draft's `pdf-sources/`
   and `raw/papers/` copies. Two raws for one DOI is how a later dedupe pass sees a phantom paper.
4. Drop the draft's screen entry before adding the surviving slug's: an entry against a deleted slug
   keeps the gate comparing against a page that no longer exists.
5. Record the translation debt — the twins of that slug still describe the old body.

## After a confirmed duplicate

- Remove the duplicate article and its archives together: `pdf-sources/<slug>.pdf`,
  `pdf-sources/<slug>.pdf.txt`, `raw/papers/<slug>.md`. A leftover archive makes a later grounding run
  read the source of a page that no longer exists.
- **Compare the selected wave's titles against the corpus before installing, not only after.** A backlog entry can name a paper already held under a legacy slug whose page has no `doi:` and no `source_url:`; DOI selection then passes while normalized-title matching finds the collision only after a new article, weave, and screen block exist. Normalize each selected title and compare it with every `title:` in `content/en/articles/` before fetching. On a hit, delete the stale backlog entry, do not draft it, and take the next accessible ranked candidate so the requested count still lands.
- **If the duplicate is found after install, unwind the whole wave contribution for that slug.** Delete the new article page from the index (`git rm`), delete its `pdf-sources/` and `raw/papers/` copies, and remove its `- article:` block from `concept-screen.yaml`. On each woven concept page delete the article's paragraph and its slug from `connected_articles` (remove it from twins through `facet_copy.py`), rather than restoring the whole page with `git checkout HEAD` when another same-wave weave also touched that page. Re-run `check_duplicate_articles.py`, leave the backlog entry removed, and pull one replacement candidate so the user's requested count still lands.
- When the existing page is thinner than the draft, enrich it; never keep two pages for one paper.
- Name the input as a duplicate in the summary, with the slug it already lives on. The maintainer
  counted that PDF and needs it accounted for, not silently dropped.

## Author list: byline only

Take authors from the byline block. A journal's editor-in-chief and editorial board appear in the same
PDF, often a few pages later, and get absorbed into `## Citation` as extra authors; the citation then
looks plausible and is wrong about authorship for the life of the page. Check the byline against the
running header or the first page's author line before writing it.

## Related

Identification from the PDF itself: `pdf-source-identification`. Collisions with the unattended writer
and its cleanup rules: `unattended-ingest-collisions`. Merge mechanics and redirects:
`wiki-consolidate-duplicate-pages`. Recording screen decisions afterwards:
`concept-screen-record-authoring`.
