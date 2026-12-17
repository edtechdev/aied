---
name: wiki-batch-ingestion-qa
description: "Use when double-checking a wiki ingest batch."
category: research
---

# Wiki Batch Ingestion QA

Use when a large batch of article pages was created (subagent fan-out or full-text upgrade) and must be verified before build/deploy. Complements `wiki-article-quality` (per-page repair) and `wiki-inline-links` (per-page linking); this skill is the **batch QA layer** that runs across many pages at once after bulk creation.

## When to use
- After a subagent fan-out created/upgraded ≥4 article pages.
- After a full-text upgrade of previously abstract-only pages.
- Whenever the maintainer asks to "double check" a recently ingested batch (he explicitly asks about "double header titles" and other inline-link issues).

## QA checklist (run in order, all mechanical via Python)

0. **The frontmatter block exists at all** — a subagent-created page can land with a body only: no `---` block, no `title`, no `created`, no `sources`. Every later check silently skips such a page (the facet validator walks frontmatter keys, the section auditor counts headings), so the batch reads clean while that page has no metadata at all. Before anything else, confirm the page count moved by exactly the batch size (`python3 tooling/scripts/validate-facets.py` prints the total) and that every new file starts with `---`. Repair a page with no block by writing the full frontmatter first (title, created/updated, type, confidence, sources, facets), then continue the checklist.
1. **Double-H1 header titles** — established wiki articles have NO leading `# Title` H1 (body goes straight from frontmatter into the `> **Synthesis:**` blockquote). Subagent-created pages frequently emit a duplicate H1. Detect `^#\s` at the start of the body; remove it. **If the removed H1 contained wikilinks, re-add those links into the narrative body** (they're otherwise silently lost).
2. **Links inside headings** — any `##` heading containing `[[...]]` violates the no-links-in-headings rule; remove the wikilink from the heading (keep the heading text plain).
3. **Same-text pipes are usually intentional** — `[[slug|slug]]` keeps a mid-sentence word lowercase; a bare `[[slug]]` renders the target page's Title Case title. **Do not bulk-collapse identity pipes.** Collapse only when the label equals the target's title (bare renders the same string); use `python3 tooling/scripts/check-same-text-pipes.py` as a report-only check. The 2026-11-05 maintainer correction supersedes the old "collapse every same-text pipe" rule.
4. **Broken slugs** — every `[[slug]]` must resolve against `content/en/concepts/` + `content/en/articles/` filenames + `conceptRedirects.ts`.
5. **Balanced brackets** — `[[` count == `]]` count per page.
6. **Citation** — hyperlink ONLY the title to the DOI (`Authors (Year). [*Title*](doi). *Journal*.`), no journal-in-link, no redundant trailing DOI, no wikilinks in citation.
7. **List-formatting gate** — `check_list_formatting.py <WIKI> --all` must report 0 defects.
8. **Scanner residuals** — re-run `inline_link_scan.py`; apply any remaining unlinked concept mentions, then confirm residuals are only already-linked / false-positive cases.
9. **Facet values sit in the right field** — `python3 tooling/scripts/validate-facets.py` must print OK. A facet slug belongs to the field whose registry section contains it, and a value of the wrong KIND fails the build: `educational-measurement` and `ai-ed-evaluation` are Research methods and evaluation (not `foundations`); `learning-analytics` is Technologies and techniques (not `methods`); `anxiety-and-stress` is Learning and instruction (not `foundations`); `teacher-role` is Foundations (not `pedagogy`); `problem-solving`, `motivation` and `self-efficacy` are Learning and instruction; `agentic-ai` and `design-thinking` are Foundations; `personalized-learning` is Technologies; `misconceptions` is Foundations (not `pedagogy`); `feedback` and `peer-assessment` are Assessment (not `pedagogy`). A slug must not appear in two facet fields. **Resolve each slug's section when writing the brief** (grep the registry or the generated concept index) instead of filing by intuition, and tell the writer to OMIT a field rather than guess — omitting is valid, a wrong field never is. In one 10-page batch this single omission caused five validator failures, each caught only because the writers re-ran the validator themselves.
10. **Concept-page edits passed a significance screen** — if the batch also touched `content/en/concepts/*.md`, inspect each touched page's diff. An added Connected Articles line with no matching narrative sentence is the signature of padding: the article got listed while none of its findings were conveyed. Flag every such page and either convey the finding's substance in the narrative or drop the entry. A batch must not leave "list-only" concept edits behind (the 2026-09-15 audit of one batch found 13 of 17 marginal insertions were list-only).
11. **Close the weave across facets and locales** — every woven concept needs the article in `connected_articles`, an `ai_assist` record, a bumped `updated`, and the English `connected_articles` line copied byte-for-byte into every locale twin. Run `check-translation-parity.py --page <concept>`; `0 failing` is the completion signal. The weekly cron has repeatedly shipped concept pages that were perfect in English and failing in 20–40 twins.
12. **Count body links, not total links** — strip the `> **Synthesis:**` blockquote and require at least two `[[…]]` links in the remaining prose. A page whose links are all in the synthesis passes the scanner and still reads as unlinked to the maintainer; this was flagged twice.
13. **Check the date stamps against the adding commit** — `check-created-dates.py --changed`. A draft clock that runs ahead of the commit makes every cron page fail gate 18 after it is already committed.

## Pitfall: delegating the inline-link pass to one subagent times out
For a large batch (≥10 articles), do NOT delegate the whole inline-link application to a single subagent — it spends its iteration budget reading narratives and times out (HTTP 524 / `max_iterations`) with zero edits applied. **Apply the scanner suggestions mechanically yourself** with a Python helper that operates only on the narrative body (frontmatter → `## Citation` — article pages carry no `## Connected` section from 2026-09-27), wraps the FIRST free occurrence of each phrase (not already inside `[[...]]`), uses `[[target]]` when display==slug else `[[target|phrase]]`, skips phrases in `##` headings, and writes back. Then check only for redundant identity pipes whose label equals the target title; do not bulk-collapse lowercase-preserving pipes.

## Pitfall: concept-mention "false positives" in scanner residuals
When re-running the scanner, a reported suggestion is a FALSE POSITIVE if the phrase is already inside a live link — e.g. "pedagogical" inside `[[pedagogical-agent|chatbots]]`, "faculty" inside `[[faculty-development]]`, "collaboration" inside `[[human-ai-collaboration]]`. Check the phrase's `rfind("[[")`/`rfind("]]")` context before applying; skip if already linked.

## Verification before deploy
- All pages link-clean (no broken slugs, no redundant same-text pipes beyond the title-equals-label report, balanced brackets, no heading links, no leading H1).
- `npm run build` green; `gh run list` shows Build & Verify + Deploy both `success`; live URLs return HTTP 200 (note: articles live at `/aied/articles/<slug>/`, concepts at `/aied/concepts/<slug>/`).

## 10. Article length budget — check body words before accepting a page (maintainer-flagged 2026-09-18)

Corpus median article body is ~556 words and the 90th percentile is ~1,525, so a page far past that is a template artifact, not richness — the maintainer flagged a 1,520-word case study as too long and detail-heavy. Hold every ingested page to **750-2,000 body words** (frontmatter end to `## Citation`), the budget in `wiki-article-quality` pitfall 12: Synthesis 150-220 words, `## Key Findings` 5-7 items of ~25-35 words each, 3-4 prose sections of ~120-180 words. Full detail stays in `raw/papers/<slug>.md`. Before accepting a page, count the body words; trim only a page well past the ceiling (the ceiling was raised 2026-09-27 to 1,100, to 1,500 on 2026-09-30 and to 2,000 on 2026-10-04 precisely because pages within a few percent of it were being sent through a trim-and-review pass for no reader benefit). When trimming, assert no `[[wikilink]]` target is lost (`set(re.findall(r'\[\[[^\]|]+', body))` must not shrink) and leave the Connected lists and Citation untouched. See `wiki-article-quality` pitfall 12 for the full budget and cut list. **A brief that states different numbers overrides this skill and ships pages that fail at commit time.** A parent that told its drafters "700-1000 body words, 6-10 Key Findings, 5-6 Limitations bullets" got exactly that: seven pages that passed every other check and then failed `audit-article-sections.py` on Limitations counts (the limitations ceiling was 4 at the time; it was raised to 6 on 2026-10-04), with the repairs landing in the following release commit. Copy the budgets above into the brief verbatim, and the moment the children's pages land run `python3 tooling/scripts/audit-article-sections.py --slugs-file <paths>` and `python3 tooling/scripts/verify-number-grounding.py <slugs>` — both are cheap, and both now run inside `commit-if-green.sh`, so skipping them only moves the failure later. Note that `commit-if-green.sh` and `run-gates.py` both RUN the gate suite, so each needs the maintainer's explicit go-ahead first — propose the run, name what it checks, and wait.

## 11. Screen the study's tool generation before the page is written (maintainer-flagged 2026-09-19)

**A study can be well designed and still describe a tool that no longer exists.** A two-week GPT-3.5 classroom comparison ingested on 2026-09-19 was withdrawn the same day: the data were three years old and predated long-context, agentic and multimodal use, so its STEM/non-STEM engagement and note-quality split would have read to a visitor as a statement about present-day AI. Nothing in the standard checklist catches this — every mechanical gate passed on that page (facets, links, length, citation, spelling). Screen it before writing, not after.

**Extract three facts from the full text for every empirical study that measures an effect of a specific AI tool:**

1. **The model and version** actually used — search the method section for `GPT-3`, `GPT-4`, `ChatGPT` with a date or build in brackets, `Claude`, `Gemini`, a named system, or "the free version". A named specific model generation is the strongest signal.
2. **The data-collection window**, from the method or the article's own dates ("data were collected in March 2023", "the 2022-2023 academic year"). A saturation/participant section often carries it.
3. **Which capability the result depends on.** Long-context reading, file or image input, tool use and agents, multi-turn memory, and code execution all arrived after the first GPT-3.5 classroom studies. If the finding is about *how much better the tool makes interdisciplinary work*, and the tool could not yet read a whole syllabus or browse, the finding is about that tool generation.

**Then choose a disposition and record it:**

- **Ingest with the vintage stated in the page.** Default for a study whose *mechanism* finding survives (why students offload, how groups divide labor): add a `## Limitations` bullet naming the model version and collection window, in the study's own terms — "the comparison ran on GPT-3.5 in March 2023, before long-context and agentic use" — so the reader can discount it themselves.
- **Ingest with the effect claim scoped to its generation.** For benchmark and capability comparisons, write the finding as historical ("in the GPT-3.5-era comparison, X outperformed Y") rather than as a current capability claim.
- **Do not ingest; put it in `AIED-BACKLOG.md` and tell the maintainer.** When the paper's whole contribution *is* the capability comparison and that capability has since changed, a page cannot be made honest by a limitations line — the same reasoning as the full-text rule (never publish a page whose central claim the source cannot support). Name the vintage as the reason in the backlog row.
- **Never** put the vintage caveat in the `## Citation` section or edit the paper's title to hint at it: the citation states what the paper is, limits state what it can support.

The same screen applies to the cron scanners: when a scan proposes an article, it should report the model version and the collection window in the proposal, so the maintainer can decline a superseded comparison before a page exists.

