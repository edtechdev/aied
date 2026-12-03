---
name: gate-rule-adjudication
description: "Use when a gate rejects artifacts that look correct."
version: 1.0.0
category: research
metadata:
  <AGENT_KEY>:
    tags: [gates, validation, translations, corpus-repair]
    related_skills: [gate-exemption-semantics, translation-install-verification, locale-page-family-install]
---

# Deciding whether the gate or the artifact is wrong

A checker fails a page, a family, or a wave. The instinct is to fix the artifacts, because gates in this
corpus are usually right and a rejection usually means the page is wrong. Not always: a validator you wrote
carries the assumptions of the family you wrote it for, and the corpus carries conventions no brief states.
Editing correct pages to satisfy a wrong rule costs a full re-translation pass and destroys the convention on
every page you touch.

Companion read: `gate-exemption-semantics` covers the opposite error — a green run that is exempting records
rather than grading them.

## Classify the rejection before editing anything

Answer three questions in this order.

1. **How many artifacts, and with what wording?** One page failing on one count is page-shaped. Every page
   in a family failing with the identical message (`12 failed`, all `summary differs from English`) is
gate-shaped: independent children do not make the same mistake twelve times in the same run.
2. **Where did the rule come from?** Trace the failing check to the line that implements it. A rule written
   for concept pages — where a key does not exist, or where every scalar is metadata — misfires when applied
   to resources or newsletters, which carry a prose `summary` and long link lists.
3. **What does the installed corpus do?** Pick two siblings in another locale that already carry the family
   and inspect the disputed property. If they hold the convention the gate rejects, the gate is wrong. This
   is the decisive test and it takes one grep.

## Procedure when the gate is wrong

1. Reproduce the rejection on one artifact to be sure you are reading the same rule the gate enforces.
2. Narrow the predicate, never disable the check. A `summary` that is prose becomes an allowed-to-differ key;
   an unlocalized-sentence heuristic skips body lines that are nothing but a linked work title. Keep the
   check working for the artifacts it was written for.
3. Re-run the whole family and confirm the count drops to zero *without* the artifacts changing. If any page
   still fails, that one is genuinely page-shaped — fix the page.
4. Say in the commit message which side was wrong and why, so the next session does not re-litigate it.

## Procedure when the artifacts are wrong

Fix every artifact, not the sampled ones, then re-run the gate over the family. A partial fix leaves the
wave reporting a smaller but still red count, and the next pass cannot tell new defects from the old ones.

## Pitfalls

- **"The child reported it green" is not adjudication.** A child's True is its own re-implementation of the
  check. Read the parent-side gate's message, then adjudicate.
- **A rejection is not evidence of damage; a green run is not evidence of correctness.** Both errors are the
  same mistake about what a checker knows: it knows only the predicate you gave it.
- **Never relax a gate to hide an artifact defect.** The mirror of this skill's main error: making a real
  failure disappear is worse than making a correct page red.
- **Do not let a validator's exemption become the rule.** If you must exempt a class (prose titles, quoted
  source terms), write the exemption as narrowly as the corpus convention actually is, and note it in
  `references/corpus-conventions-that-override-a-brief.md` so the next session inherits the distinction.
- **A validator's message is a hypothesis about the corpus.** `N unlocalized sentences` may mean the page is
  half-translated, or that the page quotes a source title the corpus keeps in English. The line it points at
  decides which.

## Reference

`references/corpus-conventions-that-override-a-brief.md` — the conventions this corpus holds that a generic
brief or a newly written validator tends to contradict, with the test that settles each one.
