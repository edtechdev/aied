---
name: browser-mediated-download
description: "Use when a scripted download is blocked by a bot check."
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [acquisition, browser, pdf, cloudflare, open-access]
    related_skills: [publisher-fulltext-acquisition, open-access-verification, wiki-source-acquisition]
---

# Getting bytes through a page the script cannot talk to

Use when `curl` returns a 3–5 KB HTML stub instead of the file: SAGE, Springer Nature, Duke UP and
ScienceDirect all do this to scripted clients, including for CC-licensed open-access items. The block is
usually a JavaScript bot check, so the session that passes it is the browser's.

This is the transfer mechanism only. Deciding whether the item is legitimately free belongs to
`open-access-verification` (check Crossref's `license` list — a CC URL there means the block is not a
paywall), and the ingest that follows belongs to `publisher-fulltext-acquisition`.

## Procedure

1. **Confirm the target is worth recovering.** Read the license from Crossref first:

   ```bash
   curl -s https://api.crossref.org/works/<DOI> | jq '{lic:[.message.license[].URL], link:[.message.link[].URL]}'
   ```

   `null` license plus a 403 means genuinely gated; a CC URL means free-and-blocked, which this
   procedure fixes. Never report "could not fetch" for a CC-BY article.

2. **Load the landing page in the browser, not the file URL.** The check is usually set on the article
   page and the session cookie it leaves is what unblocks the file endpoint. Confirm you are past it by
   reading the title:

   ```python
   new_tab("https://journals.sagepub.com/doi/<DOI>")
   wait_for_load()
   print(js("document.title"))          # "Just a moment..." means still challenged
   ```

3. **Fetch the file in page context and hold it on `window`.** Relative paths keep the page's origin and
   cookies; `credentials:'include'` keeps the session:

   ```python
   js("""(async () => {
     const r = await fetch('/doi/pdf/<DOI>', {credentials:'include'});
     const b = await r.arrayBuffer(); const u = new Uint8Array(b);
     let s = ''; for (let i=0;i<u.length;i+=8192) s += String.fromCharCode.apply(null, u.subarray(i,i+8192));
     window.__pdf = btoa(s); return [r.status, u.length];
   })()""")
   ```

   A `200` with a plausible byte count is the signal. `403` with a few KB means the challenge is still up.

4. **Pull the base64 out in slices, or keep it inside the Python wrapper.** A `js()` result echoed into
   the transcript truncates around 400 KB, so a printed string return silently yields a corrupt file —
   the failure mode looks like a PDF that opens to nothing:

   ```python
   n = js("window.__pdf.length")
   b64 = "".join(js(f"window.__pdf.slice({i},{min(i+400000,n)})") for i in range(0, n, 400000))
   open(name + '.pdf', 'wb').write(base64.b64decode(b64))
   ```

   In `browser_exec`, the Python wrapper can instead receive one async `js()` return holding a multi-MB
   base64 string (verified on a 1.5 MB PDF) and write it directly, printing only the decoded length:

   ```python
   b64 = js("""(async () => {
     const r = await fetch('/pdf?id=<note-id>', {credentials:'include'});
     const u = new Uint8Array(await r.arrayBuffer());
     let s = ''; for (let i=0;i<u.length;i+=0x8000) s += String.fromCharCode.apply(null, u.subarray(i,i+0x8000));
     return btoa(s);
   })()""")
   open(name + '.pdf', 'wb').write(base64.b64decode(b64))
   print(len(b64))
   ```

5. **Verify before trusting it.** Magic bytes, then text:

   ```bash
   head -c 5 out.pdf          # must be %PDF-
   pdftotext -layout out.pdf out.txt && wc -w out.txt
   ```

   A 200 KB file with 3,000 words is a chapter; a 1.4 MB file with 12,000 words is an article. Zero words
   from a multi-hundred-KB file means you saved an HTML challenge page, not a PDF.

## OpenReview workshop PDFs

OpenReview may return `403` and a challenge page to `curl` and even to the API while still serving the PDF through a browser session:

1. Load `https://openreview.net/forum?id=<note-id>` in the browser, not the PDF URL.
2. Poll `document.title` until it no longer contains `Verifying your browser`; this may take a few seconds.
3. Fetch `/pdf?id=<note-id>` inside the page with `credentials: 'include'`, expect `content-type: application/pdf`, then pull the base64 in 400 KB chunks and write the bytes as in the generic procedure.
4. Verify `%PDF-` and word count. If you need only text, `web_extract` on the PDF URL may return the full extracted text without the raw file.

## Pitfalls

