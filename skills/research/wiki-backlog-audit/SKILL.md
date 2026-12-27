---
name: wiki-backlog-audit
description: "Audit wiki backlog and scan aggregators for missing OA."
category: research
---

# Wiki Backlog Audit

Use when the maintainer asks whether pending work in the ingestion backlog (`AIED-BACKLOG.md`) is
real: "some of these are already on the site", "check what's actually missing", "what's left?", or
"ingest more of the articles put in the backlog". Owns reconciling the backlog file against
`content/en/articles/`, classifying which entries are actionable now, and keeping the file's own
counts honest. Full-text recovery for entries that *are* genuinely missing lives in
`wiki-source-acquisition`.

It also covers the reverse direction: scanning an external aggregator for recent open-access
articles the corpus is missing and seeding the backlog with a selected batch. See
`references/external-aggregator-scans.md` for the scan recipe.

## Why the file drifts

An article ingested later gets a **new slug and a cleaned title** (shorter, no parenthetical,
publisher marketing title dropped), so the original backlog line stops matching anything and never
gets deleted. The file then claims weeks of pending work that already shipped. Header and prose
counts drift the same way. Audit programmatically — never eyeball a corpus of 1,100+ filenames.

## Procedure

1. **Classify the sections before counting anything.** The file is a queue with different blockers,
   not one list:
   - `## Awaiting full text` holds screened entrants whose publisher blocked retrieval; they need a
     supplied PDF, not another search. When a publisher outage or bot block prevents retrieval, put
     the entry here even if that section is absent; create the heading and increment the awaiting
     total in the header. Do not park blocked titles under `Ranked for a later run`.
   - `## Ranked for a later run — <date>` holds open-access candidates deferred for a later run;
     there is no cap on how many entries may be added to the backlog. "Full texts are retrievable" is the screening claim, not a guarantee: verify each item before
     drafting. If a ranked item's PDF endpoints return 404 and its landing page carries only the
     abstract, move that bullet to `## Awaiting full text` with the failure route and update BOTH
     header counts (ranked down, awaiting up) rather than deleting it. When asked to "ingest more from
     the backlog", work the newest ranked section first, then earlier ranked sections in order if
     more are wanted. Do not confuse these with the blocked entries in `Awaiting full text`. **When the request is an ingest batch ("ingest 10 more from the backlog"), do not let a blocked head item stop the run.** Walk down the ranked list, skip entries whose full text cannot be fetched at the publisher (ZIP/HTML shell, 403, abstract-only page), and take the next accessible entries until the requested count is met. Leave the skipped bullets at their current rank rather than moving them to `Awaiting full text` during the batch; they remain the next attempt's queue. Report every skipped DOI as a link so the user can supply a PDF. An audit still moves a verified non-retrievable item to `Awaiting full text`.
     **When the user names items "added to the backlog by the cronjob," read the latest backlog
     commit before assuming which entries they mean.** Run `git log -1 --stat -- AIED-BACKLOG.md`
     and `git show <commit> -- AIED-BACKLOG.md`; a scan commit appends a new
     `## Ranked for a later run — <date>` section after ingesting its own batch, so the items the
     user means are the bullets added by that diff — not older `Awaiting full text` entries. Copy
     the ranked bullets verbatim, check for duplicates across sections (an item can appear in both
     `Ranked` and `Awaiting full text`), and when an item is ingested delete its bullet and reduce
     the ranked count in the header. If the same item appears in both `Ranked` and `Awaiting full text` and
     is ingested, delete both bullets and decrement both header totals; if its full text stays
     unobtainable, move it to `Awaiting full text` and reduce the ranked count instead of leaving it in
     both places.
   - `## Backlog cleared — <date>` and resolved-note prose are history, not live entries.
   - The truncated-source section and the "awaiting a full text before practice and limitations"
     section list pages already on-site that need enrichment, not new article candidates. Exclude
     them from the new-article count and say so in the report.
2. **Index every `content/en/articles/*.md`**: harvest DOIs with `10\.\d{4,9}/[^\s"')]+` from the **whole page**,
   not just frontmatter — the bottom-of-page citation block is where the DOI usually lives — plus the
   frontmatter `title` and `source_url`.
3. **Match in order**: normalized DOI (lowercase, strip a trailing `.`), exact `source_url`, then
   title similarity ≥ 0.75 with `difflib.SequenceMatcher`. Ingested titles are rewritten, so
   exact-title matching misses real duplicates; a DOI-less backlog entry is findable only this way.
4. **Never accept a word-overlap hit as a duplicate.** Generic academic vocabulary (education,
   generative, students, teachers) makes most of the corpus a candidate for any title. A multi-word
   overlap is a hint to inspect, not evidence; DOI and source URL are authoritative.
5. **Check the file against itself.** The same paper can appear in both the new-articles list and the
   truncated-PDF list. Remove whichever entry misrepresents the state and leave the paper in the
   section matching its real gap: a raw body at ~50,000 chars is cap-truncated, so it belongs in the
   truncated list even when the page itself is well developed.
6. **Confirm a hit is a real page**: the file exists in `content/en/articles/` with a real body, and its
   `raw/papers/` source is present at the expected size. `raw/` is gitignored but exists locally —
   check the filesystem, not git.
7. **Recompute counts from the lists and fix the header numbers.** Stated totals drift independently
   of the entries (a section announces "62 pages" while holding 54). Count with a regex over the
   file; never trust prose totals.
