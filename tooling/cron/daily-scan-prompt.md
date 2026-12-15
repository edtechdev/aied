# Daily Research Scan — Cron Job Prompt

Copy this prompt when creating the daily AI agent cron job.
Replace `[YOUR_WIKI_PATH]` with the absolute path to your wiki repo.
Replace `[YOUR_WIKI_TITLE]` with your wiki's display title.

**All scan parameters — sources, categories, keywords, listing fallbacks and the
relevance filter — come from `wiki.config.yaml`.** This prompt describes the
*workflow*; the config describes *what* is scanned, so it is edited in one place.

---

Search for new papers in [YOUR DOMAIN] across multiple sources. Use the `research-wiki` skill for the full ingestion pipeline.

## Scan Window

Determine the scan window by checking `log.md` for the most recent `scan-complete` anchor:
```
## [YYYY-MM-DD] meta | scan-complete
```
Search window: start from the day AFTER that date, end today ([TODAY]). If no prior scan anchor found, search the last 3 days.

## Sources to Query

**Read the source list from `wiki.config.yaml` → `scan.sources`** (categories,
keywords, `max_results`, and the listing-page fallbacks). Do not restate or
hardcode them here — the config file is the single source of truth, so a new
category or journal is added in one place.

Use `python3 tooling/scripts/wiki_config.py --get scan.sources` to print the
current list.

### arXiv API

**All arXiv access goes through the rate-limited client** —
`python3 tooling/scripts/arxiv_fetch.py`. Do not hand-roll a `urllib` loop, and never
fetch arXiv in parallel: arXiv's [terms of use](https://info.arxiv.org/help/api/tou.html)
allow **no more than one request every three seconds, from a single connection**, and
the limit counts every machine under this operator as a whole, so a loop over
categories or two subagents fetching their own pages both exceed it. The client holds
an exclusive cross-process lock across each request, so it cannot be exceeded even if
several of your steps run the client at once — it will simply serialize and take
3 seconds per request.

Query each `type: arxiv_api` source from the config via that client (see
`references/arxiv-api-query-pattern.md`), filtering titles with the source's
`keywords`. A scan over the configured categories therefore costs about 3 seconds per
category; that is the correct, expected cost.

```bash
# one category (repeat the call per category; the client paces them)
python3 tooling/scripts/arxiv_fetch.py --query "cat:cs.CY AND (ti:education OR ti:learning) AND submittedDate:[START TO END]" --max 20
# new articles in a category, when the dated query returns nothing (e.g. a weekend)
python3 tooling/scripts/arxiv_fetch.py --rss cs.CY
```

If a fetch using another transport is unavoidable (the browser tool), claim the window
first: `python3 tooling/scripts/arxiv_fetch.py --reserve --hold <seconds>`, and
serialize — never parallel.

Query format:
```
cat:cs.CY AND (ti:education OR ti:learning OR ...) AND submittedDate:[START TO END]
```

### Other sources
Query every other source in the config by its `type`:

- `openalex` (OpenAlex) — open-access journals and repositories, i.e. the research that never
  reaches a preprint server. One entry point: `tooling/scripts/openalex_fetch.py`. The key is
  optional and the client falls back to the anonymous API without one; relevance is its default
  sort, so never add a date sort to a free-text search.

  The config defines two shapes and each says which pass it belongs to. `cadence: daily` is the
  **journal watch**: a `primary_location.source.id` filter over the ~35 outlets this wiki actually
  draws from, queried one AI term at a time. `cadence: weekly` is the **topic sweep**: a broad
  `topics.id` filter with `--require-learners`, high volume and lower precision, which the Sunday
  journal job runs and this one must skip.

  Why the shape changed (measured 2026-10-31 against 25 articles the maintainer found by hand in a
  fifteen-day window): the previous five phrase queries recovered 2 of 25. The journal watch
  recovers 19 of 25 at about 11 candidates a day; the topic sweep recovers 17 of 25 at about 76 a
  day after screening. Three structural fixes carried that:

  ```bash
  python3 tooling/scripts/openalex_fetch.py --search "artificial intelligence" \
      --oa-only --require-ai --drop-low-impact \
      --filter "primary_location.source.id:<ids from wiki.config.yaml>" \
      --since <WINDOW_START> --max 200 --pages 2
  ```

  - **Page the window.** `--max` is the total across pages, `--per-page` the request size (OpenAlex
    caps it at 200) and `--pages` how many cursor requests to make. A date-windowed filter matches
    thousands of works, so the old single page of 25 saw well under one percent of the pool.
  - **No `--edu-only`.** The Education subfield discards about half of education-technology work:
    of twelve hand-found papers checked, six were filed under information systems, computer science
    applications or language and linguistics instead.
  - **No `--with-pdf-only`.** About a quarter of open-access records carry `is_oa: true` with no
    `pdf_url` (hybrid Elsevier, some Springer). Resolve the PDF at ingest and record the failure
    there instead of losing the record.
  - `--require-ai` drops records with no AI term in the title or abstract; `--require-learners`
    additionally demands a learner, teacher or institution term (used by the topic sweep).
  - `--drop-low-impact` applies the significance bar: self-report-only studies (a perception or
    attitude study is self-report by construction), work confined to one site or institution, and
    samples stated under 100 with no measured outcome. It prints each reason to stderr, so report
    the count and the reasons -- they can be argued with.
  - Do **not** make `--title-abstract-search` the default: it requires every term of the query,
    which took a measured window from 134 matches to 7.

  Details: `references/openalex.md`.
