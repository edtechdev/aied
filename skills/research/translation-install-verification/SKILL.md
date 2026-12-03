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

- **Notice-line drift.** The disclaimer is a per-locale constant. Copy it from an installed page of that
  locale and diff character for character: a child writing `hindi pa nasuri` where the locale reads
  `hindi pa nasusuri` produces a semantically identical sentence that still fails, one re-install each.
- **Wrong-script leakage.** Scan each staged body for characters outside the locale's script. A hit is one
  of two opposite things: a quoted source term — grep the English page for the same characters first, since
  English pages legitimately quote `道性`, `修道`, `真人` — or leakage from a drafting pass in another
  language, such as a Russian `часто` inside a Persian sentence. Fix leakage by translating the sentence;
  deleting the token leaves a grammatical hole no gate checks.

## Pitfalls

- **A child returning `status=completed` having written nothing.** A dozen calls and a summary restating the
  task ("Now translating page 1") with no file on disk. Count staged slugs against the dispatched list per
  locale before installing: a wave total hides the gap, the template-locale count does not.
- **A child's "True" is its own re-implementation of the gate.** Read every rejection as a page-level fact —
  one page wrong, not the wave failed.
- **Do not chase a defensible wording choice through a whole family.** When a child uses a different but
  accurate term than the brief names, count installed usage first; if the brief's split is stricter than the
  corpus practises, the corpus is the authority and the pages stand.
