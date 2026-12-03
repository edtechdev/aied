---
name: translation-sweep-ops
description: "Use when op-level translation deltas need applying."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, translations, ops, git, subagents]
    related_skills: [corpus-translation-sweep, locale-delta-porting, locale-parity-audit, translation-batch-fanout]
---

# The op machinery behind a translation sweep

`corpus-translation-sweep` is the umbrella (when to sweep, how to scope, how to report). This skill is
the machinery that makes it run: how to derive one op per changed paragraph, how to apply answers
without corrupting a page, how to audit, and how to size the fan-out.

Use it when the sweep is already scoped and you are building or repairing the extractor, the applier or
the audit — and when a page-level port is too coarse because the twin is behind by several rounds.

## 1. Op schema

One op = one paragraph change in one twin. Stable id `<slug>#<n>` within its task.

```json
{"id": "educational-development#0", "type": "insert",  "section": 2, "heading": "Key research themes",
 "index": 15, "base_count": 44, "sec_len": 45, "en": "<new English paragraph>"}
{"id": "tpack#3", "type": "replace", "section": 3, "heading": "The framework", "index": 2,
 "en": "<new English>", "tw": "<the paragraph as it currently reads in this locale>"}
{"id": "samr-model#0", "type": "heading", "section": 3, "heading": "Evidence from the research",
 "tw_heading": "Evidence from the knowledge base"}
{"id": "nursing-education", "type": "section", "section": 2, "heading": "How AI appears in nursing education",
 "paras": ["..."]}
```

`tw` carries the twin's current paragraph: it is what lets a child update in place and what lets the
applier find the right slot. `base_count` / `sec_len` record whether the twin's section still mirrors
the English base.

## 2. Derive the ops from git

Base = the English version whose frontmatter `updated` equals the twin's `source_updated`. Walk
`git log --format=%H -- content/en/<collection>/<slug>.md` newest-first, read each version's stamp,
stop at the exact match; fall back to the newest stamp `<=` the recorded one and log it.

Compare `(preamble, sections)` on both sides, align sections by heading text with `SequenceMatcher`,
then paragraphs by text inside matched sections. Three guards are mandatory:

```python
# reordered paragraph: already in the base, so the twin has it -> no op
if new_paras[j].strip() in {p.strip() for p in old_paras}:
    continue
# base paragraph still in HEAD -> the twin's paragraph is valid, so ADD the new one
if kind == 'replace' and old_paras[a0 + (j - b0)].strip() in {p.strip() for p in new_paras}:
    kind = 'insert'
# an English section delete is not work when the twins already dropped it (facet migration)
```

Never guess at a restructure: when one section is replaced by two, or three by two, emit no ops and put
the twin on a manual list.

## 3. Apply without corrupting the page

- Parse `(preamble, sections)` and rebuild with the preamble attached, or the gate fails on
  `first body line is not the italic machine-translation notice`.
- Order: heading renames -> paragraph inserts/replaces descending by index -> whole-section inserts.
- Find the target section by searching the twin for the op's `tw` text, and replace the paragraph whose
  text equals `tw`. Index alone is wrong: translators merge and split paragraphs.
- Write the file last and return `(touched, failed)`. Print the summary in the caller — an exception
  raised inside the per-page helper after the write marks an installed page as **failed**, and the next
  run installs it twice.
- Per-page try/except and a skip list (`LOCALE/slug`) for pages a child flagged as structurally merged.
  A best-effort apply on those duplicates paragraphs and costs more to repair than to defer.

## 4. Audit before the gate

An own pass per locale takes seconds where the official gate is one process per page:

```
links  -> Counter of [[slug]] per side; any difference FAILS the parity gate
counts -> [len(section.paragraphs)] per side; a difference is a WARNING
stamp  -> English `updated` vs twin `source_updated`
```

Report `clean / counts_diff / link_diff / stale_stamp` per locale. The link diff is the repair
worklist: per locale, the exact missing slugs per page, wrapped around wording already in the
translated sentence. Restamp a twin only after the audit agrees its structure and links match.

## 5. Sizing

- 20-25 ops per task, grouped by locale, one JSON per task plus an index file.
- 10 tasks per `delegate_task` call, two calls per turn = 20 children in flight; ~3-6 min per child and
  a ~7 min cycle per 20 tasks. A 6,300-op sweep is ~330 tasks, i.e. several hours of wall clock — say so
  before starting, and let the user pick the scope.
- Each child reads the target page first, reuses its terminology, returns `{"h": ...}` for headings and
  `{"h": ..., "paras": [...]}` for new sections, writes one answers JSON, and simulates the applier on
  a scratch copy before writing. Its report of links it could not place is the accurate repair list.

## Pitfalls

- **Twin indices do not survive translation.** Merged and split paragraphs make an index point at the
  neighbouring block; a `replace` there deletes live prose and duplicates another paragraph. `tw` text
  matching is the only safe anchor.
- **An unchanged answer is usually wrong.** Content can exist while a wikilink the English carries does
  not; that link is work, and the brief has to say so.
- **A paragraph moved out of the lede is invisible to a section-only diff.** English relocating a
  preamble paragraph into a section makes the twin carry the claim twice; delete the lede copy, not the
  paragraph you just placed.
- **Some twins are ahead of their stamp.** They were translated from a newer English version than they
  record, so ops look necessary for text that is already there. The child sees it on the page.
- **A regenerated plan renumbers tasks and op ids.** After a wave, regenerate into a plan that excludes
  applied slugs, or check a ledger of task ids; otherwise answers attach to the wrong ops.
- **`--page <slug>` caps at `max_twins` twins**, so 32 locales can report "Compared 31" and leave one
  untested. Pin with `--locales` when it matters.