- **Clicking a download anchor does not land in the headless profile**, whether it is a blob-URL `<a download>` or a visible "Download PDF" link, even with `Browser.setDownloadBehavior` set and the directory pre-created. Do not spend the call on it: read `meta[name="citation_pdf_url"]`, fetch that exact URL in the article page's context, and write the returned base64 directly as in step 4.
- **OJS journal galleys need page-context fetch too.** On an OJS journal such as AJET, a direct
  `urllib`/`curl` request to `/index.php/<JOURNAL>/article/download/<id>/<galley>` can return a
  small `Making sure you're not a bot!` HTML stub. Load the article view page in the browser, then
  fetch that relative download path with `credentials:'include'`, verify `%PDF-` and archive it.
  A direct `goto_url` to the galley can itself serve that HTML wrapper while `fetch(location.href)`
  in the same browser tab still returns the PDF; inspect the fetched bytes for `%PDF-`, not
  `document.contentType`, which reports `text/html` for the wrapper. Never guess
  the galley id: `/article/download/<article-id>/<guessed-id>` can return a 23-byte 404 HTML stub. Read
  `meta[name="citation_pdf_url"]` or the PDF anchor from the article view page and fetch that exact path.
- **A direct `curl` to the exact OJS galley can still return the article HTML; append `?inline=1`.**
  Some OJS themes (for example IRRODL) serve the PDF at
  `/article/download/<article>/<galley>?inline=1` while the same path without the query returns the
  article page with status 200. Crossref's `link` can also carry a stale galley id that differs from
  the view page's `meta[name="citation_pdf_url"]`; read the meta tag from the article view page, retry
  the downloader with `?inline=1`, and check the first four bytes are `%PDF` before saving. Never leave
  an HTML response under a `pdf-sources/<slug>.pdf` filename — extraction will silently index the
  landing page instead of the article.
- **An open-access HTML page can be the full text when the PDF endpoint stays blocked.** Some Taylor & Francis open-access pages render the complete article at `/doi/full/<doi>` (in `.hlFld-Fulltext`) while `/doi/pdf/<doi>` returns 403 to both curl and the page context. Confirm the page says Open access and the article body is present, then print the rendered page to PDF with CDP `Page.printToPDF` (for example `cdp('Page.printToPDF', printBackground=True, preferCSSPageSize=True)`), decode its `data` base64, and verify `%PDF-` and word count. Treat the printed PDF as an HTML-derived artifact, not a publisher PDF: it carries site navigation and cookie chrome around the article, so `pdftotext` output must be read from the article body and the drafter told to ignore the chrome. Prefer a real publisher PDF when one downloads.
- **Springer early-access PDFs can live at `_reference.pdf`.** On `link.springer.com/article/<doi>`,
  `/content/pdf/<doi>.pdf` may 404 while `meta[name="citation_pdf_url"]` and the Download PDF anchor point
  to `/content/pdf/<doi>_reference.pdf`; fetch that exact meta URL in page context. The landing page can
  show only an abstract because it is an early-access record — the `_reference.pdf` is still the full
  article, so do not leave the item in the backlog after a plain-endpoint 404. Verify `%PDF-` and extract
  with `pdftotext`.
- **Return `[status, byteLength]` from the async `js()` fetch.** A three-element return such as
  `[status, bytes, contentType]` can crash the browser harness while it unpacks the result; query
  `content-type` in a separate `js()` call or inspect `r.headers.get(...)` separately.
- **Build the fetch URL by hand from the page's own path.** `/doi/pdf/<suffix>` keeps the session; a full
  absolute publisher URL from a different host (e.g. a `link.springer.com/content/pdf/...` link fetched
  from a Springer article page) works, but a DOI redirector does not — it lands on the HTML landing page
  and returns 200 with HTML.
- **Some CDNs never clear**, ScienceDirect standing out: the article page loads and resolves its title,
  yet `pdfft?isDTMRedir=true` returns a challenge document even in the browser. Stop there and ask the
  user for the file through their library rather than retrying the same endpoint.
- **A repository bitstream that fails to `curl` can still deliver in the browser session.** Some
  DSpace/JYX bitstreams return 503 or connection errors to scripted clients while the repository page
  loads in the browser. Open the repository host in the tab, then fetch the exact bitstream URL in
  page context with `credentials:'include'`, write the returned base64, and verify `%PDF-`. For an
  Esploro/portal record, inspect the landing-page anchors for a file route such as
  `/view/pdfCoverPage?...&download=true`; that direct URL can then return the PDF to `curl`.
- **The download can succeed and still be the wrong artefact.** MDPI serves its article page at
  `/pdf`-shaped URLs for some items; check `content-type` from the fetch response, not just the status.
- **Crossref `link` entries are not fetchable without an API key.** Elsevier's
  `api.elsevier.com/content/article/PII:...` returns 401 unless an institutional key is configured;
  treat it as metadata about where the PDF lives, not as a download route.
