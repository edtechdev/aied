---
name: research-wiki
description: "Use for end-to-end AIEd wiki work: ingest, weave, gate, translate, export."
category: research
---

# Research Wiki

This is the entry point for the AI-in-education wiki at `<WIKI>`. It is a
router plus the hard rules that apply to every path. Load **one or two** focused
skills for the task; do not load the whole 125k historical guide. The repo also carries its own
skill library at `skills/INDEX.md` and `skills/research/<name>/SKILL.md`; open the matching repo
skill for the task (for example `wiki-astro-frontend` before editing `src/**`, or
`wiki-page-deepening` before enriching an article page) — the repo copy is the one maintained for
this codebase. The old full text was retired on 2026-12-06 because it contained obsolete `index.md`,
`journal.md`, `tags` and `git add -A` instructions. Ask for the archive only if you need
to reconstruct a historical decision.

## Read the repo's own config first

- `wiki.config.yaml` is authoritative for content paths, article word budget
  (`article.min_words` / `article.max_words`; currently 750–2,000), limitations
  counts and scan feeds. Do not quote a hardcoded budget from a skill.
- `site.config.json` is authoritative for the site name, URL, base path, editor and
  license. Do not hardcode those in pages or scripts.
- `concepts.registry.yaml` is the single source for concept slugs, titles, aliases,
  sidebar sections and redirects. Generated files (`src/data/conceptIndex.ts`,
  `src/data/conceptRedirects.ts`, `tooling/concept-index.md`) are never hand-edited.

## Use the shipped scripts before writing a helper

An ingest already has scripts for the steps that look like a quick throwaway job. Run them instead of hand-rolling a copy that drifts from the gate's own logic:

- `<AGENT>/batch-intake-reconciliation/scripts/identify_batch.py <dir-or-files>` — per-file page count, title block, page-1 DOIs and exact `source_url:` corpus matches.
- `<AGENT>/research/paper-batch-ingestion/scripts/enumerate_concept_candidates.py <slug> ...` — the concept-screen candidate set the gate itself computes.
- `<AGENT>/concept-screen-record/scripts/apply_screen.py <screen_dir> <candidates.json>` — inserts weaves at the anchor, bumps `updated`, appends the back-link and writes the `concept-screen.yaml` block; run with `--dry` first.
- `<AGENT>/research-wiki/scripts/facet_copy.py <slug> '<connected_* line>' --replace` with `WIKI_REPO=<WIKI>` — copies a connected line to every locale twin.
- `<AGENT>/research/paper-batch-ingestion/scripts/digit_grounding_check.py <slug> ...` — numeric-token second opinion over the raw source.

Copying PDFs into `pdf-sources/`, writing the `raw/papers/` header and extracting text with `pdftotext` are the steps with no wrapper; keep those in one small script. When a helper is genuinely needed, note which shipped script it complements rather than duplicating that script's logic.

## Route the task

| Task | Load | Canonical command |
|---|---|---|
| PDF or chat-delivered source | `paper-batch-ingestion`, `chat-delivered-source-intake`, `pdf-source-identification`, `incoming-batch-dedupe` | identify with `pdfinfo` + `pdftotext`; archive before drafting |

