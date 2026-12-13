---
name: source-credibility-gate
description: "Use when a source DOI or venue may be invalid."
category: research
---

# Gate a delivered source before ingesting it

Metadata verification asks what the publication record says. This gate asks whether there is a
credible record at all. A PDF can carry a title, authors, journal name and DOI and still be
uncitable; the fact that it arrived in chat is not evidence that it is scholarship.

Use before creating an article page, and before telling the user a paper has been ingested.

## Check the DOI, not just its presence

```bash
curl -L -s -o /dev/null -w '%{http_code}\n' https://doi.org/<doi>
curl -s 'https://api.crossref.org/works?query.bibliographic=<title>&rows=5'
curl -s 'https://api.openalex.org/works?search=<title>&per-page=5'
```

- A 404, a `DOI Prefix ... Not Found` page, or a DOI that appears identically on every article in
  the issue is a placeholder. Never put it in `source_url`, the raw header, or the citation.
- Crossref or OpenAlex absence is not proof by itself, but it removes the independent record that
  would let a reader verify the paper. Combine it with the venue checks below before deciding.
- A valid preprint DOI (Research Square, SSRN, Zenodo, arXiv) is citable as a preprint. Ingest it,
  but call the venue a preprint and state in the page and the report that peer review is incomplete.

## Disqualifying venue markers

Treat these as reasons to stop, especially when several occur together:

- No ISSN, a first volume with no publication history, or a journal site with only a few named
  editors and no relevant expertise.
- Advertised two-day first decisions, “beginner-friendly” review, or a submission address that is a
  personal mailbox rather than an editorial system.
- A stated scope that does not cover the paper (for example a sustainability journal publishing an
  AI-in-education bibliometric study).
- A DOI pattern shared across the whole issue rather than assigned per article.

Do not label the venue “predatory” as a fact. Report the specific failed checks and let them speak.

## What to do when the gate fails

- Create no page, cite nothing, and commit nothing. Say plainly that the source was not ingested.
- Report the checks that failed: DOI resolution, Crossref/OpenAlex record, ISSN/venue markers, and
  scope. Keep the evidence short and concrete.
- Offer to keep it as an unverified manuscript in the private backlog if the user wants the file
  retained. Do not create a public page that implies peer review.
- If the user later supplies a credible publication record, run this gate again from the top; do not
  upgrade the page on the strength of a corrected citation alone.

## Boundary with metadata verification

`source-metadata-verification` handles a source with no printed DOI or venue and tells you how to
record an honest manuscript. This skill handles the opposite failure: a printed record that is
invalid or comes from a venue that does not clear the bar. When both apply, this gate decides whether
a page exists at all; metadata verification decides how to describe it once it does.
