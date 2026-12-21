---
name: offline-edition-locale-rebuild
description: "Use when rebuilding one locale's EPUB/PDF files."
category: research
metadata:
  <AGENT_KEY>:
    tags: [epub, pdf, localization, release-assets, offline]
    related_skills: [wiki-epub-export, content-page-locale-refresh, offline-book-localization]
---

# Rebuilding ONE locale's offline edition

When the user says "rebuild the <language> files" after a translation wave, the unit of work is that
locale's four catalog entries — `epub`, `pdf`, `llms`, `llmsConcepts` — not the whole release. The
full-release rebuild and the notice-page/TOC/CSS machinery live in `wiki-epub-export`; this skill is
the single-locale path and its failure modes.

## Procedure

0. **Build the locale's pages first.** Run `bash tooling/scripts/build-locales.sh <loc>` (keeps `en` plus the named locale) and confirm `dist/<loc>/faqs/<a-new-slug>/index.html` exists. `build-site-lean.sh` deliberately holds every non-default locale source out of the build, so its `dist/` has no `dist/<loc>/` pages and the edition build cannot run from it.

1. **Build the edition and the llms dump for that locale only.**

   ```bash
   <PYTHON> tooling/build-epub.py \
     --locale <loc> --output-dir .artifacts/offline/<loc>-<build-id>
   <PYTHON> tooling/scripts/generate-llms-files.py --locale <loc>
   ```

   Never `--all-buildable`: it regenerates every locale and spends an hour on files nobody asked for.

2. **Leave `--work-dir` at its default.** The translated edition reads its chapter titles from BUILT
   pages at `<work-dir>/<locale>/index.html` and `<work-dir>/<locale>/ai/index.html`, so pointing
   `--work-dir` at the fresh artifacts folder aborts at once with
   `build-epub: no built <loc> pages under …/work/<loc>/. Run the site build first`. `--work-dir` is
   for builds that stage `dist/` elsewhere; a release build needs only `--output-dir`. The build needs
   a completed site build in `dist/` and must not run beside one (`astro build` clears `dist/` and
   deletes the intermediate export between the EPUB and PDF steps).

3. **Verify `/Lang` under the configured interpreter.** `pikepdf` lives in the interpreter named by
   `agent.python` in `wiki.config.yaml`; a bare `python3` from the agent venv raises
   `ModuleNotFoundError: pikepdf`, which silently turns the check into a skipped step. Expect the locale code (`de`, `ja`, …) and a plausible page count.

4. **Stage the four files and filter the publisher to that locale.** `publish-offline-editions.py`
   validates every catalog entry it is pointed at, so a bare `--dry-run` dies on the first asset that is
   not on disk (`missing regular asset: …/public/aied.epub`) when only one locale was rebuilt. Copy the
   four files into one directory and run:

   ```bash
   publish-offline-editions.py --locales <loc> \
     --formats epub,pdf,llms,llmsConcepts \
     --assets-dir <staged> --dry-run --refresh-metadata
   ```

   It must print `4 asset(s) ready` and `No release, asset, catalog, or tracked file was changed`.
   Publication itself needs an explicit request; a rebuild request alone is not authorization.

   To prepare two locales in one publication run, pass `--locales zh,zh-hant` as one comma-separated
   argument; `--locales zh zh-hant` exits with `unrecognized arguments: zh-hant`. The publisher
   refreshes sizes, hashes, asset ids and timestamps but does not replace an existing `source_commit`
   in the catalog; after publishing, set it to the content commit the build used or the catalog keeps
   recording the earlier wave's commit.