8. **Verify after editing**: re-run the overlap check and require zero hits, assert the number of
   removed lines equals the number of duplicates found, then commit locally with a neutral message.
   When an entry is ingested from a `Ranked for a later run` section, delete its bullet and reduce
   the ranked count in the header; when an entry is genuinely duplicate, remove it from the live list
   and update both the section and the header count. A dated ranked section also usually has an
   intro sentence repeating the original candidate total ("All N new candidates are queued here");
   decrementing only the header leaves that sentence false. Rewrite the intro to the remaining count
   or to "N were queued; M remain" in the same edit, and grep both the header and the section prose
   for the number.

`dist/` is a stale build: absence there proves nothing and presence there does not prove a page is
live. `content/en/articles/*.md` is the source of truth; use `dist/` only as a weak second signal.

**Resolved entries leave the file; do not keep them as a record.** The maintainer asked twice
(2026-10-04) to strip already-ingested entries, first the ones contradicting the header counts and
then the `INGESTED` harvest records that had been retained for their harvest-slug → final-slug
mapping. The file's own scope line settles it — it "lists work in progress only … no outcome is
recorded" — and git history preserves the mapping for anyone who needs it. Removing them wholesale is
the expected end state, so do not argue for keeping the mapping: delete the entries, the journal
sub-headings they leave empty, any now-false intro paragraph, and the note that explained why they
were kept.

## Marking an item rejected

When the maintainer says an awaiting-full-text item is not open access, remove its bullet and its indented
venue line from `AIED-BACKLOG.md` and reduce the header's `N articles awaiting a full text` count. If a ranked
bullet is already recorded as rejected in `rejected-sources.yaml`, delete that stale bullet too and reduce the
ranked count rather than drafting it. Recompute the totals from the actual bullet lines.

Rejection is recorded in both local-only files, not in the tracked backlog: `AIED-REJECTED.md` carries the
narrative entry, and `rejected-sources.yaml` carries the machine ledger with `disposition: rejected`,
`rejected_on`, and a reason. Both are gitignored, so they do not appear in `git status`; update
`last_updated` in the YAML. An item may already be listed in `AIED-REJECTED.md` from an earlier scan: add only
the missing record, and note that the item was removed from `AIED-BACKLOG.md`. Commit the backlog edit alone;
there is nothing to stage for the two rejected records.

## Checking accessibility before promising an ingest

When the maintainer asks which ranked items can actually be ingested, probe every candidate before answering:
query `https://api.openalex.org/works/https://doi.org/<DOI>` for `open_access.oa_status`,
`best_oa_location.pdf_url` and every `locations[]`, then test the candidate download for `%PDF-` (or use a
working HTML full-text extract). Do not treat `oa_status: green` as proof: a green record can point at a
metadata-only repository, a publisher PDF can still return 403, and an OpenAlex `green` handle can have no
attached file. For the publisher-specific fetches and repository API probe, load the `paper-batch-ingestion` skill and read its publisher-PDF-endpoints reference.

Ingest every in-scope item whose full text you actually retrieved, remove those bullets, and update both
header counts from the remaining `- [` lines. Keep items whose full text stays unobtainable (403, 503,
abstract-only, metadata-only repository) in the backlog and report their DOI links. Screen the abstract
before fetching: backlog membership is not a topic judgment; leave out parent-control or LLM-evaluation
papers with no learning setting rather than drafting them as education articles.

## Two parser traps that silently under- or over-count

- **A `###` subsection inherits the class of the `##` above it.** Classifying every heading afresh
  clears the class at each `###`, which drops every entry beneath it — the first run of
  `backlog_overlap_check.py` saw 10 pending entries in a 35-entry harvest because of exactly this.
  Set the class on level ≤2 headings only.
- **Only top-level bullets are entries.** The truncated-source and "no confident match" sections
  put each URL, and the line "no source URL recorded on the page", on an indented sub-bullet under
  the entry. Matching `^\s*[-*]` makes each of those a phantom entry and inflates the section by
  roughly a third. Match `^[-*]` and treat an indented bullet as the entry's URL.
- **Count the class that means what you are counting.** The header's "N truncated source texts"
  covers the truncated section alone; folding the "awaiting a full text" and record-keeping
  subsections into it produces a number that matches nothing.
- **Recognize the live queue headings by prefix.** `backlog_overlap_check.py` classifies a section
  only when its heading contains a `PENDING` or `PRESENT` substring. `Ranked for a later run` and
  `Awaiting full text` must stay in `PENDING`; if a new live queue heading is introduced, extend
  that list before trusting the parsed counts, or its entries silently disappear from both sides
  of the report.

## External aggregator scans

When the request is "scan this site for open-access articles from the last year that are not
already ingested", treat it as discovery, not as an audit. Follow
`references/external-aggregator-scans.md`: enumerate the aggregator's own sorted listing, resolve
DOI and actual publication date through OpenAlex, dedupe against whole-page DOIs, normalized titles,
`AIED-BACKLOG.md`, and `AIED-REJECTED.md`. When the maintainer asks to add the missing candidates,
append every in-scope open-access candidate to the backlog; do not cap the number of backlog
entries. If a first ingestion batch is requested, ingest those items and remove their backlog
bullets; keep inaccessible items and send their links. Send the complete candidate list as a
separate Markdown or CSV file as well.

## Report shape

List each removal as **slug + DOI + title**, grouped by journal section, then say what the section
holds now. Distinguish "regex/grep confirms absent" (a real gap) from "nothing found because the
search was weak". Mention unrequested fixes made along the way (count corrections, dedupe) so the
user can push back.

**Never push** — commit locally only; pushing needs explicit per-occurrence approval.

## Support files

- `scripts/backlog_overlap_check.py` — parses the backlog, indexes `content/en/articles/`, prints per-entry
  hits plus parsed-vs-stated counts. Run it before and after editing the file.
- `references/external-aggregator-scans.md` — recipe for scanning an external research aggregator, adding every missing OA candidate to the backlog, and optionally ingesting a first batch.
