# Publisher PDF endpoints and full-text checks

Use this when a backlog or search shortlist supplies DOIs and the landing page is not enough to decide whether a full text exists.

## Retrieve the PDF directly

- **Indexing records are not full-text pages.** A list or reference link to `ideas.repec.org` or a repository index can serve only an abstract and a publisher link. Search the exact title for the journal's own PDF: the publisher-hosted file is often the first result and downloads directly. Do not treat an index link with no `pdf_url` as proof that the article is inaccessible.
- **An unregistered DOI is a dead citation.** A journal page or PDF can print a DOI that `https://doi.org/<doi>` answers with 404. Verify every printed DOI; when it 404s but the article page or PDF URL works, omit `doi:` and cite the working URL instead of shipping a dead DOI.
- **Frontiers.** The reliable direct endpoint is `https://www.frontiersin.org/articles/<doi>/pdf`, using the DOI verbatim (for example `10.3389/feduc.2026.1767132` or `10.3389/frai.2026.1727544`). The DOI prefix already carries the journal code (`feduc`, `frai`); do not rebuild the URL from a shortened code such as `educ`, and do not append `/full/pdf`, which returns 404. Keep the DOI's own year too: a 2025 DOI under a 2026 path returns a JSON 404 body whose message is `Article with doi ... not found`, not a missing article. The response is `application/pdf`; a landing-page retry is unnecessary. The `journals/<journal-slug>/articles/<doi>/pdf` form also exists, but the DOI-based URL avoids guessing the slug.
- **MDPI.** The article page is HTML, but `https://www.mdpi.com/<issn>/<volume>/<issue>/<article-number>/pdf` returns the PDF. Example shape: `2073-431X/15/10/724/pdf` for *Computers* 15(10), article 724. Check the Crossref record for the article number before constructing it. OpenAlex may return the DOI landing page here rather than this endpoint; if the response lacks `%PDF-`, build the direct URL from Crossref's volume, issue, and article number. **Take the issue year printed in the PDF running head for `published` and the Citation, not the online-first date alone:** Education Sciences 17(1) articles posted in December 2026 print `Educ. Sci. 2027, 17, 10` and are cited as 2027; correct the spec and page together, while a slug may keep the online year.
- **Online Learning (OLJ).** Use the `olj.onlinelearningconsortium.org/index.php/olj/article/download/<article-id>/<galley-id>` URL returned by OpenAlex, then verify `%PDF-`. The DOI can say `v30i3` while Crossref reports the issue as `S1` and a page range; cite Crossref's issue and pages.
- **OSF Preprints.** The public `https://osf.io/download/<preprint-id>/` route can return a 4 KB HTML page instead of the PDF. Resolve the actual file through the API: GET `https://api.osf.io/v2/preprints/<preprint-id>/`, read `data.relationships.primary_file.links.related.href` (for example `.../files/<file-id>/`), then GET that file endpoint and use its `links.download` (`https://osf.io/download/<file-id>/`). Verify `%PDF-`; the preprint ID is the last path segment of the `10.35542/osf.io/<id>` DOI. The API also supplies authors and publication date when Crossref has no `container-title`. Inspect OpenAlex `locations` for a published-version PDF as well, but cite the version DOI you actually ingested rather than silently swapping in the published article's DOI.
- **Research Square preprints.** OpenAlex can return `https://www.researchsquare.com/article/rs-.../latest.pdf` as the `pdf_url` for a journal DOI. That file is the preprint, not the published version. Read its title page: if it carries a Research Square banner and a `10.21203/rs.3.rs-...` DOI while the bibliographic record gives a journal DOI, keep the version boundary explicit. Cite the version actually read, or record the preprint provenance in Limitations and the report instead of silently attaching the journal DOI to a preprint body.
- **Journal of University Teaching and Learning Practice (JUTLP).** OpenAlex `pdf_url` can point at a deleted or stale OJS galley (`article/download/<id>/<galley>` returns 404). Load the article landing page, follow its PDF link (`article/view/<id>/<galley>`), and read the actual download anchor from that viewer page; newer OJS uses a three-part route (`article/download/<id>/<galley>/<file-id>`), which returns the PDF even when the two-part route 404s. Fetch that exact anchor in the page context and verify `%PDF-`.
- **Springer and SpringerOpen.** `https://link.springer.com/article/<doi>` and its PDF routes return a
  roughly 3 KB HTML shell to `curl`, even for open-access articles; that is a bot check, not a paywall.
  Recover the PDF in the browser: load `https://link.springer.com/article/<doi>`, then fetch
  `/content/pdf/<doi>.pdf` with `credentials:'include'`. For an early-access article the plain endpoint
  can return 404 while `meta[name="citation_pdf_url"]` and the Download PDF link point at
  `/content/pdf/<doi>_reference.pdf`; fetch that exact meta URL. BMC Medical Education articles served
  from `link.springer.com/article/<doi>` follow this pattern too: the plain `/content/pdf/<doi>.pdf`
  returns 404 while the page's Download PDF link points at `_reference.pdf`, which returns the article PDF. If both PDF routes still return the HTML shell, call `web_extract` on the article landing page: BMC/SpringerOpen pages can expose the complete open-access article text even when the PDF cannot be fetched, and that cached text can become `raw/papers/<slug>.md` with HTML provenance (never save the shell as a PDF). A page-context fetch that returns
  `204` with zero bytes, while the article page contains `Access this article` or `Buy article`, is a
  paywall rather than a retryable download: leave the entry in the backlog, use the next accessible
  ranked item, and do not write a `pdf-sources/` file. Archive only after the response is
  200, >100 KB and starts `%PDF-`. See `browser-mediated-download` for the page-context fetch recipe.
