---
name: locale-translation-closeout
description: "Use when closing out a locale translation wave."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [translation, parity, repair, offline-editions]
    related_skills: [translation-batch-fanout, translation-batch-fanout, translated-twin-repair, offline-edition-locale-rebuild, gate-rule-adjudication]
---

# Closing out a locale translation wave

Use after a bulk fan-out has produced the pages: the locale has all its twins but the parity gate is not
clean, or the locale needs its first offline edition. The execution layer is `translation-batch-fanout`;
per-page repair is `translated-twin-repair`; the edition build is `offline-edition-locale-rebuild`. This
skill is the closeout order and the defects that survive a green-looking wave.

## Procedure

1. **Measure from the filesystem, by collection.** Count translated vs English pages per collection and
   run `check-translation-parity.py --all --locales <loc>`. Report the `Compared N; X failing` line, not a
   `grep -c '^FAIL'` (the printer caps detail blocks). A full locale is not "all files exist"; it is
   `0 failing`. **Do not diagnose from `--limit 1`**: it can print one `FAIL` block while the summary says
   `2 failing`, hiding the second slug; raise or remove the limit, or enumerate every slug and warning with
   `list_warnings.py <locale> <collections...>` from `translation-currency-audit` before classifying.
2. **Classify every failing page before editing.** For each, read the gate's own lines:
   - `facet <key> differs` only → deterministic sync; no retranslation.
   - `wikilink target multiset differs` → link repair.
   - `paragraphs per section` off by one or two with matching links and headings → shape repair, not
     retranslation: split a merged paragraph where English has a blank line, join two where English has one,
     convert a six-bullet list to paragraphs (or the reverse) to match English, or move a whole section into
     English order. Reserve wholesale retranslation for pages several blocks short.
   - heading count off with a trailing bibliography → check the gate's citation allowlist before touching
     the page.
3. **Sync facets byte-for-byte from English.** Copy the whole English frontmatter line for every copied
   key (`connected_*`, `foundations`, `pedagogy`, `technology`, `assessment`, `ethics`, `audience`, `level`,
   `discipline`, `methods`, `institutions`, `resource_type`, `access`, `license`, `url`, `last_verified`,
   `type`, `confidence`). Never translate or reorder these. Write the block preserving both delimiter
   newlines (see pitfalls). Re-run the gate before moving on.
4. **Repair missing links at the corresponding sentence.** For each missing `[[target]]`, find the English
   sentence that carries it and wrap the matching translated term in the translated sentence. Appending
   the link elsewhere, or wrapping the first occurrence anywhere, passes the count and corrupts the prose
   or the frontmatter.
5. **Retranslate a twin that is several blocks short.** When English gained sections after the twin was
   written, one child per page overwriting the file is cheaper and more reliable than N block patches. Use
   the locale brief; keep the model and `ai_assist` entry the brief specifies. Install only the body from
   the staged page and preserve the existing page's first italic notice line verbatim: some legacy pages
   use a shorter notice than the locale's standard string, and prepending the canonical line duplicates it
   or contradicts `translation_note`.
6. **Clear warnings, not only failures.** Missing links often print as `WARN` on stale twins; a locale is
   complete at `0 failing, 0 warning(s)`. Repair warnings with step 4, then re-run `--all`. When English
   gained a whole new paragraph or bullet after the twin was translated, the twin shows both a missing
   wikilink target and a one-paragraph count gap in that section: add the translated block after the
   matching translated anchor, not just a wrapped link. Wrapping an existing term clears the link count
   but leaves the paragraph warning, and a localized concept page only reaches `0 warning(s)` when both
   are repaired. Once every page is at `0 failing, 0 warning(s)`, stamp modified twins in one pass: set
   `updated` to the current timestamp and `source_updated` to the English page's `updated`. Stamp only
   after the body is clean; stamping earlier converts a real shape gap into stale-looking metadata.
6b. **Install missing pages from staged bodies.** When a locale lacks a whole page, translate the body to
   a staging path (notice line first, no frontmatter), then build its frontmatter from the English page:
   localized `title`, `created`/`updated`, `type`, `confidence`, `translation_of`, `translation_note`,
   `contributors`, current `ai_assist`, the copied facet lines, and `source_updated` set to English
   `updated`. For a newsletter, keep `created` equal to English `created` and `updated` current so
   `audit-newsletter-locales.py` accepts it. Verify with
   `check-translation-parity.py --page <slug> --locales <loc>` and
   `audit-newsletter-locales.py <issue-date> <locales>`.
7. **Fix the gate, not the label, when the gate rejects a correct localized heading.** If the brief's
   `Referințe` fails as an extra H2 while a worse-but-allowlisted `Citare` passes, add the locale label to
   the citation-heading regex in `check-translation-parity.py` and `check-translated-headings.py`, then
   keep the correct heading everywhere.
8. **Add the offline block before building.** `src/i18n/locales.json` needs `offlineTitle`,
   `offlineDescription`, `llmsNotice`, `offlineNotice`, `offlineResourceLabels`, `llmsTruncated`. Copy the
   `es` block, translate values, and assert every `{placeholder}` and HTML tag token matches `es`.
9. **Build in order:** `npm run build:ci` → `build-epub.py --locale <loc> --output-dir
   .artifacts/offline/<loc>-<id>` → `generate-llms-files.py --locale <loc>`. Verify EPUB `/Lang`, PDF page
   count, and that the new EPUB nav titles are a superset of the previous edition's.

## Pitfalls

- **A child's `0 failing` is a self-report.** Re-run the gate on every slug in the parent; a child can
  finish its own page and leave it short of the current English source.
- **A warning is a parity gap.** `--strict` does not necessarily promote warnings; quote `0 failing, 0
  warning(s)` as the completion bar.
- **A facet_copy call is global to all twins.** `facet_copy.py <slug> <line> --replace` rewrites every locale twin, not just the locale being repaired. When the wave is scoped to one locale, inspect `git status` for other-locale concept files and `git checkout --` the ones outside scope before committing; keep them only if you intend a cross-locale facet sync.
- **Escape currency signs in translated prose.** `check-currency-escapes.py .` treats an unescaped `$`
  before a digit as math and fails the gate; write `\$` (for example `\$3.8`) in Japanese/Korean body text.
- **A line-wise frontmatter sync must preserve the newlines around `---`.** Joining rewritten lines and
  appending `'---' + body` glues the closing delimiter to the last value, and every page then fails with
  `frontmatter block missing`. Write `'---\n' + '\n'.join(lines) + '\n---' + body` and assert two
  delimiter lines before re-running the gate.
- **Do not restamp `source_updated` to silence a warning.** Stamp only after the body is at parity; a
  fresh stamp over a stale body hides the defect from the next audit.
- **Never retitle a page to a worse-but-accepted label to satisfy an allowlist.** Fix the allowlist in
  both parity scripts; the corpus convention outranks the checker.
- **The edition reads built routes.** After content changes, build the site before `build-epub`; running
  the two builds together lets `astro build` clear `dist/` between the EPUB and PDF steps.
- **Counts in reports come from the filesystem.** Dispatch status, ledger rows and child summaries all
  drift; `ls content/<loc>/<collection>/*.md | wc -l` and the gate's `Compared` line are the only counts
  to quote.
