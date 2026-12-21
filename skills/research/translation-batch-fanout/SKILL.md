---
name: translation-batch-fanout
description: "Use when translating one source into many locales or bulk."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [translation, i18n, subagents, verification]
    related_skills: [newsletter-localization, delegated-batch-drafting, locale-parity-audit]
---

# Translation batch fan-out

One source document, N locales, one child per locale. The children write prose; the parent owns the
brief, the contract, and every number reported to the user. This skill is the orchestration and audit
layer; use the page-family skill (newsletter, FAQ, concept) for storage and routing.

## Resolve the source first

- Identify the source by its own metadata, not by its position in a folder. Frontmatter such as
  `issue: 5` is authoritative; a collection that starts at issue 0 makes issue 5 the sixth file. When
  the request sounds off by one relative to the user's wording ("posted yesterday, not last week"),
  compare the metadata date before dispatching a single child.
- Enumerate locales from the content tree (`<content>/*/`), never from a remembered count. Skip the
  default locale and any locale whose target file already exists.
- Use the locale's previous file in the same collection as the style and terminology reference. It is
  the best source for section wording, formality, and concept labels that already exist.
- Derive the per-locale constants programmatically from that previous file: series title with the
  number bumped, the machine-translation notice string, and the localized `See related` label. Save
  them to one JSON/TSV so the briefs cannot drift between children.

## Write one shared brief

Put the whole contract in a single file the children read, instead of repeating it in every task
prompt. The brief must state:

- exact source path, previous-issue reference path, and output path per locale;
- the frontmatter block, with which fields are copied byte-for-byte and which are translated;
- the first body line as `*<notice>*`, matching the locale's existing wording exactly;
- the English-only strings: titles in the long added-items list when they link English pages, media
  titles, product names, and the proper nouns the collection always leaves untranslated;
- the `See related` label and its colon convention (full-width for Japanese and Chinese, a space
  before the colon in French);
- a structural rule that `## Audience` headings may be immediately followed by `###` with no blank
  line when the source does that;
- the exact TOC-anchor command (below) and a self-check list;
- a prohibition on git, npm, and builds in children; the parent validates and commits.

## Dispatch in waves

- One child per locale. Give each child its locale code, language, the three derived constants, and
  the shared brief path.
- Run ten children per wave on the paid tier; two on the free tier. When a child finishes early, use the free slot for the next locale rather than waiting for the whole wave; keep the total at the concurrency ceiling.
- **Two waves in parallel do not queue — they fail.** Dispatching a second ten-child batch to double throughput exceeds the plan's concurrent-inference limit, and the provider answers `HTTP 429: Too many concurrent inference requests`. The failures arrive one at a time, minutes apart, looking exactly like ordinary task failures, and no report names the pages the dead children never wrote: one such wave returned 20 of 40 staged files and the missing half had to be recovered from the staging directory. Cap the fan-out at one batch, and reconcile a short wave from disk against the dispatched list rather than from the reports.
- Do not ask children to report progress. Watch the output directory for finished files and run the
  parent audit over whatever exists; a file can be complete before the batch summary arrives.
- Put the real model id in every `ai_assist` entry. If the user asks for the model in the commit
  message, use the same id there so the two records agree.

## Interruptions and partial batches

- Keep a resumable ledger of task ids and completed ids outside the repo. Derive each next wave from
  the ledger, not from memory, so a stopped campaign can be resumed or committed without guessing
  which locales landed.
- When the user says to stop, dispatch no further wave. Call `delegate_task(action='list')` to confirm
  there are no live children, then report the completed vs remaining task count and where the
  completed content sits.
- Commit partial work later by staging only the completed content paths; leave unrelated untracked
  backups, scratch dirs, and drafts out of the commit, and use the translation role and model through
  `tooling/ai-commit.sh`.
- Run the changed-page gates on a partial batch. If a global gate fails in a file outside the staged
  paths, treat it as pre-existing and report it separately rather than folding that edit into the
  translation commit.

## TOC anchors

The site's renderer slugs heading text, so generate anchors with the same package. In
`github-slugger` v2 loaded from CommonJS the constructor is on `.default`; a bare `require()` gives
`S is not a constructor`:

```
cd <repo> && node -e '
const fs=require("fs"); const mod=require("github-slugger"); const S=mod.default||mod;
const t=fs.readFileSync(process.argv[1],"utf8").split(/^---$/m).slice(2).join("---");
const s=new S();
for (const l of t.split("\n")) { const m=/^(#{2,3}) (.*)$/.exec(l); if (m) {
  const txt=m[2].replace(/\[([^\]]*)\]\([^)]*\)/g,"$1"); console.log(s.slug(txt)); } }
' content/<locale>/<collection>/<slug>.md
```

Strip inline link syntax from heading text before slugging, or a linked `###` heading gets a slug
built from its URL.

## Audit every file in the parent

Do not accept child-reported counts. Run one pass over every file against the English source; the
required checks and the CJK/separator edge cases are in
`references/translation-batch-audit.md`.

Report only after the audit is clean: locales completed, files on disk, URL and heading parity, any
intentionally English strings, and which verification ran. If a locale has no previous issue to
borrow the notice from, say so rather than inventing wording.

## Pitfalls

- **Source picked by file order.** Off-by-one issue numbers translate the wrong document; resolve by
  frontmatter metadata and date, and state the target date back to the user before dispatch.
- **The brief repeated per child and silently diverging.** One shared brief file, one derived-constants
  table, and per-child prompts that only add locale-specific values.
- **Child statistics accepted as verification.** Children have written valid files while reporting
  checks they did not run; the parent audit is the only evidence.
- **Raw string comparison of numbers.** `2,425`, `2.425` and `2 425` are the same claim. Normalize
  thousands and decimal separators before comparing, and allow spelled-out numbers rendered as digits
  in CJK.
- **`See related` checked by count alone.** A count passes when two targets are swapped; compare the
  URL sequence to the English source.
- **Provider timeouts mid-write.** A child can die with `upstream idle for 60000ms without data` after
  announcing it is writing, leaving a truncated partial or nothing at all; it can also report
  "completed" while the file on disk is unchanged. Never trust the report: hash and validate the file,
  delete partials, re-dispatch, and after two or three failures for the same locale write the draft
  in-house under the same contract. Stop children that target a locale already delivered.
- **Late children overwriting delivered files.** A batch summary can arrive after the parent has
  audited, installed and committed. Before committing, re-hash every draft against the installed
  copy and re-run the parity gate.
- **Line-diffing a one-clause delta fails on correct drafts.** Children reflow the paragraph they
  edit, so a twin patched with a single added clause legitimately differs by two or three lines and
  a line count reads as a tampered body. Compare blank-line-separated blocks with whitespace
  normalized, require exactly one differing block, and assert that block carries the new clause
  (e.g. the new link target). Make the same check accept zero differing blocks, or re-running it
  over an already-installed wave reports every fixed locale as broken.
- **Word-count ratio just under the gate.** Compact languages (Finnish, Polish) can land below the
  validator's 0.8 ratio with an otherwise complete translation; add a clause inside an existing
  paragraph rather than failing the locale.
- **Added-studies titles translated** in the long list that links English article pages. Keep them
  English and say so in the report; only the surrounding prose and headings are translated.

## Absorbed skills

These were separate skills; their full procedures are preserved here so the catalog stays one entry per job.

- `bulk-translation-execution` — Use when running a large bulk translation job; full procedure: `references/absorbed-bulk-translation-execution.md`.
