# Publisher PDF endpoints and full-text checks

Use this when a backlog or search shortlist supplies DOIs and the landing page is not enough to decide whether a full text exists.

## Retrieve the PDF directly

- **Frontiers.** The PDF endpoint is `https://www.frontiersin.org/journals/<journal-slug>/articles/<doi>/pdf`. Pick the journal slug from Crossref's `container-title`: `education` for *Frontiers in Education*, `artificial-intelligence` for *Frontiers in Artificial Intelligence*. The response is `application/pdf`; a landing-page retry is unnecessary.
- **MDPI.** The article page is HTML, but `https://www.mdpi.com/<issn>/<volume>/<issue>/<article-number>/pdf` returns the PDF. Example shape: `2073-431X/15/10/724/pdf` for *Computers* 15(10), article 724. Check the Crossref record for the article number before constructing it. OpenAlex may return the DOI landing page here rather than this endpoint; if the response lacks `%PDF-`, build the direct URL from Crossref's volume, issue, and article number.
- **Online Learning (OLJ).** Use the `olj.onlinelearningconsortium.org/index.php/olj/article/download/<article-id>/<galley-id>` URL returned by OpenAlex, then verify `%PDF-`. The DOI can say `v30i3` while Crossref reports the issue as `S1` and a page range; cite Crossref's issue and pages.
- **Springer and SpringerOpen.** `https://link.springer.com/article/<doi>` and its PDF routes return a
  roughly 3 KB HTML shell to `curl`, even for open-access articles; that is a bot check, not a paywall.
  Recover the PDF in the browser: load `https://link.springer.com/article/<doi>`, then fetch
  `/content/pdf/<doi>.pdf` with `credentials:'include'`. For an early-access article the plain endpoint
  can return 404 while `meta[name="citation_pdf_url"]` and the Download PDF link point at
  `/content/pdf/<doi>_reference.pdf`; fetch that exact meta URL. A page-context fetch that returns
  `204` with zero bytes, while the article page contains `Access this article` or `Buy article`, is a
  paywall rather than a retryable download: leave the entry in the backlog, use the next accessible
  ranked item, and do not write a `pdf-sources/` file. Archive only after the response is
  200, >100 KB and starts `%PDF-`. See `browser-mediated-download` for the page-context fetch recipe.
- **SAGE.** `journals.sagepub.com/doi/pdf/<doi>` can return 403 HTML to `curl`; check the response
  content type and magic bytes, and if the browser cannot load the article either, treat the entry as
  paywalled/blocked and keep it in the backlog rather than saving the HTML as a PDF.
  Do not try to draft from the landing page: an early-access landing page can show only the abstract
  even though its PDF is complete.
- **Taylor & Francis.** A scripted `curl` can return 403 while the article is readable through a browser-era extractor. Use `web_extract` for a text copy when the user wants the item; archive the real PDF only if one is actually served, and otherwise mark the raw source's provenance accordingly.

- **OpenAlex resolves many OA PDF candidate URLs in one request.** For a shortlist spanning open-access
  journals, GET `https://api.openalex.org/works/https://doi.org/<DOI>` and read
  `best_oa_location.pdf_url` (fallback `open_access.oa_url`). This supplies candidate URLs for Open Praxis,
  RPTEL and AJET without scraping each landing page, but the response still needs the `%PDF-` check: RPTEL's
  `rptel.apsce.net/index.php/RPTEL/article/download/...` URLs return real PDFs, while AJET's
  `article/download/...` URLs can return roughly 7 KB of HTML and Springer links the 3 KB shell. Treat any
  non-PDF body as blocked full text, not a link to retry indefinitely. For a shortlist spanning several
  publishers, expect to use the browser page-context route for Springer and AJET; OpenAlex supplies the
  candidate landing and PDF URLs but does not bypass a bot check.

- **AJET's direct download URL is in Crossref, and a blocked PDF can still yield usable text through `web_extract`.** Read `link[].URL` from the Crossref record (`.../article/download/<id>/<galley>`). A proof-of-work or bot check can return a sub-10 KB HTML page to `curl`; do not save it as a PDF. If the browser route cannot solve the challenge, call `web_extract` on the direct download URL: it can return the complete article text and save it under `<AGENT>/cache/web/`, which you can land as `raw/papers/<slug>.md` with provenance. Take volume/issue/pages from Crossref or the landing page's "How to Cite" when Crossref omits them, and prefer the registered DOI over a DOI misprinted in the PDF footer.

- **RPTEL's printed volume year can be ahead of its publication year.** Its PDF running header and DOI may
  say `2027` while Crossref's online date and existing wiki pages use `2026`. Take `published` and the
  citation year from Crossref's online publication record, the volume from Crossref, and keep the
  zero-padded article/page number Crossref reports (`page: "034"`), not the volume-header string.

## Verify before archiving

A 200 status is not enough. Confirm both `content-type: application/pdf` and the `%PDF` magic bytes; write only a real PDF to `pdf-sources/<slug>.pdf`. A landing page or bot-check response has no `%PDF` header and must not be archived as a PDF.

When a publisher page is the only full-text source, keep the extracted text as the raw source and record the HTML provenance; do not create a partial `pdf-sources` file that makes number grounding read an empty extraction.