- `web_search` (EdArXiv) — search its `url` with the source's `query`.
- `trove_search` (PsyArXiv by subject) — the OSF REST API cannot combine
  `filter[subjects]` with any other filter, and PsyArXiv publishes no RSS feed,
  so this source is served by the SHARE/Trove endpoint behind the OSF discover
  page. Run the `fetcher_script` from the source block:

  ```bash
  python3 tooling/scripts/fetch-psyarxiv-edpsych.py --days 3   # JSON lines, newest first
  ```

  Full text is open: `--text <osf_id> --out raw/papers/<slug>.md` downloads the
  PDF and converts it with `pdftotext -layout`. See
  `references/psyarxiv-subject-search.md` for the endpoint, the `-dateCreated`
  sort requirement and the DOI caveat (DOIs are minted late; cite
  `https://osf.io/<id>` until then).

## Rejected-paper denylist (check BEFORE ingesting)

`AIED-REJECTED.md` at the wiki root is the maintainer's private record of material judged
unsuitable, screened out of a sweep, or removed from the site after review. It is gitignored:
read it locally, never publish it, and never copy its entries into a tracked file.

Before saving a raw source or creating an article page for ANY candidate, check it against that
file and **skip** every paper whose **DOI, arXiv id or title** matches an entry there. Match on
**paper identity — DOI, arXiv id, normalized title — never on the slug**: a removed paper comes
back through a feed under a fresh slug, and a filename check cannot catch it. An entry is a
maintainer decision to decline, so do not re-ingest the paper and do not add it to
`AIED-BACKLOG.md`. List every candidate skipped this way, with the matching entry, in the run
report.

## Ingestion Workflow

For each new relevant paper:

1. **Save raw source** → `raw/papers/[arxiv_id_or_slug].md` with frontmatter (source_url, ingested_date, sha256)
   - Fetch PDF via `curl` + `pdftotext` (or `web_extract` for HTML versions), save the full extracted text (cap 250k chars — a generous local only, gitignored cap; keep essentially the entire paper). The old 50k convention truncated ~half of real papers and is deprecated.
   - **Record the study's tool generation.** While the full text is in hand, note the model/version it used and its data-collection window (method section: `GPT-3`, `GPT-4`, "free version", collection dates) in the raw frontmatter or your notes, and report both in the ingest summary. A comparison run on a superseded generation (pre-2024 / GPT-3.5-era) is a screening flag for the maintainer: a study can be well designed and still describe a tool that no longer exists, and the mechanical gates will not catch it. See the ingestion skill's item 11 for the dispositions.
   - **HARD RULE — never ingest an article without its full text.** Do NOT create an article page from the abstract alone. Full text must be available and permanently saved to `raw/papers/`. If full text cannot be retrieved (fetch timeout, CAPTCHA/CAPS block, paywall — arXiv PDFs via pdftotext almost always work; EdArXiv/OSF via `osf.io/download/<id>` works): do NOT create the wiki page. Instead add the article to `AIED-BACKLOG.md` (under its journal/source section, format `- [Title](url) — [DOI: xxx](doi-url)`), list it in the report's FULL_TEXT_PENDING, and update the backlog total. The maintainer downloads the PDF and sends it for full-text ingestion.

