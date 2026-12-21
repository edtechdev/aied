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
   Read the whole `^---\n(.*?)\n---\n` block, not a fixed character prefix: `source_updated` sits at the
   bottom after large `connected_*` and `ai_assist` lists, so `text[:4000]` returns `None` and makes a stale
   page look current.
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

## Zero-warning stale twins are mechanical currency, not prose work

A stale twin (`source_updated` != English `updated`) can have a body that already matches English. This is the usual shape of a resource-collection taxonomy edit: English changed only typed facets, `resource_type`, grouping or the `updated` stamp. Run `check-translation-parity.py --page <slug>` before dispatching a writer: **0 warnings across every locale carrying the collection means no translation is owed** — copy English's `updated` into `source_updated` on every twin and sync any changed frontmatter.

**Confirm frontmatter-only staleness with the file diff, not just the parity score.** For a stale FAQ, resource or newsletter, run `git diff --unified=0 <base>..HEAD -- content/en/<collection>/<slug>.md`. If every changed line is `updated`, a facet, `connected_*` or another frontmatter key, there is no body operation: apply the frontmatter sync and stamp `source_updated`. A stale FAQ whose only change is `connected_podcasts`/`connected_videos` should never be sent to a writer or turned into a full retranslation.

`--limit` caps the FAIL detail, not the warning detail: the warning printer still stops after ten entries and reports `... and N more warning(s)`. To enumerate every page with a warning, run `scripts/list_warnings.py <locale> [collections...]` from this skill (it imports `check_pair` and prints every warning line), or run `--page <slug>` per slug. A `wikilink target multiset differs` warning is a one-target retarget (change the target in every twin, keep the localized label); a section-vector/paragraph warning is real prose drift. Parity does not compare titles or summaries, so inspect those separately: an English rename can leave an old translated title, and an untranslated summary survives parity with a similarity score near 0.99.

## Reading the parity gate against your own numbers

**`check-translation-parity` reporting `0 failing` is not currency evidence.** By design it
downgrades every mismatch on a twin whose `source_updated` trails English to a warning, so a
corpus can be weeks behind and still return `Compared 42 translated page(s); 0 failing, 72
warning(s)`. Read the warning count as the drift signal, and the `source_updated` comparison as
the measurement; never report "parity is green" as "translations are current".

Report both tiers side by side, per locale and per collection — pages held / English total,
missing, stale — because the two tiers fail differently: a full-corpus locale is complete but
behind on a handful of recent edits, while a curated locale holds ~32 concepts of 264 and the
majority of those 32 are stale. One table settles "is this a translation job or a curation job".

**Size the delta per page before splitting the work.** `git diff --numstat <base>..HEAD -- <page>`
per stale twin, sorted descending: one page is regularly the whole job (a 280-line rewrite beside
27 pages of 10–50 changed lines), and it needs its own brief rather than riding in a batch where a
child spends its budget on it and rushes the rest.

**Strip inline wikilinks before measuring a link-heavy delta.** A raw line/word diff counts a whole
paragraph as new prose when it merely gained an inline link, so a wave can look like a full
retranslation of every page. Normalize `[[slug|label]]` to `label` and `[[slug]]` to `slug`, diff the
plain text, and only then count added words; the remainder is a mechanical link pass, not translation
work. See `locale-coverage-catchup` for the example where 236k raw added words became 36k.

## Pitfalls

- **Run the English style gate on English paths, not translated twins.** `check-us-english.py`
  accepts arbitrary paths and reports British spellings in French or other locale prose; it is a
  false signal for a translation. Pass only the English files a push touches, and use the locale
  parity/edition checks for the twins.
- **"The N partial locales" is a label, not a list — enumerate the artifact and let that be the scope.**
  A request to add a page to a named tier is really "to every locale that lacks it". Diff the directories
  rather than the tier: `comm -23 <(ls -d content/*/ | sed 's|content/||;s|/||' | grep -v '^en$' | sort) <(ls
  content/*/concepts/<slug>.md | cut -d/ -f2 | sort)`. The tier count and the missing set routinely differ —
  a locale acquired the page through another wave, another is one short despite reading as complete — and a
  wave planned against the label leaves a remainder nobody counted. The completion test is the artifact
  count reaching the locale count (`43 of 43`), and re-running the same glob after each wave is what names
  who is left.

- **A date-only comparison undercounts the stale set by the pages restamped twice in a day.**
  `source_updated[:10] != updated[:10]` calls a twin current when it was restamped earlier the same day as
  English's last edit, so a hand audit reports 20 stale where the packet generator, comparing full
  timestamps, reports 22. Compare full timestamps, and when the two counts differ take the generator's as
  the queue: it decides which pages get a packet, and a page without one cannot be ported.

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
