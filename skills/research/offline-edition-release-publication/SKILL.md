---
name: offline-edition-release-publication
description: "Use when publishing EPUB/PDF/llms assets and catalog."
category: research
version: 1.0.0
metadata:
  <AGENT_KEY>:
    tags: [epub, pdf, release-assets, offline, verification]
    related_skills: [wiki-epub-export, offline-edition-locale-rebuild, offline-edition-rebuild-verification]
---

# Rebuilding and publishing offline editions

Companion to the exporter skills, which carry the build machinery, chapter structure and TOC rules.
This file holds what verification and publication cost: the flags that look right and are not, and
the checks that catch an edition which builds cleanly and is still wrong.

## 1. Build from `dist/`, and never beside a site build

```bash
<PYTHON> tooling/build-epub.py --output-dir .artifacts/offline/<id>            # default edition
<PYTHON> tooling/build-epub.py --locale <loc> --output-dir .artifacts/offline/<loc>-<id>
```

Do NOT pass `--work-dir` for either form. It defaults to `dist/`, which is where `npm run build` leaves
the rendered pages the exporter reads. Pointing it at a fresh `.artifacts/.../work` directory aborts with
`no chapter body for src/pages/index.astro … Run the site build first`, because nothing is staged there —
the directory exists but holds no built pages. The correct sequence is: content edits → `npm run build`
(green, page count checked) → `build-epub.py` → `generate-llms-files.py [--locale]`.

**For an English-only release, build only English pages before the book:**
`PATH="$HOME/.hermes/tools/node-26.12.1-linux-x64/bin:$PATH" bash tooling/scripts/build-locales.sh`
keeps `content/en` plus locale landing pages, skips the search index (`SKIP_INDEX=1`), and finishes in
about 90 seconds. Direct `build-locales.sh` has no Node preamble, so prepend the Node 26 bin; otherwise
Astro refuses the system Node 22. Run `build-epub.py --output-dir .artifacts/offline/en-<id>` without
`--locale`, then `generate-llms-files.py --locale en`; publishing `--locales en` stages all nine
English catalog formats.

Run the exporter alone. `astro build` clears `dist/`, including the intermediate `aied-export.md` the
builder writes between EPUB and PDF, so a concurrent site build kills the PDF step after the EPUB has
already been replaced. Do not edit content while the exporter runs either: it reads the corpus at start.
**A page component is content too.** The home page is the book's first chapter, so a copy or layout edit
to it after `dist/` was built ships an edition whose chapter 1 is the previous home page — rebuild
`dist/` and then the editions after any page or component change, not only after a collection edit.

**`build-editions-sharded.sh` does not put the node toolchain on PATH.** Only `build-editions-dist.sh`
and `build-editions-fleet.sh` carry the `NODE_BIN` preamble, so the sharded builder inherits whatever
node the shell has and dies in seconds with `Node.js v22.x is not supported by Astro!` — the content
directories it moved into `.content-hold` are restored by its trap, so the tree is intact and the only
cost is the lost run. Invoke it as
`PATH="$HOME/.hermes/tools/node-26.12.1-linux-x64/bin:$PATH" bash tooling/scripts/build-editions-sharded.sh --group 2 <loc> <loc>`
and read `Merged: N page(s)` from its last line as the proof the shards joined.

## 2. Verify against the artifact being replaced

Download the previous release copy first (`gh release download <tag> -R <owner>/<repo> --pattern
aied.<loc>.epub --dir <tmp>`), then compare new against old:

- **PDF pages and extracted words must grow** when content was added. A page count that falls while the
  nav set looks intact means a chapter was dropped, not compacted. The exception is a heading
  removal: the exporter gives each section heading its own document, so deleting a block that carried
  an `h3` legitimately lowers the document count by one per heading — confirm that heading is gone
  from the nav and that no other title disappeared before calling it a loss.