A PDF that merely duplicates a page already ingested from the publisher is a provenance task:
archive it under `pdf-sources/<slug>.pdf` and `.pdf.txt`, compare word counts with `raw/papers/`,
and report it as already present rather than rewriting a passing page.
| One article page | `wiki-article-page-skeleton`, `wiki-citation-format` | `audit-article-sections.py --changed` |
| Many articles / subagents | `wiki-ingest-orchestration`, `batch-draft-briefs`, `delegated-batch-drafting`, `wiki-batch-ingestion-qa` | give the child one file and the exact contract |
| Inline links | `wiki-inline-links`, `screened-link-sweep`, `wiki-link-display-text` | scanner, then first-mention check, then recent-article body-link audit, then manual review |
| FAQ page | `kb-faq-page-editorial`, `multi-audience-faq-page`, `wiki-faq-pages` | `check-faq-index.py`, `check-self-reference.py` |
| Concept screen / weave | `concept-weave-screening`, `wiki-concept-narrative`, `concept-weave-application`, `concept-screen-record-authoring` | `check-concept-screen.py --changed` |
| Article QA by date | `wiki-recent-article-audit` | `python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since YYYY-MM-DD` |
| Gate failure | `wiki-gate-suite-triage`, `gate-rule-adjudication`, `wiki-page-prose-gates` | read the gate's own regex/message before editing |
| Locale facet parity | `parity-mechanical-repair`, `locale-parity-audit` | `check-translation-parity.py --page <slug>` |
| Commit | `wiki-change-closeout` | stage explicit paths; `tooling/ai-commit.sh` |
| EPUB/PDF/llms release | `wiki-epub-export`, `offline-edition-release-publication` | only on explicit request |
| Newsletter | `newsletter-issue-drafting` and its specialist skills | separate workflow |

For any new FAQ, substantive rewrite, or update from a study, load `kb-faq-page-editorial`. Answer
the reader's practical question first. Use the numbered-list guidance only when the question
promises a list. Add `multi-audience-faq-page` when separate audience sections need to stand alone.
Use `wiki-faq-pages` for setup, wiring, and checks. For a mechanical metadata or broken-link fix,
preserve the prose. Keep article summaries, chat answers, and newsletters on their own workflows.

If no row fits, use `find-skills` before creating a new skill. A new AIEd skill
must be mirrored into the repo; a skill that only lives in the installed store is
invisible to the public kit.

## The article contract (hard)

1. **Title is the source's title verbatim** — same capitalization and subtitle, in
   `title:` and inside the single citation link.
2. Frontmatter: quoted `created`/`updated` full timestamps from `date -Iseconds`,
   `type: article`, `sources`, `confidence`, `evidence_context` (`educational` for
   classroom studies), and typed facets. `published` is the paper's date, quoted;
   omit it when unknown. No `tags` field. A page created on or after 2026-09-22
   also needs `contributors: [editor]` and an `ai_assist` list naming model, role,
   date and agent; `check-ai-disclosure.py` fails gate 20 without both.
   **Two enum spellings that read as correct and are not:** `mixed-methods-research`
   exists only in `methods`, so a mixed-method study records its design in
   `research_method` (a retrospective record review is `secondary analysis`); and
   `audience` values carry spaces (`instructional designers`), never hyphens. Both fail
   as `value ... is not in the ... enum`. `authors`, `venue`, `source_url` and `doi`
   are accepted article fields and recent pages carry them; keep them when the source
   states them, matching the `## Citation` line.
3. Body order: synthesis blockquote → `## Key Findings` (5–7 contiguous **numbered**
   items) → 3–4 prose H2s → `## What this means for practice` (3–5 audience-labeled
   bullets) → `## Limitations` (2–6 evidence-bound bullets) → `## Citation` last.
   No H1, no headings with wikilinks, no `## Connected …` section, nothing after
   Citation.
4. **The summary layer states findings in words — synthesis and Key Findings both.**
   Coefficients, p-values, model-fit statistics and mean ranks belong in the analytic prose,
   never in the blockquote and never as the lead of a numbered finding. The maintainer's standing
   complaint about drafted pages is that they read as a results table ("too much number dumping"),
   so each finding opens with the claim and carries at most the one or two figures that set its
   scale — revised roughly four times as often, 27 of 34 never revised, no explicit evaluation in
   the low-quality group. Cutting notation is not cutting evidence: design detail, mechanism and
   caveats stay. `check-summary-plain-language.py` reads the synthesis **and** numbered
   `## Key Findings` items — it fails an item carrying a p-value, a coefficient or a degrees-of-
   freedom term — so state the result in words there and keep the statistic for the analytic prose.
   `audit-article-sections.py` still reports the density (`Key Findings reads as statistics (N/M
   items carry coefficients)`); anything above half is a page to rewrite.
