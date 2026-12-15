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

## Hand each child verbatim metadata

- Title, authors, venue and year go into the task text byte-for-byte as the PDF prints them; a child treats
  the brief as ground truth, so a venue typed from the repository wrapper becomes a wrong page that passes
  every gate.
- Say explicitly whether a DOI exists. "No DOI printed" is an instruction (omit `source_url`, unlink the
  citation); its absence is read as an oversight the child invents a value to fill.
- Tell the child the methods section decides empirical-versus-conceptual, and to report the call. A brief that
  guessed "conceptual" for a paper with fifteen interviews was wrong; the child that read the method filed it
  correctly.