- **Wiley Online Library.** `.../doi/pdfdirect/<doi>` often returns a roughly 5 KB bot-check HTML
  page to curl. Call `web_extract` on `https://onlinelibrary.wiley.com/doi/full/<doi>`: for a true
  open-access article it returns the complete body and saves it under `<AGENT>/cache/web/`; archive
  that text as `raw/papers/<slug>.md` with HTML provenance. If the URL redirects to `/doi/abs/` or the
  cached text is only about 10–12k characters, the route is abstract-only (common for bronze OA): do
  not draft the page; report the link.
- **Educational Technology & Society (j-ets.net).** The issue page's article links point to Google
  Drive file IDs. Extract the `drive.google.com/file/d/<id>` link from the issue page and fetch
  `https://drive.google.com/uc?export=download&id=<id>` with a browser User-Agent; it returns `%PDF-`.
  Take the printed page range and DOI from the issue table of contents when Crossref has no record;
  this DOI form may not resolve through Crossref.
- **OJS pdf.js viewers.** When `/article/view/<id>/<galley>` is a viewer rather than a PDF, read its
  iframe `src`; the `file=` parameter carries the real `/article/download/<id>/<galley>/<file-id>` URL.
  Try that exact URL; if curl still receives challenge HTML, use the browser fetch route before
  treating the article as inaccessible.
- **SAGE.** `journals.sagepub.com/doi/pdf/<doi>` can return 403 HTML to `curl`; check the response
  content type and magic bytes. Load the article landing page in the browser, wait until the title
  renders past any bot check, then fetch `/doi/pdf/<doi>` inside that page context with
  `credentials:'include'` and write the returned base64 when it starts `%PDF-`. Treat the item as
  paywalled/blocked only when the browser page itself cannot load or the page-context fetch returns
  HTML/403; keep it in the backlog rather than saving HTML as a PDF. Do not draft from the landing
  page: an early-access landing page can show only the abstract even though its PDF is complete.
