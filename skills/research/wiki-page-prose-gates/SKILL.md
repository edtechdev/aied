---
name: wiki-page-prose-gates
description: "Use when an article gate rejects prose, shape or labels."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, gates, formatting, house-style, article-pages]
    related_skills: [wiki-article-page-skeleton, wiki-article-quality, wiki-gate-suite-triage, wiki-inline-links]
---

# The gate rules that reject well-written prose

The wiki's structural skills (`wiki-article-page-skeleton`, `wiki-article-quality`) describe the shape
of a page. This one collects the **typographic and lexical** rules that a page passes on substance and
still fails — each costs a gate round-trip if you do not know it, and none of them is visible from the
prose.

Run the checks, not your taste: every rule below is enforced by a named script whose exact message is
quoted, so a failure is diagnosable from the gate output alone.

## Bullet and list form

- **Audience labels in practice bullets end with a period, never a colon.** `- **Instructors.** Teach…`
  is the house form; `- **Instructors:** Teach…` fails `check-summary-plain-language.py --changed` with
  `practice bullet uses a colon label; house form is "- **Instructors.** ..."`. Where
  `wiki-article-page-skeleton` still shows the colon form, this rule is the corrected one.
- **Ordered lists are tight; a blank line between items is a defect.** `## Key Findings` items go
  `1. …` / `2. …` with no blank line between them; `check_list_formatting.py` reports `ordered-list
  blank-line split near line N`. Blank lines belong around the list and between H2 sections, not between
  its items.
- **`## Limitations` is a bullet list, not a paragraph.** `audit-article-sections.py --changed` accepts the
  section and then notes `limitations is prose, not bullets` — one limitation per bullet, each naming
  what it bounds.

## Frontmatter enums are literal strings

- **Copy enum values from `src/content.config.ts`, including their odd spellings.** The level vocabulary
  contains `k 12` (space), not `k-12` or `k12`; `k-12` yields `level value 'k-12' is not in the level enum
  in src/content.config.ts` from `validate-facets.py`. Read the array rather than writing the obvious
  spelling: `sed -n '/level: enumList/,/),/p' src/content.config.ts`.

## Linking and spelling

- **The first mention of every declared concept is linked, and the synthesis blockquote counts.**
  `check-concept-first-mentions.py --changed` fails with `named in the synthesis as "<term>" (never
  linked)` until the blockquote carries `[[slug|display text]]`. A concept first named in the body does
  not satisfy it.
- **US English is checked on every page the edit touches, not just the new one.** `grey → gray` in a
  Limitations bullet fails `check-us-english.py`; a weave into a concept page needs that page passed to
  the checker too, because the per-article run never reads it.

## Order of checks while writing a page

Cheap and local first, so a formatting defect does not hide behind a facet error:

```bash
cd <WIKI>
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/audit-article-sections.py --changed
python3 tooling/scripts/check-summary-plain-language.py --changed
python3 tooling/scripts/check-concept-first-mentions.py --changed
python3 tooling/scripts/check-us-english.py <page> <every page you wove into>
python3 tooling/scripts/run-gates.py --changed
```

`run-gates.py --changed` last, as the union; `--cold` when its cache reports `0 gate(s) passed, N cached`
and you need the real answer.

## Pitfalls

- **A gate name is not a description of what it checks.** `check-summary-plain-language.py` fails on a
  colon in a bold label, which reads like a vocabulary rule. Read the message, not the script name,
  before deciding the page has a content problem.
- **Fixing one reported defect exposes the next one on the same file.** These checks stop at the first
  problem per page; re-run the same command after each fix instead of assuming a new failure means a new
  page.
- **Do not "clean up" a list by adding blank lines for readability.** Tight lists are the house form
  here, and blank lines inside a list are exactly what the formatter gates exist to catch.

## Absorbed skills

These were separate skills; their full procedures are preserved here so the catalog stays one entry per job.

- `article-page-gate-shapes` — Use when article gates reject section shape or labels; full procedure: `references/absorbed-article-page-gate-shapes.md`.
