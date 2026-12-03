---
name: corpus-translation-sweep
description: "Use when hundreds of translated pages are stale at once."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, translations, sweep, git, subagents]
    related_skills: [locale-delta-porting, translation-batch-fanout, stale-translation-triage, parity-mechanical-repair, locale-parity-audit]
---

# Sweeping a whole corpus of stale translations

Use when the request is "update all stale translations" and the measurement comes back in the
thousands of twins. One page at a time does not close this; a full re-translation per twin is
unaffordable and drifts every paragraph that was already right. The unit is an OP: one paragraph, one
renamed heading, one new section, per locale.

Siblings: `stale-translation-triage` sizes the problem, `locale-delta-porting` is the single-page
version of the same idea, `translation-batch-fanout` is one document to N locales,
`parity-mechanical-repair` clears the defects that are not translation.

## Always-on rules

- **Bucket before you promise.** Print twins and ops per bucket (gap 0 / links-only / 1-2 paragraphs /
  3+). "2,205 stale pages" is usually ~6,300 ops of one to four paragraphs; the bucket table is what
  makes a scope question answerable. Extract the numbers before asking, not after.
- **Missing is not stale.** Locales that carry only a core subset produce thousands of "missing"
  twins by design. Report them apart from the stale count and never translate them into a sweep.
- **Derive ops from git, not from paragraph counts.** The twin records the English `updated` value it
  was translated from; that version is your base, HEAD is your target, and the paragraph diff between
  them is exactly the work. Recipe and guards: `references/corpus-sweep-ops.md`.
- **Children translate ops, never pages, and never touch `content/`.** One task ≈ 20-25 ops grouped by
  locale, answers keyed by a stable op id (`<slug>#<n>`), written to a per-task JSON the parent applies.
- **The parent applies everything deterministically** and keeps a ledger of applied task ids so a
  re-delivered batch cannot be applied twice. Per-page try/except: one unreconcilable page must not
  cost the other pages in its task.
- **The parity gate is ground truth, and it comes last.** Expect a repair pass over pages whose ops
  were partly spurious, pages that carried older drift, and the few whose English section count changed
  so the change cannot be expressed as ops at all.
- **Never let children set timestamps.** `source_updated` comes from the English file, `updated` is
  stamped once for the whole sweep, one `ai_assist` entry per page.

## Shape of the run

1. Measure staleness per collection, bucket it, report the inventory.
2. Extract ops per twin (base = git version at the recorded stamp).
3. Plan tasks by locale at ~20-25 ops, write one JSON per task plus an index.
4. Fan out 10 tasks per wave; apply each wave with the ledger script; log failed pages.
5. Re-extract and re-plan only if the derivation itself was wrong — never re-apply a regenerated
   spec to pages already installed.
6. Gate per page family, repair what the gate finds, then run the full gate suite and commit content
   only.

## Pitfalls

- **Rebuilding a page from its `## ` sections deletes the preamble.** In this corpus the preamble is
  the italic machine-translation notice, and the gate fails on
  `first body line is not the italic machine-translation notice`. Parse `(preamble, sections)` and
  rebuild with the preamble attached.
- **A moved English paragraph reads as a replacement.** `SequenceMatcher` pairs paragraphs by position
  inside a section, so a reorder becomes `replace` ops that would overwrite a correct translation with
  a duplicate of another one. Skip ops whose text already exists in the base, and turn `replace` into
  `insert` when the base paragraph survives in HEAD.
- **Twin paragraph indices do not survive translation.** Translators merge and split paragraphs, so
  locate the section by searching for the op's `tw` text, and the paragraph the same way; ordinal
  fallbacks are for the residual cases only.
- **A child's "already present, nothing to do" is usually wrong.** Content can exist while a wikilink
  the English paragraph carries does not; that link is work. Say so in the brief and let the gate
  arbitrate.
- **Twins whose stamp is older than their body.** Some twins were translated from a newer English
  version than they record, so ops look necessary for text that is already there. The child sees it
  from the page; the gate catches what is left.
- **A regenerated plan renumbers tasks.** Op ids and task ids are both positional; once a wave is
  applied, regenerate into a plan that excludes the applied slugs (a `done` ledger) or you will
  double-apply.
- **`--page <slug>` compares at most `max_twins` twins**, so 32 locales can report "Compared 31" and
  the unlisted one is untested, not clean. Pin it with `--locales`.
