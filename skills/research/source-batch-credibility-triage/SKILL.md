---
name: source-batch-credibility-triage
description: "Use when a batch of PDFs has mixed venue credibility."
category: research
---

# Triage a mixed-credibility source batch

A batch delivered in one message rarely has one evidential status. One input can carry a fake DOI,
another a valid DOI in a new rapid-review journal, and a third a legitimate preprint. Decide each
source's disposition before drafting any page, and report the dispositions as one batch so the user
can see what was accepted, downgraded, and rejected.

Per-source DOI and venue checks live in `source-credibility-gate`; manuscript handling with no
publication record lives in `source-metadata-verification`. This skill is the batch-level decision
layer that uses both.

## Procedure

1. **Read each PDF's own first page.** Use `pdfinfo` and page 1 text for title, authors, venue, DOI,
   and article type. Do not infer identity from the filename or the message order.
2. **Resolve every DOI before extraction.** Run `curl -L -s -o /dev/null -w '%{http_code}'` against
   `https://doi.org/<doi>`, then check Crossref and OpenAlex. A 404 or a shared placeholder DOI is a
   rejection, even when the journal site serves the PDF.
3. **Dedupe by `source_url`.** A title or DOI appearing only in a reference list is a citation, not
   an ingestion. Search `content/en` for `source_url:.*<doi>` before drafting.
4. **Assign one disposition per source.** Use the table below, and keep the reason concrete enough
   that the final report can name the failed or weak check.
5. **Draft accepted pages in batch, then weave.** Rejected sources get no page, no raw archive, and
   no commit.

## Dispositions

| Finding | Disposition |
|---|---|
| DOI 404, placeholder prefix, shared DOI across an issue, or no independent record plus disqualifying venue markers | **Reject.** Create nothing; report the failed checks. Offer a private backlog entry if the user wants the file retained. |
| Valid DOI, credible venue or recognized preprint server | **Ingest.** Call a preprint a preprint and state that peer review is incomplete. |
| Valid DOI and ISSN, but a new or thin venue: first volume, very short review cycle, broad scope, small editorial board | **Ingest only if relevant, at low confidence.** Label a no-data paper conceptual and do not let it carry an empirical or practice claim. |
| No DOI, but a credible manuscript record | **Archive as manuscript.** Use `source-metadata-verification`; omit `source_url` and leave the citation unlinked. |

## Pitfalls

- **A resolving DOI is a citation check, not a quality endorsement.** A registered DOI and ISSN can
  coexist with a two-day review and a three-person board. Downgrade the page's `confidence`; do not
  describe the venue as predatory as a fact.
- **A journal site serving the PDF does not validate the DOI.** Resolve the DOI itself; a journal can
  host a file while the printed identifier is a placeholder.
- **Do not reject a whole batch because one input fails.** The valid arXiv or preprint record is
  independently citable; report the mixed outcome rather than dropping the batch.
- **Do not let a conceptual paper inherit the confidence of its journal.** No data means the page
  describes a framework or proposition set; keep coefficients, causal language, and practice claims
  out of the findings.

## Related

`source-credibility-gate`, `source-metadata-verification`, `incoming-batch-dedupe`,
`paper-batch-ingestion`.