- **Elsevier/ScienceDirect.** The Elsevier API article endpoint without a key can return only a
  `coredata` shell (it may still report `openaccess: true`) rather than the full text; the
  `sciencedirect.com/.../pdf` route can present a captcha. Check the OpenAlex `locations` array for a
  repository PDF (`pdf_url`) before giving up: a gold open-access Elsevier article can have a working
  institutional-repository copy while ScienceDirect still shows a captcha, and that mirror is a valid
  source. When OpenAlex reports `any_repository_has_fulltext: false` and no `pdf_url`, treat the item as
  blocked full text and replace it from the backlog; do not retry the same PDF endpoint. For an
  open-access Elsevier article, try `web_extract` on the article HTML page
  `https://www.sciencedirect.com/science/article/pii/<PII>` before declaring it blocked: the `/pdf` and
  `/pdfft` endpoints can answer 403/captcha to curl while the HTML page yields the complete article
  text (resolve the PII from `https://doi.org/<doi>`, which redirects to
  `linkinghub.elsevier.com/retrieve/pii/<PII>`). Land the cached HTML text as `raw/papers/<slug>.md`
  with HTML provenance; keep `pdf-sources/` for a real `%PDF-` file only.
- **Taylor & Francis.** An open-access article page can show "Download PDF" (`/doi/pdf/<doi>`) while `curl` returns 403 HTML. Load `/doi/full/<doi>` in the browser, wait for the article title to render, then fetch the `/doi/pdf/<doi>` link inside that page context with `credentials:'include'`: this can return the real PDF, so verify status, `content-type`, and `%PDF-` before archiving. If the page says Open access and its `.hlFld-Fulltext` body is present but the page-context fetch still returns HTML or 403, use either `web_extract` on `/doi/pdf/<doi>` (keep its cached article text under `<AGENT>/cache/web/`) or print the rendered `/doi/full/<doi>` page to PDF with CDP `Page.printToPDF` and save the decoded bytes to `pdf-sources/<slug>.pdf`. A printed page PDF is a real `%PDF-` artifact but contains site chrome around the body; extract with `pdftotext -layout` and tell the drafter to ignore chrome. For either HTML-derived source, start `raw/papers/<slug>.md` with `# <verbatim title>` and record the HTML provenance (copying `web_extract` text to `raw/prefetch/` when used). Never save non-`%PDF-` bytes as a PDF. An accepted article whose page says the final formatted version will be published soon can return a JSON 422 `No file details found for article ID` from `/pdf` while `/full` times out or returns only abstract; treat it as not yet accessible, report the article link, and do not draft an abstract-only page.
- **Open Praxis.** Crossref often supplies no `link` entry. Load the article page `https://openpraxis.org/articles/<id>` with a desktop User-Agent and read the PDF anchor matching `/articles/<id>/files/<hash>.pdf`; that direct URL returns `%PDF-`. Do not stop at Crossref's empty link list.
- **IRRODL and OJS journals.** Crossref's `link[].URL` can point at an older galley that now serves an HTML full-text page rather than a PDF, even though the landing page's `meta[name="citation_pdf_url"]` points at the current PDF galley and returns `%PDF-`. Resolve the PDF URL from the article landing page's `citation_pdf_url`, not from Crossref's download link; if the download response is HTML, check that  meta URL before treating the item as inaccessible. If the meta URL still returns HTML, retry the same download URL with `?inline=1`: OJS can serve an HTML landing page at the bare `/article/download/<id>/<galley>` route and the actual `%PDF-` only on the inline route; verify the magic bytes either way. Some OJS hosts are behind Mod_Security: the same `/article/download/<id>/<galley>` can answer 406 HTML to bare curl/requests and `%PDF-` to a desktop User-Agent with a `Referer` to `article/view/<id>` and `Accept: application/pdf,*/*`. Also inspect the viewer route `/article/view/<id>/<galley>`: its HTML exposes the current file URL (`.../download/<id>/<galley>/<file-id>`), which may be the only working galley. On Journal of Learning Development in Higher Education and similar OJS sites, the landing page's PDF link can be `/article/view/<id>/<galley>` (an HTML viewer), while the sibling `/article/download/<id>/<galley>` returns the `%PDF-` file directly; check `content-type` and magic bytes before archiving.
- **Cambridge Core.** Load the article page with a desktop User-Agent; it exposes `meta[name="citation_pdf_url"]` with an `aop-cambridge-core/content/view/<article-id>/...pdf` URL. Fetch that URL directly and verify `%PDF-`; a DOI redirect may land on a page while the usable PDF URL lives only in that meta field. Do not rely on Crossref's `link` when it has no entry.
- **Taylor & Francis paywall check.** A `/doi/full/<doi>` page that says `Get Access`, offers institutional login, and shows only an abstract is paywalled even when it is labeled a Research Article; `web_extract` on `/doi/pdf/<doi>` will not produce the body. Leave it queued and replace it. Only when the page explicitly says Open Access and `web_extract` on the PDF URL returns the full article should you build an HTML-derived raw source. **An OpenAlex `green` OA record whose only location is a repository landing page can be metadata-only:** if `locations[].pdf_url` is null and the DSpace record's `/server/api/core/items/<uuid>/bundles` returns no `ORIGINAL` bundle, no PDF exists to fetch. A `Get Access` T&F page plus such a record is still paywalled; replace the item and seed the DOI in `blocked_dois` rather than treating `any_repository_has_fulltext: true` as proof of a file. When the HTML handle page is an Anubis/bot challenge, resolve the handle through `https://<repo-host>/server/api/pid/find?id=<handle>` to read the item UUID, then inspect its bundles; an empty bundle list means the record is metadata-only even though OpenAlex calls it green.

