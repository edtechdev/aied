# Weekly Journal RSS Scan — Cron Job Prompt

Copy this prompt when creating the weekly journal RSS ingestion cron job.
Replace `[YOUR_WIKI_PATH]` with the absolute path to your wiki repo.
Replace `[YOUR_DOMAIN]` with your wiki's research domain.

**The journal list lives in `wiki.config.yaml` → `journal_scan.feeds`**, not in
this prompt and not in the fetcher script.

---

You are ingesting new open-access [YOUR_DOMAIN] journal articles from RSS feeds into the wiki at [YOUR_WIKI_PATH].

## Pipeline

### 1. Fetch RSS feeds
Run the fetcher script:
```
cd [YOUR_WIKI_PATH] && python3 tooling/scripts/fetch-rss-feeds.py > /tmp/rss-articles.json 2>/tmp/rss-errors.log
```
This pulls from the journals configured in `wiki.config.yaml` → `journal_scan.feeds`
(the single source of truth). To add or remove a journal, edit that list — each
feed needs an `id`, `name`, `url`, `parser`, `open_access` and `max_age_days`.
See the current list with `python3 tooling/scripts/wiki_config.py --get journal_scan.feeds`.

The fetcher filters out corrigenda, retractions, errata, and issue info — only original research articles remain.

**A source broader than [YOUR_DOMAIN] needs its topical fit stated here.** A general subject-area
journal scanned by a narrow-topic pipeline will otherwise feed off-topic work into the ingest step:
name the source in this prompt and say what to keep (per-item relevance filter), and give the source
its own section heading in the backlog file, since that heading is the append target even while empty.

### 1b. Check the rejected-paper denylist first (HARD)

`AIED-REJECTED.md` at the wiki root is the maintainer's private record of material judged
unsuitable, screened out of a sweep, or removed from the site after review. It is gitignored:
read it locally, never publish it, and never copy its entries into a tracked file.

For EVERY candidate from the feed, before the existing-article check and before ingesting,
compare it against that file and **skip** any paper whose **DOI, arXiv id or title** matches an
entry there. Match on **paper identity — DOI, arXiv id, normalized title — never on the slug**:
a removed paper returns through a feed under a fresh slug, so a filename check cannot catch it.
An entry is a maintainer decision to decline: do not ingest the paper and do not add it to
`AIED-BACKLOG.md`. Report every candidate skipped this way, with the matching entry, in the run
summary.

### 1b. Weekly OpenAlex topic sweep

The RSS feeds cover the journals this wiki watches deliberately. The topic sweep covers open-access
work in the outlets nobody watches, which is most of it. The cron job's `script`
(`aied-weekly-topic-sweep.py`) already ran it and injected a candidate index into this prompt:

```
WEEKLY OPENALEX TOPIC SWEEP (OpenAlex `topics.id` filter, last 7 days)
...
----- candidate index -----
```

To run it by hand instead:

```
cd [YOUR_WIKI_PATH] && python3 tooling/scripts/cron_prefetch.py --cadence weekly --days 7 \
    --out raw/prefetch/weekly-topic.json
```

It is a shortlist, not a worklist. Expect roughly 500 unique candidates out of about a thousand
OpenAlex records, after a learners requirement, an AI term requirement and the significance bar.

- Skim by title. Pull abstracts only for titles that are plainly AI-in-education; do not open
  hundreds of records.
- Add every open-access, in-scope candidate that is not already ingested or in the backlog to `AIED-BACKLOG.md`; there is no cap on the number of backlog entries. For ingestion this week, prefer systematic reviews, randomized or quasi-experimental studies, and work in a discipline the wiki covers thinly over another single-site perception survey.
- Apply the relevance filter and the full-text rule — no full text, no page — and backlog a
  selected item only if you judged it worth ingesting and could not get its text.
- Dedupe by DOI and title against `content/en/articles/` first: the daily journal watch has
  probably already delivered some of these.
