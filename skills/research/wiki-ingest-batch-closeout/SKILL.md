---
name: wiki-ingest-batch-closeout
description: "Use when closing out a wiki ingest batch of 10+ papers."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, ingest, concept-screen, weaves, records, gates]
    related_skills: [paper-batch-ingestion, wiki-page-prose-gates, wiki-concept-narrative, wiki-batch-ingestion-qa, offline-edition-locale-rebuild]
---

# Closing out a multi-paper ingest batch

Drafting the article pages is the cheap half. What fails on a large batch is the screen, the weave
application, and the record that proves both — each fails in a way the per-page checks do not catch.
Sibling skills carry the drafting rules (`paper-batch-ingestion`), the prose-gate forms
(`wiki-page-prose-gates`) and the narrative bar (`wiki-concept-narrative`); this one is the closeout
mechanics for roughly ten or more sources at once.

## 1. Enumerate every candidate the gate counts, before screening

Three sources of candidates, not two:

- every typed facet field (`pedagogy`, `technology`, `methods`, `foundations`, `ethics`, `assessment`,
  `institutions`, `category`),
- every `discipline:` and `level:` label that resolves to a concept page,
- every inline wikilink in the body.

An enumeration built from facets and links alone leaves the discipline and level pages unscreened, and
`check-concept-screen.py` then fails with `N concept candidate(s) with no recorded decision` on nearly
every article. Before accepting those three sources, read the paper's setting for its discipline page
independently of frontmatter: a missing `discipline:` field makes the gate blind to the page, and the
screen must still decide it. Build the candidate map once, write it to JSON, and hand each worker its own slice;
workers must not re-derive it, or they miss exactly the pairs you missed.

## 2. Screen with decisions only, apply centrally

Parallel screening is safe; parallel weaving is not. Two papers that both move `rubrics` overwrite each
other's inserts and leave the record describing prose that is no longer there.

1. Screening workers return JSON, never edits:
   `{article: {concept: {decision, gap | evidence, weave: {section, placement, anchor, sentences}}}}`.
2. **Validate every kept sentence before applying.** Screening workers often omit the article
   wikilink entirely. For each `integrated` entry, assert `sentences` contains
   `[[<article-slug>|...]]`; if not, patch the JSON sentence to cite the article once. Use narrative
   form `Author (2026)` when the author is the grammatical subject and parenthetical form
   `Author et al., 2026` after the claim; never put `Author (2026)` inside parentheses (it renders
   as double parentheses), and do not repeat a narrative mention and a trailing parenthetical
   citation. Fix the JSON before `apply_screen.py` mutates the page; a post-apply repair costs a
   second concept pass and a twin sync.
3. One script groups proposals by CONCEPT page and applies them in a single pass per page, so a page
   two papers moved gets two bullets from one edit.
3. Validate before writing: each added sentence at most 55 words, no em or en dash, every figure
   present verbatim in the article's own `raw/papers/<slug>.md`, and the `section`/`anchor` values
   unique in the target file. Accept section headings with or without a leading `## `: workers return
   both forms, and some concept pages home the relevant prose in a `###` subsection.
4. Bump `updated` on every touched concept page; `check-concept-updated-bump.py` fails a narrative
   change that leaves the stamp alone, and the sidebar and RSS sort on it.

A target page must also NAME the article it absorbed. `check-concept-screen.py` rejects a recorded
integration with `claims integration into <concept>, but that page does not mention it`, so each woven
sentence carries `([[<article-slug>|Author, 2026]])`. Add the back-link in the same pass that inserts
the sentence; retrofitting it later is a second sweep over every woven page.

## 3. Record mechanics that break the gate silently

- **Write `reason:` as a YAML block scalar (`reason: >-`).** Unquoted prose containing
  `concept: was missing ...` parses as a nested mapping and corrupts the whole record file. Repair means
  finding the first `- article: <new slug>` line, cutting there, confirming the file parses, and
  appending again — so write it right the first time.
- **Wrap with `break_on_hyphens=False`.** `textwrap` splits `vibe-coding` as `vibe-` + `coding`, and the
  gate's substring match on the slug then reports a missing gap clause or a missing decision for a
  record that reads correctly.