- **OpenAlex resolves many OA PDF candidate URLs in one request.** For a shortlist spanning open-access
  journals, GET `https://api.openalex.org/works/https://doi.org/<DOI>` and read
  `best_oa_location.pdf_url` (fallback `open_access.oa_url`). This supplies candidate URLs for Open Praxis,
  RPTEL and AJET without scraping each landing page, but the response still needs the `%PDF-` check: RPTEL's
  `rptel.apsce.net/index.php/RPTEL/article/download/...` URLs return real PDFs when the host responds; a
  504/524 timeout, empty body or non-PDF is a blocked host for that run (see "A host that hangs"), not a bad
  galley. AJET's `article/download/...` URLs can return roughly 7 KB of HTML and Springer links the 3 KB shell. Treat any
  non-PDF body as blocked full text, not a link to retry indefinitely. For a shortlist spanning several
  publishers, expect to use the browser page-context route for Springer and AJET; OpenAlex supplies the
  candidate landing and PDF URLs but does not bypass a bot check. Inspect every `locations[].pdf_url`,
  not only `best_oa_location.pdf_url`: the best location can be the blocked publisher route while an
  arXiv or institutional-repository copy sits elsewhere in `locations` and downloads directly.

- **AJET's direct download URL is in Crossref, and a blocked PDF can still yield usable text through `web_extract`.** Read `link[].URL` from the Crossref record (`.../article/download/<id>/<galley>`). A proof-of-work or bot check can return a sub-10 KB HTML page to `curl`; do not save it as a PDF. Check every OpenAlex `locations[].pdf_url` before retrying the challenge: an institutional-repository copy (an author's university repository `/oai/document.pdf`, for example) may download directly with `%PDF-` and avoid the challenge entirely. To get the real PDF, load the article's `/article/view/<id>` page in the browser, wait until the article title renders, read `meta[name="citation_pdf_url"]` (it points at `/article/download/<id>/<galley>`), then fetch that URL inside the same page context with `credentials:"include"` and write the returned base64 to `pdf-sources/<slug>.pdf`; the bare `curl` download still returns challenge HTML. If the browser cannot solve the challenge, call `web_extract` on the direct download URL: it can return the complete article text and save it under `<AGENT>/cache/web/`, which you can land as `raw/papers/<slug>.md` with provenance. Take volume/issue/pages from Crossref or the landing page's "How to Cite" when Crossref omits them, and prefer the registered DOI over a DOI misprinted in the PDF footer.