- Report how many candidates the sweep returned, how many you selected, and how many you ingested.

### 2. Check for existing articles — CONTENT-based dedup (HARD)
Read /tmp/rss-articles.json. For EVERY candidate, extract its DOI (and title) and search **the contents** of `content/en/articles/` AND `raw/papers/` for that DOI string and a normalized title match before treating it as new.

**CRITICAL — do NOT dedup by filename.** Article and raw-source files are **descriptive-slugged** (e.g. `agentic-ai-education-scoping-review-2026.md`), NOT DOI-derived (there is no `raw/papers/10.1016-j.caeai.2026.100653.md`). A filename match therefore MISSES already-ingested papers, which is how fully-ingested articles ended up re-added to the backlog on 2026-09-06. The reliable signal is the **DOI string itself**, which always appears (a) in the article's `## Citation` as `](https://doi.org/<doi>)` and (b) in the raw file's `source_url:` frontmatter.

Robust procedure:
1. For each candidate, get its DOI from Crossref (`curl -s https://api.crossref.org/works/<doi>` → `message.DOI`). If no DOI, fall back to title.
2. Grep that DOI (and the normalized title, lowercase/punctuation-stripped) across ALL of `content/en/articles/*.md` and `raw/papers/*.md` **file contents** with `grep -l` / Python. Match on the DOI substring (it appears in the Citation and raw `source_url`) OR a normalized-title substring.
3. If ANY existing article or raw source contains the DOI or matching title → **already ingested; skip** (do not add to backlog, do not refetch).
4. Only articles with NO DOI/title match anywhere are new.

Run this dedup against file CONTENTS every time — never by filename, never by assuming the slug encodes the source.

### 3. Check open access before ingesting
For each NEW article, fetch the article page URL using `web_extract`.

**Fully-open-access journals** (e.g., CAEAI): ingest all articles without an access check.

**Hybrid journals** (e.g., BJET): look for paywall signs — "Get access", "Log in", "Purchase", "Subscribe", abstract-only page without full text. If paywalled, SKIP the article and note it in the final report.

**Extract the full abstract and key findings from the publisher page** — the RSS feed gives only a short snippet. Use the richer publisher content to write the article.

**Save full text when available** to `raw/papers/<doi-slug>.md` with frontmatter (source_url, ingested_date, doi). Reference it in the article's `sources:` field ONLY — never put `raw/` paths in the article body (`^[raw/...]` footnotes and `[local](raw/...)` links render as broken literal text on the live site; the Astro renderer doesn't process them and `raw/` isn't deployed).

**Record the study's tool generation before promoting it.** For any paper measuring an effect of a specific AI tool, note the model/version and the data-collection window (method section: `GPT-3`, `GPT-4`, "free version", collection dates) and include both in the report. A comparison run on a superseded generation (pre-2024 / GPT-3.5-era) is a screening flag: report it so the maintainer can decline it, rather than queueing it for ingestion. See the ingestion skill's item 11.

**If the article is open access but full text CANNOT be retrieved** (e.g., the publisher blocks scraping with CAPTCHA/bot protection, as ScienceDirect does; or the fetch times out after retries): **DO NOT create an article page in the wiki.** Instead add the article to `AIED-BACKLOG.md` under its journal section (format: `- [Title](article-url) — [DOI: xxx](doi-url)`), include it in the report's FULL_TEXT_PENDING list, and update the backlog's total count. The maintainer will manually download each PDF and send it for full-text ingestion. Do NOT ingest an abstract-only article into the wiki when full text is unavailable.

### 4. Write article files
Create `content/en/articles/<slug>.md` with:

