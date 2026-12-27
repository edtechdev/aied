# Topic-search batches for a concept page

Use when the user asks for "any other open access research articles on X in AI in education" and wants the accessible ones ingested, plus links for the ones whose full text cannot be retrieved.

## Build the candidate pool

- **Translate the user's window literally.** A rolling "past year" is the current date minus 12 months through today. Pass it as OpenAlex `from_publication_date` and `to_publication_date`; do not substitute publication year or a calendar year.
- **Query OpenAlex title/abstract, not full text.** The endpoint is:

  ```text
  https://api.openalex.org/works?search.title_and_abstract=<boolean>&filter=from_publication_date:<start>,to_publication_date:<end>,is_oa:true,type:article&per-page=200&sort=relevance_score:desc
  ```

  `search.title_and_abstract` accepts `AND`, `OR`, `NOT`, and quoted phrases. `search=` searches full text and returns huge result sets; use it only when the narrower field misses. Use `filter=doi:<doi>` for one-record metadata and `select=` to keep the response small. A repeated query field ANDs; per-page maximum is 200.
- **Run several focused queries and union them.** One broad `(narrative OR storytelling) AND (...) AND (education OR learning)` query can return thousands, so its first 200 are a relevance-ranked sample, not a complete set. Add focused queries for the central terms (for example digital storytelling, narrative writing, interactive storytelling, narrative design, storybooks, role-play), then dedupe by DOI or OpenAlex id. Keep the raw JSON so the screening is reproducible.
- **Reconstruct abstracts before screening.** Use `abstract_inverted_index` from the OpenAlex record; title-only screening misses studies whose abstract contains the relevant pedagogy. Store `title`, `publication_date`, DOI, venue, OA URL, and the abstract in one manifest.

## Screen for the concept, not the keyword

- **Separate narrative as medium from narrative as method.** When the target concept is storytelling and narrative pedagogy, exclude `narrative review`, `narrative literature review`, `narrative synthesis`, `narrative inquiry`, `students' narratives`, and `narrative feedback` unless the study actually uses story as the intervention or production task. Keep empirical story-intervention, storybook, digital-storytelling, interactive-narrative, and narrative-writing studies.
- **Apply the user's scope before fetching.** Require an education setting and an AI component in the study itself. Reject a paper whose only AI mention is in the journal title or an adjacent citation. Read the abstract and, for close calls, the methods or full text.
- **Dedupe twice.** Run `python3 tooling/scripts/check-ingested.py --slugs-file dois.txt`; a line reading `NEW (cited by 1 raw source(s), not itself ingested)` is a citation hit, not a duplicate. Then normalize titles and run `scripts/check_duplicate_articles.py` for the corpus. Check both `content/en/articles/` frontmatter and `raw/papers/<slug>.md`, because legacy pages can omit `doi:`.
- **Record the skipped residue.** Report already-ingested papers with their slugs and non-research/out-of-scope candidates separately. Do not silently drop a block of hits.

## Retrieve full text

- **A valid OA record is not a PDF fetch.** Direct PDF endpoints can return a small HTML block page or an anti-bot challenge. Require `%PDF` magic bytes before treating a file as a PDF; otherwise use the HTML routes below and archive the clean extracted text with a provenance header under `raw/papers/<slug>.md`.
- **Wiley:** `https://onlinelibrary.wiley.com/doi/full/<doi>` works through `web_extract` for many OA articles. If it redirects to `/abs/<doi>` or the saved content is roughly abstract-plus-references size, treat it as abstract-only and list the link instead of ingesting. The `pdfdirect` route commonly returns a 5 KB HTML block page.
- **ScienceDirect / Elsevier:** `https://www.sciencedirect.com/science/article/pii/<PII>` through `web_extract` returns the article page with the full body; the `/pdf` route can return HTML. Use the article landing page, not the PDF link, as the extraction target.
- **Taylor & Francis:** `https://www.tandfonline.com/doi/full/<doi>` works through `web_extract` when the article is open access. The PDF endpoint may demand access even when the full article is readable.
- **ACM:** `https://dl.acm.org/doi/full/<doi>` works for OA full papers, but inspect the item type first. `extended-abstract` or a very short page is not a full research article; exclude short artifacts from a research-article batch.
- **BMC and Springer-hosted OA:** search Europe PMC by DOI, take the PMCID, then fetch `https://www.ebi.ac.uk/europepmc/webservices/rest/<PMCID>/fullTextXML`. Parse the body, section titles, tables, and captions into readable markdown. This bypasses a publisher 503 on the HTML page.
- **Educational Technology & Society:** the issue page at `https://www.j-ets.net/collection/published-issues/<volume>_<issue>` links each article to a Google Drive PDF. Extract the file id and fetch `https://drive.google.com/uc?export=download&id=<id>`; verify the `%PDF` header and extract with `pdftotext -layout`.
- **OJS journals:** the article page can expose a PDF only through a `viewer.html?file=...` iframe. Read the iframe `file=` parameter to recover the galley id, but treat a still-blocked download as a link to report, not as an ingest source.
- **Keep a word-count sanity check.** An HTML extraction of a few thousand words can be an abstract plus references. Before creating a page, confirm the raw file contains the methods and results sections; otherwise send the user the link under "could not access full text".

## Batch shape

- **Use waves of 8–10 drafter subagents.** Archive every raw source and write every spec before dispatching wave 1. Put the common drafting contract in one `BRIEF.md`; give each child its slug, spec path, raw path, output path, and the compact return fields in `context`, not only in `goal`.
- **Screen all candidates after the pages land.** Run `scripts/enumerate_concept_candidates.py` on the batch, build one `concept-screen.yaml` entry per article, and put `integrated` only where the page genuinely changes its claim. A single concept page can legitimately carry many of a focused batch's integrations when the user explicitly asked to enhance that page; still record each `was missing ...` gap and give every other candidate a `no_change` decision. For a `no_change` on a declared discipline or level page, include the page-specific `('keyword' N)` count in `reason`.
- **Keep the concept page's catalog generic.** After adding study-specific evidence paragraphs, do not repeat those findings inside the technique catalog. `check-concept-prose.py` compares all sentences on the page and fails the catalog duplicate; describe the technique and its design rule in the catalog, and keep the sample, effect, and study name in the evidence section.
- **Report the inaccessible links explicitly.** Include a short section for papers whose full text was paywalled, blocked, or unavailable, with the DOI or landing URL and the reason. Do not present an abstract-only capture as an ingested paper.
