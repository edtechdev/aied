---
name: translated-twin-repair
description: "Use when a translated page fails parity by one defect."
category: research
---

# Repairing a Translated Twin That Fails Parity

Use when `check-translation-parity.py` fails a page but the translation is otherwise current: the wiki has
a whole translated page whose prose is fine and whose shape is one edit short. Redrafting such a page
trades a good translation for a fresh one that can lose links the old one had right. Find the defect.

Sibling skills: `locale-parity-audit` (how the gate works and how to build the work list),
`stale-translation-triage` (scoping a sweep), `new-page-translation` (pages that do not exist yet).

## Procedure

1. **Read the gate's own lines, not a summary of them.** `check-translation-parity.py --page <slug> --locales
   <loc>` reports three independent things: `wikilink target multiset differs` with `missing=`/`extra=`,
   `paragraphs per section` as per-section pairs, and heading levels/counts. Whichever line differs tells you
   which repair this is — links, structure, or headings — and the three have different fixes.
2. **Key every block by its signature.** Split both bodies on blank lines and key each block by
   `(sorted link targets, sorted digits)`. The English block with no counterpart names the section and the
   sentence; that is the block to edit.
3. **Match the shape to the cause** (the common ones, in the order they occur):
   - a block starting mid-sentence and ending in `**` lost its `- **` opener and merged into the paragraph
     above — restore the marker and the opening bold;
   - a bullet carrying a second bold lead-in mid-line is two bullets on one line — split at the second lead-in;
   - a target present in the prose but not as a link was flattened to plain text — rewrap the words the
     English page links;
   - a section one block short lost a paragraph — translate that paragraph and insert it at the English
     index, not at the end;
   - a heading level differs by one — mirror English's level by index, never blanket-promote.
4. **Re-run the gate on the page.** Repeat until it reports `0 failing`. Whole-locale totals come from
   `--all --locales <loc>`; that is the number to report.

## Pitfalls

- **The repo's gate is the acceptance contract — never hold pages against a rubric you invented.** A hand-rolled
grader stricter than the gate (word ratios, per-block prose checks, your own "quality" score) keeps pages
"held" that the gate says are done, and the maintainer judges the gate's totals. Grade with the gate, ship
what it passes, and quote its numbers.
- **A twin can be right while its English page is wrong — never delete twin content to green a link multiset.**
  When the gate reports `extra={...}` targets on a twin whose bullets read as research findings, run
  `git log -S '<distinctive number>' -- content/en/<collection>/<slug>.md`. If the English page lost those
  bullets to an earlier automated replace (a `replace` op that swapped a multi-bullet block for one shorter
  bullet), the twin is the last surviving copy. Deleting its bullets to make the multiset match repeats the
  damage the redo exists to repair. Restore the bullets in English verbatim from the parent commit, bump the
  English `updated` (the updated-bump gate requires it once the narrative changes), and the twin then passes
  with every bullet it had; the other locales become honestly stale and pick the bullets up in their next
  delta pass instead of being reported as structurally broken.
- **Three failed redrafts of the same page is the signal to stop redrafting.** Asked to rebuild a section, a
model reproduces the same wrong shape on every attempt; the mechanical edit lands first try. Redrafting also
drops links and numbers the existing translation already had right.
- **A repair script must take frontmatter from the TRANSLATED file, never the English twin.** A splicer that
starts `head, en_body = body(english)` and writes `head + repaired` to the locale path replaces the
translation's frontmatter with English's — `translation_of`, `source_updated` and the `ai_assist` history
disappear, and the gate then reports `frontmatter missing translation_of` on a page whose prose is finally
correct. Read the target file's own frontmatter; rebuild the body only.
- **A bulk link inserter can land the link in the frontmatter, where the gate does not count it.** Wrapping the
first occurrence of a word hits `summary:`/`description:` as readily as body prose: the file then contains the
link, the gate still reports it `missing`, and the YAML carries wikilink syntax. Split the frontmatter off,
insert into the body only, and confirm with the gate rather than with `grep`.
- **Restore a page you broke rather than patching over it.** If a repair attempt turns one warning into a
failure, `git checkout -- <page>` back to the committed state and leave the page visibly wrong; a page with a
warning is honest, a page you half-fixed is worse and harder to notice.
- **Insert a translated block at its English index, not at the end of the section.** Appending satisfies the
  block count and leaves the argument out of order in a way no gate reports.
- **Read the `--all` summary line, not the printed FAIL count.** The tool prints at most 25 FAIL detail blocks
  and collapses the rest into `... and N more failing page(s)`. A `grep -c '^FAIL'` undercounts: a sweep that
  reported `32 failing` printed 25 blocks, and the 7 hidden pages (resource pages each one `rubrics` link short)
  survived an otherwise clean pass. Take the number from `Compared N page(s); X failing` and re-run until X is 0.
- **Mass stamping creates duplicate YAML keys that no gate catches.** A twin that gained `updated:` in one wave
  and was stamped again in the next ends up with two `updated:` lines; PyYAML keeps the last silently, so
  `yaml.safe_load` and every content gate pass, and the astro build dies with `Map keys must be unique`. After a
  stamp wave, scan every touched file for repeated top-level keys before building, not after the build fails.
