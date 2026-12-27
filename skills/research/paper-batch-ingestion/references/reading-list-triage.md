# Reading-list PDF triage and mixed DOI/no-DOI batches

Use when the user sends a list PDF (or pasted list) of open-access articles and asks to ingest the relevant ones and report inaccessible links.

## Triage the list before fetching or drafting

1. **Parse printed entries into JSON.** Use `scripts/parse_reading_list.py <file.pdf>` or a small parser for the filled-circle bullets. Preserve the title, authors, venue, date, direct link and printed DOI. Wrapped URLs must have all whitespace removed; a trailing `| DOI:` is a separate field.
   **Validate every parsed DOI and strip table residue before use.** A PDF table artifact can fuse a DOI
   with adjacent cells (`10.1186/s41239-025-00572-8​|---|---|---|DOI:10.1186/s41239-026-00583-z`).
   Match `10\.\d{4,9}/\S+` first, prefer the DOI embedded in the entry's direct link, and drop the field
   when the two disagree and the printed line does not settle it; never let a fused string reach `doi:`,
   Crossref or the citation.
2. **Dedupe by DOI and normalized title before fetching.** Compare against `content/en/articles/` and `raw/papers/`; title normalization must absorb punctuation, case and line wraps. A DOI can be absent while a normalized-title match is exact, and newer pages may carry only an article title without the printed DOI. Report each duplicate with the existing slug; do not create a second page. A title-similarity score of 0.75–0.80 is only a hint: generic titles such as "Artificial Intelligence in ... Education: Opportunities, Challenges ..." can match a different paper. Open the candidate page and compare authors and DOI before dropping the entry.
   **`check-ingested.py` can report NEW for a page whose DOI sits beyond its first ~4 KB.** Long `ai_assist` lists push the `doi:` field past the header window, so a page already in the corpus reads as new. When a `NEW` line has an obvious title hit, run a normalized-title match across `content/en/articles/*.md` (case/punctuation stripped, `difflib` ratio at 0.9 or above), confirm authors, and report the existing page rather than drafting a duplicate.
