---
name: paper-batch-ingestion
description: "Use when PDFs arrive to ingest, singly or as a batch."
category: research
---

# Ingesting a batch of papers

The wiki's full ingestion procedure lives in the user-owned wiki skills (`research-wiki`,
`wiki-concept-narrative`, `research/wiki-faq-pages`, `wiki-batch-ingestion-qa`) and cannot be edited by
a curator-managed agent. This skill carries only the rules that decide whether a batch comes out right,
written where they can be kept current. See references/ingest-gate-quirks.md; references/journal-archive-search.md

## Adjacent research

If a paper is about AI but was not conducted in an educational setting, use the
`adjacent-research-ingestion` skill and `<WIKI>/docs/adjacent-research.md` before drafting. Record a
Tier 1, 2, or 3 disposition first; a related subject is not a reason to ingest. Tier 1 article pages
set `evidence_context: non_educational` or `mixed`, separate the measured result from the education
bridge, and state what remains untested. Tier 2 cites the original publication directly in a concept
and never invents an internal article slug. Tier 3 stays in the private backlog.

## Author-search batches

- **Enumerate, filter by the intended window, then screen by topic.** For an author search URL, collect every
  hit with its submission date and authors before fetching; apply the user's publication window (for a
  rolling "past year", 12 months back from today) to submission dates, and keep only papers that actually
  concern the requested domain. An arXiv author query mixes namesakes — the same surname and initial can be
  different researchers — so a topic match is the filter, not the query alone.
- **Dedupe every passing hit by arXiv ID, DOI, and normalized title across `content/en/articles/` and
  `raw/papers/`.** A preprint can already live as its published-DOI page under an unrelated slug, so one
  lookup returning zero is not proof it is new. Report which hits were already ingested and name any older
  un-ingested in-domain paper just outside the window instead of silently including it or dropping it.
- **For a same-author sweep, query the ORCID works API and cross-check its omissions.** Parse
  `group[0].work-summary[0]` for title, year, type and DOI, then screen by topic; ORCID can miss
  conference papers and recent deposits, so verify with a title/author search before calling the list
  complete. See `references/author-search-discovery.md` for the request recipe and the rule for a
  hybrid request that supplies PDFs and also asks for related papers.

## Venue-archive search (ACL Anthology)

- **Search by venue pages and site queries, then read the paper page's Month and Year fields.** A
  `site:aclanthology.org 2026 …` query plus the event or volume page finds candidates; the year in a
  volume ID is not enough for a rolling window because venues spread across a year. Filter on each
  paper's Month/Year and exclude a whole venue whose month falls outside the window (for example
  March events when the window starts in June).
- **Take ACL Anthology metadata from the landing page, not only the PDF header.** The landing page
  carries the complete author list, venue string, page range and DOI; a two-column page-1 extraction
  can drop a middle author or flatten the header. Use the landing page for frontmatter and
  `## Citation`, and use the extracted PDF body for results.
- **Dedupe by anthology ID/URL as well as normalized title before calling a candidate new.** Education
  papers from ACL/EMNLP/BEA/AIME are often already in the wiki under different slugs; check both
  `content/en/articles/` frontmatter `source_url` and `raw/papers/`. Search for an arXiv/preprint
  version too: an older page may use the preprint's working title and slug while the archival paper
  uses a different published title, so a new-title lookup misses it. Confirm same-study identity by
  author list plus distinctive printed statistics; if it matches, skip the new page and report where
  the existing page lives. Report the duplicates and keep the shortlist to un-ingested items.
- **A broad education search is a candidate list, not authorization to ingest every hit.** ACL 2026
  and EMNLP 2026 each contain thousands of papers; education-adjacent items are dozens to hundreds.
  Return a shortlist grouped by venue/theme with links and one-line topics, verify the links resolve,
  say it is not exhaustive, and let the user choose the batch instead of silently creating a large
  number of pages.
- **When the user asks to ingest the relevant papers, treat that as authorization for a bounded batch,
  not another search.** Apply their stated bar exactly, cap new pages at about six per run, and report
  which candidates were excluded and why; do not ask for a second confirmation or dump dozens of pages.
- **The inclusion bar is request-specific and must be restated.** For a "real papers only" request,
  accept full archival papers with actual non-self-report evidence; exclude posters, WIP/demo
  submissions, opinion or position pieces, no-data proposals, and studies whose only evidence is
  self-reported. A prior permission for a no-data useful tool/model/benchmark whose artifact is shared
  online is an exception, not a standing rule: do not carry it into a stricter request. Confirm the
  full PDF is a real paper with results/tables or behavioral data before drafting.
- **Treat a conference and workshop version of the same study as one source.** When a candidate appears
  on ACL Anthology and OpenReview with the same authors and printed statistics (same sample, rates,
  and result counts), the second is a version, not a new page; keep the archival paper page and add no
  duplicate. Verify two or three figures from the two PDFs before deduping.
- **OpenReview PDF endpoints may challenge scripted fetches.** If `curl` returns 403/HTML for
  `/pdf?id=<note>`, load the forum page in the browser, wait until `document.title` leaves the
  "Verifying your browser" state, then fetch `/pdf?id=<note>` with `credentials:'include'` and write
  the returned base64 from the Python wrapper; `browser-mediated-download` has the full transfer
  recipe. `web_extract` on the PDF URL is a read-only fallback for text when you do not need the raw bytes.
- **NeurIPS / OpenReview candidates need three lookups before a PDF.** Confirm the paper on
  `neurips.cc/virtual/2026/` (poster pages carry the full author list, track, and abstract), search
  the wiki for an arXiv version already ingested under another slug, and check the GitHub project page
  for a camera-ready PDF when arXiv has none. If `curl` is blocked, `api2.openreview.net/notes/search?term=<title>`
  still returns the forum id for the browser download. For OJS proceedings — issue TOC to landing-page `citation_pdf_url`, section/page triage — see `references/venue-archive-ojs.md`.

## Reading-list and digest PDFs

A list PDF is a candidate index, not a source: do not archive or draft it; reconcile entries first.

- **Parse with `scripts/parse_reading_list.py <file.pdf>`**: filled-circle bullets, wrapped URLs, and `Direct link:`/`DOI:` fields become JSON. Use `pdftohtml -xml` annotations only for abbreviated links; prefer direct PDFs.
- **Triage and dedupe before fetching**: duplicate, ingestible, not-ingestible (book chapter in an edited volume, editorial, no-data, out of scope), or relevant-but-inaccessible (reply with the link). Dedupe by DOI and normalized title first. Never silently drop entries.
- **A printed PDF link can still be HTML or a bot challenge.** Verify `content-type` and `%PDF-`; use the browser route for HTML and archive real PDFs when served; see `references/publisher-pdf-endpoints.md`.
- **Mixed DOI/no-DOI lists need a verified URL fallback and a clean report.** Carry `doi` and `url`
  separately; omit an unregistered DOI and use the working URL in `source_url:` and the Citation when no DOI resolves. Report duplicates, new pages, excluded non-articles, and inaccessible links separately, and when the user asks for inaccessible links send only those. See `references/reading-list-triage.md` (also: simulated-data screening, unquoted facet lists, large-list delegation).
- **A journal issue page is not a flat list of research articles.** Read each item's abstract and section label before fetching: `Articles & Essays` can contain a course-design essay with only a planned study, and `Dialogues` are dialogic essays. Ingest the empirical studies and empirically grounded reflective studies; report essays and dialogues separately as accessible but excluded non-research pieces rather than calling them inaccessible.

## Order of operations

0. **When the request includes fetching and integrating remote commits, rebase before selecting the batch.** Run `git fetch origin`, inspect both `origin/main..HEAD` and `HEAD..origin/main`, stash only unrelated tracked edits by explicit path (`git stash push -- <paths>`) so untracked scratch and batch outputs stay in place, then `git rebase origin/main` and restore the stash before committing. Remote concept and FAQ changes can alter candidate pages and aliases, so select and enumerate only after the rebase; confirm the ingest commit does not include the unrelated stashed files.
0. **Repoint every copied helper before running it.** Wave helpers carry an absolute `base = .../ingest_...`; a copied `fetch_crossref.py` can read the previous batch's `dois.txt`, and running a copy from a sibling replacement directory overwrites the active wave's `selected.json`, `batch_meta.json`, and `specs/` while the sibling stays empty. Set `base` from `Path(__file__).resolve().parent` (or edit it), confirm printed DOIs/slugs match the new manifest, and copy helpers from the last full-wave archive; a reading-list batch may omit `select_top10.py` or `make_slugs.py`. For replacements and ranked-backlog parsing, see `references/wave-helper-hygiene.md`.
0. **Use the shipped skill scripts before writing a step of your own.** The pipeline is already
   scripted: `skills/batch-intake-reconciliation/scripts/identify_batch.py` (page-1 identity and DOI
   dedupe), `skills/research/paper-batch-ingestion/scripts/enumerate_concept_candidates.py` (the gate's
   exact candidate set), `skills/concept-screen-record/scripts/apply_screen.py` (weaves, screen blocks,
   `updated` bump, `ai_assist` dedupe), `skills/research-wiki/scripts/facet_copy.py` (`connected_*`
   lines across twins; set `WIKI_REPO=<WIKI>` when calling it from the skills directory),
   `scripts/digit_grounding_check.py`, and the extraction scripts inside `batch-document-ingestion`.
   List them (`find <AGENT> -maxdepth 4 -name '*.py'`) before hand-rolling an archive or
   screen-applier script; an ad-hoc version duplicates tested behavior and drops its guards (mismatch
   refusal, reason shape, twin sync).

