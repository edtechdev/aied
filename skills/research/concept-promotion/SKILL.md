---
name: concept-promotion
description: "Use when a construct living as an alias needs its own page."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, concepts, aliases, registry, inline-links, gates]
    related_skills: [kb-coverage-gap-audit, wiki-concept-page-design, wiki-concept-page-closeout, wiki-link-bulk-editing, wiki-page-prose-gates]
---

# Promoting a construct to its own concept page

The end-to-end path for a construct that currently exists only as an *alias* of a neighbouring page, or as a
passing mention across articles, and now deserves its own page: decide, register, write, sweep the links that
pointed elsewhere, and survive the gates. The decision heuristics live in `kb-coverage-gap-audit` and
`wiki-concept-page-design`; this skill is the promotion path they do not cover.

## An alias is not coverage

A registry alias can be a **placeholder**: someone parked the phrase on the nearest page before the corpus had
material, intending to split it later. Two consequences:

- Never dismiss a candidate because a registry grep for the phrase hits another concept. Read the owning page:
  an alias whose owner mentions the construct in one paragraph is a gap with a routing problem attached, not a
  dismissal.
- A redirect source carrying a `never_link` rule (`check_concepts.py` prints `never_link 'x' is also a redirect
  source`) means the phrase must stay plain text. Some constructs are documented but contested or retracted;
  high corpus counts are not an argument to build those pages.

## Promotion procedure

1. **Count both sides, then decide.** Articles touching the construct (word-boundary regex, per candidate) and
   occurrences on the page that currently owns the alias. The owner's count is what shows the construct was
   parked rather than treated; report both numbers.
2. **Write the page** in the corpus shape: synthesis blockquote, `## Questions to Consider`, `## Introduction`,
   body sections, `## Common Misconceptions`, and a practical-guidance section when the construct implies one.
   Connected lists are **frontmatter facets** (`connected_concepts:`, `connected_articles:`), never body
   headings. Add `contributors: [editor]` and an `ai_assist:` block.
3. **Write for practitioners.** State what the construct changes about a decision a teacher, designer or
   administrator makes. Keep coefficients in the body at most, never as the finding; say plainly when the
   evidence is correlational or null instead of borrowing credibility it has not earned.
4. **Register once, generate the rest.** Add the slug under `concepts:` in `concepts.registry.yaml` with title
   and lowercase aliases, add it to the right group under `sections:`, then run
   `python3 tooling/scripts/gen-concept-artifacts.py` and `--check`. Remove the phrase from the *old* owner's
   alias list in the same edit — aliases must be unique across concepts.
5. **Sweep links whose label names the new concept but whose target is the old page.** A split leaves
   `[[old-page|New Construct Name]]` behind. The link resolves, so every link checker passes, and the page
   silently routes readers to the construct that no longer owns the name.

   ```bash
   grep -rln "\[\[<old-slug>|[A-Z]" content/en/   # inspect hits whose label is the new concept's title
   ```

   Cover case, plural and acronym labels (`|Theory of Planned Behavior`, `|TPB`).
6. **Add inline links from the articles that use the construct**, then wire the umbrellas: a narrative sentence
   in every page whose story is incomplete without it (the domain page, the adoption/theory page it was split
   from, the audience or level page that owns its consequences), plus `connected_concepts` on both sides.
7. **Gates, in this order:** `validate-facets.py`, `check_concepts.py`, `gen-concept-artifacts.py --check`,
   `check-concept-first-mentions.py --changed`, `check-concept-integration.py --changed`,
   `check-concept-prose.py --changed`, `check-self-reference.py --changed`, `check-us-english.py <pages>`,
   then `run-gates.py --changed --cold`.

## Facet fields are constrained by registry section

A slug that is valid in one facet is invalid in another: `validate-facets.py` reports `foundations value
'motivation' is not a concept in that registry section`. `foundations:` accepts only slugs listed under
*Foundations of AI in education* (`ai-literacy`, `learner-identity`, `academic-integrity`, `learning-design`,
…); a construct whose home is *Learning theories and processes* goes in `pedagogy:` or `connected_concepts:`,
not `foundations:`. Read the `sections:` block and pick the field that owns the section before writing facets.

## Budget the gate debt before you sweep links

Changed-page gates audit the **whole file**, not the changed line. A one-link insertion into a legacy article
can fail on debt it has carried for months: a `> **Synthesis:**` blockquote carrying `β`/`p`/`r`, practice
bullets with colon labels or no audience label, `created` later than the commit that added the file, a number
absent from its raw source. A sweep across ~70 articles surfaced ~99 such problems on 28 of them.

Measure first, on the file list you intend to touch:

```bash
python3 tooling/scripts/check-summary-plain-language.py --changed | grep -c '^FAIL'
python3 tooling/scripts/audit-article-sections.py --changed | tail -2
```

The only harness skip is `connected_migration.migration_only_set`, which exempts pages whose sole change is the
connected-list → facet migration; a link insertion does not qualify. Decide between narrowing the sweep and
repairing the pages, and repair when the links are the point — reverting leaves the construct undiscoverable.
See `references/gate-debt-taxonomy.md` for the defect list and the exact fix for each.

## Pitfalls

- **Each gate stops at the first defect per page.** Re-run the same command after every fix; a new failure on
  the same page is the next defect, not a regression.
- **A body sentence that restates a `## Common Misconceptions` bullet is a duplicate.** `check-concept-prose.py`
  compares added sentences at an 80% overlap threshold, so the claim and its rebuttal collide. Put the mechanism
  in the body and the correction only in the misconceptions list.
- **Self-reference reads as an editorial note, not a claim.** `check-self-reference.py` rejects `in this corpus`,
  `this page sets out`, `the corpus's reviews`. Rewrite as a statement about the world (`the evidence is uneven`,
  `reviews and field studies keep finding`).
- **Split long paragraphs while writing.** A paragraph over 150 words and a sentence over 55 are gate findings a
  blank line or a period fixes; doing it at the end costs a round-trip per page.
- **Delegate legacy repairs per gate, not per page.** One child per 4–11 pages, each given the defect rules and
  a verification command filtered to its own pages (`... | grep -E '^FAIL (<slug-a>|<slug-b>)'`), with an
  explicit ban on touching frontmatter, rewording anything else, or running git/npm/astro. Children that rewrite
  whole files clobber concurrent edits.
- **`updated` does not bump itself.** `check-concept-updated-bump.py --changed` fails for every page whose
  narrative changed; set the timestamp on all edited concept pages in one pass before the suite run.
