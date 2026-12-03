---
name: translation-currency-audit
description: "Measure which translated pages are stale or missing."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, measurement, staleness, frontmatter]
    related_skills: [locale-coverage-catchup, corpus-translation-sweep, locale-parity-audit, stale-translation-triage]
---

# Measuring translation currency before you touch it

Every corpus-wide translation task starts with one question — which twins are missing, and which are behind —
and a wrong answer inflates the job by an order of magnitude or hides the defect that made the page worth
fixing. This is the measurement step that sits in front of the writing. Do it here, report the numbers, and
only then decide whether the work is a first pass (`locale-coverage-catchup`) or a delta pass
(`locale-delta-porting`).

## The measurement, in order

1. **Enumerate, then count.** For each collection, print `sorted(en_slugs - locale_slugs)` per locale before
   you print any total. Two scans of one collection can disagree — a scan bug that silently skips files
   reprints the same keys and reads as "nothing missing" — and the only way to settle it is to print the slug
   set. A count you did not enumerate is a claim, not a measurement.
2. **Currency is `source_updated` vs the English `updated`, never the twin's own `updated`.** The twin's
   `updated` records when the translation itself was last edited, so it trails English on nearly every page.
   Using it turns a 180-file delta job into a 3,777-file one, and the inflated number looks plausible enough
   to plan against. If your stale count approaches the size of the collection, you measured the wrong field.
3. **Diff the frontmatter key set of every stale twin, not just its stamp.** A twin behind by weeks is usually
   missing whole keys English gained since: connected podcast/video arrays, an `audience` facet, `type`.
   Those are mechanical and cost no translation — copy the key with its byte-identical value and insert it
   after the same neighbour key English uses. Skipping this leaves pages that pass the parity gate while
   rendering no podcast link, no video, and no audience filter.
4. **Size the delta per page with a non-empty git base.** `base=$(git rev-list -1 --before="<stamp>" HEAD -- path)`
   returns nothing when no older commit touched the path, and `git diff "$base..HEAD"` then degrades into a
   working-tree diff that prints nothing — indistinguishable from "no changes". Assert the base is non-empty,
   and pass the stamp with its UTC offset (`2026-11-13T00:25:09-05:00`); a bare local time resolves against a
   different commit.
5. **Report the shape, not the total.** `N pages x M locales = files`, split into missing (no twin) and stale
   (twin behind), with bytes or word count for the missing ones so task splitting is possible.

## What the audit usually finds

- **A uniform missing set is one page, replicated.** "36 missing resources" is almost always one English page
  absent from every locale, not 36 gaps — check `len(set(missing))` before planning a wave.
- **Missing and stale are different jobs with different briefs.** A missing page is a full translation with the
  locale's own notice line, `translation_note` and headings harvested from its collection
  (`new-page-translation`). A stale page is a handful of sentences and a stamp (`locale-delta-porting`).
- **Collections split by tier on their own count.** Measure each collection separately; a locale can be
  full-corpus in resources and curated in concepts, and reading one tier off the other leaves a family
  English-only.

## Pitfalls

- **An English link-label change is not a delta every twin needs.** `[[slug]]` to `[[slug|label]]` in English
  satisfies an English display rule; the twin usually already carries a localized label on that link. Brief
  such edits as "apply only if the link is unlabelled, otherwise skip", or children rewrite correct localized
  labels to match an English string.
- **Stamping before repairing promotes warnings into errors.** The parity gate downgrades mismatches to
  warnings on a twin whose `source_updated` trails English; restamping it early makes every pre-existing
  mismatch an error, so a locale-wide sweep appears to regress while it is being fixed. Repair the page, then
  write body and stamp in one install step.
- **Split deterministic fixes from language fixes across actors.** Keys, stamps and facet copies are
  deterministic: do them yourself across all twins at once. Sentences need a language: send those to children
  with an explicit "do not touch frontmatter" instruction. The split keeps a 180-file wave from producing 180
  different frontmatter shapes.