5. **Prove nothing was lost by diffing against the artifact being REPLACED, never by reading the new
   one.** Download the previous release copy first:

   ```bash
   gh release download <tag> -R <owner>/<repo> --pattern 'aied.<loc>.epub' --dir <tmp>
   gh release download <tag> -R <owner>/<repo> --pattern 'aied.<loc>.pdf' --dir <tmp>
   ```

   `gh` outside a repo checkout fails with `GIT_DISCOVERY_ACROSS_FILESYSTEM` unless `-R` names the repo.
   Then compare: PDF page count and extracted word count (both must grow with the content), nav entry
   titles from the new EPUB must be a SUPERSET of the old nav titles, and duplicate nav titles and
   malformed XHTML must both be 0. A file that grows while dropping a chapter title is exactly the
   failure a size check alone misses. An exception: a FAQ rewrite can renumber and retitle question
   entries, so missing old titles are not lost chapters when every missing title is a numbered FAQ
   question whose wording changed; check the samples before calling the edition incomplete.

   Run `tooling/scripts/check-edition-links.py` separately for each format:
   `check-edition-links.py --locale <loc> <edition.epub>` for EPUB and
   `check-edition-links.py --locale <loc> --pdf <edition.pdf>` for PDF. Passing the EPUB and PDF as
   two positional arguments opens the PDF as a ZIP and dies with `BadZipFile: File is not a zip file`;
   each format must report `0` broken internal targets.

   Read the notice page's date as well as its language: a locale absent from `_LOCALIZED_MONTHS` in
   `tooling/build-epub.py` falls back to the English month name even when the rest of the notice is
   translated. Add the month names and date-order template for the locale before rebuilding, and
   require 0 English month names in the EPUB and PDF notice page.

6. **Reconcile the export's section counts against the source corpus**, not a remembered number:
   the Connected Articles heading appears once per concept page, the Connected Concepts heading once per
   concept PLUS once per resource page. In a translated edition those headings are localized, so
   grepping the English strings returns 0 and is not a defect.

## Pitfalls

- **Never commit the binaries.** Release builds go to `.artifacts/offline/<id>/`; `public/` holds only
  the llms staging files the publisher reads. The manifest/catalog is updated by the publisher, not by
  hand, and the site keeps serving the previous files until publication — say so in the report instead
  of implying the rebuild is live.
- **A rebuild does not refresh the site manifest by itself.** If the edition is published, run
  `gen-offline-manifest.py` in the same reviewable change or the site prints stale sizes and the
  offline-manifest gate fails.
- **Check the artifact's own text, not the build log.** The logged PDF size is the pre-`pikepdf` size
  and is larger than the file on disk; compare `stat` sizes and extracted text instead.
- **Do not attach the EPUB/PDF in chat.** Confirm in text with the sizes, hashes and release URLs.
- **Same-page anchors are localized too.** A translation brief that says "keep link URLs unchanged" applies to external URLs and page slugs, not to `#heading` anchors: translating a heading changes its slug, so the copied English anchor survives as a broken internal target in the EPUB even when the parity gate reports 0 failing. Rewrite the anchor to the localized heading slug, rebuild the locale pages, and re-run `check-edition-links.py`; the parity gate does not inspect anchors.
- **Delete the publisher's backup asset after a successful publish.** `publish-offline-editions.py --publish` leaves an `offline-editions.json.backup-<run_id>` asset on the release. List the release assets, delete that backup asset with `gh api -X DELETE repos/<owner>/<repo>/releases/assets/<id>`, then re-download the published files and compare their sizes/SHA-256 against the staged files. A clean release has no backup or staging assets left.
- **A 404 on a localized deep route after push is expected, not a failed deploy.** CI runs `build-site-lean.sh`, which deliberately omits localized inner pages (`dist/<loc>/index.html` exists, but `dist/<loc>/concepts` and `dist/<loc>/faqs` do not). Verify the live `/aied/<loc>/` landing page and the release asset downloads; do not check live `/aied/<loc>/faq/` URLs as evidence that localized content deployed.
- **When the turn resumes from a background delegation result, approval-gated actions are refused.** `rm -rf`, `gh api -X DELETE` for a release backup asset, and `git push` can be blocked even though the user authorized the release earlier. Use a fresh unique output/staging directory instead of deleting an existing one, finish local verification and commits, and report the push and backup-asset cleanup as waiting for the user's approval; do not retry the same action by another path.