- **Keep `no_change:` entries as plain slugs; put the evidence in `reason:`.** Every `no_change` carries a grep count from that page, and a dismissed `discipline:` or `level:` page needs it in the record as `<slug> ('<phrase>' N)`. Replacing the list item itself with the parenthesised string makes `check-concept-screen.py` report the slug as a missing decision. A worker's `'phrase' -> N hit(s)` has to be converted to that parenthesised form in the reason; the gate does not read the arrow shape, and the keyword has to be a short content phrase, not a section heading.
- Regenerate the batch's records from the merged JSON rather than patching entries by hand: the
  integrated and no_change lists must match the final decision set, and hand-patching drifts after the
  second revision.

## 4. Prose forms that fail a gate after the prose reads well

- Practice bullets end their label with a **period**: `- **Instructors.** ...`. The colon form fails
  `check-summary-plain-language.py` as `practice bullet uses a colon label`. Key Findings keep their
  colon; only the practice section uses the period.
- No statistical notation in the synthesis blockquote or in `## Key Findings`; the same gate reports
  `synthesis blockquote carries statistical notation`. Keep coefficients in the body.
- The first mention of every declared concept is linked, and the synthesis counts:
  `check-concept-first-mentions.py` fails `named in the synthesis as "feedback" (never linked)`.
- Currency ranges are escaped: `\$150-\$300`, never `$150-$300`, which `check-currency-escapes.py`
  reads as inline math. Keep the source's hyphen; an en dash substituted for looks breaks grounding.
- **`check-concept-prose.py` DUPLICATE SENTENCE is token overlap with any existing sentence on the page, not a literal copy.** A paraphrased method sentence that keeps the same locale, sample, and method words can still be 80% overlap against an unrelated existing sentence about a different study in the same country using the same method. Rewrite the added sentence around a different clause — drop the repeated country/method terms and the same numeric pair — then rerun; trimming a few words leaves the overlap above the threshold.
- **Copied batch helpers have an absolute `base = Path(...)` and are not isolated by their directory.** Running a copied `select_top10.py`, `fetch_meta.py`, or `prepare10.py` from a sibling scratch folder still reads and writes the old `ingest_10` manifest, and can overwrite the active wave's `selected.json` and `batch_meta.json`. Change `base` before the first invocation or check with `grep -n 'ingest_'` that no helper points at another wave.
- A `declared_unlinked_audit.py` lexical hit that is part of a proper name, dataset name, or product name
  (`Open University Learning Analytics Dataset`, `Magic School AI`) is not a concept mention; leave the
  name intact. Likewise leave a bold practice-bullet audience label plain and link a natural noun later
  in the sentence if the concept still needs a link.

## 5. Gate order and the loop it hides

```bash
cd <WIKI>
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/check-concept-screen.py --changed
python3 tooling/scripts/check-concept-prose.py --changed
python3 tooling/scripts/check-concept-updated-bump.py --changed
python3 tooling/scripts/check-us-english.py <every article> <every woven concept page> <every revised FAQ>
python3 tooling/scripts/verify-number-grounding.py --changed
python3 tooling/scripts/run-gates.py --changed
```

Fixing one reported defect exposes the next on the same file: these checks stop at the first problem
per page, so re-run the same command after each fix rather than assuming a new failure is a new page.
Expect several rounds after a batch of this size, not one.
- `validate-facets.py` is authoritative for placement: grep `concepts.registry.yaml` and move the slug to the section that lists it (`ai-use-disclosure` is ethics, not assessment). `teacher-education` is not a `discipline:` enum value; declare the subject discipline separately (for an EFL teacher study, `language learning` plus `professions education`).

## 6. What the commit and the report owe the user

- One commit for the batch, with the model that did the work in the `AI-Model:` trailer and `--role
  drafting` (or `revision` when the pass rewrote existing pages).
- Report the screen arithmetic: candidate pairs, integrations, acceptance rate. A batch that integrates
  most of its candidates is padding, and the rate is the evidence that it did not.
- Report the FAQ count. One or two edited FAQs per batch is normal; four candidates yielding one edit is
  normal too.
- Name the locale work the batch created: every woven concept page and revised FAQ is now stale in every
  locale that translates it. Give the number (`check-translation-staleness.py --list | grep -c`) so it
  arrives as queued work rather than as a surprise.
- Say plainly which inputs you did not ingest and why (a duplicate, a Tier 3 paper, a report whose genre
  needed its own pass). Silence about an input the user counted reads as a drop.