- **Nature and Scientific Reports.** `https://www.nature.com/articles/<doi-suffix>.pdf` returns the PDF directly to a `curl` with a browser User-Agent; the suffix is the part after `10.1038/`, so `10.1038/s41598-026-44919-1` becomes `/articles/s41598-026-44919-1.pdf`. A 200 with `text/html` is a landing page, not a download.
- **Journal of Learning Analytics (JLA).** The DOI page is HTML and an older `/index.php/jla/article/download/...` host may hang, but OpenAlex's `best_oa_location.pdf_url` (for example `https://learning-analytics.info/index.php/JLA/article/download/<id>/<galley>`) returns `%PDF-` directly. Prefer the OpenAlex URL over guessing a galley id from the article page.
- **Journal of Interactive Media in Education (JIME) and other Ubiquity Press journals.** Treat the DOI page as HTML and read OpenAlex `best_oa_location.pdf_url`; the PDF sits at `https://<journal-host>/articles/<article-id>/files/<hash>.pdf` and returns `%PDF-` directly with a browser User-Agent. The hash is not derivable from the DOI, so use the OpenAlex URL rather than guessing the path.
- **RPTEL's printed volume year can be ahead of its publication year.** Its PDF running header and DOI may
  say `2027` while Crossref's online date and existing wiki pages use `2026`. Take `published` and the
  citation year from Crossref's online publication record, the volume from Crossref, and keep the
  zero-padded article/page number Crossref reports (`page: "034"`), not the volume-header string. When the RPTEL host times out (`524`/empty body), inspect every OpenAlex `locations[].pdf_url` for a
  repository mirror before blocking: a RPTEL article can be reachable through a DiVA or university
  repository while the journal host is down, and another item in the same shortlist may have no mirror.
  Block only the DOIs with no working location, and add all of those to `blocked_dois` in the same
  pass — reselecting after blocking only one returns the next unreachable RPTEL article and stalls the
  window again.
