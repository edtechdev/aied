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
    related_skills: [bulk-translation-execution, translation-batch-fanout, translated-twin-repair, offline-edition-locale-rebuild, gate-rule-adjudication]
---

# Closing out a locale translation wave

Use after a bulk fan-out has produced the pages: the locale has all its twins but the parity gate is not
clean, or the locale needs its first offline edition. The execution layer is `bulk-translation-execution`;
per-page repair is `translated-twin-repair`; the edition build is `offline-edition-locale-rebuild`. This
skill is the closeout order and the defects that survive a green-looking wave.

## Procedure

1. **Measure from the filesystem, by collection.** Count translated vs English pages per collection and
   run `check-translation-parity.py --all --locales <loc>`. Report the `Compared N; X failing` line, not a
   `grep -c '^FAIL'` (the printer caps detail blocks). A full locale is not "all files exist"; it is
   `0 failing`.
2. **Classify every failing page before editing.** For each, read the gate's own lines:
   - `facet <key> differs` only → deterministic sync; no retranslation.
   - `wikilink target multiset differs` → link repair.
   - `paragraphs per section` off by several → stale twin; retranslate wholesale.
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
   the locale brief; keep the model and `ai_assist` entry the brief specifies.
6. **Clear warnings, not only failures.** Missing links often print as `WARN` on stale twins; a locale is
   complete at `0 failing, 0 warning(s)`. Repair warnings with step 4, then re-run `--all`.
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
