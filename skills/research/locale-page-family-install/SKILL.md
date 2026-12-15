---
name: locale-page-family-install
description: "Use when installing translated page families per locale."
version: 1.0.0
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, staging, validation, gates]
    related_skills: [fanout-staging-queues, twin-currency-stamps, locale-coverage-catchup, source-defect-propagation]
---

# Installing a page family into a locale

A locale is onboarded family by family — concept pages, then FAQs, resources, newsletters — with children
drafting into a flat staging directory and the parent validating and installing each page. The drafting is
mechanical; what breaks the cycle is the frontmatter contract and the bookkeeping between waves.

`fanout-staging-queues` (queue discipline), `twin-currency-stamps` (repairing one page across twins) and
`locale-coverage-catchup` (missing pages) are the deeper reads; this skill covers the install gate itself.

For a SHORT-page family — a few 350-600-word resource pages missing in every locale plus one existing
twin that went stale on a single clause — the measured recipe lives in the `new-page-translation` skill:
its `resource-page-family-wave` reference (conventions harvest, JSON contract, wave sizing) and its
`validate_resource_wave.py` script (the structural grader, runnable before anything is installed).

## Procedure

1. **Write a family-specific brief, not a concept brief.** Families differ in exactly the places a generic
   brief stays silent: a resource keeps its product name in the title while its `summary` is translated; a
   newsletter keeps `#N` in the title and leaves `issue`, `status`, `spotlight` untouched; an FAQ title is a
   translated question. State that the staging path is **flat** — one file per slug, no family
   subdirectory — and that `translation_of` carries the family (`faqs/<slug>`, `resources/<slug>`).
2. **Validate per locale, never per wave.** For each staged page: frontmatter key order, `translation_of`
   target, `source_updated` equal to the source's `updated`, notice line as body line 1 matching
   `translation_note`, `##` count, and wikilink slug multiset. Install the locale in one call, then count
   files on disk against the family size for that locale.
3. **Re-stamp staged copies whenever the source's `updated` moves.** The validator compares staging
   against the source, so a staged page still carrying the pre-repair stamp is rejected as a mismatch even
   when its body is correct. This is the normal fallout of repairing a shared page mid-onboarding: fix the
   staged twin's `source_updated` in the same edit as its body.
4. **Re-run the family count after each install** — `ls content/<loc>/<family> | wc -l` per locale — and
   compare against the template locale rather than against what the wave claimed.

## Frontmatter contract

- **Key order is checked.** Same keys in a different sequence fails. When repointing a page to the
  source's order, load the existing keys into a mapping first, emit in the target order, then **append**
  the translation keys. Rebuilding by iterating the source's key list silently drops `translation_of`,
  `source_updated`, `translation_note`, `contributors` and `ai_assist`, and the page installs without
  provenance.
- **List-valued fields are identifiers, not prose.** `audience`, `foundations`, `pedagogy`, `technology`,
  `resource_type`, `access` and every `connected_*` list stay byte-identical to the source. A child
  rendering `[parents and families]` as `[parents и families]` reads as a language improvement and fails
  the facet diff; say it in the brief, because the translation instinct pushes the other way.
- **Translations of a facet value belong in prose**, never inside the list — keep the English value and
  gloss it in the sentence if the reader needs the local term.

## Pitfalls

- **A child that returns `status=completed` having written nothing.** A handful of calls, a summary that
  restates the task ("Now translating page 1"), no file on disk. Count staged slugs against the slug list
  you dispatched, per locale, before installing: a family at 43 of 47 pages looks finished in a wave total
  and only shows as a gap when compared to the template locale.
- **A sibling's warning about an installed page can be a false positive.** Script-mixing reports are the
  usual case: a child flags CJK or Cyrillic characters in a locale that should not carry them, and the
  characters turn out to be **quoted source text** (an English page quoting Daoist terms such as `道性`,
  `真人`, `內丹`). Grep the English source for the same characters before sweeping; a cleanup pass would
  delete quoted material from every locale that got it right. **When the characters are NOT in the English
  source, the twin is genuinely defective and the wave will preserve it:** a child told to change one clause
  reproduces the rest of the body faithfully, contamination included, so grep each patched locale for scripts
  its language does not use and fix what the wave carried forward in the same commit.
- **Compare a patched twin by block, not by line.** Installed twins are hard-wrapped near 100 characters while
  a child emits unwrapped paragraphs, so a line diff reports a whole paragraph as rewritten and hides that the
  change is one clause. Split both sides on blank lines, normalize internal whitespace, and accept zero
  differing blocks when the locale is already installed — that is what makes a re-run idempotent.
- **A child's own parity script and the repo gate disagree.** Children often re-implement the checks; their
  "True" is a claim, not a result. Install only on the parent-side validator, and read every rejection as a
  page-level fact rather than a wave failure.
- **Do not chase a wording disagreement through a whole family.** When a child uses a different but
  defensible term than the brief asks for (two words that both render "assessment"), count the corpus's
  existing usage first: if the split in the brief is stricter than what installed pages practice, the corpus
  is the authority and the pages stand.
