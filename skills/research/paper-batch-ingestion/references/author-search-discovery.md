# Author-search and hybrid discovery batches

Use when a request includes a same-author sweep or asks for related papers alongside supplied PDFs.

## ORCID works sweep

For an author with an ORCID, fetch the public works list:

```bash
curl -sL -H 'Accept: application/json' \
  'https://pub.orcid.org/v3.0/<orcid>/works' -o orcid.json
```

Parse each `group[0].work-summary[0]`: `title.title.value`, `publication-date.year.value`,
`type`, `journal-title.value`, and DOIs from `external-ids.external-id` where
`external-id-type == 'doi'`. Filter to the requested year window, then screen by topic.

ORCID is a strong starting list, not an exhaustive one. Items can be missing from ORCID
(especially conference papers) and workspace profiles (DBLP, university experts pages) can
lag. Cross-check with a title/author web search before reporting the sweep complete.

## Hybrid request: supplied PDFs plus discovery

When the user supplies N PDFs and also asks you to find related papers:

1. Ingest every supplied PDF; the scan cap does not trim a user-supplied batch. This includes a directly supplied editorial or no-data proposal: classify an editorial as `commentary` / `position paper` and an early-stage proposal as `framework` with the italic no-data notice, then report what it is. Do not drop it because a discovery list would apply a research-only bar; that bar governs candidates you found, not files the user handed you.
2. Add a bounded discovery set (roughly 3–5 papers). Keep the total run near the six-page
   discovery cap rather than letting a same-topic search turn into a second corpus.
3. Prefer candidates that add evidence to the supplied papers' question; skip same-author
   work that has no AI or education connection, and say in the report that it was screened
   out rather than silently dropping it.
4. For every candidate, record DOI, venue, author list, open-access status and whether the
   full text is actually readable. A paywalled preview is not a full-text source: put it in
   the backlog or leave it as a candidate instead of drafting from the abstract.

## Metadata lookup

- `https://api.crossref.org/works/<doi>` settles title, authors, container, volume, issue,
  article number and dates. Crossref rate-limits bursts with HTTP 429: sleep 1–2 seconds
  between requests, and when the DOI belongs to a preprint repository use that repository's
  own API/landing page for the preprint date and citation form.
- If `doi.org` or the publisher PDF returns HTML or 403, the DOI is not dead; read the
  landing page and `web_extract` full text. For grounding, build `raw/papers/<slug>.md` from
  the saved extraction, keep its provenance copy under `raw/prefetch/`, and do not leave a
   0-byte or HTML file named `pdf-sources/<slug>.pdf`.