5. **A declared facet is a first-mention promise.** Link each concept slug in the
   typed facet fields at its first mention in the synthesis; if the page only needs
   the concept later, link it in the synthesis or drop it from the facet.
6. **Body links are mandatory.** At least three `[[…]]` links must sit outside the
   synthesis blockquote (minimum 2 for the hard gate, target 3–5). A page whose
   links are all in the synthesis is a zero-body-link page; `check-concept-first-mentions.py`
   reads the synthesis and cannot see that defect. Run
   `python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since "$(date +%F)"`;
   `DEFECT body links 0/1` is a hard stop, and link edits change the concept-screen
   candidate set, so amend the existing screen entry rather than adding another.
7. Keep the body within the config budget and count it with
   `audit-article-sections.py`; the gate reports over-budget pages rather than
   failing them, so read the report.

## Concept work (hard)

- Screen the full candidate set: every typed facet slug plus every inline link.
- A weave must be **significant and distinguishing**: a property the page treats as
  a byproduct becomes designed, a study quantifies a gap the page only asserts, or
  it replaces the page's sorting axis. If the sentence would not be missed, do not
  write it.
- **A paper may have zero qualifying weaves.** The significance bar applies per
  article–page pair, not per article; a wave of ten can legitimately yield zero or one
  edit. Do not impose a one-weave-per-article quota on an ingest of any size, and do
  not pad a batch to hit a previous batch's weave count. Screen each candidate against
  the live page and record `no_change` when the page already makes the claim with
  stronger evidence.
- **A duplicated label is a routing defect, not a missing page.** Before agreeing to a new page, find where
  the term is already routed: `src/data/conceptRedirects.ts`, comparison tables inside sibling pages, and the
  sentences that define it. Repair by choosing the page that already argues the construct, pointing the
  redirect and table rows at it, and stating the taxonomy once; the other page keeps a pointer sentence. A new
  page beside the page it duplicates gives the reader no way to choose, and the axis must be an activity or
  object (defining a literacy versus building it), never the evidence ("X" versus "X Research").
- **Genre and subtopic clusters: count before splitting.** When the proposal is sibling pages by genre (lab
  writing, technical writing, composition, creative writing), count article titles per genre first. The
  result is lopsided — one genre can hold seventy titles while another holds zero — and a page for an empty
  genre is a promise the corpus cannot keep. Ingest sources for that genre first, then create the page; the
  other genres stay sections of the parent.
- **An umbrella needs its own subject; otherwise make a sidebar group.** A parent page whose body would
  restate its two children is the duplicate-page mistake one level up. A group label names the cluster and
  leaves each page its own argument.
- **Concept prose states the subject, never the page.** `check-self-reference.py` rejects "This page is
  about…" and "…in this corpus". A heading followed immediately by such a sentence is read as one offending
  string, so fix the sentence; retitling the heading does not clear it.
- Record every decision in `concept-screen.yaml`. Integrated entries need a
  `was missing …` reason; dismissals need page-specific counts such as
  `teacher-education ('group formation' 0)`.
- After a weave: append the article slug to `connected_articles`, add/refresh
  `ai_assist`, bump `updated`, and copy the English `connected_articles` line into
  **every** locale twin. Then run
  `check-translation-parity.py --page <concept>` and require `0 failing`.
  A weave that skips the twins is an incomplete weave.
- **A scripted insertion glues itself to its neighbours unless you write the newline.**
  `t[:i] + "\n\n" + para + t[i:]` where `i` points at `"\n" + "## Heading"` leaves the
  heading on the paragraph's last line; the same applies to the paragraph above, which
  then merges into one 150-word+ block and trips `check-concept-prose.py`'s added-paragraph
  limit even though each paragraph was within it. After any scripted weave, run
  `re.sub(r"([^\n])\n(#{2,3} )", r"\1\n\n\2", text)` and collapse runs of blank lines, then
  re-read the seam rather than trusting the gate's green. `apply_screen.py` uses the next blank
  line as its end boundary: when an anchor paragraph is immediately followed by `## Heading` with
  no blank line, the weave lands after the heading. Read `git diff -U4` for every woven page and
  move any mis-sectioned paragraph above the heading; the prose gate passes either way.
