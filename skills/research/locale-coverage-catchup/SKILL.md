---
name: locale-coverage-catchup
description: "Use when one locale must catch up to full corpus coverage."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, localization, subagents, validation]
    related_skills: [corpus-translation-sweep, translation-batch-fanout, locale-parity-audit, stale-translation-triage]
---

# Catching one locale up to full coverage

A locale sits on a core subset (32 concept pages) while the corpus carries 255. The missing unit is a
whole page, so there is no base version to diff into ops (`corpus-translation-sweep`) and the fan-out
axis is pages, not locales (`translation-batch-fanout`). Children write complete pages to a staging
directory; the parent validates and installs.

## Scope before you commit to a number

1. **Count per collection, across every locale.** Print `<collection> en=<n> <locale>=<n>` for all
   locales side by side. If no locale carries a collection at all — in this corpus no locale
translates `articles` — that collection is out of parity by design and its thousands of "missing"
   pages are not work. Without this table, "bring X to parity with English" reads as five thousand
   pages when the job is two hundred.
2. **Inventory missing and stale side by side**, with bytes. Missing = source slug with no twin.
   Stale = twin `source_updated` != source `updated`; compute it yourself if the stock script's
   `--locales` flag is unproven, because a script that ignores the flag prints the whole corpus and
   looks like an answer.
3. **Report bytes and median page size**, not just page count: task splitting depends on size, and a
   66 KB page needs its own child.

## Plan and brief

- Split tasks by **source bytes**: ~35-40 KB of English per child (~9-10k words of output), maximum
  three pages per task, large pages alone. A 245-page catch-up is ~18 waves of ten.
- Write **one brief file** every child reads, and keep task goals to a pointer plus the slugs. The
  brief carries: source and output paths, the exact italic machine-translation notice as the first
  body line, which frontmatter keys may change versus copy verbatim, the link contract (`[[slug]]`
  byte-identical, display text translated), the citation rule (author-year in Latin script, numbers
  byte-identical), and the one validation command they must run before reporting.
- **Say explicitly that `reviewed_by` is dropped.** Machine translations must not assert a review that
  did not happen; leaving it to judgment yields two frontmatter shapes in consecutive waves.
- Tell children to scratch in `/tmp`, never in the staging dir, and never to touch `content/` or git.

## Validate centrally, then install

- **Calibrate the validator first**: point it at the locale directory itself. Every twin that is
  already installed and current must pass. That run is how you learn the locale's real conventions —
  Vietnamese runs 1.65-1.73x the English word count because it is syllable-spaced, and older pages
  write `translation_of` unquoted. A validator written from first principles rejects correct pages.
- Checks that matter, in this order: full frontmatter key set and every shared value (not a whitelist
  of facets you remembered); `source_updated` byte-equal to the source `updated`; notice line first in
  the body; `##` heading count; multiset of wikilink slugs; length ratio inside the calibrated band;
  untranslated-prose screen **stopped at the Citation heading**, since a bibliography stays in the
  source language.
- Install with `created`/`updated` stamped once by the parent, and keep a ledger of installed slugs so
  a re-delivered wave cannot install twice.
- Re-run the locale parity gate over the whole locale at the end, then the full gate suite, then one
  commit for the batch.

## Pitfalls

- **Facet whitelist instead of a full frontmatter diff.** A child dropping `page_kind`, or inventing a
  facet, sails through a subset check and reports OK. Diff key sets, then values.
- **A translated page exposes a defect in the English source.** An orphaned wikilink line, a weave
  inserted inside a sentence (link line, then an unrelated paragraph, then the sentence's own verb), a
  soft-wrapped paragraph. Children spot these and say so. Fix the English, re-translate that page, and
  never ship a twin that faithfully mirrors the defect.
- **A sibling's "your other file is truncated" is hearsay.** Ten children write at once; a file gets
  flagged mid-write and is often complete when you validate. Validate centrally rather than
  re-dispatching on the report.
- **Shared staging dirs collect part files.** `_b1.md`, `part2.md`, `_fm.tmp` are parsed as pages by a
  glob-all check and every child in the wave reports the crash. Filter staged files to slugs that have
  a source page.
- **A link swapped with its display text is invisible to a slug-multiset check.** All slugs survive
  while one points at the wrong target. Spot-check link order or require per-line slug equality on the
  longest pages.