1. **Identify before archiving.** For each PDF: `pdfinfo` for page count, then `pdftotext` page 1 for title,
authors, journal and DOI. Do not start work from the filename.

   **A two-column report needs its reading order rebuilt first.** Plain `pdftotext` and `-layout` emit the
   columns as horizontal bands, so a sentence about faculty workload runs into an unrelated clause from the
   other column, and a quoted phrase that crosses the break will never match the source. Rebuild the text from
   `-bbox-layout` coordinates (`multicolumn-pdf-text-extraction` has the script), then land THAT text as
   `raw/papers/<slug>.md`: `verify-number-grounding.py` compares against the raw copy, so a clean extraction
   left only in scratch means the gate ran against mangled text.

   **The page `title:` is the source's printed title, not a headline you write.** Copy the citation
   link text byte-for-byte into `title:` and make the raw H1 the same title (not `# Full text (...)`);
   `audit_recent_articles.py` otherwise reports a false `title differs from raw record`.
   **Non-English source titles:** translate into English for `title:` (prefer the article's own printed
   English title), keep the original title in `## Citation`, and put `*Original title: <original>*` as
   the first body line before `> **Synthesis:**`; use the English title as the raw H1 too. An installer
   that requires the draft to start with `> **Synthesis:**` rejects that line; install the
   synthesis-first body, then prepend the original-title line and add the revision entry, or teach the
   installer to accept it. A later translation request covers existing pages: scan every `title:` line,
   translate the non-English ones, prepend the original-title line, and append a revision `ai_assist`
   entry.
   **All-caps or styled titles: take the sentence-case title from Crossref.** Use its `title` for both
   `title:` and the Citation link text; the record also settles authors, volume, issue, pages, and
   online-first status (`Advance online publication.`). A `doi.org` 403 is a bot block; pace Crossref
   429s or use the PDF citation block when it prints the full record.

   **Include issue in the citation tail when Crossref supplies one.** A copied archive script that joins
   only volume and page silently drops `issue`, which mis-cites MDPI and Online Learning articles
   (`Education Sciences, 16(9), 1470`; `Online Learning, 30(S1), 55-77`). Read `volume`, `issue`,
   `page`/`article-number` from the same Crossref record, format the issue in parentheses after the
   volume, and omit it when Crossref leaves it empty.

   **Crossref can omit an author or shorten a compound surname; verify the byline.** Crossref's author
   list can be shorter than the PDF byline, dropping a middle author on an OJS article, or it can truncate a
   compound or multi-part surname to its last element. Compare each name, its spelling and the order with the
   PDF title page; when the PDF prints more or fuller names, use the PDF's full order and spelling for
   `authors:` and the citation, and use Crossref only for title, volume, issue, pages and date.
   Generate APA names from Crossref's separate `given` and `family` fields or the PDF byline, never by
   splitting a flat `Given Family` string on whitespace: that drops the first element of compound surnames
   and produces an author list that looks plausible but is wrong. An installer that receives only a flat
   name list cannot recover the family boundary; carry the structured byline into its metadata. **Crossref
   can also swap `given` and `family` for a whole surname-first byline** (it records `Surname Given` as
   given=Surname, family=Given). Compare the structured pairs with the PDF title page and swap them back
   before building `authors:` and the APA citation; otherwise the synthesis names the real surname while
   the Citation prints the given name as a surname, and `check-article-style.py` reports that the synthesis
   does not name an author in its first sentence. Patch the spec or manifest name pairs too, not only the
   installed page, so a rerun does not restore the reversal.

   **DOI and year fields for reports and accepted manuscripts.** A report PDF can omit its DOI while the
   publisher's landing page carries one; check the publication page before declaring "no DOI", and cite
   only the DOI that identifies that exact report/version. An accepted manuscript with no DOI or URL cites
   the venue with `(accepted manuscript)` and no link; `check-article-style.py` may warn about the missing
   source link, which is preferable to inventing one. A journal PDF footer may print an issue year that
   differs from the online-first date; take `published` and the citation year from the online publication
   record and keep the volume/article number as Crossref reports them.

   **A journal-template PDF is not proof of a journal venue.** A manuscript typeset for a Springer journal
   can be an OSF preprint: query Crossref by title or DOI and read `type` and `publisher`;
   `posted-content` from Center for Open Science means cite `OSF Preprints.` with the version DOI, set
   `venue: "OSF Preprints"`, and say plainly in the report that the piece is not peer-reviewed. Pull the
   posted date and author list from the OSF preprint API, not from the template filename. Crossref can omit
   `container-title` for a `posted-content` record entirely, so a manifest builder that indexes
   `container-title[0]` crashes before writing specs; fall back to `OSF Preprints` instead of treating the
   record as malformed.

2. **Dedupe with the repo's own checker**, not an ad-hoc grep:

   ```bash
   python3 tooling/scripts/check-ingested.py --slugs-file dois.txt
   ```

   It exits 1 if any DOI is already ingested and names the owning page, reading the article's
   `doi:` frontmatter first and falling back to the paper's own DOI in the head of
   `raw/papers/<slug>.md`. The exit is per batch, not fatal: when the user announces N PDFs and one line
   reads `ALREADY INGESTED -> <slug> (frontmatter doi)`, read the per-line output, keep landing and
   drafting only the new inputs, and tell the user which input was the duplicate and where its existing
   page lives — do not abort the batch or draft a second page. A batch of publisher PDFs re-sent to you is
   the common case: the titles match exactly under slugs that look nothing like the filenames, so a
   filename-level glance says "new" for a corpus that already holds all of it.

   **A `raw/papers/` hit without a page is an unfinished ingest** — confirm the page exists and resume.

   **Never dedupe on DOI against page frontmatter alone.** Older pages in this corpus carry only
   `sources: raw/papers/<slug>.md` and no `source_url:` or `doi:`, so a DOI query returns zero hits
   for every input however many are ingested. Confirm the field exists before trusting a zero:

   ```bash
   grep -l '^doi:' content/en/articles/*.md | wc -l
   ```

   If it returns 0, dedupe on (a) the DOI printed inside `raw/papers/<slug>.md` and (b) a
   normalized-title match against `title:` (lowercase, punctuation stripped, stopwords removed,
   `difflib` ratio or token Jaccard at 0.9 or above). Report the match; do not draft a second page.

   `grep -rl -F '<doi>' content/ raw/` returns every page whose **reference list cites** that DOI, so a
   batch of six hits can mean the paper is new and simply well cited. One run reported six hits for two
   untouched papers, all of them bibliography lines. A hit in a page's `source_url:` is an ingestion;
   anything else is a citation. Report which page already holds an ingested paper rather than silently
   dropping an input the user counted. Two files with the same title are often different papers; two
   batches of the same paper are often different filenames.

   **A DOI or title hit may be the same study re-served.** Confirm identity by two or three printed
   statistics (paired means, a test statistic, a scale score) rather than by the title: identical numbers
   mean one study and one page, and the only edit is the metadata the earlier version lacked — typically
   journal volume and page range in `## Citation`. The procedure is in `preprint-to-publication-update`;
   do not draft a second page and do not rewrite a body whose figures already match.

   **Post-ingest duplicate audit is a corpus check, not another `check-ingested.py` run.** Once the new
   DOI is in `content/en/articles/`, `check-ingested.py` reports that page as already ingested, so it
   cannot prove the install created no duplicate. Run `python3 scripts/check_duplicate_articles.py`
   (in this skill) over all English article frontmatter: it compares normalized DOIs and exact
   normalized titles and exits 1 on any duplicate group.   Run it after rebasing onto fetched remote
   commits as well as after the batch, especially when the push request explicitly asks for a
   duplicate check; `check-slug-uniqueness.py` tests only slug collisions, not duplicate papers.
   **When the audit names a new page as a duplicate of an older page, keep the older, richer page:**
   delete the new article, restore any concept page it wove into to its pre-wave state, remove its
   `concept-screen.yaml` block, drop its backlinks and delete its stale backlog line, then take the
   next accessible backlog candidate so the authorized count still lands. The older duplicate often
   has no `doi:` frontmatter, which is why a DOI lookup stayed quiet until the whole-corpus title
   audit ran; leave the backlog entry removed once it is identified.
3. **Land the source copies in the same step as the page**, because the gates read them and their absence
is silent: `pdf-sources/<slug>.pdf`, `pdf-sources/<slug>.pdf.txt` (`pdftotext -layout`), and
`raw/papers/<slug>.md` (the same extraction). Both directories are gitignored. `verify-number-grounding.py`
prints `[no raw source found - cannot verify]` and exits 0 for a page whose raw file is missing, so a
half-copied batch reads as fully verified. When a publisher PDF is blocked or serves HTML, do not leave a
0-byte or HTML file named `pdf-sources/<slug>.pdf`; build `raw/papers/<slug>.md` from the full text saved
by `web_extract` under `<AGENT>/cache/web/`, copy that extraction to `raw/prefetch/`, and record the
HTML provenance in the raw header. Start that raw file with `# <verbatim title>` before the cached body: cached pages often print the title as a line-broken heading that the title audit reads incorrectly. Use `pdf-sources/` only for a real `%PDF-` file.
4. **Slug as `<first-author>-<claim>-<year>`,** and give the article page only that one file to write.
   Build the DOI-to-slug map and assert every slug is lowercase, hyphenated, and collision-free
   **before** downloading PDFs or creating `pdf-sources/`/`raw/papers/` files. A generator that
   joins title words with spaces produces filenames with spaces; renaming afterward has to touch
   three trees and can leave the manifest, installer, and raw archive pointing at different names.
5. **Screen concepts and FAQs after the prose exists,** then record the screen. Links and facets count as
declarations, so a record written from frontmatter alone comes back short.
6. **Gates, then one commit.** See "Gates that matter for a batch" below.

## Classify the paper before writing anything about it

- **Check the record type before fetching.** Crossref `/works/<doi>` (and OpenAlex) returns `type`: drop `editorial` and `study-registration` records before download when the request excludes editorials or preregistrations — a registered review protocol is not a completed review.
- **Empirical:** numbers go in the body only if they appear in the raw text. State figures exactly as the
  source prints them; a rounded value can fail grounding when the source gives three significant figures.
  A PDF extraction can also corrupt a printed numeral: a decimal point rendered as a colon (`M ¼ 41:58`)
  still counts as what the source prints. Do not silently normalize it to `41.58`; rewrite the sentence
  without that figure, or quote the extracted token, and leave the raw archive unchanged. The same
  applies to comma-decimal sources: `18,2 / 20` copied as `18.2` fails grounding because the raw
  archive prints a comma; quote it as printed or rewrite without the figure.
- **A paper titled "framework" can still be empirical.** Read the abstract for a sample and an analysis
  before choosing `page_kind` / `research_method`: a paper proposing a framework may report a survey or
  SEM with hundreds of participants and belongs under `[evaluation]`, not `[framework]`. Classifying from
  the title forces a no-data disclaimer onto a paper that reports data and breaks the page's evidence shape.
