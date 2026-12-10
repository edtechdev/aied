# Temporary localization publishing (English-first Pages build)

**Status:** temporary deployment architecture, adopted 2026-12-10. It is not the
permanent internationalization design.

## Why

On 2026-12-10 every Pages deployment of the full multilingual site stalled in
`syncing_files` and was aborted by `actions/deploy-pages` when it hit its hard
600,000 ms (10-minute) cap. The build itself was green each time. The measured
output was the problem:

| | full build | lean build |
|---|---:|---:|
| published bytes (uncompressed) | 2,450,726,942 (2,450.7 MB) | 420,494,744 (420.5 MB) |
| files | 38,065 | 10,739 |
| HTML pages | 18,926 | 6,754 |

The lean column is the CI measurement from run 48658806449, which is what the
Pages artifact carries. A local lean build measures about 235 MB and 77 files
more, because `public/llms*.txt` is gitignored: those exports exist on a
developer machine and are absent from a fresh checkout. Either way the build is
well inside the budget.

GitHub Pages documents a **1 GB maximum published site size**; the site was at
2.4× that. The action's timeout cannot be raised — a larger `timeout` input is
silently clamped to 600,000 ms, which the action logs as
`timeout value is greater than the allowed maximum`.

Note that `timeout: 3600000` had been sitting in `astro-build.yml` and was doing
nothing; it has been removed rather than lowered, because no value can change the
cap.

## What the lean build publishes

- the whole English corpus: articles, concepts, FAQs, resources, newsletter
  issues, audio pages, the `/ai`, `/search`, `/journal`, `/faq`, `/concepts`,
  `/news`, `/resources` indexes, taxonomy and title JSON, RSS, `llms*` exports,
  `sitemap.xml`, `manifest.webmanifest`, `sw.js`, the English Pagefind index;
- **one landing page per configured locale** (`/es/`, `/ar/`, `/zh/`, … 42 of
  them), which carries the localized home copy and links into the English
  corpus;
- the existing offline-edition links, which point at the `offline-latest` GitHub
  Release (`offlineBaseUrl` in `site.config.json`), not at Pages.

## What it does not publish

- translated article, concept, FAQ, resource and newsletter **pages**;
- the localized `journal`, `news`, `concepts`, `ai`, `search`, `faq` and
  `resources` indexes;
- the translated Pagefind index (the search index is English-only in this mode).

The translated Markdown in `content/<locale>/` is **not** deleted, untracked or
gitignored. `build-site-lean.sh` moves those directories to a hold directory for
the duration of the build and moves them back in an `EXIT`/`INT`/`TERM` trap,
then verifies the directory count. A failed or interrupted build restores them;
a stale hold directory is restored at the start of the next run. Both copies are
kept intact if a hold and a `content/` directory ever collide, and the script
refuses to overwrite either.

## How the mode is carried

`AIED_WEB_MODE=lean` (read by `src/i18n/webMode.ts`) changes three things:

1. `TRANSLATED_ROUTES` in `src/i18n/config.ts` becomes `['/']`, so the sidebar,
   header, type buttons and link localizer keep English URLs for every other
   route instead of pointing at locale routes that are not built.
2. The whole-tree maps (`.translation-map.json`, `.titles-map.json`,
   `.newsletters-map.json`) are ignored — `src/i18n/buildMaps.ts` returns empty
   maps, so no page advertises a translated detail route.
3. The locale-level index routes (`src/pages/[locale]/{journal,news,concepts,
   faq,search,ai}.astro`, `[locale]/resources/index.astro`) return no static
   paths. Translated detail routes derive from the `translations` collection,
   which is empty while the locale directories are held, so they generate
   nothing.

Without the flag the site builds exactly as before.

## Old translated URLs

A reader (or a search engine) that follows a retired URL such as
`/aied/es/concepts/ai-feedback-quality/` gets the site's `404.html`. Its inline
script strips the locale segment, hashes the remaining route against every
English route, and redirects to `/aied/concepts/ai-feedback-quality/` when that
page exists (`src/lib/routeFallback.ts`). This is a **client-side redirect after
a real HTTP 404**, not a 301: search engines see a 404 first. Generating 40,000
redirect stubs instead would defeat the file-count goal, so the trade-off is
accepted for a temporary architecture.

## Translation for readers: GTranslate

`src/components/GTranslateWidget.astro` is mounted in the footer of every page
in lean mode. It is **click-to-load**: the GTranslate script
(`cdn.gtranslate.net/widgets/latest/dropdown.js`) is appended only when the
reader presses "Choose a language", so a visitor who never uses it talks to no
third party. The block is deliberately minimal — heading, one line of copy, the
button — and a failed load reports on the button itself ("Translation
unavailable, try again") rather than adding explanatory text.

The widget translates in the browser: it does not create localized URLs, does
not add `hreflang`, and is not a substitute for the real translations, which
remain in Git.

Known limitation: the widget's own copy is English, because the site's per-locale
UI strings describe native pages. That is visible only on the locale landing
pages whose copy is translated.

## Offline editions still work

`tooling/build-epub.py --locale <code>` reads translated Markdown **and**
rendered localized pages, so it must not be run against a lean `dist/`. Build the
locale's pages first — `build-site-sharded.sh` (full mode) or a targeted local
build — then point the exporter at that output. The full build remains available
locally and in the repo:

```sh
npm run build            # full multilingual, astro check + build
bash tooling/scripts/build-site-sharded.sh   # full multilingual, sharded, no type-check
npm run build:lean       # English-first Pages build (this document)
```

Published EPUB/PDF files live in the `offline-latest` GitHub Release and are
unchanged by this work; the site's links to them are preserved.

## Measuring

```sh
python3 tooling/scripts/report-build-size.py \
  --dist dist --config tooling/build-size-budget.json \
  --out reports/build-size --mode report
python3 tooling/scripts/check-pages-budget.py \
  --report reports/build-size/report.json --config tooling/build-size-budget.json
```

The second script is the CI policy gate for lean mode: it fails above the 750 MB
blocking budget and reports the file count against the 10,000 engineering target
(Pagefind writes roughly one fragment per indexed page, so the file target is a
guide, not a limit; the hard cap is 15,000).

## Rolling back to full multilingual publishing

1. Restore `build-site-sharded.sh` in `.github/workflows/astro-build.yml` and
   drop the "Verify output" lean assertions and the lean budget step.
2. Remove `GTranslateWidget` from the layout (or leave it behind
   `isLeanWeb`, which is then always false).
3. Nothing in `content/`, `src/i18n/pages/`, or the edition tooling needs to
   change.

Before that is safe, the published site has to fit the 1 GB ceiling; that is a
payload-reduction project of its own, not a deploy tweak. `docs/build-size-and-deployment.md`
and `docs/build-size-reductions.md` record the earlier measurements.