- **Front matter language.** A translated edition can pass every gate and still open on an English
  notice page, because the front matter is chrome, not content. Read it before publishing:
  `unzip -p aied.<loc>.epub EPUB/text/title_page.xhtml | sed 's/<[^>]*>//g'` and
  `pdftotext -f 1 -l 2 aied.<loc>.pdf -`. The first words must be the locale's own (`Notis`, `Paunawa`),
  and the title, editor label, disclaimer and date must all be translated; an English title ending in
  `(<locale label>)` is the fallback `BOOK_TITLE`, not a translation. One missing key leaves one
  English phrase inside otherwise translated chrome, so also assert the ABSENCE of the English
  needles on that page — `Notice`, `Edited by`, `Contents`, `Cover`, the English month names —
  instead of only reading the first words. The date is the usual survivor, because `GENERATED_DATE`
  falls back to English months for any locale missing from `_LOCALIZED_MONTHS`; grep the notice body
  for `January|February|…|December` and require 0 hits.
- **Nav titles: superset.** Extract `nav.xhtml`, strip numbering (`re.sub(r'^\d+(\.\d+)*\.\s*', '', t)`),
  and compare the two sets. Anything removed is a lost chapter unless it is the same page under another
  language.
- **Nav entries longer than ~150 characters.** That is a paragraph promoted to a heading, not a heading.
  A lone `-` line sitting under a paragraph is a CommonMark setext underline; keep the dash above its
  list item and re-check. Parity and block-count gates do not see this, because a dash moved one line
  down changes no block, bullet or link count.
- **Titles in the wrong language.** Concurrent builds let one edition inherit another's text: an English
  edition once shipped 80 Spanish nav titles while its body stayed English, with every gate green. Count
  titles matching another locale's morphology (`ción`, `Aprendizaje`, `del `) or script; must be 0.
- **Run link checks with the repo interpreter and the PDF flag.** `check-edition-links.py <aied.epub> --locale <loc>` checks the EPUB; for a PDF pass `--pdf <aied.pdf>` and invoke `<PYTHON>` (the interpreter carrying `pikepdf`). Plain `python3` reports `pdf skipped: pikepdf is not installed`, and omitting `--pdf` makes the script treat the PDF as a ZIP and raise `BadZipFile`.
- **Duplicate nav titles** must stay 0, and `/Lang` must match the edition (`en-US`, `es`, `fr`, …) —
  read it with `pikepdf`, since `pdfinfo` does not print it.
- **Connected-section counts** come from the source corpus, not a remembered number, and are localized in
  translated editions (grepping English headings there returns 0 and is not a defect).

## 2b. A locale that has never shipped needs its chrome strings and a catalog entry first

Body parity does not make a book: the notice page, the title page, the running labels and the llms
preamble all come from the locale's entry in `src/i18n/locales.json`, and a locale that has only
`style` and `taxonomyHeadings` builds a book whose front matter is entirely English while its chapters
are translated and every gate is green. Before the first build of a locale, require these keys, copied
in shape from an existing translated locale (`es` is the fullest example):

- `offlineTitle` — the book's own title, also the EPUB/PDF metadata title and the cover's title lines
- `offlineDescription` — the machine-translation sentence the llms files and EPUB note print
- `offlineNotice` — 16 strings: `publicDomain`, `noticeLabel`, `coverLabel`, `tocLabel`, `editedBy`,
  `produced`, `generated`, `disclaimerLabel`, `disclaimerText`, `howMadeLabel`, `howMadeText`,
  `contains`, `sourceCode`, `foundIssue`, `latestEdition`, `coverAlt`
- `offlineResourceLabels` — `open`, `madeBy`, `sourceCode`, `type`, `access`, `license`, `linkChecked`
- `llmsNotice`, `llmsTruncated`

Every missing string silently falls back to the English literal via `_nt()`; nothing warns. Only the
default edition hard-codes English, so a translated edition with an empty notice dict looks exactly like
the default one.

