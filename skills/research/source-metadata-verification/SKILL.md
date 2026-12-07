---
name: source-metadata-verification
description: "Use when a source PDF or DOCX lacks venue or DOI."
category: research
---

# Verifying source metadata before an ingest

A manuscript can print a title and authors and still hide the journal, year, and DOI. The ingest is
easy to finish and hard to correct later: a page labeled `Manuscript` with a generic university URL
passes local gates, then ships a citation that misrepresents a published article. Settle the
publication record before drafting.

## Steps

1. **Read the document's own front matter first.** `pdfinfo` for pages and metadata; `pdftotext` page 1
   for the title, byline, journal line, and any `Citation` block. For DOCX, `pandoc <file> -t markdown`
   exposes the title and abstract without conversion to PDF.
2. **Search the exact title before calling it unpublished.** Use the quoted title and an author name,
   then check the author's ORCID or a Crossref/publisher page. A paper PDF without a running journal
   header is often a published article's accepted manuscript.
3. **Record the DOI and venue from the publication record.** If a DOI exists, put it in
   `source_url`, the raw header, and the citation. If the record gives a volume, issue, and page range,
   use them; do not stop at a repository cover sheet or an institutional homepage.
4. **If no publication record exists, keep the honest form.** Use `Manuscript, <institution>` as the
   venue, omit `source_url`, and leave the citation title unlinked. Never substitute the institution's
   homepage for a paper URL; it looks like provenance while resolving to the wrong document.
5. **Check for an existing page before creating one.** Search the DOI in `## Citation` and the exact
   title in `content/en/articles`. If the page exists, archive the delivered PDF/DOCX and verify the
   live page; do not rewrite a complete page merely because the file arrived in a different format.

## DOCX intake

DOCX is a first-class delivery. Do not ask the user to convert it to PDF; conversion is lossy for
headings and tables. Extract with `pandoc -t markdown --wrap=none`, keep the source as
`pdf-sources/<slug>.docx` and the extraction as `pdf-sources/<slug>.docx.txt`, and put the same text
under `raw/papers/<slug>.md` with the usual header. Markdown preserves headings and tables that
`-t plain` drops.

## Pitfalls

- **A repository cover sheet is not the venue.** A deposit banner naming a university library can sit
  above a published journal article; the article header later in the PDF is the authority.
- **A missing DOI in the PDF is not proof there is no DOI.** Search the title and author before
  labeling the work a manuscript.
- **Do not invent a citation URL to satisfy the link requirement.** A generic institutional page is
  worse than an unlinked citation because it implies the document is at that URL.
- **A page that already exists but has no PDF archive is still a duplicate.** Archive the PDF for
  provenance and compare the page to the source; report the existing slug rather than creating a
  second page.

## Related

Full batch procedure: `paper-batch-ingestion`. PDF dedupe and title extraction:
`pdf-source-identification`. Chat attachment handling: `chat-delivered-source-intake`.
