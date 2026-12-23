---
name: chat-delivered-source-intake
description: "Use when sources arrive as chat attachments."
category: research
---

# Intake of chat-delivered sources

Covers the step before any page is written: deciding which attachments are new, which are re-sends, and what
metadata each one actually carries. The writing procedure lives in `paper-batch-ingestion` and the dispatch
mechanics in `wiki-ingest-orchestration`; both are user-owned and read-only to this agent, so the intake rules
that cost real time are kept here.

## Enumerate arrivals by set difference, never by timestamp

```bash
ls -1t <DOCUMENT_CACHE>/native-inputs/*/*.pdf | head -40
```

- **The intake directory is cumulative, so the batch is the paths in the message, not the directory.**
  `native-inputs/` keeps every upload from every earlier session — an eight-PDF message sat in a tree holding
  thirty-five PDFs. Take the absolute paths the delivery turn names and resolve each by its `doc_<id>_`
  prefix (`glob('*/doc_<id>_*.pdf')`); globbing `native-inputs/*/*.pdf` as "the batch" ingests two dozen
  papers the user never mentioned and turns a bounded job into an open-ended one. Print the count and compare
  it to the number the user sent before doing anything else.
- **An mtime cutoff answers the wrong question and looks authoritative while doing it.** `find -newermt
  '<batch start>'` returned `0 new` for a batch of 22 PDFs saved at 07:59 against an 08:00 threshold, and the
  same predicate returned `0 new` for a batch that had genuinely arrived minutes earlier. List the newest files
  and diff that set against what is already archived (`pdf-sources/*.pdf`, the batch manifest) instead.
- **A message may announce a batch before its files exist, and files may exist before any message arrives.**
  Re-scan the cache at the start of the work rather than at the moment the user typed; a claimed count with no
  files is "not landed yet", not "missing".

## A re-send is byte-identical

- The pipeline names each stored file `doc_<content-id>_<display name>.pdf`, keeps the `doc_<id>_` prefix
  across re-uploads, and puts each upload in a fresh parent directory. The display name changes on re-send
  (`Final+Manuscript(1).pdf` arrives again as `Final_Manuscript_1_.pdf`), which is what makes a duplicate
  look new.
- Match on `sha256sum` against `pdf-sources/*.pdf`; treat the `doc_<id>_` prefix as the fast index to the
  same content. Report re-sends as re-sends with the count they represent (`0 new pages`), because the user is
  counting inputs and a silent dedupe reads as a dropped batch.
- Three deliveries of the same folder in a row is a normal pattern; check before drafting, not after, so no
  child is dispatched twice for one paper.

## Metadata comes from the article, not the envelope

- **The repository cover sheet is not the venue.** A Digital-Commons-style deposit opens with
  `Librarian Publications & Presentations   <University Library>` and a selected-works banner. The printed
  article header two pages in reads `JOURNAL, Vol. N, No. M, YEAR, pp. X-Y`, and that is `venue:`. Filing the
  cover string understated two published journal articles as unpublished deposits.
- **A manuscript that prints no journal name at the top still names it in its own citation block.**
  Review-formatted PDFs carry only `Editors: / Section: / Received: / Published:` in a side column; grep the
  first pages for `Citation` and read `Author, A. (2025). Title. *Journal Name*, Advanced Online Publication.`
  A DOI prefix identifies the publisher family (`10.3828/` = Liverpool University Press) and the running footer
  names the title (`Developing Academic Practice, April 2026`).
- **Prefer the citation block's year over the side column's `Published:` date** when they disagree, and treat
  `Published: XXX 3, 2026` as a placeholder the publisher never filled: record the acceptance date and say in
  the report that the printed date is a placeholder. No DOI printed means no `source_url:` and an unlinked
  `## Citation` — never construct one from the prefix.

## A list PDF is a triage list, not a batch

When the upload is a list of candidate articles (title, authors, venue, date, DOI or link), extract
the bullets and treat every item as unverified. `pdftotext` wraps long DOIs across lines; strip
internal whitespace from each parsed DOI before lookup. First search each DOI in both
`content/en/articles` and `raw/papers`; for items without a DOI, search a distinctive title phrase.
Report the already-in-KB count and the new count before drafting, and ingest only the new rows.

Test each new row for full text before promising ingestion. Direct publisher PDF URLs can return HTTP
200 with an HTML challenge page; read the content type and magic bytes, not just the status. On
Springer, open the article page in the browser and fetch the page's `citation_pdf_url` with
credentials. When a publisher URL times out or returns an HTML challenge, check whether the article
is genuinely open access through OpenAlex (`api.openalex.org/works/https://doi.org/<doi>`) and take a
repository PDF from `locations[].pdf_url` or `best_oa_location`; an exact-title search can also
surface a Semantic Scholar or institutional-repository copy. A repository PDF is a valid source for
the raw archive. For an open-access Taylor & Francis article whose PDF link returns 403, the `full`
page and its `.hlFld-Fulltext` body are still readable: print the page to PDF with CDP
`Page.printToPDF` and save that as the source. Save the PDF under `pdf-sources/`, extract with
`pdftotext -layout`, and tell the drafting child that the raw text contains website chrome around
the article body. Report links only for rows whose full text cannot be obtained; do not ask the user
to run the download. If the list is a backlog scan rather than a user-supplied set, replace an
unobtainable row with the next accessible ranked row instead of holding the batch, leave the skipped
entry queued, and add its DOI to the selection script's blocked set.

## A chat upload is not a backlog item

- After identifying a new upload and extracting its raw text, create its `raw/papers/<slug>.md` and spec, but keep it out of `remove_backlog_wave.py`: it has no backlog row to delete, and running the backlog remover for it would silently count the wrong batch.
- If the upload arrives while a backlog batch is in flight, stage it as its own slug and install it separately, then commit it as its own change. The upload is an extra source, not an eleventh member of the backlog batch; mixing the commits makes the backlog counters and the report disagree. If the local installer slices a batch manifest, append the upload entry and install only the later slice, then restore the manifest or keep the upload commit distinct.
- Run the same article gates and declared-link audit on the upload, and weave it only if it meets the significance test. Report it separately from the backlog batch that was in flight.

## Hand each child verbatim metadata

- Title, authors, venue and year go into the task text byte-for-byte as the PDF prints them; a child treats
  the brief as ground truth, so a venue typed from the repository wrapper becomes a wrong page that passes
  every gate.
- Say explicitly whether a DOI exists. "No DOI printed" is an instruction (omit `source_url`, unlink the
  citation); its absence is read as an oversight the child invents a value to fill.
- Tell the child the methods section decides empirical-versus-conceptual, and to report the call. A brief that
  guessed "conceptual" for a paper with fifteen interviews was wrong; the child that read the method filed it
  correctly.
