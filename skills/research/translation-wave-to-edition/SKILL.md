---
name: translation-wave-to-edition
description: "Use when a translation wave must ship a locale edition."
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, epub, pdf, release, locale]
    related_skills: [translation-sweep-campaign, offline-edition-locale-rebuild, derived-artifact-fidelity]
---

# From "bring a locale to parity" to a published edition

The hand-off points between the three jobs that make this request: measuring the gap, running the
translation wave, and building + releasing that locale's EPUB/PDF. Each job has its own skill; the
errors live in the seams.

## 1. Measure the gap per collection, and drop English-only collections

Count missing and stale twins per family (`articles`, `concepts`, `faqs`, `resources`, `newsletters`),
never one total. Then check whether the collection is translated at all: if **no** locale has a twin
for it, it is English-only by design and its 3,000 "missing" pages are not a backlog.

```bash
for l in content/*/; do printf '%s %s\n' "$l" "$(find "$l/articles" -name '*.md' 2>/dev/null | wc -l)"; done
```

Announcing a 3,000-page backfill for a collection that is intentionally untranslated wastes a
campaign; report the family totals and say which families are in scope for the edition.

Staleness is the twin's `source_updated` against the English `updated`; a page with no twin is
"missing", not "stale", and needs a full translation rather than a delta.

## 2. Batch the stale twins by the SIZE of their English delta

Score each twin by changed lines between the English blob at its `source_updated` and English now:

```bash
ref=$(git log -1 --format=%H --before="<source_updated>" -- content/en/concepts/<slug>.md)
git diff "$ref:content/en/concepts/<slug>.md" content/en/concepts/<slug>.md
```

Do not append a trailing `--` to that command: git reads the paths as revisions and the diff comes
back empty or `fatal: bad revision`, which silently makes every page look restamp-only.

Median deltas are tiny (a sentence or a link list) with a long tail; balance batches by added+removed
lines so one child does not get three rewrites while another gets ten restamps.

## 3. Fan out without shared mutable queues

Give every child its **own** slug list in its brief (or its own file). A shared `batches.json` with
"take index N" is not safe: a child that miscounts arrays duplicates another child's batch, and two
writers then race on the same staged paths with last-writer-wins. If it happens anyway, install the
staged tree once, run the parity gate over the locale, and fix the pages that disagree — do not try
to work out which child was right.

Children write complete files to a staging mirror, never into `content/<loc>`; the parent installs
with one copy and gates:

```bash
cp -r .artifacts/translation/<loc>-wave/staged/. content/<loc>/
python3 tooling/scripts/check-translation-parity.py --locales <loc> --changed
python3 tooling/scripts/check-translation-staleness.py     # global, must drop by the twins you fixed
python3 tooling/scripts/run-gates.py --changed
```

A residual paragraph-count failure is almost always English's glued paragraph: a sentence that
continues the previous block with no blank line must be appended inside that block, not started as
its own paragraph. Merge it in the twin; do not change the section's prose.

## 4. Build the locale's site before its edition

```bash
PATH=<node bin>:$PATH bash tooling/scripts/build-locales.sh <loc>   # keeps en + <loc>, full build
<PYTHON> tooling/build-epub.py --locale <loc> --output-dir .artifacts/offline/<loc>-<id>
```

The lean build is not a substitute: `build-site-lean.sh` clears `dist/` and in lean mode emits one
landing page per locale, so `build-epub.py --locale` then reads English chapter titles and falls back
to English chapters while still writing `aied.<loc>.epub`. Confirm `dist/<loc>/concepts/` exists
before building; if it does not, the edition will be mostly English.

For two or more locales, build the site with the sharded edition builder and let the fleet script
produce both formats:

```bash
PATH=$HOME/.hermes/tools/node-26.12.1-linux-x64/bin:$PATH \
  bash tooling/scripts/build-editions-sharded.sh --group 2 <loc> [<loc> ...]
bash tooling/scripts/build-editions-fleet.sh <loc> [<loc> ...]   # EPUB, PDF, then check-edition-links
```

`build-editions-sharded.sh` does not prepend the tools node itself (its siblings
`build-editions-dist.sh` and `build-editions-fleet.sh` do), so with the system node Astro aborts with
`Node.js v… is not supported by Astro` and writes nothing — put the node bin on PATH on the command
line. `--group` is locales per shard and English rides in every shard, so two locales with
`--group 2` is a single build of en+loc+loc. Read the builder's own `Merged: N page(s)` line as the
page count; the fleet script appends each locale's `broken internal targets: 0` line to
`.artifacts/logs/fleet.log`, which is the verification, not the build log tail.

## 5. Verify against the released copy, then publish

Download the current release assets and compare: page count and `/Lang`, nav-title superset from the
new EPUB, no duplicate titles. A title reported "missing" is usually a rename (an audience label
changed) or an old chapter that held only its heading — confirm before calling it a regression.

Newsletters and news pages are not in the editions at all, so a later edit to one does not make the
published files stale; check membership before rebuilding again.

Then publish with `publish-offline-editions.py --locales <loc> --formats epub,pdf --assets-dir …
--publish --refresh-metadata`, re-download and confirm the SHA-256 matches the staged files, run
`gen-offline-manifest.py`, and verify the catalog manifest gate.

## Pitfalls

- **A piped build reports the exit status of `tail`, not of the build.** `bash build-editions-sharded.sh …
  2>&1 | tail -30` returns 0 when the builder died at its first Node command, so a "completed normally"
  notification can mean nothing was built. Grep the log for the builder's `Merged:` line and for the Astro
  banner before trusting `dist/`; a stale `dist/` from an earlier build makes the failure invisible to the
  next step, which happily packages the old pages.
- **Remote writes are refused on turns started by a background delegation result.** `git push`,
  `gh api` deletes and release mutations need a turn where the user is present. Finish the commit,
  the catalog refresh and the manifest BEFORE ending the turn that also publishes, or the work lands
  locally and the push waits a turn; say plainly what is committed and what is not.
- **The logged PDF size is the pre-metadata size.** Compare `stat` sizes and SHA-256 of the downloaded
  asset, not the build log line.
- **Inline script execution and heredocs are refused on unattended turns.** Write helpers with
  `write_file` and run them by path when a turn was triggered by a background result.
- **A child's "verified" claim covers its own page set only.** Re-gate the whole installed locale once,
  after all children report, and treat staged-file mtimes as the record of who wrote last.
- **Non-concept collections need their own installer, built from the concept installer's checks.** The
  staged-translation installer is usually hardcoded to `content/<loc>/concepts`; FAQs and newsletters need
  the same acceptance before they land — notice line first in the body, `source_updated` equal to English
  `updated`, `translation_of` of the right collection, exactly one `ai_assist` translation entry, equal H2
  count, equal wikilink multiset — plus `created` preserved on overwrite and `contributors: [editor]`
  appended when absent. Straight copy is safe only after those checks pass; FAQ twins gate with
  `check-translation-parity.py --page <slug> --locales <loc>` and newsletters with
  `audit-newsletter-locales.py <issue> <loc>` (`1/1 clean`).