3. **Classify the remainder before any download.** Use four buckets:
   - **Ingestible:** relevant research article or scholarly conceptual/review paper with full text accessible.
   - **Already ingested:** duplicate; leave it untouched and report where it lives.
   - **Excluded non-article:** edited-volume chapter, editorial, book front matter, or out-of-scope item. Name the reason; a book chapter is not a research article unless the user asks for chapters too.
   - **Relevant but inaccessible:** no full text can be retrieved. This is the class to send back as links when the user asks for them.

   **Apply the user's stated inclusion bar exactly.** A recurring "AIEd open access articles" list is
   governed by the request's own conditions — relevance to AI and education, open access, a retrievable
   full text. Do not add a journal-prestige or DOAJ filter: earlier waves of the same list ingested
   obscure OJS, proceedings and conceptual pieces beside well-known journals. Dedupe by DOI and
   normalized title, drop inaccessible and non-article entries, and let `source-credibility-gate`
   decide only records that cannot be verified at all. Report credibility-excluded items separately
   from the inaccessible links; never mix them into that list.

   **"Pre-registered" is not the same as a research pre-registration.** A title such as "Pre-Registered
   Quasi-Experimental Evaluation" can describe a completed study with methods and results; exclude only
   a registration or protocol record that reports no results. Conversely, a paper whose abstract says
   findings are "expected" or whose tables are labeled illustrative or simulated is a proposal, not a
   study.

   **Non-article records.** Exclude editorials, letters (including a publisher-labeled Letter with no
   new data), conference presentation slide decks (titles containing "Presentation at ..."), and
   Academia.edu/ResearchGate uploads with no journal venue or peer-review record. Report these as
   excluded non-articles, not as inaccessible links. A university "insights" or "faculty post" essay
   is commentary even on a .edu or .ac.ir domain; classify from the page's own category/metadata, not
   the domain. Preprints in the list (PsyArXiv, Research Square) are not peer-reviewed journal
   articles: keep them distinct, and when the user asks for all accessible items, ingest with the
   preprint venue, `confidence: low`, and an explicit not-peer-reviewed limitation; do not label them
   inaccessible.

   **A directly educational study with no AI condition can still be ingestible design evidence.**
   When the user supplies a study that manipulates an instructional design in a real learning task but
   does not test AI, do not mark it `non_educational` just because AI is absent: `evidence_context`
   describes the setting, and the page can inform an AI-supported design decision. Keep
   `evidence_context: educational`, but state in the synthesis, Limitations, and practice bullets that
   no AI condition was tested; treat AI personalization as an untested extension and never imply an AI
   effect. If the user's bar is strictly "AI intervention only," report the item as excluded instead.

   **Non-English full texts are not inaccessible.** If an accessible entry meets the user's
   research-article bar but its full text is in another language, keep it ingestible and draft the
   English page from the original. State in Limitations that the page was summarized from a
   non-English source, and include only claims and figures the original prints. Do not move it to
   the inaccessible-links list or silently drop it for language. For the page title, translate the
   printed title into English (prefer the article's own printed English title when present) and show
   `*Original title: <original>*` as the first body line beneath the English title; keep the
   original-language title in `## Citation`. Non-English sources often print decimal commas; do not
   convert `18,2` to `18.2` in a quoted figure, because grounding compares against the literal raw
   token — rewrite the sentence without the figure or quote it as printed.

   **A paper with simulated or illustrative results is not a completed study.** Grep the fetched raw
   text for `illustrative`, `simulated` and `synthetic`, and read the abstract's tense (for example
   "findings are expected to provide"). A proceedings paper whose tables are labeled illustrative
   or simulated, or whose abstract promises results, reports no collected data. Treat it as a
   proposal: exclude it from an "actual studies" batch and say why in the report; if the bar is only
   relevance plus open access, flag its status there and never present the illustrative numbers as
   findings. Do not rebrand it as a conceptual paper unless the authors do.

   **A closed-access entry is a rejection record, never a backlog entry.** A reading-list item the
   maintainer rules out for access — or one OpenAlex reports `oa_status: closed` with no repository
   copy — is handled through `scan-rejection-ledger`: verify the access status, add it to
   `rejected-sources.yaml` and `AIED-REJECTED.md`, and leave `AIED-BACKLOG.md` alone. When the user
   asks to "remove it from the backlog and mark it rejected", grep the backlog for its DOI and title
   first. The public backlog records work in progress and carries no outcomes, so the item is often not
   listed; if so, say the backlog had no entry and report the rejection records added.

   Do not turn a reading list into a single page, and do not silently drop a class. Keep counts: total entries, duplicates, new pages, excluded non-articles, inaccessible links.
4. **Fetch full texts before dispatching drafts.** Direct PDFs, repository mirrors and landing-page PDFs all count as access. An `ideas.repec.org` record is an abstract/index page, not a full text: search the exact published title for the journal-hosted PDF before calling it inaccessible. Verify   `%PDF-` magic bytes for every file; an HTML gallery viewer, a 403, a 422 `No file details found`, or a 504 page is not a PDF. **Read the first page and compare its printed title with the list entry before archiving.** An OJS `citation_pdf_url` can point to a different article or serve the whole issue, and a publisher's PDF endpoint can return an unrelated paper; a mismatched file is an inaccessible link, not a source. A ResearchGate or ACM landing page may yield usable full text through `web_extract` even when `curl` returns HTML/login chrome; a landing page that returns only abstract and references is abstract-only, not accessible.

   **A publisher block is not yet an access verdict.** When `curl` returns 403, 202, or 503 for a
   landing page or PDF endpoint, call `web_extract` on the HTML landing page (`/doi/<doi>` or the
   article page) before calling the entry inaccessible. For Wiley, the HTML `/doi/<doi>` page yields
   the full article while `/pdf/<doi>` can stall at "Extracting text from PDF…"; ScienceDirect,
   JMIR and Learntechlib pages also returned full text through `web_extract` after direct downloads
   were blocked. `web_extract` reports a saved path under `<AGENT>/cache/web/`; inspect its headings
   and results to confirm it is the full text, then prepend `# <verbatim title>` and a provenance
   comment and save it as `raw/papers/<slug>.md` (copy it under `raw/prefetch/`).