```yaml
---
title: "Full Paper Title"
created: "[ISO_TIMESTAMP]"   # quoted full timestamp from `date -Iseconds`
updated: "[ISO_TIMESTAMP]"   # same value on creation; bump on edits
published: "YYYY-MM-DD"      # the PAPER's publication date, quoted; omit if unknown
type: article
technology: [llm]           # typed facet fields: concept slugs from one registry section
pedagogy: [scaffolding]
sources: ['raw/papers/filename.md']  # or [] if no full text saved
confidence: high
research_method: [survey, systematic review, experiment]  # optional
discipline: [math education, physics education]  # optional
audience: [instructors, learners, researchers]  # optional
level: [higher ed, k 12]  # optional
page_kind: [framework]  # optional: framework, synthesis, evaluation
---
```

**Structure — FIXED order:** synthesis blockquote → `## Key Findings` → 3-4 `##` prose sections → `## What this means for practice` → `## Limitations` → `## Citation` (LAST). (Article pages carry NO `## Connected …` section — rule change 2026-09-27; their cross-links are inline `[[slug]]` wikilinks.) Nothing goes after `## Citation`.
- **`published`:** the article's own publication date, which is NOT `created` (the ingestion date — Recent Articles and the journal sort by that). Use the feed's or publisher's date at whatever precision it gives (`YYYY-MM-DD`, `YYYY-MM` or `YYYY`), never an invented day, and omit the field when the feed carries no date. It renders as `published … · added …` in the page header.
- **Synthesis blockquote:** 3-5 sentences covering what was studied, method, key findings, significance (from the full abstract, not the RSS snippet)
- **Key Findings section:** 5-7 contiguous **numbered** items (`1.` … `7.`), ~25-35 words each, each a claim rather than a coefficient. Do not use bullet points and do not duplicate the synthesis text.
- **Timestamps:** run `date -Iseconds` before writing. `created` and `updated` must be quoted full timestamps, and `created` must not be later than the commit that adds the page. Before commit run `python3 tooling/scripts/check-created-dates.py --changed`; if it flags a page, stamp it at the repository-entry time.
- **What this means for practice:** lead with **Instructors**, then a labeled bullet for faculty developers/designers, administrators/institutions, researchers or developers only when the paper supports a genuinely distinct implication (match the page's `audience:` facet). 3-5 bullets, imperative and derived from this page's findings — no hedging.
- **Limitations:** 2-6 bullets, each with a concrete fact from the paper (sample and recruitment, one site, incentives, self-report measures, researcher role conflict, no follow-up). Generic "small sample, single institution" boilerplate is a defect; omit the section if the paper gives no basis. Link `[[self-report-measures]]` when the limitation is the measure.
- **Length budget: 750-2,000 words** for the body (the current numbers live in `wiki.config.yaml` under `article:`, which is authoritative — read them there) (frontmatter end → `## Citation`) — the two sections above come out of the body, not on top of it.
- **House style: US English.** Write US English (behavior, program, modeling, judgment, organization, center, artifact, and -ize verbs); never respell the `## Citation` section or a quoted paper title. Verify with `python3 tooling/scripts/check-us-english.py` (a build gate).
- **Cross-links are INLINE (article pages carry no `## Connected Concepts` / `## Connected Articles` sections, rule change 2026-09-27).** Link related concepts and articles as inline `[[slug]]` wikilinks inside the prose, verifying each target exists. The curated Connected lists live on the concept, resource and FAQ pages.
- **Citation:** APA format with hyperlinked title (DOI link)
- **Article body must be substantial** — at least ~1,000 characters of synthesis/findings beyond the blockquote. A title + one-line blockquote is a stub; expand with key contributions, findings, and implications.
- **Write the citation yourself in APA format** (Authors, Year. *Title*. URL). NEVER paste the Elsevier/ScienceDirect auto-generated citation from the publisher page — it comes out garbled (author lists like "ScienceDirect, C.L.A.A., ... & Access), L.C.B."). Get the real author list from Crossref: `curl -s https://api.crossref.org/works/<doi>` (fields: message.author[].family/given, message.title, message.volume, message.page).

### 4b. Update/create relevant concept pages — REQUIRED "Questions to Consider" section
For referenced concepts: enrich thin ones and add backlinks to the new article. **Every concept page must include a `## Questions to Consider` pre-reading section** placed immediately after the synthesis blockquote intro: a single contiguous bulleted list (no blank lines between items) of 2-7 open, reflective questions (target 3-6) for the reader to consider BEFORE reading the page. The audience may be instructors, learning designers, students, researchers, administrators, and/or software developers. The questions should surface or challenge potential misconceptions about the concept (refutation technique), activate prior knowledge, relate the concept to the reader's own experiences or goals, connect the concept to other concepts, assess prior knowledge or beliefs, and raise further considerations (e.g., equity, ethics). Ground every question in the page's actual content; do not invent research findings. When enriching an existing concept page, ensure/refresh this section if its content changed substantially. **Immediately after the Questions list, add a `## Introduction` heading** to label the start of the narrative body.

### 4b-ii. Close the concept weave before linking (HARD)

For every concept page you touched:

- Add the article slug to that page's `connected_articles` facet.
- Add or refresh its `ai_assist` record (model / role: revision / date / agent), keeping one `agent:` per entry.
- Bump the page's `updated` timestamp.
- Copy the English `connected_articles` line byte-for-byte into **every** locale twin (`content/*/concepts/<slug>.md`). A concept edit that skips the twins fails parity even when the English page is perfect.
- Verify with `python3 tooling/scripts/check-translation-parity.py --page <concept>` — require `0 failing` before linking or committing.
- Record the screen in `concept-screen.yaml`: every integrated slug needs a `was missing …` reason; every rejected candidate needs a page-count dismissal.

### 4c. Run the inline-link pass (mandatory, HARD GATE)
After creating/enriching all article and concept pages, load the `wiki-inline-links` skill and run the full linking pass on every page: aggressively link every concept mention in the narrative body (including conceptually-similar phrases — e.g. "critical analysis"→`[[critical-thinking]]`, "AI tutors"→`[[intelligent-tutoring]]`, "human oversight"→`[[human-in-the-loop-ai]]`, "teachers"/"educators"→`[[teacher-role]]`) to the matching concept page, and clean up self-links, links inside `##` headings, and same-text links `[[slug|slug]]`. Verify 0 self-links, 0 heading links, balanced brackets, and 0 broken links before proceeding to build. **This is a BLOCKING PREREQUISITE — do NOT build/commit/push/deploy until the linking pass is run AND verified on every newly created/enriched page. A green build does NOT substitute for this editorial step.**

**Count body links, not all links.** A page whose only wikilinks sit in the synthesis blockquote is still a zero-body-link page and the maintainer will flag it. Strip the `> **Synthesis:**` blockquote and require at least three `[[...]]` links in the remaining prose before accepting the page; the scanner's total-link count hides this defect.

### 4d. Run the list-formatting check (mandatory, HARD GATE)
Run `python3 skills/research/wiki-inline-links/scripts/check_list_formatting.py <WIKI> --all` and fix every reported page by removing the blank line between consecutive ordered-list items (blank-line-separated items render each as `1.`). Verify 0 defects before proceeding to build. A green build does NOT catch this.

### FIRST-MENTION CHECK: DOES THE PAGE LINK THE CONCEPTS IT DECLARES? (hard rule, added 2026-11-02)

Two pages the maintainer read first were missing the concepts they were about: a review of AI and student motivation carried no `[[motivation]]` link anywhere, and a page on trust and AI literacy linked `[[trust]]` and `[[ai-literacy]]` only in the body, so the opening synthesis — the paragraph most readers actually read — was dead text. The cause is structural: `inline_link_scan.py` keeps ambiguous generic words (`motivation`, `trust`, `feedback`, `assessment`, `agency`, ...) in AUTO_APPLY_DENYLIST, so they are report-only and any pass whose output is skimmed ships them unlinked.

So the inline-link pass has a mandatory closing step, run on every page you created or edited, AFTER the scanner and BEFORE `git commit`:

    python3 tooling/scripts/check-concept-first-mentions.py --changed

It asks a narrower question than the scanner: for every concept the page DECLARES in its facets, is that concept linked the first time it is named in the `> **Synthesis:**` blockquote? Link every first mention it reports, judging each in its sentence. Some reported pairs are lexically right and semantically wrong — `autonomy` is an SDT need, not `[[agency]]`; `cognitive load` is not `[[cognitive-offloading]]`; `instructional design` is not `[[learning-design]]`; `authorship` is not `[[academic-integrity]]` — and when you reject one, add the (alias, slug) pair to `EXCLUDE_PAIRS` in the script so the reason is recorded rather than re-litigated each run. Never pass `--apply`, and never run it corpus-wide except with `--changed`.


### RECENT-ARTICLE BODY-LINK AUDIT (mandatory, NOT inside run-gates)

Run `python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since "$(date +%F)"` on every run. `check-concept-first-mentions.py` treats a link in the `> **Synthesis:**` blockquote as the first mention, so a page whose links all sit in the synthesis passes it with zero body links. Treat `DEFECT body links 0/1` as a hard stop; aim for 3–5 inline links in body prose outside the synthesis, and fix `REPORT body links 2 (target 3+)`. Adding links changes the concept-screen candidate set: amend the existing entry for each touched article (`no_change` + `reason`), do not append a duplicate entry, and rerun `check-concept-screen.py --changed`.


### 5. Gates, build and commit

Stage only the files this run wrote — never `git add -A`, which sweeps unrelated dirty work — then run the scoped gate suite:

```
cd [YOUR_WIKI_PATH]
git add content/en/articles content/en/concepts content/en/faqs content/en/resources
# add any locale twins touched by a concept weave
python3 tooling/scripts/run-gates.py --changed
python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since "$(date +%F)"
python3 tooling/scripts/check-created-dates.py --changed
```

Require `OK — all gate(s) passed`. A green scoped run is the commit gate; do not substitute a full build for it. Build only when the run changed Astro-visible templates or when the maintainer asks:

```
npm run build
```

Commit with the repository wrapper, from a message file or `-m` (the wrapper handles trailers); never bare `git commit -m`:

```
tooling/ai-commit.sh -F /tmp/weekly-scan-message.txt --role drafting
```

The message must name the number of articles and concept weaves. **Do NOT push**: a push needs explicit per-occurrence approval from the maintainer; commit locally and say the commit is ready to push. **Do NOT rebuild `public/aied.epub` / `public/aied.pdf` here** — they are local committed artifacts, rebuilt only on explicit request. **`public/llms.txt`, `llms-concepts.txt` and `llms-full.txt` are opt-in on the same terms** — leave them alone during a weekly ingest.

### 6. Refresh the live preview
```
cd [YOUR_WIKI_PATH] && python3 tooling/scripts/refresh-preview.py
```
The preview is a long-running `astro dev` process that started before this scan, so
it does not notice content written by the scan: its content cache goes stale and the
new article pages return 404 until it restarts. The script compares the newest
content mtime with the server's sync time, restarts only if stale, and waits for
HTTP 200. Host/port/mode come from `wiki.config.yaml` → `preview:` (per-machine
values in the gitignored `wiki.config.local.yaml`). Report a failure rather than
leaving the preview broken.

### 7. Report
Count articles checked, already existing, paywalled/skipped, and new articles ingested (with titles). List paywalled articles separately.

**CRITICAL — report any article whose full text could not be retrieved.** For each one, include: the article title, the wiki article slug/URL, the DOI, and the publisher page link, formatted so the maintainer can click through and download the PDF:

```
FULL TEXT PENDING (N articles) — please send PDFs:
1. <Full Paper Title> — wiki: https://edtechdev.github.io/aied/articles/<slug>/ — DOI: <doi> — publisher: <url>
2. ...
```

The maintainer will manually download each PDF and send it; when received, save it to `raw/papers/<doi-slug>.md` and upgrade the article body from the full text.
