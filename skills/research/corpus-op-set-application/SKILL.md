---
name: corpus-op-set-application
description: "Use when applying batched block/replace ops to corpus pages."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [corpus, markdown, translation, delegation, integrity]
    related_skills: [translated-body-swap, corpus-edit-integrity, gate-exemption-semantics, locale-wave-verification]
---

# Applying a batch of generated block and replace ops

Use when subagents hand back `{"locale": {"slug": {"insert": [...], "replace": [...]}}}` (or the same
shape for one locale) and those ops must land in gate-checked markdown you did not read line by line.
The ops are written by a model that cannot see the tree it is edited against, so the applier — not the
child — owns correctness. Children that report `0 failing, 0 warning(s)` have usually gated a mirror
they built themselves; two waves in one campaign reported clean while the applied tree carried 21
heading welds.

## 1. Negotiate the schema before applying

Batches in the same campaign use different shapes. Accept all of them, and refuse anything else:

| key | meaning |
|---|---|
| `replace[].find` / `.replace` | literal, must match **exactly once** |
| `insert[].before` / `.after` + `.text` | anchor line; text placed before, or after the anchor line |
| `insert[].text` starting/ending with `\n\n` | self-delimiting block — the only safe form |

`kind` fields (`prose`, `section`) are decoration; ignore them. Empty `insert` arrays are normal. Do not
rewrite an op to "fit" — if the schema does not parse, discard the batch and re-dispatch with the
schema spelled out.

## 2. Prove every anchor before writing anything

Dry-run the whole batch first: every `find`/anchor must match `count == 1`. A batch that fails at
page 40 having already written 39 pages leaves a tree that cannot be reviewed.

```python
assert text.count(find) == 1, f"{slug}: find matches {text.count(find)}x"
```

## 3. Blank-line discipline is the whole game

An inserted block must carry its **own leading and trailing blank line**. Miss either and the corpus
corrupts in two specific ways, both invisible in a diff and both exactly what parity measures:

- **Welded heading** — `…[[study-with-ai]] 里。## 预期风险会聚集`. The H2 stops being a heading, so the
  H2 count drops and every section after it shifts. Landing three of these per locale made seven
  locales fail after they had "passed".
- **Glued paragraph** — `…बहस की जा सके।दो शिक्षक-विकल्प परीक्षण…`. Two paragraphs become one, so the
  per-section paragraph vector loses an entry.

Put the rule in every brief (`text` starts and ends with `\n\n`) and re-check the applied files anyway.

## 4. Detect the two corruptions in one pass

```bash
# welded heading: heading run glued after non-space, non-# text
rg -n --pcre2 '(?<=[^\s#])#{2,3} ' content/*/**/*.md
# doubled blank lines from an insert that added its own on top of an existing gap
rg -n --pcre2 '\n{3,}' content/*/**/*.md
```

Repair by normalising: `re.sub(r'(?<=[^\s#])(#{2,3} )', r'\n\n\1', text)` then
`re.sub(r'\n{3,}', '\n\n', text)`. Beware pre-existing conventions that are not damage — a doubled
danda `।।` is Devanagari style, and `।"` / `।*` are fine; only `।(?=[\u0900-\u097F])` is glue.
Treat the normalization as scoped to the batch: on a corpus it re-grades every file it touches (see
`gate-exemption-semantics`), so do not use it as a tidy-up pretext; no op-integrity helper is
bundled, so assert the before/after op count yourself.

## 5. Make the applier idempotent

A child told the tree is read-only may write to it anyway, and duplicate batches appear
(`faq-4.json` and `faq-4-candidate.json`, identical ops, `-candidate` sorts first). Handle both:

- if `find` misses but the replacement string is already present → count it as applied;
- if an anchor misses but the inserted block's first line is already present → applied;
- anything else → report and continue, never `SystemExit` mid-batch.

## 6. Verify against the live tree

1. bracket balance and link-target multiset unchanged by a label-only op;
2. run the real gate against the live tree, not the child's mirror, and diff the count against the
   pre-batch baseline;
3. spot-check rendered prose on three pages (strip link markup) — a welded or glued block reads wrong
   in exactly the way a raw diff hides.

## Pitfalls

- **Do not accept a child's gate line as evidence.** Apply, then gate. The child's mirror also lacks
  the pages other agents touched, so its green is scoped smaller than the tree.
- **Do not run two batches against one page set at once.** Half-repaired pages leave duplicated
  sections, and the second batch then fails on anchors that no longer match uniquely.
- **Do not let a cosmetic normalization travel beyond the files you meant to fix** — it activates
  grading on every page it touches.
- **Do not "fix" a heading that a child moved into a blockquote or demoted to `###`** by editing the
  text; parity counts headings, so demotion is a structural change to re-report, not to paper over.