5. **Treat abstract-only or not-yet-formatted articles as inaccessible.** An OJS page with only an abstract and references, or a Frontiers `Original Research` page whose formatted version is still pending and whose `/pdf` endpoint returns a JSON 422, belongs in the reply as a link. Never draft from an abstract alone.
6. **Resolve the printed DOI and the printed link separately before drafting.** Run
   `curl -sL -o /dev/null -w '%{http_code} %{url_effective}' https://doi.org/<doi>`. Small OJS journals
   sometimes print a DOI that doi.org answers with 404 because the metadata was never registered, while
   the article landing page works; record `doi: null` for those and cite the working article URL rather
   than keeping a dead DOI because the PDF prints it. When the printed DOI belongs to EdWorkingPapers,
   a GI proceedings volume or Zenodo (`10.26300/…`, `10.18420/…`, `10.5281/…`), query DataCite
   (`https://api.datacite.org/dois/<doi>`) — a Crossref 404 is normal for those and is not a dead DOI.
   When the list prints no DOI, search DataCite and OpenAlex by the exact title before declaring the
   entry DOI-less. EdWorkingPaper citations take the working-paper series and number after the
   linked title: `(EdWorkingPaper No. 26-1656). Annenberg Institute at Brown University.` with the
   `10.26300/…` DOI as the title link, not a journal article tail.

   **The list is an index, not the citation record.** If the fetched full text prints a DOI, volume,
   issue or page range that the list or spec omitted, verify it and add it to the page's `## Citation`
   and DOI fields. Children told never to invent metadata will omit real values they find; read their
   spec-correction notes and patch the installed page. Check Crossref/OpenAlex record type or the
   landing page before ingestion: a list titled as research articles can still contain an editorial or
   a faculty blog post, which belongs in the excluded non-article bucket, not the inaccessible links.

   **Verify OpenAlex title hits before using them.** `api.openalex.org/works?search=` can return a
   different paper with a similar title, and bursts return 429; use the DOI endpoint when a DOI exists,
   require an exact normalized title (plus author) match for title searches, pace requests or retry on
   429, and take citation fields from Crossref/DataCite or the article landing page. A DOI printed on
   the article landing page can also 404 at `doi.org`; omit it and cite the working article/PDF URL.

## Mixed DOI and no-DOI manifest

A reading-list batch commonly mixes registered DOIs with OJS, conference or repository items that have no DOI, or whose printed DOI answers with 404. Keep two fields in each manifest entry:

- `doi`: only when `https://doi.org/<doi>` resolves, or when the venue record confirms registration.
- `url`: the verified article landing page or PDF URL for every no-DOI item.

The installer must branch:

- With `doi`: write `doi:` and `source_url: "https://doi.org/<doi>"`, and use that DOI link in `## Citation`.
- Without `doi`: write no `doi:` key, write `source_url` from `url`, and use the verified URL as the `## Citation` title link.

A copied installer that always formats `https://doi.org/{doi}` gives no-DOI entries a dead or empty citation link. Patch the installer before installing, and inspect the frontmatter of one no-DOI page after the wave. If a printed DOI returns 404 but the article page works, omit the DOI and cite the working URL; do not keep a dead DOI because the PDF prints it.

## Drafting and installing a large reading list

- **An "ingest any of these" reading list authorizes every accessible qualifying entry, not the
  six-item discovery cap.** Plan waves of at most ten drafting children, archive all sources first,
  and report the final counts rather than asking the user to choose a subset. Defer only entries
  that are inaccessible, non-articles, or fail the stated bar.
- **More than about eight entries: use a shared brief plus one spec JSON per paper.** Put the common
  contract once in `BRIEF.md` (section shape, word target, link and style rules, metadata JSON
  schema, full typed-facet vocabulary) and give each child only its spec path and slug. The child
  writes the body only (no frontmatter, no `## Citation`) plus the metadata JSON; the parent
  installer writes the frontmatter and appends the `citation` string already prepared in the spec.
  Fetch and archive every raw source before dispatching so both waves start at once.
