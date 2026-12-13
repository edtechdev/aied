---
name: quantitative-summary-sweep
description: "Use when summaries carry coefficients, not findings."
category: research
version: 1.0.0
author: AI agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [writing, summaries, sweeps, delegation, gates]
    related_skills: [practitioner-summary-writing, gate-scope-and-evidence, delegated-batch-drafting, paper-batch-ingestion]
---

# Sweeping a corpus for summaries that read as results tables

Use when the findings layer of a page — `## Key Findings`, a synthesis blockquote, a digest item — is
carrying test statistics instead of statements, and the count runs to tens or hundreds of pages. Also
use when the maintainer says a summary is "too much number dumping": that is this class of work, and it
is a standing preference, not a one-off editorial note.

One page is `practitioner-summary-writing` territory. This skill is the corpus-scale version: how to
size the backlog honestly, run the rewrite in waves, and prove the sweep did not damage anything else.

## The bar, in full

- Each finding is 25–45 words and opens with who did what and what happened. The evidence follows in
  words.
- At most two figures per finding, and only figures that set scale: counts, percentages, means
  ("3.1 against 0.8"). No `p`, `d`, `r`, `z`, `U`, `F(`, `χ²`, `β`, `η²`, `SE`, `CI`, `R²`, `M =`, `SD =`.
- A claim that exists only as a coefficient is **translated, not deleted**: "a large effect", "no
  reliable difference", "roughly twice as many", "about half the variance". Deleting the sentence
  loses the finding; keeping the coefficient loses the reader.
- Exact statistics belong in the prose section that discusses that comparison, and in Limitations. They
  are not expunged from the page, only out of its headline layer.
- Findings that only report a manipulation check or a sample description are demoted to the design
  section. A five-item list containing two method paragraphs is not five findings.

## Size the backlog from the gate, not from the audit

- The section audit flags a page only when **most** of its findings carry coefficients (`>half`). The
  plain-language gate flags **any** item — but only the list forms its parser recognises.
- So the audit's count is a floor. A sweep sized from it ships green and leaves most of the class
  untouched: one corpus yielded 72 pages by the audit and 212 once the gate read numbered items.
- Read the gate's parsing line first (`grep -n 'startswith\|re.match' tooling/scripts/<gate>.py`),
  widen it to accept both `- ` bullets and `\d+\. ` items, then run `--all` and take that count.
- Commit the parser fix **after** the sweep. Widening the gate first turns CI red on every page the
  sweep has not reached, and the red build then hides real regressions for as long as the sweep runs.

## Wave mechanics

- Surgical sweeps suit 12 pages per child and 6 children per wave; a page needs one or two items
  rewritten, not a whole section.
- Write each child's slug list to a file (`/tmp/part_00`, one slug per line) and point the task at it.
  Twelve slugs inlined in a prompt crowd out the instruction; children sharing one giant list pick each
  other's pages.
- State explicitly: *most pages have one or two bad items; rewrite those and leave every other item
  byte-identical.* Without that sentence children restyle clean items and the diff becomes unreviewable.
- Keep the brief as one scratch file the children read, so a correction lands once rather than in
  already-dispatched prompts.
- Children edit in place only when their file sets are disjoint; otherwise have them stage drafts and
  install centrally (see `delegated-batch-drafting`).

## A sweep re-exposes old gate debt on every page it touches

`run-gates.py --changed` judges the pages in the diff, so pre-existing defects on those
pages fail the run and block the commit: unescaped `$` amounts rendering as inline math,
an article `created` date later than the commit that added it, a concept page listing the
article in `connected_articles` without a narrative wikilink, and a concept whose prose
changed without its `updated` bump. None are caused by the sweep. Budget one repair pass
for them, and say in the commit message that they are incidental so the sweep is not read
as having damaged those pages.

Watch for phrasing that collides with the notation regex: "at ranks r = 1, 4, 8 and 16"
is prose but matches `r = 1`, and the gate cannot tell. Reword rather than weaken the gate.

## Verify with a section diff, never a self-report

`scripts/verify_section_sweep.py` takes a slug file, a section name and a forbidden regex, and checks
per page: the item count, a contiguous list, no forbidden notation, and **no change anywhere outside
the section** compared with HEAD.

```bash
python3 scripts/verify_section_sweep.py --slugs-file /tmp/waveA.txt \
    --section 'Key Findings' --forbid '(β|η²|R²|\bp\s*[<=]|\bd\s*=\s*|\bSE\s*=|\bz\s*=|\bCI\b|χ²)'
```

Three things it catches that the page gates do not: a child that restyled a clean item, a child that
merged two findings and shifted every index, and a list split by a blank line (which renders as several
one-item lists).

After the wave, run the ordinary gates on the swept pages: the section audit, the plain-language gate,
number grounding, US English and currency escapes. New prose fails US English and currency escapes more
often than anything else — the sweep writes new sentences, so run both on the swept set.

## Grounding after a translation

Rounding is the usual failure: "about 2.6" for a printed 2.56, or "a third" for a printed 32.8%, and the
grounding gate rejects the derived figure. Print the source's number or drop the figure. The rule is
printed, not computed — a mean of two printed means is still invented.

## When a page has fewer findings than the contract wants

A paper with four headline results gets four findings. Do not pad to reach five; the section audit
passes a shorter list, and an invented finding is worse than a short one. Say so in the commit message
so the next reviewer does not read it as an oversight.

## Sources must be whole before any number means anything

A sweep re-derives every figure from `raw/`, so a corrupt or truncated source silently poisons it: the
grounding gate reports a binary or head+tail capture as clean because those bytes contain every digit
sequence it searches for. Audit the source store before trusting a page's numbers; the signals, the
repair recipes per publisher, and the header fields to record are in `references/source-integrity.md`.