- **Insert after the anchor, never before it.** A paragraph written to continue
  "that relational cost" placed above the sentence it refers to reads as a non sequitur
  the prose gate cannot see. Find the anchor paragraph's end, insert there, and check that
  the first words still refer to what precedes them.

## Resource pages (hard)

- A resource is `content/en/resources/<slug>.md` with no `sources`, no `research_method`, no
  `page_kind` and no Citation; open the site's own about, pricing, terms and README before writing.
  `access` is what the reader gives up (`free`, `free with account`, `freemium`), and `license` is
  set only when the site states one — a permissive-looking marketing page that reserves IP is not a
  license. Vendor claims stay attributed; adoption figures are dated to the month read.
- **A resource is hosted on one concept page.** Record the decision in `resource-wiring.yaml` with a
  reason naming the pages deliberately excluded, add the slug to that page's `connected_resources`,
  and run `check-resource-wiring.py <slug>` — it checks both halves and fails on either alone.
- **The `connected_resources` addition breaks parity on every twin of the host.** Copy the identical
  line into all of them before committing; `check-translation-parity.py --page <host> --locales …`
  should read `0 failing` with only pre-existing staleness warnings.
- **A comparison against this wiki is the self-reference trap.** `check-self-reference.py` flags
  "this knowledge base" and "the corpus" on resource pages too, so a section headed "how it compares"
  must name the site (`edtechdev.github.io/aied`) and speak about it in the third person, and must not
  say "the corpus". Word counts of the two libraries are fine; first-person framing is not.
- **Verify a corpus-scale claim by sampling, not by reading the homepage.** When a page states that a
  site includes paywalled items, older years or no source links, pull the sitemap and sample a dozen
  pages programmatically, then report the count (`0 of 12 sampled pages carried a clickable DOI`). That
  is also how a site's own promise ("a link to every original paper") gets tested rather than repeated.

## FAQ pages (hard)

- **Answer the reader's practical question first.** Load `kb-faq-page-editorial` for any new FAQ,
  substantive rewrite, or update from a study. Put the recommendation in the first sentence or two.
  If the answer is "it depends," say what it depends on and what to do in each case. Use the
  numbered-list guidance only when the question promises a list; use separate audience sections
  only when readers make genuinely different decisions. The overview shape is not compulsory.
- **No explanatory preamble.** Do not explain why the page exists, how it was assembled, or what it
  will cover. A short "If you only have a minute" opening can help on a longer answer; skip the
  heading when the answer is short. Let the question determine headings, examples, and length; the
  article word budget does not apply.
- **No self-reference in prose.** `check-self-reference.py` matches the register, not one string:
  "this page", "this knowledge base", "in this corpus", "carry out of this page", "this section".
  Write about the subject ("the literature", "each role") or point at an in-page anchor. Clearing it
  by rewording the heading does not work.
- **A compact table is fine for a genuine comparison.** Use one for something like "What you see /
  What to do / What to avoid"; prefer prose or bullets when the table would contain paragraphs.
  Preserve a useful existing table; do not demand a table.
- **A requested slug change is a compound edit.** `src/data/faqIndex.ts`, `faq/<slug>` keys in
  `src/stores/stars.ts`, and every reciprocal `connected_faqs` entry name the slug, so `git mv` alone
  leaves the page unlisted while the build stays green. Update all three, bump the linked pages'
  `updated`, and prefer the plain noun (`/faqs/lessons/`) for an umbrella answer; an unpublished
  slug needs no redirect.
- **`created:` is the commit time, not the drafting time.** `check-created-dates.py` compares
  against the commit that added the file. It passes while the page is untracked and fails after the
  commit, so a page drafted before the commit that adds it must carry that commit's timestamp.