**Month names too.** `GENERATED_DATE` is `%B %d, %Y` unless the locale is listed in `_LOCALIZED_MONTHS`,
so a new locale's notice page reads "Generated: December 14, 2026" in the middle of translated prose.
Add the twelve month names there and a template for the locale's date order (Spanish `14 de diciembre de
2026`, Malay `14 Disember 2026`, Tagalog `Disyembre 14, 2026`) rather than reusing another language's.

Then the catalog half: the catalog is the gate in both directions. `--locales` selects from catalogued entries only, and the
home page's language index derives every link from the generated manifest, so a locale with perfect
files and no entry cannot be published and shows no download link. Add entries before the first dry run.

- **Four formats per newly shipped locale** — `epub`, `pdf`, `llms`, `llmsConcepts`, with filenames
  `aied.<loc>.epub`, `aied.<loc>.pdf`, `llms.<loc>.txt`, `llms.<loc>-concepts.txt`. Only the default
  locale carries the nine-format set (chunked concepts, faqs, full).
- **Write real `bytes` and `sha256`**, or let `--refresh-metadata` overwrite them: `validate_catalog`
  rejects `bytes` of zero or a non-integer, and `parse_filename` must resolve each filename to the same
  locale/format pair the entry claims, so a placeholder row fails validation rather than the upload.
  `source_commit`, `built_at`, `build_id` and `provenance` record the build; leave `published_at`,
  `verified_at` and `asset_id` null — the publisher fills them on `--publish`.
- **Generate that locale's llms exports before staging** (`generate-llms-files.py --locale <loc>`): they
  read the corpus, not `dist/`, and they are two of the four assets.
- **After publishing**: `gen-offline-manifest.py`, then `check-offline-manifest.py` (must print the new
  entry count across the new locale count), and commit the catalog and `src/data/offlineArtifacts.ts`
  in one change. No page edit is needed for the language index — it orders locales that have an edition
  first and links their own files, which is why the catalog entry is the whole fix and a locale without
  files still shows no link instead of pointing at the English edition.
- **Prove the index on the live page once CI deploys**, not from the local build: fetch the home page and
  assert `data-offline-count` equals the number of locales with a catalog entry, that the new locale's row
  carries its own `aied.<loc>.pdf`, `aied.<loc>.epub` and `llms.<loc>-concepts.txt` links, and that no row
  with edition links appears after the first row without them — the section's whole signal is that order.
  Fetch the locale's own home page too; it should link the same three files rather than the English ones.

## 3. Publish in place, then verify the release itself

```bash
publish-offline-editions.py --locales <loc[,loc]> --assets-dir <staged> --dry-run --refresh-metadata
publish-offline-editions.py --locales <loc[,loc]> --assets-dir <staged> --publish --refresh-metadata
```

- **Publication is bounded by the catalog, not by what you built.** `tooling/offline-editions.json` decides
  which locales ship: a fleet can rebuild 43 editions while the catalog carries 25, and `--publish` uploads
  the catalogued ones and says nothing about the rest. Print the catalog's locale set and per-format counts
  before staging, and report the uncatalogued editions as local-only — "we rebuilt it" is not "it ships".
  The entry count is the sum of the per-format counts (a 25-locale catalog is 25 EPUB + 25 PDF + 25 llms +
  25 concepts plus the default locale's chunked extras), so a shortfall means one format never got staged.
- **Stage ONE flat directory whose filenames are exactly the catalog's `filename` values.** The publisher
  resolves `assets-dir / entry['filename']`, so per-locale build output (`.artifacts/offline/<loc>/aied.<loc>.epub`)
  cannot be used in place. Copy each asset in under its canonical name and assert
  `len(os.listdir(stage)) == len(catalog['editions'])` before the dry run; a missing llms file otherwise
  surfaces only partway through the upload.
- **Regenerate the llms exports for the same locales before staging.** They derive from `dist/` too, so a
  content change that predates the rebuild leaves them describing a corpus the books no longer carry, and
  `public/llms*.txt` are untracked, so regenerating costs no repo churn. In the dry run `checked` means the
  bytes already match the catalog and `refreshed metadata` means they changed — a wall of `checked` for
  exports you expected to move means you staged stale files.
- **The upload prints nothing while it runs.** Measure progress from the release, not the log: compare each
  asset's size from `gh api repos/<owner>/<repo>/releases/tags/<tag> --jq '.assets[] | "\(.name)\t\(.size)"'`
  against the staged file, and require the matching count to climb. A full catalog (~100 assets, ~0.6 GB)
  takes about half an hour; sizes unchanged over many minutes are a stall, not a slow link.
- **Translate before you rebuild, rebuild before you publish.** Publishing freezes the twins as they stand,
  so a locale whose translations are behind ships a book that contradicts the site. If a translation wave is
  still running, publish after it lands, or name the affected locales in the release notes.
- **Keep the canonical filenames**: `aied.epub`, `aied.pdf`, `aied.<loc>.epub`, `aied.<loc>.pdf`,
  `llms*.txt`. Replacing bytes under the same names is what keeps every existing link and reader URL
  working; never introduce a versioned or dated name for a refresh.
- **A republish for an already-catalogued locale REUSES its catalog row.** When the bytes change after a
  front-matter or copy fix (a rebuilt edition, a regenerated llms file), re-stage the files under the same
  canonical names and run the publisher with `--refresh-metadata`, which rewrites `bytes`/`sha256` on the
  existing entry. Do not re-run the catalog-append step: its duplicate guard rejects a second
  `(locale, format)` pair, and a hand-added second row leaves the manifest and the release disagreeing
  about which file is canonical. The dry run distinguishes the two cases per file — `checked` means the
  staged file already matches the catalog, `refreshed metadata` means it moved — so a mixed run is
  expected when only some formats were rebuilt.
- A rebuild request is not publication authorization. `--publish` needs an explicit ask.
- **Download every canonical asset back and compare SHA-256** against the staged copies. The publisher's
  `published and verified N asset(s)` line reports its own upload step, not the served file.
- **Prune leftovers.** The publisher promotes by renaming the old canonical to a run-scoped backup; list
  the release for `.backup-*` / `.staging-*` assets, confirm each has a live canonical twin, then delete
  by asset id (`gh api -X DELETE repos/<owner>/<repo>/releases/assets/<id>`). A successful publish can
  still leave `offline-editions.json.backup-*` behind, so do not assume auto-pruning cleared the release;
  after deleting, re-list and require zero backup/staging names plus every canonical present.
- **`gh release view --json assets` gives NODE ids (`RA_kw…`), and the DELETE endpoint 404s on them.**
  `databaseId` is `null` for release assets, so the only id `gh` shows you is not the id the API wants.
  Read the numeric ids from the release instead: `gh api repos/<owner>/<repo>/releases/tags/<tag>
  --jq '.assets[] | "\(.id)\t\(.name)"'`. A 404 on every delete is this, not a permissions problem — and
  `--silent` hides the status, so pass `-i` and read the first line (`HTTP/2.0 204 No Content` is success).
  Re-list afterwards and require zero `backup|staging` names plus every canonical still present.
- **Regenerate the site manifest** (`gen-offline-manifest.py`) and commit catalog + manifest in the same
  reviewable change, or the site prints stale sizes and the manifest gate fails.

## 4. Reporting

Give sizes, SHA-256 prefixes, page counts, and the stable release URLs. Do not attach the binaries in
chat. If the edition was not published, say the site still serves the previous file rather than implying
it is live. EPUB/PDF are rebuild-on-demand: never fold them into a routine content commit or a translation
loop.

## Absorbed skills

These were separate skills; their full procedures are preserved here so the catalog stays one entry per job.

- `artifact-release-verification` — Use when publishing rebuilt binaries to a release or CDN; full procedure: `references/absorbed-artifact-release-verification.md`.
- `offline-release-catalog-sync` — Use when publishing rebuilt EPUB/PDF assets; sync catalog; full procedure: `references/absorbed-offline-release-catalog-sync.md`.