- **Write enum and facet lists unquoted.** `level: ["higher ed"]` is valid YAML, but
  `validate-facets.py` keeps the quote characters and rejects the value as `level value '"higher
  ed"' is not in the level enum`. Use `level: [higher ed]`, `page_kind: [evaluation]`,
  `discipline: [math education]`; reserve double quotes for `authors:` and `sources:` only.
- **Capitalization-only pipes trip the audit.** `[[assessment|Assessment]]` and
  `[[scaffolding|Scaffolding]]` come back from `audit_recent_articles.py` as `REPORT redundant
  identity pipe(s)`. Reword the sentence so the link is bare or lowercase mid-sentence, edit the
  draft, and reinstall; fixing only the installed page loses the edit on the next install.
- **A child's reported `body_links` count can include synthesis links.** Put the body-link rule in the
  brief, then run `audit_recent_articles.py` after every wave; subagents may report six links that all
  sit in the synthesis blockquote. Patch those pages before the next wave, because
  `check-concept-first-mentions.py` reads the synthesis and will pass a page with zero body links.
- **Method enum labels are not concept wikilinks.** `[[bibliometric]]` dangles even though
  `bibliometric` is a valid `research_method` label; link only registered concept slugs, or leave the
  term plain. Rerun `enumerate_concept_candidates.py` after replacing a dangling link because the
  candidate set changes.
- **Put a new weave sentence in its own paragraph.** Adding one sentence inside an existing long
  concept paragraph makes the whole paragraph look newly added to `check-concept-prose.py`, which can
  trip its 150-word paragraph warning; a separate paragraph is checked as a short addition and keeps
  the weave legible.
- **Run `check-concept-integration.py` from the repo copy.** Its repo root is derived from its own
  path; invoking the copy under `<AGENT>/` reports every slug as `no such article page` and
  still exits 0. Use `python3 tooling/scripts/check-concept-integration.py <slugs>` from the repository.
- **Declared discipline and level pages need their synthesis first mention linked.** After install,
  `check-concept-first-mentions.py` asks for `[[reading-education|reading]]`, `[[math-education|…]]` or
  similar at the phrase used in the synthesis; add the piped link to the draft and reinstall.
- **Make the first-mention contract a metadata rule in `BRIEF.md`.** State that every concept slug the
  child declares in its metadata JSON must be piped-linked at its FIRST mention in the draft — in the
  synthesis blockquote when it is named there — and tell the child to drop a tangential facet it cannot
  link naturally instead of declaring it. Children reliably link concepts in body paragraphs but leave
  the synthesis occurrence plain; a brief that says this cuts flagged pages in a wave sharply.
- **Validate the children's metadata JSON before installing.** Run a script over `meta/*.meta.json`
  checking the closed installer enums (its `VALID_*` sets) and every facet slug against
  `src/data/facetVocab.ts`; catching an invalid value before install beats repairing installed pages.
  Common near-misses: `audience` takes `administrators` or `institutions` (not `institutional leaders`), `discipline` takes `cs education` (not `computing education`) or `engineering education` (not `civil engineering education`).

## Final reply shape

When the user asks for the links to items you could not access, send **only those relevant-but-inaccessible links**, one per line with a one-line reason (publisher timeout, abstract-only, no formatted PDF yet). Keep other classes as separate counts or bullets: duplicates and their existing pages, new pages ingested, and excluded non-articles. Do not mix duplicate links or the book-chapter link into the inaccessible list. Report that nothing was pushed unless the user separately authorized a push.

**Publisher outage → backlog, not inaccessible list.** When the user asks to park entries from a named publisher (for example Springer / `10.1007`) in `AIED-BACKLOG.md` while its site is down, scan the parsed list for that publisher or DOI prefix, add only those entries to the backlog in the current scan section, and keep them out of the inaccessible-links list; report the count and that the backlog changed. If none appear, say the list contained none and leave the backlog untouched.
