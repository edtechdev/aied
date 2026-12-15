---
name: concept-page-structure-normalization
description: "Use when concept sections drift from canonical order."
category: research
version: 1.0.0
---

# Normalizing concept-page structure across a corpus

Concept pages drift in two directions that look different but share a cause: the body is written before the
page knows what shape it should have. Variant A puts the whole argument in `###` subsections under
`## Introduction`, so `## Common Misconceptions` lands third and summarizes a case the reader has not read.
Variant B uses article vocabulary (`What this means for practice`, `Limitations`) because the page was
adapted from an article draft. Neither is visible to the build or to the prose gates.

## Canonical order

frontmatter → synthesis blockquote → `## Questions to Consider` → `## Introduction` → thematic `##` sections →
`## Implications for Practice` → `## Where the evidence is thin` → `## Common Misconceptions` →
`## Connected Concepts` → `## Connected Articles`

`Implications for Practice` and `Where the evidence is thin` are optional; when present they precede
misconceptions, never follow them. The connected lists end every page.

## Opening blockquote

The canonical opener is a short `> **Term** — one-sentence gloss.` Some pages open instead with a
longer definition blockquote (`> **Activity theory** (CHAT) — ...`, `> Executive function refers to
...`), and some with a `> **Synthesis:**` summary. A regex that demands exactly `> **Term** — ` counts
the first two as missing and adds a second definition above a complete one. Check whether the first
body block already starts with `>` before adding a gloss: pages with an existing definition
blockquote need no gloss; only pages opening with a `> **Synthesis:**` summary take the short gloss
above it.

## Procedure

1. **Census before editing.** Enumerate `##` headings per page and rank by where `Common Misconceptions` sits.
   A page whose misconceptions heading is at index 2 has its body hidden in `###`; a page with the practice
   section after misconceptions has the tail in the wrong order. Count both, and count heading-name variants
   (`What this means for practice` vs `Implications for Practice`), so the work is measured rather than guessed.
2. **Move sections before rewriting headings.** Reordering is reversible and reviewable; renaming is an
   editorial decision. Do the order first, run the gates, then rename toward the form most pages already use.
   In this corpus only ~28% of concept pages carried the canonical `## Implications for Practice` heading:
   legacy variants include `Practical guidance`, `Practical implications`, `Implications for AI in
   education`, `Implications for physics instructors` (one per discipline), `Implications`, `From
   research to practice`, `Implications for design and research`, and `Design implications`/`Design
   principles`. Rename **only when it is the page's only practice-type heading**: a page can carry two
   practice-family headings as distinct content sections (`## Design Principles` and `## Implications
   for Practice` on the same page); renaming both collides them into one heading. Hand-check the candidate
   list: a keyword scan for 'practice', 'implications' or 'design' also catches thematic sections such as
   `## Retrieval Practice`, `## Learning Paths in Practice` and `## Challenges and design implications`;
   those are content headings, not the page's practice section.
3. **Promote only the headings the page's own structure implies.** The reliable rule is index alignment: read
   the English heading levels as a list and write those levels onto the page's headings in document order.
   Blindly promoting every `###` between Introduction and Misconceptions over-flattens pages where some of
   those subsections are genuine sub-parts of a thematic section, and the parity/heading gates then disagree
   with English on dozens of pages.
4. **Prove the move was a move.** Compare every non-heading line against the previous revision: the sets must
   be identical apart from the timestamp. A reorder that also silently drops prose is the failure mode this
   check exists for.
5. **Bump `updated:` on every touched page**, then run the prose gate (`--changed`), the concept gate, and the
   build. Ordering changes alone do not add prose, so a prose-gate hit means a heading rename swallowed a
   paragraph boundary.

## Pitfalls

- **A heading rename changes anchors.** `## What this means for practice` → `## Implications for Practice`
  changes the section id the renderer and the search index use; do it corpus-wide in one pass rather than
  leaving two names alive, or the same page type renders differently depending on when it was written.
- **Heading-name-only renames do not fail translation parity.** `check-translation-parity.py --page <slug>`
  compares paragraph counts and wikilink multisets per section index, not the English heading wording; a
  corpus-wide rename of an English practice heading to `## Implications for Practice` reported 0 failing,
  0 warnings, and twins keep their localized heading until the next translation refresh. Moving or adding
  sections does make twins stale — then apply the same structural change to each locale (heading levels by
  index, practice section moved above the local misconceptions heading) and re-stamp `source_updated` only
  where the prose is provably unchanged. Check the English page as it stood at the translation's recorded
  date.
- **A hand-written `## Connected Resources` list is still a connected list: it comes after
  `## Common Misconceptions`, not before.** Only the frontmatter `connected_*` facets render as the normal
  connected lists, but an occasional legacy page carries a markdown `## Connected Resources` section; move
  it below misconceptions so every page ends with connected material.
- **The practice/limits pair is where pages differ most.** Do not invent new sections to reach symmetry; if a
  page has no practice section, adding one to match the majority is padding, not normalization.
- **Do not normalize article pages.** Articles keep `What this means for practice`, `Limitations`, seven
  numbered findings and a citation line; normalization must never touch `content/*/articles/`.
