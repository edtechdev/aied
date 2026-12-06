---
name: research-wiki
description: "Use for end-to-end AIEd wiki work: ingest, weave, gate, translate, export."
category: research
---

# Research Wiki

This is the entry point for the AI-in-education wiki at `<WIKI>`. It is a
router plus the hard rules that apply to every path. Load **one or two** focused
skills for the task; do not load the whole 125k historical guide. The old full text was retired on 2026-12-06 because it contained obsolete `index.md`,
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

## Route the task

| Task | Load | Canonical command |
|---|---|---|
| PDF or chat-delivered source | `paper-batch-ingestion`, `chat-delivered-source-intake`, `pdf-source-identification`, `incoming-batch-dedupe` | identify with `pdfinfo` + `pdftotext`; archive before drafting |
| One article page | `wiki-article-page-skeleton`, `wiki-citation-format` | `audit-article-sections.py --changed` |
| Many articles / subagents | `wiki-ingest-orchestration`, `batch-draft-briefs`, `delegated-batch-drafting`, `wiki-batch-ingestion-qa` | give the child one file and the exact contract |
| Inline links | `wiki-inline-links`, `screened-link-sweep`, `wiki-link-display-text` | scanner, then first-mention check, then manual review |
| Concept screen / weave | `concept-weave-screening`, `wiki-concept-narrative`, `concept-weave-application`, `concept-screen-record-authoring` | `check-concept-screen.py --changed` |
| Article QA by date | `wiki-recent-article-audit` | `python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since YYYY-MM-DD` |
| Gate failure | `wiki-gate-suite-triage`, `gate-rule-adjudication`, `article-page-gate-shapes` | read the gate's own regex/message before editing |
| Locale facet parity | `wiki-translated-facet-parity`, `locale-parity-audit` | `check-translation-parity.py --page <slug>` |
| Commit | `wiki-change-closeout` | stage explicit paths; `tooling/ai-commit.sh` |
| EPUB/PDF/llms release | `wiki-epub-export`, `offline-edition-release-publication` | only on explicit request |
| Newsletter | `newsletter-issue-drafting` and its specialist skills | separate workflow |

If no row fits, use `find-skills` before creating a new skill. A new AIEd skill
must be mirrored into the repo; a skill that only lives in the installed store is
invisible to the public kit.

## The article contract (hard)

1. **Title is the source's title verbatim** — same capitalization and subtitle, in
   `title:` and inside the single citation link.
2. Frontmatter: quoted `created`/`updated` full timestamps from `date -Iseconds`,
   `type: article`, `sources`, `confidence`, `evidence_context` (`educational` for
   classroom studies), and typed facets. `published` is the paper's date, quoted;
   omit it when unknown. No `tags` field.
3. Body order: synthesis blockquote → `## Key Findings` (5–7 contiguous **numbered**
   items) → 3–4 prose H2s → `## What this means for practice` (3–5 audience-labeled
   bullets) → `## Limitations` (2–6 evidence-bound bullets) → `## Citation` last.
   No H1, no headings with wikilinks, no `## Connected …` section, nothing after
   Citation.
4. **Body links are mandatory.** At least three `[[…]]` links must sit outside the
   synthesis blockquote. A page whose links are all in the synthesis is a
   zero-body-link page and fails the maintainer's reading.
5. Keep the body within the config budget and count it with
   `audit-article-sections.py`; the gate reports over-budget pages rather than
   failing them, so read the report.

## Concept work (hard)

- Screen the full candidate set: every typed facet slug plus every inline link.
- A weave must be **significant and distinguishing**: a property the page treats as
  a byproduct becomes designed, a study quantifies a gap the page only asserts, or
  it replaces the page's sorting axis. If the sentence would not be missed, do not
  write it.
- Record every decision in `concept-screen.yaml`. Integrated entries need a
  `was missing …` reason; dismissals need page-specific counts such as
  `teacher-education ('group formation' 0)`.
- After a weave: append the article slug to `connected_articles`, add/refresh
  `ai_assist`, bump `updated`, and copy the English `connected_articles` line into
  **every** locale twin. Then run
  `check-translation-parity.py --page <concept>` and require `0 failing`.
  A weave that skips the twins is an incomplete weave.

## Translation work

- The English facet is the source of truth; translated `connected_articles` must be
  byte-identical.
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
python3 tooling/scripts/check-us-english.py <article> <woven concepts>
python3 tooling/scripts/run-gates.py --changed
```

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
