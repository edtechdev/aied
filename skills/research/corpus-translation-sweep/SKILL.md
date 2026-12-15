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
Briefs that survive a wave, and the two shapes of child work: `references/wave-delegation-briefs.md`.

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
- **A brief must survive an empty collection.** A locale with nothing stale in one collection gets an empty
  queue directory by design, so "stop and report if a queue path is missing" costs that locale its entire
  wave. Write it the other way: an absent chunk means nothing is stale in that collection, proceed with the
  collections that exist, and stop only when a chunk exists and one of its packets does not.
- **English moves while a wave runs.** When a source lands after the packets were cut, the child ports the
  post-packet block from the live page and stamps the live English `updated`. The packet's `english_updated`
  on such a page is phantom staleness forever, and a child told only "stamp the packet value" will produce
  a correct page that reads stale. Put both sentences in the brief and expect one writer per wave to meet it.
- **Commit by explicit path list while children are running.** `git add content/<locale>` stages a
  half-written page and the loss only surfaces at the parity gate. Stage the English files plus the exact
  twin files you verified, and hold back any locale whose children have not reported yet.

## Shape of the run

1. Measure staleness per collection, bucket it, report the inventory.
2. Extract ops per twin (base = git version at the recorded stamp).
3. Plan tasks by locale at ~20-25 ops, write one JSON per task plus an index.
4. Fan out 10 tasks per wave; apply each wave with the ledger script; log failed pages.
5. Re-extract and re-plan only if the derivation itself was wrong — never re-apply a regenerated
   spec to pages already installed.
6. Gate per page family, repair what the gate finds, then run the full gate suite and commit content
   only.

## Variant: children edit twin files directly

The op model above is the default because it is reconcilable: the parent owns every write. It is not the
only shape that works. A delta wave whose pages each need one to six blocks can be run with children editing
the twin files themselves, provided four conditions hold:

- **One packet per page, cut from git.** The child gets `packets/concepts__<slug>.txt` with `english_updated`
  and the English diff, plus the sentence that the diff overstates drift: grep the twin for the study slug
  first and port the gap only.
- **The gate, not the diff, is the oracle.** Stamp only at 0 failing / 0 warnings for that page in that
  locale, and tell the child to leave a page unstamped rather than ship a partial port.
- **One scratch directory per task.** Children sharing a flat scratch dir refuse each other's `write_file`
  calls, and a stray module left there shadows the stdlib for the next child. Give each task its own
  `<AGENT>/cache/scratch/<locale>-<topic>/` in the brief.
- **The parent verifies every modified file, then commits by path.** Re-run the gate per locale over
  `git status --short content/<loc>`, split concepts from faqs, and read a nonzero shortfall as unfinished.

What this shape buys is scale with a human-readable trail; what it costs is that a child's report is a
claim. Re-running the gate across the modified files is the step that has caught shortfalls a tidy summary
table did not mention, so budget for it rather than treating the report as the result.

## Pitfalls

- **A phantom staleness loop.** A twin stamped with its wave's run clock instead of the English `updated`
  reads as stale on every run: parity is 0/0 before and after, and the staleness gate lists it forever. The
  tell is the stamp being *ahead* of English. Recompute before touching the body (`twin-currency-stamps`).
- **A page split in English leaves twins that pass while carrying the old page.** Parity compares headings,
  per-section block vectors and link multisets, not length: a twin at 0 warnings can still hold the pre-split
  page at twice the English word count. Compare words against English before calling a curated tier current,
  and treat the moved-out destination pages as a coverage question (they may not exist in partial locales).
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
