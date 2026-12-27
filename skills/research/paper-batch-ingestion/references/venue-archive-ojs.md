# OJS venue-archive ingestion

Open Journal Systems (OJS) conference proceedings and journals expose an issue page
(`/issue/view/<id>`), per-article landing pages (`/article/view/<aid>`), and galley
viewer pages. The TOC's PDF links are viewer pages, not files.

## Get the actual PDF

1. Scrape `/issue/view/<id>` for article links (`/article/view/<aid>`), titles and
   section headings.

**A volume number is not a unique issue key.** Journals that restart numbering can
expose two `Volume 1, Issue 1` pages, and an archive link can open the older series.
Follow the article landing page's issue link or the site's current-issue route, then
confirm `citation_volume`, `citation_issue`, and `citation_publication_date` match the
year you intend to scan. If the archive link resolves to the wrong series, do not stop:
enumerate from the current issue or article metadata.
2. Fetch each landing page and read its meta tags:
   - `citation_title`
   - repeated `citation_author`
   - `citation_doi`
   - `citation_firstpage`, `citation_lastpage`
   - `citation_date`
   - `citation_pdf_url`
3. Download `citation_pdf_url`; check the `%PDF` magic bytes and run `pdfinfo` for the page count. Some OJS themes serve the `/article/view/<aid>/<galley>` URL as the actual PDF (the PSU `journals.psu.edu` theme does), while others return a 1–2 KB HTML viewer whose title ends in "PDF"; test the bytes rather than assuming and fall back to `citation_pdf_url`.

## Build metadata and citations

- Use the landing-page `citation_*` values for title, pages, date and DOI; the
  exact page range is often only there. **Do not derive the page title from the URL slug.** A journal can keep a pre-publication slug (`chatgpt-vs-google-...`) after the published title changes (`Redistributing Epistemic Labor...`); read `citation_title` instead. **Keep the landing page's `citation_title` as the published title even when the PDF header prints a different title.** Do not mix a PDF variant into `title:` or the Citation link; use the PDF header only to flag a discrepancy in the report. **Reconcile authors with the PDF byline.**
  OJS `citation_author` can add an expanded or former surname (`Penny Kyburz`
  against a PDF byline of `Penny Sweetser`) or misprint it (`Henry Zhu` against
  `Hanwei Zhu` in the PDF copyright line). Use the PDF byline and copyright line
  for `authors:` and the citation, and correct the manifest/spec as well as the
  installed page so a rerun cannot restore the wrong name.
- **The landing page beats the PDF footer for the DOI.** A publisher PDF can print
  a transposed DOI (`10.59326` for `10.59236`) while the article page carries the
  correct one; use the landing-page value in `doi:` and the Citation. A newly
  minted OJS DOI may also 404 at doi.org while the article page and PDF are live;
  keep the printed DOI in `doi:`, use the article landing-page URL in
  `source_url:` and the Citation when the DOI does not resolve, and report the
  resolution failure without calling the article inaccessible.
- Citation tail: `(pp. <firstpage>–<lastpage>)`.
- Strip leading degree/title prefixes (`Dr`, `Prof`, `A/Prof`) and parenthetical
  nicknames from author names; then format `Surname, F. M.`.
- If the venue DOI embeds the article id (pattern `10.<prefix>/<series>.<year>.<aid>`),
  dedupe by matching the DOI's trailing id to the set of `/article/view/<aid>` ids.
  Otherwise dedupe by normalized title and DOI against `content/en/articles/`.

## Triage the issue

- **Read the landing-page Section and abstract before fetching.** In a journal issue, `Articles & Essays` can mix empirical articles with course-design essays that only outline a planned study, and `Dialogues` are dialogic essays. When the user asks for research articles, ingest empirical studies and empirically grounded reflective studies; report accessible essays and dialogues separately as excluded non-research pieces, not as inaccessible links. **A later request to ingest one of those essays or dialogues is authorization for that item:** ingest it as `commentary` / `position paper` with the italic no-data notice, and weave it only where its framing changes a concept page (with a gap-named screen entry). Do not reapply the research-only bar to refuse the user's chosen item. **A conditional request ("Can you ingest X? If so, can you also scan the archive?") authorizes both steps:** verify access, ingest X, then run the archive scan and ingest eligible candidates; do not stop after answering yes.
- **Editorial status is printed, not inferred from page count.** Exclude pieces whose first page or PDF metadata labels them `EDITORIAL`/`Editorial` or issue front matter, even at 6–8 pages; inspect the abstract and section label before excluding a short piece as an editorial. A bibliometric or systematic review of a broader discipline is not automatically AI-in-education: check that its sample and claims concern education.
- **For a rolling "past year" scan, use `citation_publication_date` or the issue date, not the archive year grouping alone.** Keep the ingest to the window; when an accessible in-domain article falls outside it, leave it out of the batch and name it separately in the report as outside-window completeness. Do not silently include it or count it as within the window unless the user explicitly asks to expand the window.
- Keep the named section for each candidate. OJS proceedings often have
  "Full Papers", "Concise Papers" and "Poster"/workshop sections with overlapping
  page ranges (full 8–11 pp, concise 5–7 pp). Page count alone cannot separate them.
- Apply the user's length bar exactly. "Real papers related to X that are more than
  a few pages long" includes 5–6 page concise papers unless the user says
  "full papers only"; exclude only 1–3 page abstracts/posters or items with no
  substantial body.
- Screen topic from title + abstract with a term family (for example
  `AI|artificial intelligence|GenAI|generative|ChatGPT|LLM|learning analytics|agentic`).
  Print the page/section distribution, then run a second pass over titles that did
  not match but whose abstracts mention AI — mixed-title items otherwise slip
  through. Check full text of borderlines rather than excluding on title alone.

## Batch preparation

- Save the issue scrape (all items with `aid`, section, title, authors, abstract,
  pdf URLs, page counts) to a scratch JSON; select a subset by id.
- Fetch landing pages for the selected ids and store them under
  `article_pages/<aid>.html`; parse `citation_*` meta values with `html.unescape`.
- Name files by `<aid>.pdf` while fetching, then map aid → article slug for the
  manifest. Assert every selected PDF starts with `%PDF` and every slug collides with
  nothing under `content/en/articles/`.
- For a large issue (50+ selected papers), write specs/manifest first, then run
  drafting in waves of ten; see the parent skill's parallel drafting section.
