---
name: offline-locale-code-assumptions
description: "Use when a hyphenated locale code breaks release tooling."
version: 1.0.0
author: hermes-agent
category: research
metadata:
  <AGENT_KEY>:
    tags: [offline, release-assets, localization, epub, pdf, catalog]
    related_skills: [new-locale-offline-edition, offline-edition-release-publication, offline-edition-locale-rebuild, new-locale-onboarding]
---

# Locale codes the tooling did not anticipate

Every release script that turns a locale code into a filename or back carries an assumption about the code's
shape — usually two or three lowercase letters. `zh-hant`, `pt-BR`, `zh_Hant` and script-suffixed codes break
them in ways that look like success or like a catalog bug in a healthy locale. Do the checks below *before*
building, because a parser failure surfaces only at publish time and takes the whole catalog with it.

This complements `new-locale-offline-edition` (which covers coverage, chrome, cover, and publish order) and
`offline-edition-release-publication` (the shared mechanics).

## 1. Round-trip the code through the release tooling first

One call answers whether the code is addressable at all:

```python
import sys; sys.path.insert(0, 'tooling/scripts')
import offline_release, json
site = json.load(open('src/data/site.config.json'))
for name in ('aied.zh-hant.epub', 'llms.zh-hant.txt', 'llms.zh-hant-concepts.txt'):
    print(name, offline_release.parse_filename(name, site))
```

If any line raises `CatalogError: unrecognized offline asset filename`, the publisher cannot address the
locale. Widen the patterns rather than renaming the artifact: the builder already writes
`aied.<code>.epub`, and a hand-mangled name desynchronises the catalog from every future build.

## 2. Widen the parser, do not special-case the locale

`parse_filename()` in `tooling/scripts/offline_release.py` holds one regex per format; make the locale group
accept an optional regional suffix so every code shape passes through the same rule:

```python
([a-z]{2,3}(?:-[a-z]{2,4})?)
```

Apply it to `epub`, `pdf`, `llms`, `llmsConcepts` and `llmsFull`, and to the two patterns in
`tooling/scripts/report-build-size.py` (`llms*` and `epub-cover.*.png`) so the size report recognises the
locale's files too. Then run the tooling's own tests — `python3 -m unittest discover -s tooling/tests -p 'test_offline*.py'`
— because the parser is what keeps default-locale (`aied.epub`) and infixed (`aied.fr.epub`) names apart; a
sloppy widened group silently reclassifies the default edition.

## 3. Check the parsed triple, not just "it loaded"

After widening, load the catalog and print `(locale, format, filename)` for the new locale. Three failure
modes survive a widened regex and all look fine on screen:

- the suffix parsed as the format (`zh-hant` → format `hant`);
- the new entries deduplicated against the base code, so `--locales zh-hant` selects `zh`'s assets;
- entries written out of catalog order, which the manifest and the site's per-locale edition links read
  positionally.

## 4. Prove the selection before publishing

```bash
publish-offline-editions.py --locales <code> --formats epub,pdf,llms,llmsConcepts \
  --assets-dir <staged> --dry-run
```

A healthy run prints one `checked <filename> (<bytes> bytes, <sha256-prefix>...)` line per asset and ends
`N asset(s) ready`. Zero `checked` lines is the failure the release path hides best: nothing errors, nothing
uploads, and the run reads as success.

## 5. Build only what the edition needs, with a Node that satisfies Astro

An edition reads `dist/<loc>/index.html` and `dist/<loc>/ai/index.html`; it does not need the other twenty
locales. `templates/build-locales.sh` keeps `en` plus the named locales, holds the rest, and restores them on
exit — a three-locale build runs in minutes against a sharded all-locale build that runs twice.

- **Astro refuses to build on a Node below the range in `package.json`** and exits before writing anything.
  Install a matching Node into a user directory and prepend it to `PATH` for the build; do not change the
  system Node out from under other projects.
- **Run `build-epub.py` under the interpreter that owns weasyprint and pikepdf** — normally
  `<PYTHON>`. Under another interpreter it prints a pikepdf notice and can exit 0 with an empty
  output directory. List the directory afterwards and require the EPUB, the PDF, the cover PNG and the two
  llms files before moving on.

## Pitfalls

- **A parser failure aborts every locale, not just the new one.** Catalog validation re-parses every filename,
  so one unparseable entry blocks publishing the editions that were already working. Fix the parser first.
- **Register the catalog entries before publishing.** The publisher filters an existing catalog; a locale with
  no entries yields an empty selection and a successful-looking no-op. Entry shape and ordering live in
  `new-locale-offline-edition`.
- **Verify EPUB identity, not just its size.** `dc:language` must equal the code with its suffix, `dc:title`
  must be in the locale's script, and no English chrome (`Table of Contents`) may survive in any member; a
  book can carry the right filename with the wrong language tag and nothing else notices.
- **Check the cover as an image.** Fonts are chosen per script, so a Traditional Chinese edition drawn with a
  Simplified face renders plausible-looking but wrong glyphs (智慧 → 智慧 forms differ, 評鑑 vs 评鉴). Read
  page 1 of the PDF, or `EPUB/media/file0.png`, and confirm the forms match the locale, not merely that they
  are not tofu.

## Support files

- `templates/build-locales.sh` — build `en` plus named locales, holding the rest and restoring on exit.
