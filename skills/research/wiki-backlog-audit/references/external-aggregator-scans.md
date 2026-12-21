# Scanning an external aggregator for missing open-access articles

Use when the maintainer points at an external aggregator (for example a research-summary site or newsletter) and asks which recent open-access articles are missing from the corpus. This is discovery and backlog seeding, not a backlog audit.

## 1. Enumerate the aggregator's own listing

- Follow its sorted topic listing or sitemap, not a search engine. Meet2Learn's `/topics?page=N` pages hold 30 cards each in newest-first order; parse the card title, URL, displayed date, and method/topic, and stop once the page's newest date is older than the cutoff.
- Fetch each article page once and read its `About the article` facts block (`#article-source`): original `Title`, `Authors`, `Journal`, `Published`, and `Article URL`. Take the original title and DOI from there; the page headline is a rewritten summary title and is not dedupe-safe.
- Save the metadata to JSON before filtering. A concurrent fetch (about six workers with a small delay) handles a few thousand pages; retry transient failures instead of dropping cards.

## 2. Resolve OA and real publication dates

- The aggregator's displayed `Published` date is often the journal issue date (frequently January 1). Use OpenAlex `publication_date` for the rolling cutoff and OpenAlex `open_access.is_oa` for access; the aggregator itself may have no OA badge.
- Batch DOI lookups 25 at a time: `https://api.openalex.org/works?filter=doi:doi1|doi2...&per-page=50&select=id,doi,title,publication_year,publication_date,open_access,best_oa_location,primary_location,is_retracted`.
- Keep `is_retracted` false, require `publication_date` in the window, and require `open_access.is_oa` true. Keep `oa_status` and `best_oa_location`/`oa_url` for the report.

## 3. Dedupe in layers

1. Build a DOI index from the **whole text** of every `content/en/articles/*.md`; match the candidate DOI first.
2. Normalize titles and flag high token-overlap matches for inspection; an overlap is a hit to inspect, not proof. Remove confirmed title matches.
3. Check `AIED-BACKLOG.md` and `AIED-REJECTED.md` for the DOI and title; exclude both.
4. Report the funnel explicitly: aggregator cards in the window -> OpenAlex-matched recent works -> open access -> already in corpus -> title matches -> already in backlog -> new candidates.

## 4. Backlog every candidate; ingest a first batch if asked

- When the maintainer asks to add missing open-access candidates to the backlog, add **every** in-scope candidate that survives dedupe. Do not select only a fixed number of items. The backlog has no cap on the number of entries.
- Put the full candidate set in one `## Ranked for a later run — <date> (<aggregator> scan)` section in the existing `- [Title](doi-url) — DOI: ...` format. Update `**Last updated:**` and the ranked count in the total line; never edit the unrelated truncated/awaiting totals.
- If the maintainer also asks to start ingesting, select a first set (for example N=10) that the request authorizes, prefer full-text-accessible candidates, download each PDF, and draft the pages. After each page lands, remove its bullet from `AIED-BACKLOG.md` and reduce the ranked count by the number ingested.
- Keep any candidate whose full text cannot be retrieved in the backlog and send the maintainer its original link; do not create an abstract-only page.
- Write the complete candidate list to a scratch Markdown or CSV with title, journal, actual date, DOI link, and aggregator-summary link. Send that file and state the funnel counts in the message.
- `backlog_overlap_check.py` classifies only its legacy pending section names; a new `Ranked for a later run` section is not parsed as pending. Verify selected DOIs are absent from `content/en/articles`, the existing backlog, and `AIED-REJECTED.md` yourself before committing.

## 5. Commit boundaries

Commit `AIED-BACKLOG.md` alone for a backlog-only change; keep the full candidate file in scratch. For an ingest followed by backlog cleanup, commit the article pages, their source archives, backlog update, and any scan-policy changes in logical batches, and do not include unrelated skill or working-tree edits.