- **For agent-written prose, run `humanizer` before the gates.** Remove em and en dashes, avoid
  "not X but Y" openers, and vary sentence length. A user-supplied whole-page draft remains
  authoritative under `kb-faq-page-editorial`; do not house-style rewrite it.

## Translation work

- **Labels live in a different map from page text.** Sidebar groups and section headings come from
  `src/i18n/locales.json` → `taxonomyHeadings`, which exists only on the 42 non-English locales; `en` has no
  such key, so a loop over every key raises `KeyError: 'taxonomyHeadings'`. Insert one line per locale
  textually — re-serializing the file with `json.dump` reformats every locale and buries the real diff.
- The English facet is the source of truth; translated `connected_articles` must be
  byte-identical.
- `scripts/facet_copy.py` performs that copy idempotently: `WIKI_REPO=<WIKI> python3
  <skill_dir>/scripts/facet_copy.py <host> 'connected_resources: [<slug>]' [--replace]` prints
  `added / skipped / failed` and refuses to invent a line the English page lacks. Set `WIKI_REPO`
  whenever you call the copy from the skills directory — without it the script resolves its
  owning skill folder as the repo and refuses with 'no English page at .../skills/content/...'.
  Use `--dry-run` first when the twin count is large; after appending a slug to an existing English
  `connected_articles` line, `--replace` rewrites the twins' stale line instead of skipping it as
  'already has the key'. Pass the complete English facet line (`grep -m1 '^connected_articles:'
  content/en/concepts/<host>.md`), not just the new slug: the script refuses any string not present
  verbatim on the English page. A run reporting every twin `skipped` (or `added: 0`) on a list whose
  English value changed usually means `--replace` was omitted, not that the twins already match.
- Body translation may lag and produces parity warnings; facet drift produces
  failures. Do not confuse the two.
- Use `locale-delta-porting` for one edit to all twins,
  `translation-batch-fanout` for one file to many locales, and
  `translation-install-verification` before claiming a wave landed.

## Gates before commit

Run the scoped suite after staging the files the run wrote:

```bash
cd <WIKI>
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/audit-article-sections.py --changed
python3 tooling/scripts/verify-number-grounding.py --changed
python3 tooling/scripts/check-concept-screen.py --changed
python3 tooling/scripts/check-concept-prose.py --changed
python3 tooling/scripts/check-citation-attribution.py --changed
python3 tooling/scripts/check-created-dates.py --changed
python3 tooling/scripts/check-ai-disclosure.py
python3 tooling/scripts/check-us-english.py <article> <woven concepts>
python3 tooling/scripts/run-gates.py --changed
```

`audit-article-sections.py` reads both `- ` and numbered list items. If it reports
`Key Findings reads as statistics (1/1 items carry coefficients)` on a contiguous
numbered block, suspect its list parser rather than the prose; fix `bullets()` to
accept `^\d+\.\s+` and rerun, do not convert the findings to bullets.

`run-gates.py --changed` is the commit gate. A green full build is not a substitute
for the changed-page gates, and `--changed` skips untracked pages until `git add`.
Read the gate's own error/regex before inventing a repair.

## Commit and publish

- Stage explicit paths, never `git add -A`; the pipeline's bookkeeping
  (`log.md`, `concept-screen.yaml`, `AIED-REJECTED.md`) is intentionally ignored.
- Commit with `tooling/ai-commit.sh` (message file, AI trailers). Do not use bare
  `git commit -m`.
- **Never push without explicit per-occurrence approval.** A completed batch is not
  an approval. After a push, verify the run by SHA and curl each new URL.
- Do not rebuild `public/aied.epub`, `public/aied.pdf` or `public/llms*.txt` unless
  the user asked; CI does not build them.

## Retired / do not use

- `index.md`, `journal.md`: retired 2026-09-27; the site renders the journal from
  content collections.
- `tags:` frontmatter: retired 2026-09-17; use typed facet fields.
- `git add -A`, `git commit -m`: forbidden; use explicit paths and the wrapper.
- Loading the archived full guide as if current: it is historical only.
