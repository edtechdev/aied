---
name: new-locale-offline-edition
description: "Use when a locale ships its first EPUB/PDF edition."
category: research
metadata:
  <AGENT_KEY>:
    tags: [epub, pdf, offline, localization, release-assets]
    related_skills: [offline-edition-release-publication, offline-edition-locale-rebuild, offline-book-localization, new-locale-onboarding]
---

# A locale's FIRST offline edition

Rebuilding an existing edition and shipping a new one are different jobs. A rebuild replaces bytes
under a catalogued name; a first edition has **no catalog entry, no previous artifact to diff against,
and usually nobody has ever looked at its cover**. Use `offline-edition-release-publication` for the
publish/verify mechanics that both share; this skill is the part that only happens once per locale.

## 1. Preconditions that fail quietly

- **Content coverage.** The locale needs its concept and FAQ pages translated. `status.py` or a set
difference of `content/en/<collection>` against `content/<loc>/<collection>` gives the real number;
  never trust a remembered count.
- **Localized chrome.** The offline block is per locale in `src/i18n/locales.json` and needs
  `offlineTitle`, `offlineDescription`, `offlineNotice` (`publicDomain`, `noticeLabel`, `coverLabel`,
  `tocLabel`, `editedBy`, `produced`, `generated`, `disclaimerLabel`, `disclaimerText`,
  `howMadeLabel`, `howMadeText`, `contains`, `sourceCode`, `foundIssue`, `latestEdition`, `coverAlt` —
  take the key set from a finished locale's map and compare, not from a remembered count),
  `offlineResourceLabels`, `llmsNotice`, `llmsTruncated`, plus `style` and `taxonomyHeadings`.
  A locale carrying only `style` and `taxonomyHeadings` still builds — it ships a book with no title and
  English notice prose. Write the block by copying a finished locale's and translating it, preserving
  `{editors}`, `{license}`, `{included}`, `{total}`, `{policy}`, `{repo}`, `{url}`, `{name}`, `{issues}`,
  `{editor}`, `{editorUrl}` and the `<strong>`/`<code>`/`<a>` markup.
- **Localized months.** The generated line above the notice reads its date from `_LOCALIZED_MONTHS`
  in `tooling/build-epub.py`, with one date-order branch: zh writes the year first, `ms` is
  day-month-year, `tl` is month-day-year, everything else is "day de month de year". A locale with a
  complete notice block still prints `December 14, 2026` until its twelve month names and its order
  are added — the block cannot be validated from `locales.json` alone.
- **A `dist/` that contains the locale.** The exporter reads chapter titles from `dist/<loc>/index.html`
  and `dist/<loc>/ai/index.html` and aborts with `no built <loc> pages … Run the site build first`
  without them.

## 2. Build the pages the exporter needs, and nothing more

An edition build only needs English plus the target locale. Build that part instead of the full site:
lower peak memory, retryable on its own, and the search index is not read by the exporter:

```bash
SKIP_INDEX=1 NODE_OPTIONS=--max-old-space-size=4608 \
  bash tooling/scripts/build-locales.sh <loc>     # writes dist/ with en + <loc>
```

Astro refuses to run on a Node older than its declared floor, and the message reads like a build
failure (`Node.js v22.22.2 is not supported by Astro!`). Check `node -v` against the `engines` field
in `node_modules/astro/package.json` and prepend a newer tarball's `bin` to `PATH` before building
rather than editing the project.

Run `build-epub.py` under `<PYTHON>`, not a project or agent venv: the PDF half needs
`pikepdf` for `/Lang`, and without it the script only warns — the PDF builds fine and silently
loses its language tag.

The part script moves every other `content/<locale>` into a hold directory, runs `npx astro build`,
and restores on exit; its trailing `mv dist dist` fails harmlessly when the out-dir is `dist` itself.
Never run it beside an edition build: `astro build` clears `dist/`, including the intermediate
`aied-export.<loc>.md` written between the EPUB and PDF stages.

## 3. Register the catalog entries BEFORE publishing

The publisher cannot create a locale: `selected_entries()` filters the existing catalog, so
`--locales <new>` selects zero assets and the run finishes looking successful. Add one entry per
format first:

- `epub` → `aied.<loc>.epub`, `pdf` → `aied.<loc>.pdf`, `llms` → `llms.<loc>.txt`,
  `llmsConcepts` → `llms.<loc>-concepts.txt`
- fields: `locale`, `format`, `filename`, `bytes` and `sha256` computed from the staged file,
  `asset_id: null`, `build_id`, `provenance` saying it is a first edition, and the
  `source_commit`/`built_at`/`published_at`/`verified_at` keys present (null is fine)
- re-sort the list by site locale order then `epub, pdf, llms, llmsConcepts`, and write with
  `json.dumps(..., indent=2, ensure_ascii=False) + "\n"` — that round-trips this file byte-identically,
  so a rewrite cannot churn unrelated entries

The publisher tolerates a missing previous asset (`old_id is None` skips backup), then writes the real
`asset_id` into the catalog after promotion.

## 4. Look at the cover, and read the title page

A cover drawn in a face without the locale's script renders as tofu across the title, the center label
and all twelve node labels, while `/Lang`, page count, nav titles and byte sizes all pass. Two checks,
both required before publication:

```bash
pdftoppm -f 1 -l 1 -r 80 -png aied.<loc>.pdf /tmp/<loc>-p1     # read the image
<PYTHON> - <<'PY'
import zipfile; z=zipfile.ZipFile('aied.<loc>.epub')
open('/tmp/<loc>-epub-cover.png','wb').write(z.read('EPUB/media/file0.png'))
PY
```

The PDF page and `EPUB/media/file0.png` are the same raster, so their hashes should agree; read one
of them as an image and confirm every glyph is a letter. Font selection and the coverage guard are in
`offline-book-localization`; check with your font tool (for example `fc-list :lang=zh family`) which
CJK face is available and covers the strings the cover draws, since no font-probe helper is bundled.

Then read the notice/title page itself, which the cover image never shows. In the EPUB it is
`EPUB/text/title_page.xhtml`; in the PDF it is page 2 — page 1 is the cover raster and carries no text
layer, so `pdftotext -f 1` returns nothing and looks like a missing page:

```bash
python3 scripts/check-edition-chrome.py aied.<loc>.epub aied.<loc>.pdf <loc>
```

`scripts/check-edition-chrome.py` is part of this skill (run it from the repo root so it can find
`src/i18n/locales.json`). It prints the notice text from both files and fails on English chrome
("Notice", "Edited by", "Table of Contents", "December") and on a `dc:title` that does not match
`offlineTitle`. Run it before staging assets: a book can pass nav, `/Lang`, link checks and page counts
while every word on its title and notice pages is English, because the strings come from
`src/i18n/locales.json` and the fallback is silent.

## 5. Publish, manifest, verify

```bash
publish-offline-editions.py --locales <loc> --formats epub,pdf,llms,llmsConcepts \
  --assets-dir <staged> --refresh-metadata --publish
<PYTHON> tooling/scripts/gen-offline-manifest.py     # no arguments
<PYTHON> tooling/scripts/check-offline-manifest.py   # expect the new locale in the count
```

Then confirm the live files: `curl -sL -o /dev/null -w '%{http_code} %{size_download}'` on each
`releases/download/<tag>/<filename>` URL and compare against the catalog, and check the locale's own
site page links its edition. Publication needs an explicit ask — a build request is not authorization.

## Pitfalls

- **A zero-selection publisher run is not success.** If `--locales` names a locale with no catalog
  entry, no asset is checked and nothing prints an error; add the entries first.
- **`llms.<loc>-concepts.txt` is sized in words, so scripts without spaces never truncate.** Thai
  shipped 13 MB against a 9.5 MB paste limit while Polish sat at 5.9 MB. Read the generated size and,
  for such a locale, ask for a character budget rather than assuming the cap applied.
- **Word-count parity warnings on a non-spacing script are inherent.** A Thai page reads 0.25–0.33 of
  its English word count because the language has no word separators; do not "fix" prose to raise it.
- **A first edition has no previous artifact to diff**, so the usual superset/nav-growth checks cannot
  run. Substitute: nav entries unique apart from the title itself (cover, title page, first chapter),
  every XHTML member parses, `dc:language` and `dc:title` localized, and no English chrome strings
  (`Table of Contents`) left in `EPUB/text/title_page.xhtml` — not just in the nav, where they would
  never appear anyway.
- **A hyphenated locale code breaks the release filename parser.** `offline_release.parse_filename`
  matched locale codes as two or three letters, so `aied.zh-hant.epub` raised
  `unrecognized offline asset filename` — and because the publisher validates the whole catalog, the
  run died rather than selecting a subset. Widen the five patterns to
  `([a-z]{2,3}(?:-[a-z]{2,4})?)` before publishing such a locale.
- **Regenerate the manifest in the same commit as the catalog.** `check-offline-manifest.py` compares
  the two, so publishing in one commit and regenerating `src/data/offlineArtifacts.ts` in the next
  leaves a red CI run in between; commit them together.
- **Do not commit the binaries.** They live under `.artifacts/offline/<id>/`; the commit carries the
  catalog plus the regenerated `src/data/offlineArtifacts.ts`, and the assets go to the release tag.
