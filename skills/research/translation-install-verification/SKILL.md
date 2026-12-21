---
name: translation-install-verification
description: "Use when installing delegated translations onto a locale."
version: 1.0.0
category: research
metadata:
  <AGENT_KEY>:
    tags: [translations, staging, validation, gates]
    related_skills: [locale-page-family-install, twin-currency-stamps, delegated-fanout-closeout]
---

# Verifying delegated translations at install time

Children draft translated pages into a staging tree and report them green. Their reports are claims; the
install gate is the result. This skill lists what the parent's validator actually checks, in the order it
finds failures, plus the two probes worth running yourself before install.

`locale-page-family-install` carries the family-by-family procedure and `twin-currency-stamps` carries the
`source_updated` rules for a shared page repaired mid-onboarding. Read them first; this file is the check
list they assume.

## Check these, in this order

1. **`translation_of`** carries the family — `faqs/<slug>`, `resources/<slug>`, `concepts/<slug>`.
2. **Frontmatter key order** equals the source's order, `reviewed_by` dropped, then
   `translation_of`/`source_updated`/`translation_note` appended. Same keys in a different sequence fails.
   Rebuild by loading the keys into a mapping and emitting in target order — iterating the source's key list
   and appending silently drops the provenance keys.
3. **List-valued fields byte-identical**: `audience`, `foundations`, `pedagogy`, `technology`,
   `resource_type`, `access`, every `connected_*`. A child translating `[parents and families]` into
   `[parents и families]` reads as an improvement and is a facet diff.
4. **`source_updated` equals the source's `updated`** byte-for-byte. After a mid-onboarding source repair
   this is the most common rejection: the staged body is right, the stamp is stale.
5. **Notice line** is body line 1, italic, equal to `translation_note` without asterisks.
6. **`##` count and wikilink slug multiset** against the source. If the brief ships a check script, run it
   yourself rather than trusting a child's copy of it.

## Two probes the gate does not run

- **Notice-line drift.** The page's `translation_note` is the authority for the notice; do not assume a
  locale-wide constant, because the same locale can carry legacy variants (for example a shorter
  `Traducción automática…` alongside the longer `Esta es una traducción automática…`). Diff the staged
  body line 1 character for character against the page's own `translation_note` without asterisks. When
  installing a full body, preserve the existing installed first line verbatim if it already matches that
  page's note; replacing it with a locale-wide standard prepends a second notice and leaves the original
  line in place.
- **Wrong-script leakage.** Scan each staged body for characters outside the locale's script. A hit is one
  of two opposite things: a quoted source term — grep the English page for the same characters first, since
  English pages legitimately quote `道性`, `修道`, `真人` — or leakage from a drafting pass in another
  language, such as a Russian `часто` inside a Persian sentence. Fix leakage by translating the sentence;
  deleting the token leaves a grammatical hole no gate checks.

## Pitfalls

- **The install run's own summary is a claim, like a child's.** A slug printed in an "installed" list can
  be absent from disk — a rejection counted into the total, or a page that a later re-install overwrote.
  One page appeared as installed in a wave summary and then resurfaced as a reject in three consecutive
  runs before a directory listing showed it had never landed. After every wave, diff the expected slug
  list against the directory listing (`search_files(target='files')` on `content/<loc>/<coll>/`) and
  require the counts to agree; do not read a locale total as coverage, because a total can be right while
  a slug is missing twice over.
- **`Compared 0 translated page(s); 0 failing` is not a pass.** Pointed at a slug that does not exist,
  the parity gate reports zero comparisons and exits 0, which reads like a clean page. Treat a zero-compare
  result for a page you named as "missing on disk", and confirm with a directory listing before
  investigating the body.
- **An installed page whose staged file still carries a reject keeps rejecting.** Re-installing from
  `staging/` re-reads the file, so a note-typo or title fix has to be applied to the STAGED copy as well
  as the installed one, or the next wave resurrects the same failure.
- **A child returning `status=completed` having written nothing.** A dozen calls and a summary restating the
  task ("Now translating page 1") with no file on disk. Count staged slugs against the dispatched list per
  locale before installing: a wave total hides the gap, the template-locale count does not.
- **A child's "True" is its own re-implementation of the gate.** Read every rejection as a page-level fact —
  one page wrong, not the wave failed.
- **An English-title rejection is a corpus question, not a translation gap.** When the installer refuses a
  title as untranslated, count how many installed pages in that locale already carry the English term
  (`grep -ric` the concept name across `content/<loc>/`). Where the term is established — an acronym, a
  product name, a word the locale's own pages use untranslated — record a title exemption with that count
  as the evidence; coining a word the corpus never uses invents vocabulary for readers and diverges from
  every page that links to it.
- **Do not chase a defensible wording choice through a whole family.** When a child uses a different but
  accurate term than the brief names, count installed usage first; if the brief's split is stricter than the
  corpus practises, the corpus is the authority and the pages stand.
