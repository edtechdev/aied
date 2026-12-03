---
name: parity-content-pass
description: "Use when residual parity failures need page-level fixes."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, translation, parity, subagents, content-pass]
    related_skills: [corpus-translation-sweep, translated-twin-repair, locale-parity-audit, parity-mechanical-repair]
---

# Closing a residual parity gap with a content pass

Use after an op-based sweep or a link repair pass leaves a few hundred translated pages failing
`check-translation-parity.py`. Those pages are not op-shaped and not link-shaped: the twin has a heading
with no body, lost a whole section, or carries a block the apply pasted in twice. Fixing them one page at a
time by hand does not close a 400-page backlog; re-deriving ops does not fix them at all.

Siblings: `corpus-translation-sweep` (the op sweep that produces this residue), `translated-twin-repair`
(single-page diagnosis of one defect), `locale-parity-audit` (how the gate compares pages),
`parity-mechanical-repair` (facet-only failures).

## Procedure

1. **Census in-process, never from the CLI's prose.** The gate prints at most `--limit 25` failure blocks, so
   a 400-page backlog looks like 25 pages and a bucket plan built from it silently under-scopes.
   `scripts/parity_census.py <repo>` imports the checker, calls `check_pair(en, loc, collection, slug)` per
   page, and writes one JSON per locale with every failing page and its exact error strings. It must
   `sys.path.insert(0, '<repo>/tooling/scripts')` **before** the importlib load, because the checker imports
   sibling modules (`connected_migration`) and fails with `ModuleNotFoundError` otherwise.
2. **Bucket by cause, dispatch by bucket.** Classify each page by which error kinds it carries: link
   multiset only, paragraph shape only, both, headings. The fix cost and the fix kind differ, and grouping
   tasks by locale instead makes cheap link-only pages wait behind multi-paragraph translations.
3. **Bundle ≤6 pages per task, one locale, hardest first.** Write one JSON per task with, per page: slug,
   collection, page path, English path, and the gate's own error lines. Give every child the same brief.
4. **Fan out ten tasks per wave**; keep the wave's task ids so step 5 can check them.
5. **Verify the wave yourself before committing.** `scripts/parity_verify.py <task-id>...` re-runs the gate on
   every page the task listed and exits non-zero if any still fails, printing the first errors verbatim. A
   child's "0 failing" is a claim about the pages it chose to check.
6. **Commit the wave before dispatching the next one.** Children write the same working tree concurrently; a
   `git add -A content` picks up whatever they have landed, so an uncommitted wave gets absorbed into
   whichever unrelated commit runs next, and its scope is then impossible to review or revert.

## The brief children get

- Missing link, sentence present → wrap the word already in the translation:
  `rubrik` → `[[rubrics|rubrik]]`. Labels come from the locale's own page title, or from a label the locale
  already uses (`grep -r '\[\[rubrics|' content/<loc>`).
- Missing link, sentence absent → the content was never translated: translate the English sentence or
  paragraph and insert it **at the English position**, not at the end of the section.
- `extra=` targets → usually a block pasted twice; delete the duplicate, keep the copy that carries the
  links. If the wording is unique, unwrap the markup instead of deleting prose.
- Paragraph shape → move block boundaries to English's; never reword to make counts match.
- Heading count → translate the missing heading and place it at English's level.
- Set `source_updated` from the English `updated`, stamp `updated` once per wave.
- Never invent a claim, figure or citation; every `[[slug|label]]` keeps its slug byte-identical.
- If a page cannot reach zero, name the blocking slug or paragraph — a reported blocker is acceptable, a
  forced green is not.

## Pitfalls

- **Exact-line duplicate grouping deletes unique bullets.** Two bullets whose prose is identical but whose
  link markup differs are not duplicates — one copy carries the wikilinks. Group candidates by the line with
  `[[slug|label]]` reduced to `label`, then keep the copy with the most `[[`. Deleting the later line of an
  exact-text match drops the version the gate wanted, and it surfaces as a `missing=` target on the next run,
  not as a paragraph-count change, so the mistake reads as new damage rather than as a bad dedupe.
- **A heading with no body is the most common bulk defect.** Empty `## Common Misconceptions` and empty
  Connections sections survive every sweep because ops are derived from prose and there is nothing to anchor
  to. The gate shows them as `(1, 0)` against English's `(1, 3)`; translate the English block into the empty
  section rather than deleting the heading, and check for empty sections before assuming a page is stale.
- **A twin's extra bullets can be the correct side, and the English page the damaged one.** Before deleting
  bullets English no longer carries, run `git log -S '<distinctive number>' -- content/en/<collection>/<slug>.md`.
  A commit that replaced a multi-bullet block with one new bullet is an English defect: restore the bullets
  verbatim from the parent revision, then port them outward to every twin. Deleting first and discovering
  English was wrong costs a second pass across all locales.
- **Repairing an English formatting defect re-opens parity on the twins that mirrored it.** Two
  `- **A.**- **B.**` leads on one source line render as one run-on bullet; twins that "fixed" the count
  locally are one bullet short the moment you split the English line. Split the source, then queue the
  split-back per locale, and expect it to appear as warnings once the stamps differ.
- **A page that passes only because it is stale is not fixed.** After editing a twin its `source_updated` may
  still trail English, which downgrades real differences to warnings. Set the stamp and re-check; a page that
  goes from `0 failing` to failing once current was never at parity.
- **Grouping by locale hides the real distribution.** Measure per-locale failing counts before promising a
  rate: two locales can hold half the backlog, and the other thirty then close in one or two waves.

## Files

- `scripts/parity_census.py` — per-locale census JSON built from the gate's own `check_pair`.
- `scripts/parity_verify.py` — re-check a task bundle's pages; non-zero exit if any still fails.