- **When a title or abstract claims "human expert" or "human-level" performance, check the human reference.** If the raters were trained undergraduates, a small convenience sample, or the authors' students, say so in Limitations and do not repeat "expert" as if domain experts were benchmarked; the title can outrun the design.
- **Quote the results text, not the abstract, when the two disagree.** An abstract compresses subgroups
  into one range and the body splits them: an abstract reading "private and charter schools score
  0.23-0.44σ lower" sat above results giving charter schools 0.23-0.33σ against traditional public
  schools, with the private-school figures elsewhere. Copying the abstract ships a number no estimate in
  the paper supports, and grounding cannot catch it because the sentence really is printed on page one.
  Locate every headline figure in the results text or its table, write that per-group value, and say in
  the report that the abstract's range merges the groups. **If the narrative and the paper's own table
  disagree on a path or coefficient, report the table value and name the inconsistency in Limitations;
  leaf grounding only proves a number was printed, not that the prose picked the right one.** The same
  pass catches the reverse defect — a scale number in the abstract that the body reports for a subsample
  only (one paper's "two years after adoption" gain is the third treated spring, not the first).
- **Keep the authors' own hedges when summarizing limitations.** "Has yet to fully accommodate X" means X is not yet fully covered, not that the framework excludes X or is "bounded away from" it. Compress the wording, never the scope qualifier; an overstrong limitation becomes a false claim about the paper's design.
- **A working paper with no DOI cites its series and number, with no link.** `(Discussion Paper #2026.16),
  MIT Blueprint Labs` or `(BFI Working Paper No. 2026-82), Becker Friedman Institute` is the whole citation;
  do not substitute the repository homepage, which resolves but is not the paper. Say in the report that
  the source prints no DOI, and do not describe the paper as peer-reviewed when its own front matter says
  it has not been reviewed.
- **Conceptual, or a design proposal:** add the italic no-data notice and present every figure it cites about
  other studies as an attributed claim, not as its finding. Say in the page (and the report) why you called
  it conceptual, ideally quoting the authors' own description of their contribution. When a conceptual or
  framework paper also analyzes existing public records or reports a simulation, keep the notice but name
  that basis in it (for example, "human-only comparison is secondary analysis of existing public revision
  logs; human-AI results are simulation only"), so "no new data" does not contradict the page.
  Match the page kind to the contribution: a paper that proposes a named framework or developmental model is
  `page_kind: [framework]` with `research_method: [theoretical analysis]`; a position or argument essay is
  `[commentary]` with `[position paper]`; a review is `[synthesis]`. Cite a Preprints.org manuscript as
  `Preprints.org` with its `10.20944/preprints...` version DOI and note in Limitations that it is not
  peer-reviewed.
- **Proof-of-concept evidence deferred elsewhere** ("detailed in manuscripts under review") is not a result.
  Treat such a paper as conceptual.
- **Exploratory preprints and course projects:** if the authors describe the work as an exploratory
  course project, a preprint under review, or say sample counts, model configurations, or prompts were
  not preserved, still ingest it when the user asks, but set `confidence: low`, cite `arXiv preprint.`
  with the DataCite DOI `10.48550/arXiv.<id>` when printed, state the preliminary status and missing
  reporting in the synthesis and Limitations, and record no concept weave where the result is too
  provisional to change a page's claim. Do not present it as a peer-reviewed benchmark. A conceptual or
  other preprint deposited on Zenodo or OSF uses that repository's version DOI and venue (for example,
  `*Zenodo*. Preprint.`), states that it is not peer reviewed, and is not relabelled `arXiv`.

## Books, reports, and practitioner toolkits

- **Identify the document type from the PDF, not the filename.** Read `pdfinfo` and the title/copyright
  pages for publisher, year, ISBN, DOI, and license. A scholarly multi-chapter synthesis is
  `page_kind: [synthesis]` with `research_method: [literature review]`; a practitioner guidance report
  or toolkit is `page_kind: [commentary]` with `research_method: [position paper]`. Use
  `evidence_context: educational` when the document concerns education, and add the italic no-data line
  saying whether it is a synthesis, guidance report, or conceptual paper.
- **Reports with no DOI still get a verified citation URL.** Use the publication page URL in
  `source_url:` and the `## Citation` link, omit `doi:`, and verify the URL returns 200 with
  `curl -sIL`. Archive the real `pdf-sources/<slug>.pdf`, `.pdf.txt`, and `raw/papers/<slug>.md` with the
  same metadata header before drafting.
- **Longer detailed summaries target 1,800–1,950 body words; the 2,000-word budget is a report note,
  not a hard failure.** When the user asks for a longer, more detailed summary of a book, keep the
  synthesis at 150–220 words, give 5–7 Key Findings, and target about 1,800–1,950 body words.
  `audit-article-sections.py` prints `over the 2000-word budget` as a cleanup note and still exits 0;
  exceed the target only when the user explicitly authorizes a long special article. Read the
  introduction, conclusion, and each chapter's “Main Takeaways” or conclusion rather than recapping
  chapter by chapter. Quote only figures the raw extraction prints; never derive totals.
- **A user-requested special article summary uses the user's title, not the source headline.** Put
  the requested title verbatim in `title:`, keep the source's own publication status in Synthesis,
  Limitations and the Citation (for example, “investigative report, not a published or
  peer-reviewed research study”), and state the practical education implications in their own
  section. A 2,000+ word page is acceptable only when the user explicitly permits it; the normal
  article budget still applies otherwise.
- **A book can justify a concept-page rewrite, not just an article.** If the user asks to enhance or
  rewrite a concept page from the book, rebuild that page's argument around the book, keep all
  previously connected articles represented in the body, add the book to `connected_articles`, and record
  the gap with `was missing ...` in `concept-screen.yaml`. A whole-page rewrite makes every sentence new to
  `check-concept-prose.py`: reword a body claim repeated in Common Misconceptions instead of deleting the
  misconception.

## Keep a scan batch inside the turn budget

- **Keep the scan-source name out of public commit messages and backlog headings.** Name a batch by
  "open-access scan" or the direct publisher/registry, not the aggregator that surfaced it. The owner's standing
  preference is that the aggregator name not appear in git history or in `AIED-BACKLOG.md` headings/section
  prose. If asked to remove it from commit messages, also grep the backlog and working tree and scrub those in a
  revision commit; the rewrite procedure lives in `git-history-pii-scrub`.

- **A batch the user hands over is authorized in full; the six-article cap is for discovery scans.** When the
  user supplies N PDFs (including batches larger than six), ingest all of them; for N above the concurrent-child
  ceiling, split into waves of at most ten drafting children and keep screening, weaves and the commit in the
  parent. Do not trim a user-supplied batch to the scan cap. A user-requested "first set of N" from a backlog or
  candidate list is likewise authorized for that N; prefer full-text-accessible candidates, remove the
  ingested entries from `AIED-BACKLOG.md` and lower its ranked count, and report links for any candidate
  whose full text could not be retrieved. Before fetching, run `check-ingested.py --slugs-file` over the
  shortlist: a backlog can retain an entry already ingested under a page that lacks `doi:`, so remove those
  stale entries and pick replacements rather than counting them as new. Run
  `python3 <AGENT>/research/paper-batch-ingestion/scripts/check_duplicate_articles.py`
  over the corpus before dispatch as well: a new OSF version DOI can leave `check-ingested.py` quiet
  while the normalized title already exists on a page with no `doi:` frontmatter; drop the new draft,
  keep the older page, and remove the stale backlog line. Decrement the ranked count for the
  total deleted (new ingests plus stale removals), not only the pages created. **Recompute the counts from
  the actual bullet lines rather than trusting the existing header and scan sentence:** the header and the
  scan sentence can disagree, and a wrong count is carried forward if you only decrement. Count `- [` bullets
  in the ranked section and in the whole file, set the header's ranked count and the scan sentence's total to
  those counts, and remove only the selected lines. Also update any prose in the dated scan section that
  restates the total (for example `All N new candidates are queued here`): the removal script only edits the
  header count, leaving the section sentence advertising the old number.
- **A backlog entry that returns only an abstract is not a full-text candidate.** Check the fetched
  content, not the DOI status: a publisher page can be listed as open access and still return only
  an abstract, while another publisher's page yields full article text. Skip abstract-only entries,
  leave them in the backlog, and take the next accessible entry; do not create an abstract-only page.
  A paywalled entry is handled the same way: leave it in the backlog, use the next accessible item,
  and state in the report that the skipped item remains queued. **Replace inaccessible entries in
  place rather than renumbering the batch:** keep the surviving selected items, append the next
  accessible ranked entries to `selected.json`, rerun the metadata, slug, and spec generation, verify
  the surviving slugs did not change, and move any already-downloaded PDFs to the regenerated slugs.
  Delete discarded zero-byte or HTML files from `pdf-sources/` before extraction, and report the
  skipped DOI separately from the replacements. **A manually downloaded replacement PDF must use the
  regenerated slug, not a provisional filename:** `make_slugs.py` can assign a different slug after the
  swap, and `extract10.py` prints `BAD <slug> 0` for the missing file while still exiting 0, so assert a
  non-empty `raw/papers/<slug>.md` exists for every selected slug before dispatching drafts. **On the
  next run, seed the selection script's skip set with known blocked or out-of-scope DOIs so they do not consume the
  shortlist again;** keep them in the backlog and skip only selection. **A discarded candidate's metadata
  file can inflate the next fetch count.** Re-running `fetch_meta.py` after replacing a blocked DOI can
  print `saved 11` for a 10-item batch because the discarded candidate's `meta/*.meta.json` remains on
  disk; trust `batch_meta.json`/`selected.json` and `jq -r '.[].slug' batch_meta.json` for the wave
  list, and do not extract or dispatch every file left in `meta/`. See
  `references/publisher-pdf-endpoints.md` for the direct PDF patterns for Frontiers and MDPI, the
  Springer shell and paywall responses, and the content-type/magic-byte check before archiving.
- **Full-text access does not make an out-of-scope item ingestible.** Screen each ranked backlog
  candidate's topic before fetching, drafting, or adding it to a multi-wave manifest; rank order and
  backlog membership are not topic judgments. A manifest builder that selects by publisher prefix
  alone (for example, “first 100 Frontiers DOIs”) will pull clinical or diagnostic-medicine papers
  into an education batch; filter on title and abstract, and replace those items from the same ranked
  section before fetching. An accessible diagnostic-medicine or other off-domain review stays in the
  backlog while the run takes the next in-domain item; report scope skips separately from
  inaccessible items. **A journal whose title contains AI is not proof of AI content:** an intervention
  study in an AI, Brain and Child issue can report none. Read the abstract and grep the raw text for
  `AI|artificial intelligence|machine learning` before fetching or dispatching, and skip it when the
  study itself is not about AI.
- **Cap new articles per unattended run at about six, and write each page before reading the next paper.** Selecting ten or more papers, fetching all their texts, and only then planning the pages spends the run on reading; the cron run can stop at the turn ceiling, deliver its compaction or planning summary, and still be marked `last_status: ok`. Pick a ranked shortlist, then for each paper read full text → write its article page → move to the next. Track turns and reserve the last ~20 for weaves, gates, commit and report.
- **A cron status of `ok` is not proof of an ingest.** Before reporting a scan's status, check `git log --oneline` since the run start, `git status --porcelain`, and `content/en/articles/<slug>.md` for the selected slugs. A failed run may have left only `raw/papers/` and `pdf-sources/` files (which are gitignored) and no commit; resume from those staged raw files instead of refetching.
- **A user-supplied PDF that closes a backlog entry resolves that entry.** Search `AIED-BACKLOG.md` for its DOI/title and check `<AGENT>/cron/output/` for the screen; delete the awaiting-full-text item after ingesting and decrement `**Total backlog:** N`.
- **A scheduled job that exhausts its turn budget needs its prompt capped.** Put the per-run article cap and incremental-writing rule into the job prompt; the ceiling itself is `agent.max_turns`. Back up `jobs.json`, verify with `cronjob_manage list` (preview only; confirm the new prompt text), and preserve the other job fields.
- **Mine the stopped run's output before re-reading sources.** Its saved output under `<AGENT>/cron/output/<job_id>/<timestamp>.md` often holds the selected slugs, metadata, facets and weave targets; extract one spec per slug and pass each with `raw/papers/<slug>.md` to a drafter instead of repeating the run.

## Drafting in parallel, weaving yourself

- **Send only fields the delegation backend accepts.** With the default backend, a task object carrying
  `description` is rejected and none of the batch starts; send `goal` and full `context` (plus
  `images`/`output_schema` when needed). Keep the brief path, spec path, raw path, output paths and
  return format in `context`, since the child sees no other context.

A batch of five to ten papers drafts roughly ten times faster as one subagent per paper, and the split
that works is: children write ONLY the article page (raw text path, slug, verbatim title, the frontmatter
key order, the section contract, and the gates to run), while the parent does the concept screen, the
weaves, the twin sync and the commit. Screening and weaving is where judgment lives and where a wrong
call costs a page's argument; page drafting is transcription against a contract.

- **Large multi-wave runs: put the common contract in one shared `BRIEF.md`, not in every child task.**
  For a 100-paper request split into waves of ten, write the full drafting and metadata contract once
  to scratch, give each child only its slug plus “read BRIEF.md and your spec,” and have it return a
  compact JSON line (`slug`, `status`, `words`, `body_links`). **Put that instruction in every task's `context` field, not only in its `goal`:** a task object that carries only the goal starts without the brief path or spec path and has to be steered after dispatch; a ten-task wave with goal-only goals wastes a turn. Repeat the full brief inside ten tasks per wave and the delegation context dwarfs the work. Store specs, drafts, metadata, and wave order
  in one manifest; children write body-only drafts plus a small metadata JSON (facets and page kind),
  and the parent's installer builds the frontmatter and Citation. Keep the manifest order as the wave
  boundary so an installer can derive its ten slugs instead of retyping them. Make the metadata
  contract explicit (`kind`, `rm`, `methods`, `disc`, `level`, `audience`, `found`, `ped`, `tech`,
  `assessment`, `ethics`, `institutions`) and make the installer fail loudly when that file is
  missing or malformed. After each wave, assert one installed article page per manifest slug before
  running the gates; a child may save its metadata as `meta/<slug>.json` instead of
  `meta/<slug>.meta.json`, and a permissive installer that prints `SKIP no meta` leaves 9 of 10 pages
  installed while every changed-page gate still passes. Accept the alternate filename or re-dispatch
  the missing child, then confirm the count equals the wave size. `validate-facets.py` passes vacuously when a field is absent, so a partial
  metadata file leaves a page with silently thinner candidate sets. An explicit empty array (`disc: []`, `ped: []`)
  passes the same way and hides the omission: fill the honest enum value from the study's setting before installing
  rather than accepting the child's empty list. Put `evidence_context`
  (`educational`, `non_educational`, or `mixed`) in each metadata JSON and have the installer read
  `meta.get('evidence_context', 'educational')`: a copied installer that hardcodes `educational`
  mislabels a non-educational source, and children omit the key unless the brief lists it. Validate every value against
  the enums before installing: a plausible label in the wrong field (for example `primary education`
  under `disc`, where it belongs only in `level`) survives the missing-field check and fails
  `validate-facets.py` after the page is written. When a child's metadata puts a value in the wrong
  field, repair both the installed page and the stored metadata JSON/spec; leaving the metadata wrong
  reintroduces the invalid facet on the next install or rerun. Land and commit each wave, including its gates,
  screens and backlog removal, before dispatching the next; a later bad wave then cannot contaminate
  the earlier work, and each wave's `--changed` gates see only its own ten pages.
- **Fetch and archive the whole manifest before dispatching wave 1.** A user-authorized multi-wave run
  is not an unattended discovery scan: download every planned PDF, extract its raw text, and write its
  spec once up front, using a small thread pool (about five workers) and checking `%PDF` per file.
  Fetching inside each wave serializes network latency and leaves the other nine children idle; with
  sources already on disk every wave starts drafting immediately.
- **Keep batch post-processing in saved helper scripts, not shell heredocs.** A delegation-result turn
  is unattended, so the shell guard refuses a `python3 - <<'PY'` block as script execution and stops the
  command before it runs. Write the installer, screen builder, backlog remover, or JSON audit helper with
  `write_file` and invoke it by path; the next wave reuses the same script instead of retyping it. For a
  one-line listing, use `jq -r '.[].slug' batch_meta.json > slugs.txt` rather than reaching for a Python
  heredoc.

**Keep the screen separate from the edits: never dispatch one "screen and edit" child per concept page.** A child asked to judge a single candidate article–concept pair reads insertion as its job and accepts nearly every pair, so acceptance balloons. Run the significance screen as a read-only verdict pass first: batch many pairs per reviewer, require `keep` or `remove` with a one-line reason and no file edits, and have the parent apply only `keep` verdicts. State the expected skip rate in the brief: a single empirical paper usually changes 1–3 concept pages, a single conceptual paper 0–2, and a broad multi-strand report 3–6 (acceptance near 10%).

- **Pre-write one spec per paper before dispatching.** Put the raw path, target path, a proposed
  frontmatter block, key facts with exact figures, and a proposed synthesis angle in a small spec file;
  then the child's job is prose rather than taxonomy. Generate every task's slug, raw path, spec path and draft path from one manifest rather than retyping long slugs into each brief: a single-character drift sends a draft to a filename the installer never sees (it prints `SKIP no draft`), and a child who notices the mismatch may quietly save under the corrected name. Treat every proposed facet as provisional until
  validated: a concept slug occupies one fixed vocabulary section, so a slug put under the wrong facet
  is rejected rather than accepted as an alias (`academic-integrity`, `group-work`, `feedback`, `ai-detection`, `formative-assessment`, `authentic-assessment` and `ai-feedback-quality` are assessment; `self-regulated-learning`,
  `metacognition`, `self-efficacy`, `student-engagement` and `career-development-and-readiness` are pedagogy; `critical-thinking` and `cognitive-offloading` are foundations;
  `multilingual-learning`, `equity-in-ai-education`, `bias-mitigation`, `inclusive-learning`, `differential-effects-across-learner-groups` and `culturally-relevant-pedagogy` are ethics (the last despite its name); `change-management` is institutions;
  `adult-learning`, `primary education` and `special education` are levels, not disciplines; `professions-education` and `medical-education` are discipline values, not facet slugs;
  `human-ai-collaboration`, `agentic-ai` and `framing-ai-use-for-students` are foundations; `tpack`, `professional-training`, `creativity` and `empathy` are pedagogy. `discipline` and `level` values are spaced enum strings (`physics education`, `vocational education`, `primary education`), not concept slugs; a hyphenated or concept-slug spelling fails `validate-facets.py` (`english-education` is rejected as a discipline value; use `language learning`). A slug occupies one facet field only: adding `academic-integrity` to ethics duplicates its assessment placement and fails validation). `page_kind` is its own closed enum — `case study` belongs to `research_method`, never
  `page_kind`. Do not guess placement from the topic: `structural-equation-modeling` is not a `methods`
  value (use `research_method: [survey]` with `methods: [quantitative-research]`), `learning-analytics`
  is `technology`, `technology-acceptance-model` is also `technology`; `universal-design-for-learning`,
  `inclusive-learning` and `sustainability` are `ethics`; `educational-policy-ai` is `institutions`;
  `prompt-engineering` is not `pedagogy`, and `teacher educators` is not an `audience`
  enum value (`instructors`, `faculty developers`, `researchers`). `interviews` is a `research_method`
  label, not a `methods` value; `explainable-ai` belongs in `ethics`, not `technology`, and
  `theory-of-planned-behavior` is not a `foundations` facet — keep the latter as an inline concept link rather
  than forcing it into a section. Run `validate-facets.py` on the
  proposed blocks before dispatch when possible; otherwise expect several children to relocate slugs,
  and read the facet they shipped from their report.
- Stage new pages before `--changed` gates (`--changed` skips untracked files): either let the parent
  stage after children finish (children can run the slug-scoped gates without running git), or tell
  children to `git add` their one file. Never let a child commit. Give each child the plain-language,
  article-style, first-mention and recent-article-audit checks above, which the scoped suite omits. Give the child the practitioner-summary-writing standard explicitly (APA in-text opening,
  one or two numbers in the synthesis, one per finding, audience-labeled practice bullets): a child
  briefed only on the section skeleton produces an encyclopedia entry that passes the shape gates.
- **Body links are mandatory; synthesis links do not count.** Every new article must carry at least 2
  inline concept links in the prose OUTSIDE the `> **Synthesis:**` blockquote before `## Citation`
  (target 3–5). `check-concept-first-mentions.py` is satisfied by synthesis links alone, so a page
  with six links in the blockquote and zero in the body passes every scoped gate. Put this sentence in
  every child brief verbatim, and run the recent-article audit yourself before committing:
  `DEFECT body links 0/1` is a hard stop. Link natural concept terms across the body sections, not in
  a single rattled-off list.
- **Give each child an explicit body word target and require `audit-article-sections.py`.** Say
  750–1,000 body words, hard ceiling 2,000. A draft at 1,997–2,279 words passes the individual style
  and section-name gates and fails the parent's section audit as `over the 2000-word budget`; a
  child's self-reported word count can differ from the auditor's. Run `audit-article-sections.py
  --changed` yourself after staging, and send an over-budget page back to the SAME child with
  `delegate_task(action='continue')`, a concrete target range and the instruction to preserve every
  inline link; re-run the audit on the returned page.
- **Put the no-data notice instruction in the drafting brief, not only in the parent checklist.** When a
  batch includes conceptual, position, or theory papers, tell the child to place the italic
  `This page summarizes a conceptual paper. It reports no new data: ...` line immediately after the synthesis
  blockquote and to attribute cited statistics to their sources. A generic article-shape brief omits this and
  children ship conceptual pages without the notice.
- Expect children to move a facet the validator rejects rather than invent a value; read the facet they
  shipped in the report instead of assuming yours landed.
- Children report "N with numbers to review" as clean. Run the digit check yourself across the batch
  before trusting it; the per-page gate can report nothing while five pages hold their figures.
- **When a script batch-applies weaves for several papers, key the article slug by concept page.** A single module-level `slug` constant silently appended one article to every concept page's `connected_articles`; four pages ended up pointing at the wrong paper. Build an explicit `concept -> article_slug` map, assert each page's list contains its mapped slug and none of the other batch's article slugs, and inspect the `git diff` of every concept page before committing. The same mapping must key the `concept-screen.yaml` integrated decisions so a misapplied slug is caught before the gate run.
- **Anchor weave insertion points on full lines, never on a phrase that stops inside a heading or sentence.** A scratch script replacing `"**Perceptual notation"` as an "after" anchor spliced the new paragraph into the middle of the bold heading and truncated its remainder. Pick an anchor spanning a complete line or paragraph boundary, assert `t.count(anchor) == 1`, insert `\n\n` on both sides of a paragraph (or keep the page's bullet spacing), and read the per-page `git diff` before running gates; the prose gates cannot see a malformed heading mid-paragraph.
  **`apply_screen.py` has the same boundary edge when an anchor paragraph is immediately followed by a heading with no blank line:** its block-end search skips past the heading and inserts the weave under the next section. Inspect each concept page's diff for section placement, not just `check-concept-prose.py`; move the paragraph above the heading and restore the blank line.
  **An anchor must match the source text literally.** A phrase that spans a wikilink (`[[slug|text]]`) in the page will not match even when the visible prose reads correctly; choose a contiguous phrase outside the link or the plain-text tail of the paragraph, and assert `body.count(anchor) == 1` before running `apply_screen.py`.
  **An anchor that sits on a `- ` list item makes `apply_screen.py` append the weave as another `- ` bullet in that contiguous list.** Write the weave text as a complete bullet with its bold lead when it belongs in a study list, or choose a paragraph anchor when the addition should be prose.
- **A child's description of the frontmatter it wrote is not evidence.** Check the key in the staged file
  (`grep -c '^ai_assist:' <page>`) instead of trusting the report: a staged page has arrived claiming the
  mandated disclosure entry while carrying no `ai_assist` key at all, and its sibling claimed a title
  change the file did not contain. The key-set check in the install step is what catches both, which is
  why pages are installed through it rather than copied into `content/` by hand.
- **A copied install script may expect short config keys; verify every configured facet actually landed.**
  Batch installers often read `c.get('found')`, `c.get('ped')` and `c.get('tech')` rather than the full
  frontmatter names. If `configs.json` uses `foundations` / `pedagogy` / `technology`, those values are
  silently skipped: the page still passes `validate-facets.py` (vacuously) but is missing the declared
  facets, and `enumerate_concept_candidates.py` returns a smaller candidate set. After installing, grep
  each new page for every typed facet field in its config; if a facet was skipped, insert the line before
  `sources:` and rerun facet validation and candidate enumeration.
- **Close the back-link side once the page exists.** An older article may already name the study in prose
  before its page is created (author + "and colleagues", an online-first version). After landing the new
  page, grep `content/en/articles/` for the first author's surname and distinctive title words, read each
  hit in its sentence, and wrap the first mention as `[[new-slug|Author et al.]]` — the new page's link
  graph is not complete until existing mentions point at it (see `wiki-inline-links` Step 1).

## The concept screen: expect to skip most pairs

After any weave, close it before moving on: add the article to `connected_articles`, add/refresh the
concept's `ai_assist`, bump `updated`, copy the English `connected_articles` line into every locale
twin, and run `check-translation-parity.py --page <concept>` until it prints `0 failing`. A weave that
skips the twins leaves 20–40 translated pages failing parity even though the English page is perfect.
**Stage the locale twins before committing.** The earlier `git add content/en/articles content/en/concepts`
step runs before `update_weaves_wave.py` and `facet_copy.py` rewrite 26–42 translated files per concept,
so the twins are still unstaged at commit time. Run `git add content` (or stage the changed locale paths
explicitly) and compare `git diff --cached --name-only | wc -l` with the expected article + concept + twin
+ backlog count; otherwise the commit ships English-only weaves and leaves the twins dirty.

- **`apply_screen.py` does not edit the concept page's `connected_articles` line.** It inserts the
  prose and narrative citation, bumps `updated`, appends the screen block and dedupes `ai_assist`;
  append the article slug to each woven page's `connected_articles` yourself and run
  `facet_copy.py --replace` so every locale twin gets the identical line. Check the `git diff` of both
  concept pages before committing. The script also stamps its own hard-coded revision model id
  (`deepseek/deepseek-v4.1-flash-1017`) and the current date in `ai_assist`; a fixup keyed to an
  earlier date will miss the new entry, so inspect the last entry after every weave. Change only the
  newly appended entry's `model:` line to the active model, never rewrite historical entries. If the
  active model and today's date already appear in an existing `ai_assist` entry, the newly appended
  one is a duplicate: delete it rather than turning it into a second identical entry. If the
  page had no `ai_assist`, add the single entry under one `ai_assist:` key; inserting a second
  `ai_assist:` near `reviewed_by:` creates duplicate YAML keys and passes a shallow key scan.
- **Normalize the screen sentences before running `apply_screen.py`.** Screen-result JSON is new prose
  that no article gate reads: convert British spellings (`practised`, `judgement`) in
  `screen_results/*.json` first, and put the narrative citation inside the parenthetical as
  parenthetical as `([[slug|Author et al., 2026]])` rather than `([[slug|Author et al. (2026)]])`, which renders as
  double parentheses; keep accents in display names. When the author is the sentence subject use
  `Author and Author (2026)` / `Author et al. (2026)`; inside parentheses use `Author & Author, 2026`
  / `Author et al., 2026`. Do not repeat the same author in a narrative mention and a trailing
  parenthetical citation; link the narrative mention once. Every weave should cite its article once,
  or `apply_screen.py` adds a bare back-link. **Before applying, audit every `integrated[].sentences`
  in `screen_results/*.json` for its `[[<article-slug>|` link; screen reviewers frequently return the
  weave prose with no citation at all, and the concept gates pass after `apply_screen.py` fills in
  the bare back-link.** Patch missing citations into the JSON, re-run US-English on the screen
  sentences, then run `apply_screen.py ... --dry` and require `back-links added: 0` before applying;
  any nonzero count means a citation was missed. Run `check-us-english.py` on the woven pages afterward.
- **A weave-exposed parity failure is usually pre-existing twin drift.** Editing any facet makes parity compare all; copy the English line for each named field (`connected_concepts`, `connected_faqs`, `pedagogy`) with `facet_copy.py --replace` (any one-line facet works), stage twins, rerun to 0 failing.
- **`apply_screen.py` rejects a weave target that is not in the candidate set.** A dry run reports
  `candidate mismatch ... extra=['concept']` when the concept page is not declared by a typed facet or a
  body wikilink in the article. Do not suppress the mismatch: either add a natural first-mention link in
  the article body (or synthesis) so the concept becomes a real candidate, or move the weave to a concept
  the article actually declares. After editing the article, rerun `enumerate_concept_candidates.py`, rebuild
  `candidates_full.json` and the screen JSON, and rerun `apply_screen.py --dry` until the mismatch list is
  empty.
- **`apply_screen.py` globs every JSON in `screen_dir` and appends records.** Keep `candidates.json` outside the screen directory (a candidates file inside raises `KeyError: 'article'`), and delete an article's existing `- article:` block from `concept-screen.yaml` before re-running for that article; the script appends a second block and `check-concept-screen.py` reads the first, stale one.
- **When a locale translation wave is mid-flight, stage only the weave's `connected_articles` line in
  each twin.** The twin files carry uncommitted body edits from the wave, so `git add` would capture
  incomplete translations in the ingest commit. Build the index blob from `git show HEAD:<path>` with
  only the `connected_articles` line replaced (or apply a one-line patch with `git apply --cached`) and
  write it with `git update-index --cacheinfo`; verify `git diff --cached --numstat` is `1 1` for those
  twins and leave the body edits unstaged. Twins with no other edits can use a normal `git add`.

- Candidate set = every typed facet the article declares (slugified) plus every inline wikilink. Enumerate
  both in one pass; a screen built from its own reading of the article misses pairs the gate counts.
  **`methods` is one of those fields, and it is the one people forget.** `quantitative-research`, `rct`,
  `survey` and `meta-analysis-systematic-review` are concept pages, so a record built from the concept
  facets alone (foundations, pedagogy, technology, ethics, institutions) comes back with
  `N concept candidate(s) with no recorded decision` after everything obvious is settled. Write the entry,
  run `check-concept-screen.py`, and expect to patch the record once for the methods slug — that failure is
  a bookkeeping miss, not evidence of a weave you should add. Enumerate the set in one pass with
  `python3 scripts/enumerate_concept_candidates.py <slug> ...` (in this skill), which reads typed facets,
  slugifies `discipline`/`level`, collects body wikilinks, and reports dangling concept links.
- **Resolve dangling links before the first-mention gate.** Never pipe a generic word (`framework`,
  `secondary analysis`) to an invented slug. If `enumerate_concept_candidates.py` reports a dangling
  link, replace it with plain text or the real concept slug, then rerun the enumeration because the
  candidate set changes. Wikilink targets are case-sensitive: a child's `[[Human-ai-collaboration|...]]`
  is dangling even when the display text reads correctly; compare the slug literally and lowercase it.
- **Append the record through `yaml.safe_dump` and back it up first.** Reason strings carry apostrophes and quotes (`students' own`, `'keyword' 12`), so a hand-built single-quoted YAML block breaks parsing; load the list, append dictionaries, dump with `sort_keys=False`,  re-parse with a count assertion, and keep a backup because the file is gitignored. **Do not splice new `no_change` lines into the block text with regex:** existing entries mix folded `>-` reasons with inline single-quoted reasons, and an insertion can land outside the quote or on the wrong line and make the whole record unparseable; load, edit, and dump through YAML instead. When correcting one existing entry's `reason`, slice the text between its `- article: <slug>` header and the next `- article:` boundary before replacing anything; a whole-file `str.replace` for a shared evidence phrase edits a different article's record.
- **Name the discipline page from the study setting, not just from the written frontmatter.** The
  gate can only see `discipline:` values and inline links, so an omitted field hides the page from
  every check. For each article ask which discipline page owns the course, program, population or
  training pathway (a third-year psychology course -> `psychology education`; an introductory
  Python course -> `cs education`; adult ESL -> `language learning`; counselor training -> `psychology education`), set `discipline:` to that enum value and make sure the page appears in
  the screen. If the enum has no honest value, still add the discipline page slug to the screen
  manually with page evidence rather than letting the missing field stand as a no-change verdict.
  A clean `run-gates.py` pass is not evidence that the discipline page was considered when the
  field was never written.
- **A later link repair enlarges that article's candidate set.** Adding body wikilinks to an
  already-screened page makes the new targets candidates; `check-concept-screen.py` then fails
  `N concept candidate(s) with no recorded decision`. Amend that article's EXISTING entry — add
  pointer-only slugs to `no_change` and extend its `reason` — rather than appending a duplicate
  record, then rerun the gate. A repair that adds body links must therefore end with a screen
  update, not only the style gates.
- Acceptance runs near 10 percent. A batch that integrates most of its candidates is padding.
- **Never impose a one-weave-per-article quota.** A wave may legitimately yield zero concept or FAQ edits for a paper: an example, a corroborating case, or a second taxonomy beside stronger evidence is a `no_change`. The user's significance bar applies per pair, not per batch size.
- A pair qualifies when it changes what the page says: a property the page treats as a byproduct becomes a
  designed layer, a study quantifies a gap the page only asserts, or it replaces the axis the page sorts on.
- **A conceptual paper qualifies through the framing it changes and only there.** It cannot qualify where the
  page's claim is empirical: with no results the honest sentence is a proposal, which weakens a page built on
  measured findings.
- Every `no_change` verdict carries grep evidence from THAT page (`'unnatural attentiveness' -> 1 hit`), using the concept page's own subject and the source's claimed axis — never one article keyword repeated across every candidate. Do not use a section heading as the keyword for a discipline or level dismissal: a heading-only match such as `learning-sciences ('How the learning sciences relate to their neighbours' 1)` proves only that the page contains that heading. The checker's evidence regex only accepts a quoted keyword of 2-40 characters, so a heading-length phrase fails with `dismissed in no_change without page-specific grep evidence` even when the count is right. Grep the page body for a short content phrase and record that count (`learning-sciences ('motivation' 2)`; `'epistemic oversight' 1`). A dismissal without a matching line is a claim nobody checked. Read broad hub pages (`benchmark`, `assessment`, `learning-analytics`, `educational-measurement`) before dismissing them: they are long and look saturated, but the source's missing axis (profile-contingent safety, rubric-structure shift, annotation-reference reliability) is the claim to check; if the page lacks it, weave it and name that gap in the record.
- **A green concept-screen gate is coverage, not a significance verdict.** The gate passes when every candidate has a recorded decision, including an all-`no_change` record; do not report the ingest complete on that green alone. Inspect the `integrated` entries in `concept-screen.yaml` and run a read-only significance pass over the live concept pages (paired articles per reviewer, returning exact section, anchor, sentences and gap, or a removal reason); apply only keep verdicts through `apply_screen.py`.
- **If the user challenges an all-no-change screen, treat the screen as unverified until re-read.** Re-open each candidate hub page's actual claims, amend the existing `concept-screen.yaml` record (move the qualifying slug from `no_change` to `integrated` with a `was missing ...` gap), apply only the surviving weaves, sync the locale twins, and commit the correction. Do not defend a count-only dismissal; a page-side keyword count can be zero because the page uses different vocabulary for the same claim.
- **A declared discipline or level is a candidate on the same standard, never a "setting".**
  When `discipline:` or `level:` names a concept page, the finding may belong on that page.
  `teacher-education` was dismissed from a study of 52 pre-service teachers as "a population",
  although that page's own bullets describe what pre-service teachers learn and the paper's
  practitioner note (compose groups on preconception diversity) belonged there and nowhere else.
  Dismiss one with a count from THAT page, written in `reason:` as
  `teacher-education ('group formation' 0)` while `no_change:` keeps the bare slug;
  `check-concept-screen.py` fails a discipline/level dismissal without one. Putting the
  parenthetical in the list item makes the gate report the candidate as undecided.
- The implication often belongs on the discipline or level page rather than the process page. A
  process finding ("uptake differed by group composition") and a domain finding ("energy
  preconceptions decided whether the AI became concept talk") are different sentences on
  different pages, and a batch that writes only the first has skipped the disciplines.

- **A source with no PDF still gets a `raw/papers/` archive, and it has to be built, not saved.**
  A web research release has no `pdf-sources/` entry, so grounding has nothing to read unless you
  extract the page yourself. Fetch the HTML, keep only the article element, drop the per-number
  provenance tooltips (`span.prov-pop`), review forms, buttons and embedded notebook cell source,
  and preserve the printed values: those are what `verify-number-grounding.py` matches. Write
  `raw/papers/<slug>.md` with a header giving the title, author, release name and version, the URL,
  the DOI (or a statement that this revision has none), the retrieval timestamp and the source page's
  sha256, and keep the raw HTML under `raw/prefetch/` for provenance. A revision can lack a DOI
  while the version it corrects has one: record that, and cite no DOI the page in hand does not print.

- A page that already carries the finding from the same source is a drop, even when the source is new to the
  wiki: check whether the *finding* is on the page, not whether the article is. A second publication by the
  same authors from the same dataset can repeat the finding; grep the page for the sample (age, setting, N)
  before weaving, and record no_change when it is the same data.

## The significance bar, and what it costs to ignore it

- **Most weaves are padding, and over-correcting after a missed discipline is the usual cause.**
  A single empirical paper typically changes one to three concept pages, and a broad multi-strand
  report four to six. More than that is annotation: the batch starts listing every page the paper
  touches rather than the pages whose claims it moves. Screening a discipline or level page properly
  means giving it the same evidentiary standard, not compensating by wiring in everything nearby.
- **Every integration has to name the gap.** In the record, each integrated slug is followed by what
  the page was missing before the weave (`was missing the distinction between ...`). If that sentence
  cannot be written, the weave does not belong: `check-concept-screen.py` fails an integration that
  does not state it, which is the check that caught a 10-page weave of one paper.
- **A page that would only gain an example, an analogy, or a name is a no_change.** A naming parallel
  (writing borrowed from coding), a second taxonomy in a field that counts its taxonomies, or a
  corroborating case beside a claim the page already makes with better evidence all fail the test.
- **Judge contribution to the concept page, not novelty of the article.** The article's own result can be
  important and still add nothing to a page that already makes the claim with stronger evidence; that pair
  is a `no_change`.
- **A kept weave must be woven into the argument, not tacked onto the section.** After applying, locate the
  enclosing heading and check that the new sentence extends a claim already made there in that section's
  local style. A standalone "also this study" bullet appended to the end of a list or a structural section
  is not a weave: rewrite it as an extension of that argument or drop it. `check-concept-integration` passes
  either way, so this is a parent-side judgment.

### Auditing and pruning a batch that was over-woven

When the weave count is challenged, or a batch exceeds the acceptance benchmark, treat it as a remediation
job. Audit **every pair from the day's commits**, not only the latest batch:

1. **Build the pair list from the range.** List article pages added since the pre-ingest baseline
   (`git diff --name-status <base>..HEAD -- content/en/articles`) and concept pages changed in the same
   range. Read the `integrated` lists in `concept-screen.yaml`, and include earlier batches from the same
   day. Any concept-diff pair missing from the record still needs a verdict.
2. **Audit read-only in batches.** Give each reviewer the article page, the current concept page, and the
   pre-ingest page (`git show <base>:content/en/concepts/<slug>.md`). Require `keep` or `remove` per pair,
   no edits, with `remove` the default when the text is another example, corroborates a claim the page
   already makes with stronger evidence, is an untested design proposal, or is a weak single study. Send
   several pairs per reviewer, never one candidate per child; a cross-sectional survey replicated onto
   four concept pages does not keep four pages.
3. **Apply verdicts in one script.** For a concept page with no kept pairs, restore the English page and
   every locale twin to `<base>` with `git checkout <base> -- <all /concepts/<slug>.md paths>` — but only
   if no resource weave or other non-article edit landed on that page; list resource-changed pages from
   their commits and skip them. For a page with kept and rejected pairs, delete the rejected
   bullet/paragraph lines (the line containing `[[<article-slug>|`), remove the slug from
   `connected_articles`, and run `facet_copy.py` for the twins. Then rewrite kept weaves that read as
   appended blocks into the surrounding argument; a lone bullet dropped between two paragraphs is the
   clearest case.
4. **Rebuild the screen record from the verdicts.** Move rejected slugs from `integrated` to `no_change`;
   recompute the page-side counts from the pre-ingest baseline, not `HEAD` or the working copy, and rebuild
   the entry so only kept pairs carry a `was missing` clause. A rejected slug left with a `was missing`
   sentence is false evidence.
5. **Gate the cleanup with explicit slugs.** Once only concept pages differ from `HEAD`,
   `check-concept-screen.py --changed` and `check-concept-integration.py --changed` both print "no changed
   article pages" and pass without checking; pass all article slugs explicitly. Because
   `check-concept-updated-bump.py --changed` compares narrative against `HEAD`, bump `updated` on every
   concept page whose prose changed or was rewritten, even if an earlier weave already carried today's
   date. Run `check-concept-prose.py --changed` and US-English checks on the rewritten pages, stage the
   restored, partial and twin files, then run the full `run-gates.py --changed --cold` suite.

## The FAQ screen is a separate pass

**The concept screen does not cover FAQs.** After installing a wave's articles and before the
commit, run the read-only candidate ranker over the wave's slugs or date window:

```bash
python3 <AGENT>/research/paper-batch-ingestion/scripts/rank_faq_candidates.py \
  --repo <WIKI> --since YYYY-MM-DD --top 4
# or --slugs-file <wave_slugs.txt>
```

Read the top matches for every FAQ, open the full FAQ and candidate article, and revise an
existing FAQ only when the finding changes or materially strengthens a recommendation. A batch
with no FAQ edits is valid; an unread candidate list is not a completed FAQ screen. Full
significance, editorial, and reporting rules live in `references/faq-screen.md`.

## Gates that matter for a batch

**Before trusting any local green, run the suite the way CI does:** `python3 tooling/scripts/run-gates.py --changed --cold`.
`--changed` scopes the page gates but runs the corpus gates IN FULL, and three of them (12 currency escapes, 20 AI
disclosure, 21 evidence context) fail only in that form. A hand-picked set of page gates can be green while CI rejects the
push on all three. When another task has uncommitted locale edits, `--changed` also sees those files and can fail on
half-translated twins outside the ingest. Run the article and concept gates on explicit slugs, and run the full suite
only on an isolated tree (a clean worktree, or after committing the ingest); never stage the other task's files to make
the suite green. The three defects, all produced by this workflow and all cheap to prevent:

- **Escape `$` in every figure you write.** `$3.8 per pupil — $3.71 median` renders as math. Write `\$3.8`. Children drafting pages write plain `$` almost every time, and the same gate reads concept-page weaves, so a parent's weave bullet can ship a bare `$0.10` even when the article pages are clean. Run gate 12 on the batch before committing. Fix the escape in a script file (or with `chr(92)`), not a shell double-quoted one-liner: shell and Python escaping can leave two backslashes before the dollar, and the escape check can report OK while the page renders a stray backslash. Confirm the saved file has exactly one `\` before each `$` before rerunning the gate.
- **Every new page created on or after 2026-09-22 needs both `ai_assist` and `contributors` naming a human** (here:
  `contributors: [editor]`). Machine translations get the first and miss the second, which costs 168 pages in one push.
  If a generator writes translation pages, have it add `contributors` itself.
- **A repair to an existing article bumps `updated` and appends a `revision` entry inside `ai_assist`.**
  Preserve the `drafting` history and add `model`, `role: revision`, `date`, `agent`; when editing
  frontmatter with a script, split the full `---` frontmatter and verify indentation after writing.
  Record any new link candidates in the same repair (see the concept-screen section), then run
  `check-created-dates.py` after the commit.
- **Every new article from 2026-11-08 needs `evidence_context`**: `educational`, `non_educational` or `mixed`.

**Never include `concept-screen.yaml` in a multi-path `git add`.** It is gitignored, so `git add content concept-screen.yaml AIED-BACKLOG.md` exits with "paths are ignored" and stages nothing, leaving the next gate run to check the previous index. Stage only `git add content AIED-BACKLOG.md` and confirm `git diff --cached --name-only | wc -l` is non-zero; see `references/wave-helper-hygiene.md`.

Before the gate run, stage the pages and concepts you wrote, then run the recent-article probe:

```bash
python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py \
  --since "$(date +%F)"
```

It catches the four defects the ordinary gate suite lets through: bullet-style Key Findings,
fewer than two links in the prose outside the synthesis, same-text pipes, and leading H1s.
**`audit_recent_articles.py` is not one of the `run-gates.py` gates and is the only check that sees
body-link thinness.** `check-concept-first-mentions.py` reads the synthesis blockquote, so pages with
all their links in the synthesis pass every scoped gate. Run this audit on the batch date window and
require no `DEFECT body links` before committing; `REPORT body links 2 (target 3+)` is still worth
fixing to 3–5. The audit prints a line only for pages with a defect or a report, so a clean page is
absent from its output; absence means it passed, not that it was skipped.

```bash
tooling/scripts/validate-facets.py                       # facet placement, names the correct section
#   Run this before the commit, not after CI fails: `research_method` is a closed enum of method
#   labels (`system development`, `design and evaluation study`, ...), so a methods-section facet
#   slug such as `design-based-research` is rejected even though it is a valid concept link. A
#   design report that deploys a system with no measured outcome is `research_method: [system development]`.
Read the comment above the enum before proposing a new value: exclusions are deliberate
(`design-based research` was removed 2026-09-20 so a method is not stated twice), and the
mapping is `design and evaluation study` for classroom DBR, `action design research` for the IS variant.
The same enum accepts `delphi` (not `delphi study`), `literature review` (not `systematic review`) and
`structural equation modeling` (never a `methods` slug); use `survey` or `interviews` rather than a
non-enum `mixed methods`.
python3 tooling/scripts/verify-number-grounding.py --changed
python3 tooling/scripts/check-article-style.py --changed   # APA author opening, linked title, numeric load
tooling/scripts/audit-article-sections.py --changed       # word budget + canonical section names
tooling/scripts/check-concept-screen.py --changed         # fails until every pair is recorded
tooling/scripts/check-concept-prose.py --changed          # weave length and duplication
python3 tooling/scripts/check-us-english.py <article> <every woven concept page> <every revised FAQ>
python3 tooling/scripts/check-citation-attribution.py
python3 skills/research/wiki-inline-links/scripts/check_list_formatting.py . --all   # not in the local list above
```

- **Numbered findings must be one contiguous list.** A blank line between items turns six findings into six
  one-item lists, which `check_list_formatting.py` rejects (CI gate 11) while every local gate stays green.
  Subagents asked for an "ordered list" produce the loose form about as often as the tight one, so run this
  gate on anything a subagent drafted before the commit.
- **Limitations has a 2–6 bullet cap.** `audit-article-sections.py` fails `limitations has 7 bullets (want 2-6)`. Merge related limitations into one bullet rather than deleting content, then re-run the audit.
- **A practice bullet's bold lead must be one registered audience label.** `**Instructors and educational technology developers.**` fails `check-summary-plain-language.py` with `practice bullet has no audience label`; split the roles into two bullets and give each one label.
- **Digits in model names and embedded labels count as numbers in style checks.** `GPT-5 Thinking`, `Gemini 2.5 Pro`, and `L2` can push `check-article-style.py` warnings in the synthesis and Key Findings; write "second-language" for `L2`, refer to "the top two models" or "the two highest-scoring models" there, and name versions in the body. The hard caps are 8 numbers in the synthesis and a 4.0 Key Findings average per item; move the rest to body paragraphs.
- **A repeated-survey page needs its body series trimmed, not only its synthesis.** `check-article-style.py` fails body density above 8 numbers per 100 words; year-by-year cohort percentages, contact counts and mean runs can exceed that even after the blockquote is cut. Replace multi-wave series with the trend and one endpoint contrast, leaving exact values in the Key Findings or one results sentence.  **A full results paragraph can be the density culprit: drop the inferential parentheticals (`F(2, 444) = ...; p < ...`) and keep only the group means and standard deviations the claim needs.** Seven ANOVA lines can push a 1,000-word page over the cap by themselves; the finding survives without the test-statistic catalogue.  In the Key Findings, write "final cohort" / "first two cohorts" instead of listing years, or the per-item number warning persists. When the synthesis still exceeds the digit cap, spell out incidental counts and durations ("three- and six-month follow-up", "the same examination"): the style check counts digit tokens, not factual precision. Remember the count includes the author year in `Author (2026)`, every year in a date span and repeated years: replace "between 2016 and 2025" with a duration phrase such as "over the decade to 2025" and drop an event year ("in the later years") before cutting a substantive figure.
- **Findings carry findings, not coefficients.** `check-summary-plain-language.py <slugs>` (CI gate 16)
  rejects statistical notation in **both the synthesis blockquote and Key Findings** — `SD = 8.1`,
  `p = .001`, `F = 0.548`, and an effect-size symbol in a synthesis sentence such as `η² = 1.374`.
  Put the comparison in words ("4.04 against 3.85") and move the notation to the analytic section
  that discusses it; the page keeps every number and the practitioner surface stays readable. A
  delegated draft violates this roughly half the time, because the figure is the most compact way
  to state the result. Run it on the batch's article slugs and on any existing article you revise,
  since it is not in the local scoped suite above.
- **Write for educational practitioners, not encyclopedia readers.** The audience is a teacher, coach,
  principal or dean deciding how AI helps or hurts student learning and under what conditions — not a
  Wikipedia reader, a blog visitor or a buyer. The synthesis opens in APA in-text style
  (`Campos et al. (2026) ...`, surnames and year, never given names) and carries one or two numbers at
  most; each Key Findings item carries one at most, usually zero; most body paragraphs carry none.
  Study-housekeeping numbers (sample sizes, response rates, states, coefficient runs) move to the raw
  source; translate the effect that matters into a benchmark a practitioner knows.
  `check-article-style.py` is only an upper bound — the full standard and a worked example are in
  `practitioner-summary-writing`.
- **Run the declared-concept coverage audit on the wave's slugs before committing.** `check-concept-first-mentions.py` reads only the typed facets (not `discipline`, `level` or `audience`) and only the synthesis, so it can pass while the article's own discipline is never linked. Run `python3 skills/research/wiki-inline-links/scripts/declared_unlinked_audit.py <WIKI> <slug> ...`, inspect the lexical hits, apply genuine links with `apply_declared_links.py --audit <report>` after reviewing its log, add `no_change` records for newly linked candidate targets, and re-run the changed gates. Do this after every install wave, not only when the user reports a missing link. Link only slugs already in the enumerated candidate set at the first natural mention (for example `engineering-education`, `math-education`, `k-12`, `higher-ed`); a hit naming a level or discipline slug absent from that set (`undergraduate-education`, `secondary-education`) is not a reason to add a new link and enlarge the screen. If the new link is genuinely needed, add a `no_change` record for it before the gate. Skip `no lexical mention` findings unless a natural synonym exists rather than forcing a link into a practice bullet or Limitations. A lexical hit can also be a false positive: a language name in the article's publication-language filter ("articles in Spanish or English") is not a learner-context mention, so skip `language-learning` there rather than forcing a link. A `mention` that points only at a bold practice-bullet audience label (`**Parents and families.**`, `**Educational technology developers.**`) is label-only too: leave the label plain and unlinked, because a wikilink inside it fails the plain-audience-label check. If the concept deserves a link, link a natural noun later in that bullet (`- **Educational technology developers.** ... [[educational-technology-developers|designers]] of child-facing agents ...`); otherwise treat the concept as `no_change`.
- **Every declared concept is linked where it is FIRST named, and the synthesis blockquote counts.**
  `check-concept-first-mentions.py <slugs>` (CI gate 7) reads the synthesis line by line; a page can link
  `[[assessment|assessment]]` in the body three paragraphs later and still fail, because the first naming is
  in the synthesis. Fix with a piped link at that first mention rather than a bare one, so the sentence
  case survives. The gate also matches a concept's ordinary synonyms, not only its slug: if the
  synthesis says "language models" before a later `[[llm|LLM]]`, or names "benchmark" before linking
  it, add the piped link at the first phrase (`[[llm|language models]]`, `[[benchmark|benchmark]]`).
  **Do not global-replace a phrase to add the first-mention link.** The same phrase can appear in
  `title:`, `## Citation`, and the body; a whole-file replacement can insert `[[...]]` into the
  frontmatter and silently break the title. Edit only the `> **Synthesis:**` line—split the file into
  lines and replace on the line starting `> **Synthesis:**`—then check that `title:` contains no
  wikilink before rerunning the gate.  **The same frontmatter hazard applies to body link repairs:**
  split the file at the closing `---` and replace only in the body, because a first-occurrence fix
  for a common phrase such as `Australian universities` or `in higher education` can land in
  `title:`. Build scripted repairs on `body = text.split('\n---', 2)[2]` and finish with
  `assert '[[' not in text.split('\n---', 2)[1]`; a whole-file `str.replace` will corrupt any title
  that shares the phrase. Match the literal stored phrase including existing link markup
  (`[[generative-ai|generative AI]] writing tools`), since the plain display text will not match.
  `audit_recent_articles.py` reports a corrupted title as `title differs from raw record`; restore
  the verbatim title and link the first body occurrence instead of rewriting the title.
  This gate is invisible locally on a clean tree (its `--changed` set comes from CI's push
  base), so pass it the range's article slugs explicitly before pushing — and only article slugs: hand it
  the concept slugs instead and it scans nothing and prints `OK - N page(s)`, the same green a real pass
  prints, while the article that fails is never opened.
- **The citation's link text is the title, byte for byte, quotes included.** A paper titled with curly
  `“…”` needs those same characters inside `[*…*]`; a straight-quoted copy of a curly-quoted title fails the
  title check that compares `title:` against the first link in `## Citation`.
- **Do not keep a dead citation URL.** Resolve every one with `curl -s -o /dev/null -w '%{http_code}' -L`.
  A DOI that 403s to a bot but resolves in a browser is fine; a publisher page that 404s, or a domain that
  never answers, is not — cite the venue and issue with no link, and say in the report that the source prints
  no DOI, rather than shipping a URL a reader cannot open.

- `audit-article-sections.py` requires its canonical practice heading (e.g. `What this means for practice`);
  a heading invented as "What this means for teachers" fails even when the section is correct. **`## Limitations`
  is required after the practice section**: `## Scope and open questions` is an additional section, not a
  replacement, and placing Limitations before practice fails with `practice section sits after limitations`.
  **Renaming a legacy heading to `## What this means for practice` creates a duplicate if the page already
  has that section.** Rename the old section to a distinct thematic H2 or merge it; `audit-article-sections.py`
  then passes and the practice block remains canonical. **A thematic section whose title begins with
  "Implications for ..." trips the auditor's older-practice-heading note even when the canonical practice
  block is present.** Rename the thematic heading to a substantive label such as "Bounded support and
  policy" and keep both its prose and the canonical practice section.
- `validate-facets.py` is the arbiter of which field a slug belongs in, and `level: teacher education` is
  valid while a hyphenated `teacher-education` is not. Keep `research_method` distinct from `methods`:
  values such as `quantitative-research` and `benchmark` belong in `methods`, not `research_method`; `page_kind`
  accepts `evaluation` but not `benchmark`. A survey or structural-equation-model study puts `survey` (or
  `structural equation modeling`) in `research_method:` and `quantitative-research` in `methods:`; never put
  `survey` or `structural-equation-modeling` in the `methods` facet, which accepts only its registry concept slugs.
- **A value that is valid in another registry section is still invalid in the field that received it.**
  When `validate-facets.py` reports `technology value '<slug>' is not a concept in that registry section`,
  grep `concepts.registry.yaml` for the slug and move it to the facet whose section lists it rather than
  deleting it. For example `agentic-ai` is a real concept but belongs in `foundations:`, so a drafted
  metadata JSON that puts it under `technology:` rejects the whole page; repair both the installed page
  and the scratch metadata so a rerun does not restore the bad placement.
- **`check-article-style.py`, `check-summary-plain-language.py`, and `verify-number-grounding.py` take bare slugs.** Passing a path hits each not-found branch and exits 0, masking a failed check; brief children to pass `<slug>` and require 0 warnings.
  **If it says the synthesis does not name an author for a correctly accented surname,** its author regex only
  accepts capital initials in `[A-ZÀ-Ý]`, so uppercase letters beyond that block (for example `Ş`) are invisible
  to it. Do not strip diacritics from the name or citation; include an ASCII-initial coauthor from the citation
  in the first sentence alongside the first author ("Şimşek, Direkci, and colleagues (2026) ...") so the gate
  can match a name. **Citation author casing must match the synthesis (the regex is case-sensitive).** Normalize all-caps citation names (`XIE` -> `Xie`) and mixed-case particles (`AL-` -> `Al-`) in the citation; never shout the prose to match. Check the publisher byline when unsure.
- US English must be run on the WOVEN CONCEPT PAGES and the revised FAQ, not only the article: a weave is new
  prose that `check-us-english.py <article>` never reads. **`check-us-english.py` has no `--changed` mode:**
  passing `--changed` can exit 0 with no output, so a direct run after gate 13 failed can look clean. Pass the
  changed article paths and every woven concept path explicitly.
- **`check-self-reference.py` reads `the corpus` as a reference to the wiki even when it names a study's own corpus.** A weave sentence such as “a third of the corpus sits outside every cluster” fails with a truncated report line; rewrite the phrase to the concrete population (“a third of the publications”) and rerun the checker on the concept page. A weave phrase such as `the page's warning` also trips the same register; write `that warning` and state the claim about the subject. Run this checker on every woven concept page after `apply_screen.py`; `check-concept-prose.py` does not include it. A direct run also flags the required italic `This page summarizes a conceptual paper` notice on conceptual articles; do not rewrite that notice to satisfy it — the full gate suite passes with it.
- **Respell from the checker's exact word list as whole tokens, case variants included.** A substring pass on
  `analyse` rewrote the noun `analyses` as `analyzes`; a lowercase-only pass left `Specialised` behind, and a
  lowercase-only `artefact -> artifact` pass left `Artefact` in a framework phase label and a Limitations
  bullet. Apply the replacements per reported word (including capitalized forms), re-read the changed
  sentence, and re-run the checker rather than trusting the count to have reached zero.
  **`respell-us-english.py` and `check-us-english.py` both rely on curated lists and can miss forms
  such as `personalisation`, `favourable`, `organises`, `organisational`, `grey` and `synthesises`;
  rerun the checker after the respell pass and read the changed prose for the remaining forms.**
- **`--changed` skips untracked files, so a brand-new page passes by not being seen.** A drafted page is
  untracked until `git add`, and `verify-number-grounding.py --changed` then prints `0 with numbers to
  review` for it while the page holds a number the paper never prints. `git add` the new pages before the
  gate run, or pass the bare slug (`verify-number-grounding.py tan-llm-homogenization-teaching-2026`) and
  treat a suspiciously clean number result on a fresh page as a skip rather than a pass. It takes slugs,
  not paths: a path argument is read as a slug, finds no raw source and prints
  `[no raw source found - cannot verify]` with exit 0 — the run looks clean and compared nothing.
  After staging, take the second opinion: `python3 scripts/digit_grounding_check.py <slug> …`
  (in this skill) diffs every numeric token in each body against `raw/papers/<slug>.md` and prints
  the ones that are not literal there. A five-page batch otherwise reports five empty review lists,
  and the only figures anyone read are the ones the drafter chose to mention.
- **`check-concept-prose.py` caps an ADDED sentence at 55 words.** A weave bullet that carries four
  percentages in one sentence fails even though the content is right; split it at a sentence boundary
  (numbers in the first, the consequence in the second) rather than dropping a figure. A contiguous
  run of added bullets counts as one added paragraph and trips the 150-word paragraph warning; put a
  blank line around each added bullet block.
- **Run `date -Iseconds` before stamping anything.** A batch stamped its pages to 13:00 against a machine
  clock reading 07:38, and gate 18 rejected every one of them as a future date. The clock is a tool call,
  never an assumption about what time it feels like. Copy the literal output into the install script;
  do not replace it with a hand-written or rounded time ahead of the clock. If the bad stamp is already
  committed but the commit is unpushed, correct the stamp and amend rather than shipping a date failure;
  if the work is shipped, use the revision-commit path above.
- Before the build, parse every changed file with a YAML loader that rejects duplicate keys at any depth. An
  appended `ai_assist` entry that leaves two `agent:` lines in one item passes a top-level key scan and then
  fails `astro check` with `Map keys must be unique`, after the content is finished.
- **An `ai_assist` entry goes inside the existing list, never at the end of the frontmatter.** Frontmatter is
  a mapping, so a `  - model:` block appended after the last key is an orphan list item unless `ai_assist`
  happens to be that last key — valid on some pages and invalid YAML on others, so a weave script that worked
  on one page silently breaks the next five. Insert after the last indented line of the existing `ai_assist:`
  list, and write the key itself when the page has none. `check-frontmatter-dates.py` reports the result as
  `frontmatter is not valid YAML (while parsing a block mapping)` pointing at column 3 of the first appended
  line, which is the signature of this defect rather than of a bad quote.

## Two defects the gates pass and the Pages build rejects

See `references/build-rejected-defects.md` for the `published` type failure and the `created`-stamp timing failure that only CI's adding-commit comparison catches.

## What to tell the user

- Which inputs were duplicates and where each already lives.
- Per paper: empirical or conceptual, and the evidence for that call.
- Per weave: the distinguishing claim in one line. Per drop: that it was screened, not forgotten.
- **A follow-up asking which recent ingests released free tools, benchmarks, models, or libraries is an artifact-availability pass, not a prose review.** Run the procedure in `external-site-claim-verification` ("Auditing a batch for free artifacts"): scan each raw body before references, repair wrapped URLs, check repository contents and gated model pages, and report verified, placeholder, dead, and unreleased items separately.
- That a woven concept page or revised FAQ is now stale in every locale that translates it, so a locale
  refresh is queued work rather than a surprise.
- Commit subject-line only, from a message file (`git commit -F` or the repo's commit wrapper), never `-m`:
  backticks and `$` in the string are evaluated by the shell and truncate the message mid-sentence. The
  wrapper still accepts `-m`, which is the trap: a message containing a backticked identifier failed with
  `published:: command not found` and committed nothing.
- **The commit wrapper validates `--role` against a closed enum**: `drafting`, `revision`,
  `link classification`, `summarization`, `translation`, `none`. `--role ingest` exits with
  `error: role 'ingest' is not one of: ...` and commits nothing, which reads like a hook failure rather than
  a bad argument. An ingest commit is `--role drafting`.
- **A defect in a page you only touched for metadata is a report line, not a repair.** Touching a citation
  brings the whole page under gates that were already failing it — a section-order note, a stale `ai_assist`
  list — and fixing those inside the batch mixes an editorial rewrite into a one-line change. Name it in the
  report as pre-existing and leave it for its own pass.
- Nothing is pushed on the strength of "the batch is done". Push is its own authorization, and after it watch
  the run: `gh run watch <id> --exit-status` times out against a 10-minute build at the 600s foreground cap,
  so poll `gh run view --json status,conclusion`, then curl each new URL for a 200 and a distinctive phrase.
