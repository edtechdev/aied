---
name: translation-wave-repair-pass
description: "Use when a locale wave install fails parity or the build."
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, parity, frontmatter, build, repair]
    related_skills: [translation-wave-to-edition, translation-install-verification, staged-translation-gates, parity-mechanical-repair]
---

# Repairing a locale wave after install

A fan-out of translators reports green per page, the parent installs the staged tree, and the locale
gate still comes back red. Four defects account for nearly all of it, plus one class that no gate sees
and only the site build surfaces. Triage in this order before opening any page's prose.

## The four gate failures

1. **Paragraph/bullet count off by one in a section.** Two opposite causes, one check: diff the
   section's blocks. English glues a sentence onto the previous paragraph (no blank line) — the twin
   must keep it glued. Or the twin lost a bullet's `- ` marker, which the gate counts as a prose block,
   so both columns drift by one. Restore the marker, or merge the sentence; never restructure the
   section to fit the vector.

   ```bash
   python3 tooling/scripts/check-translation-parity.py --page <slug>
   ```
2. **`frontmatter missing ai_assist`.** Translations require `ai_assist` even when the English source
   has none, so a child that rebuilt frontmatter from the English block deleted the key. The entries
   are often still present, orphaned under the preceding key — insert the `ai_assist:` line above the
   first `  - model:` entry instead of re-authoring the block.
3. **`notice line does not match translation_note verbatim`.** Legacy twins carry an older disclaimer
   sentence. Normalize both the frontmatter `translation_note:` and the italic first body line to the
   locale's standard sentence — fixing only one side keeps the warning.
4. **A section sits in the wrong place.** English moved Common Misconceptions or Connected Resources
   to the end of the page and the twin kept the old order. Move the block verbatim; the prose gate
   compares per-section shapes, so swapping two headings makes the counts look wrong.

## The defect the gates cannot see

**Duplicate YAML keys pass every gate and fail the build.** Frontmatter assembled by appending the
locale block onto the English block can end up with `contributors:` twice; the parity gate compares
facet values and never parses YAML strictly, so gates report `all gate(s) passed` and the Astro build
dies later with a `composeNode` error naming a line. Probe the whole locale before building:

No repair script is bundled. Fix the duplicate key per locale with a one-off script scoped to that
frontmatter block, asserting one replacement per file (see `frontmatter-batch-edit-safety`), or edit
and parse with a strict YAML loader before running the gates.

After deduplicating, **re-run `run-gates.py --changed`**: the repaired frontmatter is part of the change
set, and an earlier green run predates the fix.

## Brief the children with the mechanical invariants

Children follow the rules they are given and break the ones left implicit. Put these in the wave brief
in this wording, and the repair pass shrinks to genuine translation misses:

- Every bullet keeps its `- ` marker; without it the line becomes a paragraph and fails the section
  vector.
- The italic notice line equals `translation_note` verbatim.
- Keep required locale keys (`ai_assist`) when copying the English frontmatter, and never emit a key
  twice.
- If English moved a section, move it in the twin with the text untouched.
- When the twin already carries newer prose than its `source_updated` implies, apply only the missing
  hunks — do not re-translate text that is already correct.
- After the body is correct, set BOTH `updated` to the wave timestamp and `source_updated` to the
  bundle line's English timestamp. A twin can reach `0 failing, 0 warning(s)` on parity while still
  being reported stale because a child translated the body but left `source_updated` at the old
  date; after every wave run `check-translation-staleness.py --list | grep 'content/<locale>/'` and
  patch any missed stamps before committing.

## Close-out order

Parity → staleness (`missing 0 / stale 0`) → gate suite → **frontmatter probe** → build → edition.
Building before the probe wastes a two-minute build on a one-line YAML fix; gating before the dedupe
leaves a green run that does not describe the tree you ship.
