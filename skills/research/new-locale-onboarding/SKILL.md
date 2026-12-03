---
name: new-locale-onboarding
description: "Use when registering a new site locale or language."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [localization, i18n, astro, translations, onboarding]
    related_skills: [locale-coverage-catchup, offline-edition-release-publication, large-site-build]
---

# Registering a new locale on the site

Adding a language is five registrations and one content job, in that order: the config entry gates the
routes, the string modules gate the shell, the heading table gates list styling, and the citation tables
gate the parity run. Do them before translating anything — otherwise the first gate run reports
structural failures that are really missing registrations.

## Decide the scope first

Two shapes exist here, and the difference is content volume, not configuration:

- **Site-only** — the locale exists on the site with a *core* concept subset plus the fixed page
  families, and has no EPUB/PDF. `nl`, `sv`, `da`, `fi`, `no` are site-only: the release catalog has no
  entries for them and nothing is missing.
- **Full** — every concept page plus the fixed families, and four release assets.

Copy the page set from an existing locale of the same shape rather than choosing concepts yourself:
`ls content/nl/concepts` is the core 32; a full locale's directory is all of them. The fixed families
are `faqs`, `newsletters`, `resources`, and every locale carries them in full.

## The five registrations

1. **Locale entry** in `site.config.json` → `i18n.locales`: `{"code": "th", "label": "ไทย"}`.
   Right-to-left locales add `"dir": "rtl"`; the layout reads direction from here (`localeDir()`), so no
   component edit is needed. Labels are written in the language itself, never in English.
2. **Chrome modules** — `src/i18n/ui.<loc>.ts` plus nine `src/i18n/pages/<kind>.<loc>.ts` (`home`, `ai`,
   `search`, `resources`, `journal`, `faq`, `concepts`, `news`, `notFound`). They are discovered by
   filename through `import.meta.glob`, so dropping the files in registers them; no index edit. A missing
   module falls back to English copy silently, which is why a half-registered locale still builds.
3. **Connected headings** — `src/i18n/sectionHeadings.ts` → `CONNECTED_HEADINGS[<loc>]` with
   `connectedConcepts` and `connectedArticles`. Translated pages must use these exact strings as their
   closing headings; the renderer matches them to style connected lists and attach page-kind icons, and
   `check-translated-headings.py` fails any twin that drifts.
4. **Citation labels** — the locale's word for "Citation" belongs in TWO places: `CITATION_LABELS` in
   `tooling/scripts/check-translated-headings.py` and the `CITATION_HEADING` regex in
   `tooling/scripts/check-translation-parity.py`. Both drop the bibliography before comparing structure;
   without the word, every page carrying a `## Citation` section counts as having one extra `##`
   section and the parity gate reports a structural failure on pages that are correct.
5. **Locale copy** in `src/i18n/locales.json`: `style` (translator guidance) and `taxonomyHeadings`
   (all ~38 sidebar section names). Missing entries fall back to English, so the site works either way —
   but a locale whose sidebar is English while its pages are not reads as half-finished.

## Editing these tables without breaking the build

The heading and label tables are TypeScript objects inside modules that also contain functions. Insert
with an **exact line anchor**: replace the existing `  vi: { connectedConcepts: ..., connectedArticles:
... },` line with itself plus the new lines. Do not locate the object's closing brace by searching
backwards — the file holds several, and an insertion that lands inside `allConnectedHeadings()` produces
invalid TS that only `tsc` catches. After editing any of these tables run:

```bash
npx tsc --noEmit -p tsconfig.json 2>&1 | grep -iE "sectionHeadings|i18n" | head
```

and treat a hit as a broken edit, not a warning.

## Translating the modules

Give each locale one child, with a brief that names the English siblings as the source of truth and one
finished locale (`ui.nl.ts`) as the house-style example. The module gate
(`check-locale-modules.py <loc>`) enforces: identical key set *and order*, `{placeholder}` tokens, HTML
tags and `href` values preserved byte-for-byte, and no value still byte-identical to English except
proper nouns, acronyms, URLs and bare slugs. Tell the child the gate command and require it to print OK
before reporting — a module that echoes English reads as translated until this check runs.

Content translation follows `locale-coverage-catchup`: one brief file, children stage complete pages, the
parent validates frontmatter / link multiset / heading count and installs.

## Publishing the first edition (full locales only)

A locale with no catalog entry cannot be published: the publisher validates the catalog before it looks
at disk and has no import mode, so `--locales <new>` dies with `CatalogError: selection is empty`. Add
one entry per format to `tooling/offline-editions.json` (`filename`, `bytes`, `sha256`, `source_commit`,
`built_at`, `published_at: null`, `asset_id: null`, `build_id`, `provenance`), keep the list in locale
order, then dry-run, publish, regenerate the manifest, and commit the catalog with
`src/data/offlineArtifacts.ts`. With no previous artifact to diff against, verify completeness instead:
every concept/FAQ/resource `title:` from the locale's content directories must appear as an EPUB nav
entry, duplicates 0, and the PDF must report `/Lang=<loc>`.

## Closeout

`check-locale-modules.py <loc>` → OK; `check-translation-staleness.py` → 0 stale and 0 missing;
`check-translation-parity.py --locales <loc> --all` → 0 failing; full gate suite; then a site build. A
locale whose pages push the build past the static-entrypoint ceiling needs the sharded build
(`large-site-build`), not a bigger heap.