- **A green OpenAlex location with `pdf_url: null` can still have a PDF behind its landing page.**
  Load the institutional-repository landing page and inspect its anchors before marking the item
  blocked: Esploro and similar portals expose the file only as a viewer/download link (for example
  Murdoch's `/view/pdfCoverPage?...&download=true`), which `curl -L` then returns as `%PDF-`. Treat
  `pdf_url: null` as "not exposed by OpenAlex," not "no repository copy"; only a landing page with no
  fetchable file and no other `locations` entry is blocked.
- **A host that hangs is blocked for this run — after checking for a mirror.** If `curl --max-time`
  exits with status `000` and no body, and navigating the article page and its Crossref galley in the
  browser also times out, search the exact article title for a Semantic Scholar or
  institutional-repository PDF. A mirror copy returned by that search is a valid source; use it when
  the publisher host itself is unreachable. Only when no mirror is found, record the DOI in
  `blocked_dois`, leave it queued in the backlog, and reselect rather than retrying the same host.
  This is distinct from a bot-challenge page (HTML/403), which can be retried in the page context.

- **Gesellschaft für Informatik (GI) proceedings, EdWorkingPapers and Zenodo deposits.** GI conference
  DOIs (`10.18420/…`) are DataCite records; the item page on `dl.gi.de` exposes a direct
  `/bitstreams/<uuid>/download` PDF. EdWorkingPapers are DataCite DOIs `10.26300/<id>` with the PDF at
  `edworkingpapers.com/sites/default/files/ai26-<n>.pdf`; cite `(EdWorkingPaper No. 26-<n>)` alongside
  the DOI. For a Zenodo-hosted journal article, `https://zenodo.org/api/records/<id>` returns the
  journal, volume, issue, pages and creators even when DataCite types the deposit as a Dataset — use it
  to settle citation metadata and to confirm a low-profile journal's record.
- **EAS Publisher (easpublisher.com).** A DOI redirects to `/article/articleID=<n>`, whose PDF control
  is a relative `/get-articles/<n>` link; resolve it against `https://easpublisher.com`. ResearchGate
  copies of the same PDF answer 403 to curl, so resolve the DOI to the publisher page instead of using
  a ResearchGate URL from the list.

- **Open Publishing / ASCILITE APUBS (open-publishing.org).** The OAPPA issue view paginates at 13
  articles; append `?oapaPage=all` to `/issue/view/<id>` to list all of them, grouped under `h2`
  section headings (`Full Papers`, `Concise Papers`). Each article landing page `/article/view/<id>`
  carries `citation_author` (one meta per author), `citation_title`, `citation_firstpage`,
  `citation_lastpage`, `citation_date`, `citation_doi`, and `citation_pdf_url`. Use those for
  frontmatter and the citation — the TOC bylines include titles (`Dr`, `Professor`) and duplicated
  initials, and `citation_author` can still carry `Dr`/`Prof`/`A/Prof` prefixes or doubled spaces, so
  strip prefixes and normalize spacing before building `authors:` and APA names. Keep each family
  name intact; an OJS `citation_author` is a flat string, so check the PDF byline for compound
  surnames before splitting. The TOC's PDF link is `/article/view/<id>/<galley>`, which serves an HTML viewer page; the
  file itself is at the `/article/download/<id>/<galley>` (or three-part `.../<galley>/<file-id>`) URL in
  the viewer's `meta[citation_pdf_url]` or `src`, and returns `%PDF-` to a desktop User-Agent. Verify
  the magic bytes before archiving. Concise Papers are still 5–6 page peer-reviewed papers, so filter
  on the `pdfinfo` page count the user asked for, not on the section label. Match the issue to the corpus
  by article id before fetching: the DOI suffix is the OJS article id (`10.65106/apubs.2026.<id>`), so the
  ingested ids can be diffed against the TOC. Screen candidates on title **and** abstract, not title alone:
  a paper on assessment reform, academic integrity, or instructional design can center on generative AI
  without an AI term in its title, while a paper that mentions AI only as background is not an
  AI-in-education study.

## Europe PMC, PMC XML, and HTML full-text fallbacks

- **Query Europe PMC by DOI before treating an open-access article as blocked.** When Springer, BMC, or a journal PDF route returns an HTML shell, call `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:%22<doi>%22&format=json&resultType=core`, read `resultList.result[0].pmcid` and `isOpenAccess`, then download `https://www.ebi.ac.uk/europepmc/webservices/rest/<PMCID>/fullTextXML`. Parse the JATS body into `raw/papers/<slug>.md` with a `# <verbatim title>` header and record the PMC URL as provenance; do not save HTML shells as `pdf-sources/` files. A DOI can resolve to a PMCID with `inEPMC: Y` even when the publisher PDF endpoint refuses curl.
- **Taylor & Francis and ACS open-access HTML often yields the full article to `web_extract`.** For a T&F `/doi/full/<doi>` page that says Open access, `web_extract` on that URL can return the complete article text even when `/doi/pdf/<doi>` returns 403 or a 5 KB HTML shell. For ACS, `web_extract` on `https://pubs.acs.org/doi/<doi>` can do the same. Build the raw source from that cached text with HTML provenance and keep `pdf-sources/` for real `%PDF-` downloads only.
- **OJS journals: the viewer route is not the galley.** For Research in Learning Technology and similar OJS sites, `/article/view/<id>/<galley>` is an HTML viewer (often only an abstract); the file is at `/article/download/<id>/<galley>` and returns `%PDF-`. Download that route with a browser User-Agent, verify the magic bytes, and use `pdfinfo` to confirm the article length rather than trusting a 157-page issue PDF or the landing page.

## Metadata when Crossref rate-limits

When Crossref returns 429 across most of a batch, do not serialize the run on metadata fetches. Take
authors, date, venue, and DOI from OpenAlex; fill volume, issue, and pages from the publisher landing
page or the issue table of contents; then verify the completed citation after the full text is
archived. An issue page often resolves metadata for a DOI Crossref does not serve at all.

## Verify before archiving

A 200 status is not enough. Confirm both `content-type: application/pdf` and the `%PDF` magic bytes; write only a real PDF to `pdf-sources/<slug>.pdf`. A landing page or bot-check response has no `%PDF` header and must not be archived as a PDF.

**A valid PDF can still be the wrong article.** Read page 1 before archiving and compare its printed title with the list record. An OJS `citation_pdf_url` can point at a stale item or another article's galley, so a `%PDF-` response whose title does not match is a mislinked entry: do not archive or draft it, report the article landing link as inaccessible, and check the landing page for the correct galley. A whole-issue PDF is usable only when the article's title and page range are present inside it; otherwise prefer an article-specific download.

When a publisher page is the only full-text source, keep the extracted text as the raw source and record the HTML provenance; do not create a partial `pdf-sources` file that makes number grounding read an empty extraction.