2. **Create article page** → `content/en/articles/[slug].md` (this is the wiki's page type for individual papers)
   - Frontmatter: title, created, updated, published, type: article, sources, confidence
   - **Populate the optional structured metadata facets when determinable from the paper:** `research_method` (survey, systematic review, experiment, case study, benchmark, etc.), `discipline` (math education, physics education, cs education, etc.), `audience` (instructors, learners, researchers, administrators, software developers), `level` (early childhood, k 12, higher ed, adult learning), `page_kind` (framework, synthesis, evaluation). See `tooling/SCHEMA.md` for the closed vocabularies. **There is no `tags` field: every concept a page touches is named in a typed field.** Fill the seven facet fields (`foundations`, `pedagogy`, `technology`, `assessment`, `methods`, `institutions`, `ethics`) with concept slugs taken from the matching section of `concepts.registry.yaml` — a value of the wrong kind fails the build. **After writing pages, run `python3 tooling/scripts/validate-facets.py`.** The typed facet fields
(`foundations`, `pedagogy`, `technology`, `assessment`, `methods`, `institutions`, `ethics`) each take concept slugs
filed under the matching section of `concepts.registry.yaml`, and a value of the wrong kind — a technology slug in
`pedagogy` — is an error. `npm run verify` fails if any page's facet fields disagree with the registry.
**Fill `research_method`, `audience` and `level` for every new article unless the page genuinely gives no basis; the single most common defect on ingested pages is a paper whose design is obvious from the body and absent from the frontmatter.** When a paper's method or discipline does not fit the closed vocabularies, extend the list in `src/content.config.ts` deliberately rather than writing a value outside it, then run `python3 tooling/scripts/audit-metadata.py --write-docs` so `tooling/SCHEMA.md` stays in step. Before finishing the run, verify with `python3 tooling/scripts/audit-metadata.py --missing research_method` and `--strict`.
   - **`created` MUST be the ingestion time, NOT the paper's publication date.** The right-sidebar "Recent Articles" and the Journal page sort by `created`, so setting it to the paper's pub date buries new articles under older ones and they never appear as "new." Run `date -Iseconds` and use the quoted full timestamp for both `created` and `updated`; `created` must not be later than the commit that adds the page (`check-created-dates.py --changed`). **Set `published` to the paper's own publication date** (arXiv submission day from the `arXiv:NNNN.NNNNNv1 [cat] DD Mon YYYY` line, the journal's publication date, or the year when that is all the source gives): `YYYY-MM-DD`, `YYYY-MM` or `"YYYY"`, never an invented day, and omit the field entirely if the source does not state one. It renders in the page header as `published … · added …` and feeds the JSON-LD `ScholarlyArticle` date, so a paper published last year no longer reads as if it were published the day it was ingested.
   - Body structure, in this FIXED order: synthesis blockquote → `## Key Findings` (contiguous numbered list, 5-7 items, ~25-35 words each) → 3-4 `##` prose sections (~120-180 words each) → `## What this means for practice` → `## Limitations` → `## Citation` (APA, hyperlinked title; LAST section, per the standing hard rule). (Article pages carry NO `## Connected …` section — rule change 2026-09-27; their cross-links are inline `[[slug]]` wikilinks.) Nothing goes after `## Citation`; the template appends Connected FAQs, the metadata table and source buttons.
     - `## What this means for practice`: lead with **Instructors**; add a labeled bullet for faculty developers/designers, administrators/institutions, researchers or developers ONLY when the paper supports a genuinely distinct implication for that audience (match the page's `audience:` facet). 3-5 bullets, one or two sentences each, imperative and derived from findings on the same page — never hedged ("could potentially suggest that instructors might consider").
     - `## Limitations`: 2-6 bullets, each carrying a concrete fact from the paper (sample size and recruitment, one institution, stipends or other incentives, self-report measures, researcher-as-facilitator role conflict, no follow-up, students not consulted). **Generic boilerplate is a defect** — "small sample, single institution, results may not generalise" with no numbers adds nothing; if the paper states no limitations and none is self-evident, omit the section entirely. When the limitation is the measure, link `[[self-report-measures]]` instead of restating it.
     - **Length budget: 750-2,000 words** for the body (frontmatter end → `## Citation`); read the current ceiling from `wiki.config.yaml` under `article:` rather than trusting this figure. The section auditor prints the count and lists over-budget pages — `python3 tooling/scripts/audit-article-sections.py --slugs-file <slugs>`; it reports rather than fails, so read the output. A page within about 5% of the ceiling is fine as it stands: report it, do not spend a trim-and-review pass on a handful of words. Trim only a page well past the ceiling, and never bolt sections on top of an already-full body. The two sections above are paid for out of the existing body, never bolted on top.
     - **House style: US English.** Write US English (behavior, program, modeling, judgment, organization, center, artifact, and -ize verbs); never respell the `## Citation` section or a quoted paper title. Verify with `python3 tooling/scripts/check-us-english.py` (a build gate).
   - **NEVER reference `raw/` paths in the article body** — no `^[raw/papers/x.md]` footnotes, no `[local](raw/papers/x.md)` / `[PDF](raw/...)` links. The Astro renderer leaves `^[...]` footnotes as literal text and `raw/` is not deployed, so they appear as broken text on the live site. The raw file is referenced ONLY in the `sources:` frontmatter field; in-body citations use the real paper URL (arXiv/DOI).

3. **Update/create concept pages** → `content/en/concepts/[slug].md` for topics that synthesize multiple papers
   - Only create if the concept is genuinely new (check existing concepts first — avoid duplicates)
   - **Screen every new article against the concepts it speaks to, and RECORD the outcome — this is a required step, not optional.** Load the `wiki-concept-narrative` skill. For each candidate (article, concept) pair, apply the delete test and check prior coverage in the concept page's narrative before writing anything: revise the page only where the finding is BOTH significant and distinguishing. Add the article to the pages' Connected Articles lists where it belongs, and where it qualifies, weave the finding into that page's narrative and bump the page's `updated:`.
   - **Write one entry per new article in `concept-screen.yaml`** (repo root): `integrated:` naming the concept pages that now carry it, or an empty `integrated:` plus a `reason:` recording why nothing qualified. Most entries have an empty `integrated:`. **A green build does NOT check this: `python3 tooling/scripts/check-concept-screen.py` fails for any article page created on or after `concept_screen.since` in `wiki.config.yaml` that has no entry, and it verifies that every claimed integration actually appears in the named concept's narrative.** Run it before committing.
   - **Close every concept weave before the link pass.** For each concept page touched, add the article slug to `connected_articles`, append/refresh `ai_assist`, bump `updated`, copy the English `connected_articles` line into every locale twin, and run `python3 tooling/scripts/check-translation-parity.py --page <concept>` until it reports `0 failing`. A weave that skips the twins leaves 20+ locale pages failing parity.
   - **REQUIRED — every concept page must include a "Questions to Consider" pre-reading section.** When you create a NEW concept page OR significantly enrich an existing concept page, ensure (or add/refresh) a `## Questions to Consider` section placed immediately after the synthesis blockquote intro at the top of the page: a single contiguous bulleted list (no blank lines between items) of 2-7 open, reflective questions (target 3-6) for the reader to consider BEFORE reading the page. The audience may be instructors, learning designers, students, researchers, administrators, and/or software developers. The questions should surface or challenge potential misconceptions about the concept (refutation technique), activate prior knowledge, relate the concept to the reader's own experiences or goals, connect the concept to other concepts, assess prior knowledge or beliefs, and raise further considerations (e.g., equity, ethics). Ground every question in the page's actual content; do not invent research findings. When enriching an existing concept page, refresh this section if its content changed substantially. **Immediately after the Questions list, add a `## Introduction` heading** to label the start of the narrative body.

4. **Add back-links** to 3-5+ related pages (update their Connected Articles sections)

5. **Run the inline-link pass (mandatory, HARD GATE)** — Load the `wiki-inline-links` skill and run the full linking pass on every newly created/enriched article and concept page: aggressively link every concept mention in the narrative body (including conceptually-similar phrases — e.g. "critical analysis"→`[[critical-thinking]]`, "AI tutors"→`[[intelligent-tutoring]]`, "human oversight"→`[[human-in-the-loop-ai]]`, "teachers"/"educators"→`[[teacher-role]]`) to the matching concept page, and clean up self-links, links inside `##` headings, and same-text links `[[slug|slug]]`. Verify 0 self-links, 0 heading links, balanced brackets, and 0 broken links before proceeding. **This is a BLOCKING PREREQUISITE — do NOT build/commit/push/deploy until the linking pass is run AND verified on every newly created/enriched page. A green build does NOT substitute for this editorial step.**

5b. **Run the list-formatting check (mandatory, HARD GATE)** — Run `python3 skills/research/wiki-inline-links/scripts/check_list_formatting.py <WIKI> --all` and fix every reported page by removing the blank line between consecutive ordered-list items (blank-line-separated items render each as `1.`). Verify 0 defects before proceeding. A green build does NOT catch this.

### FIRST-MENTION CHECK: DOES THE PAGE LINK THE CONCEPTS IT DECLARES? (hard rule, added 2026-11-02)

Two pages the maintainer read first were missing the concepts they were about: a review of AI and student motivation carried no `[[motivation]]` link anywhere, and a page on trust and AI literacy linked `[[trust]]` and `[[ai-literacy]]` only in the body, so the opening synthesis — the paragraph most readers actually read — was dead text. The cause is structural: `inline_link_scan.py` keeps ambiguous generic words (`motivation`, `trust`, `feedback`, `assessment`, `agency`, ...) in AUTO_APPLY_DENYLIST, so they are report-only and any pass whose output is skimmed ships them unlinked.

So the inline-link pass has a mandatory closing step, run on every page you created or edited, AFTER the scanner and BEFORE `git commit`:

    python3 tooling/scripts/check-concept-first-mentions.py --changed

It asks a narrower question than the scanner: for every concept the page DECLARES in its facets, is that concept linked the first time it is named in the `> **Synthesis:**` blockquote? Link every first mention it reports, judging each in its sentence. Some reported pairs are lexically right and semantically wrong — `autonomy` is an SDT need, not `[[agency]]`; `cognitive load` is not `[[cognitive-offloading]]`; `instructional design` is not `[[learning-design]]`; `authorship` is not `[[academic-integrity]]` — and when you reject one, add the (alias, slug) pair to `EXCLUDE_PAIRS` in the script so the reason is recorded rather than re-litigated each run. Never pass `--apply`, and never run it corpus-wide except with `--changed`.


### RECENT-ARTICLE BODY-LINK AUDIT (mandatory, NOT inside run-gates)

Run `python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since "$(date +%F)"` on every run. `check-concept-first-mentions.py` treats a link in the `> **Synthesis:**` blockquote as the first mention, so a page whose links all sit in the synthesis passes it with zero body links. Treat `DEFECT body links 0/1` as a hard stop; aim for 3–5 inline links in body prose outside the synthesis, and fix `REPORT body links 2 (target 3+)`. Adding links changes the concept-screen candidate set: amend the existing entry for each touched article (`no_change` + `reason`), do not append a duplicate entry, and rerun `check-concept-screen.py --changed`.


6. **Append to log.md** — date, sources, paper list, the concepts touched

7. **Nothing to regenerate for a page index or journal** — `index.md` and `journal.md` were retired; the site's journal page is rendered from the content collections at build time.

8. **Do NOT regenerate the agent-ready files or the offline editions.** `public/llms.txt`,
   `llms-concepts.txt`, `llms-full.txt` and `public/aied.epub` / `aied.pdf` are opt-in only
   (maintainer rule, 2026-09-16): regenerate them only when the maintainer asks, since their churn
   should not ride along with a routine scan.

9. **Build the site** (and commit):
   ```bash
   cd [YOUR_WIKI_PATH]
   git add content/en/articles content/en/concepts content/en/faqs content/en/resources
   python3 tooling/scripts/run-gates.py --changed
   python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since "$(date +%F)"
   python3 tooling/scripts/check-created-dates.py --changed
   ```
   Require `OK — all gate(s) passed`. Build only when Astro-visible files changed or the maintainer asks:
   ```bash
   npm run build
   tooling/ai-commit.sh -F /tmp/daily-scan-message.txt --role drafting
   python3 tooling/scripts/refresh-preview.py
   ```
   Never `git add -A`; never bare `git commit -m`. **Refresh the live preview, or the new pages will 404 for the reader.** The preview is a long-running `astro dev` process started before this scan; it does not notice content written by it, so its content cache goes stale and the new article pages return 404 until it restarts. `refresh-preview.py` compares the newest content mtime with the server's sync time, restarts only when it is stale, and waits for HTTP 200. Host, port and mode come from `wiki.config.yaml` → `preview:` (per-machine values live in the gitignored `wiki.config.local.yaml`). If it reports a failure, say so in the report — do not silently leave the preview broken. **Do NOT rebuild `public/aied.epub` / `public/aied.pdf` here.** They are local committed artifacts, rebuilt only on explicit request; `public/llms*.txt` is opt-in on the same terms. Pushing is a separate, explicitly approved step — never push as part of an automatic scan unless the user has approved this run.

## Relevance Filtering

**Read the include/exclude lists and the tie-break policy from `wiki.config.yaml`
→ `scan.relevance_filter`.** When the call is genuinely close, the config's
`default_policy` (currently `ingest`) wins. Do not restate the lists here.

## Deliverable

After completion, send a summary with:
- Source status (API results per source)
- Papers ingested (title + article page slug for each)
- Concepts created/updated
- Build/commit status, and whether the preview was refreshed
