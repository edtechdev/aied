---
name: concept-weave-screening
description: "Use when deciding which concept pages a source changes."
category: research
---

# Screening a source against concept pages

Use after a source's article page exists and before it is committed. The mechanics of ingestion live
in `paper-batch-ingestion` and `web-report-ingestion`; the gates live in `tooling/scripts`. This skill
carries the judgment those cannot encode: which of the candidate pages a source has actually earned a
place on, and what the record has to say to prove it.

## Procedure

1. **Build the candidate set from the gate, not from your reading.** Enumerate every typed facet the
   article declares (slugified onto concept slugs), its discipline/level labels, plus every inline
   wikilink. `check-concept-screen.py <slug>` names any candidate with no recorded decision, so run it
   once to see the real set before writing anything into the record. If a concept qualifies for a weave
   but is absent from the candidate list, add the inline wikilink to the article first, re-enumerate the
   candidates, and then put it in the weave config — the screen pipeline rejects a weave target that is
   not in the enumerated candidate set. Audience facet values are not screen candidates unless linked;
   the inline-link coverage audit checks them separately.
2. **Apply the one test to each candidate: could this page make its claim without this source?**
   If yes, `no_change`. A weave is earned when the source supplies a number where the page asserts a
   direction, an instrument where the page asserts a construct exists, a counter-case where the page
   generalises, or the variable the page was missing altogether.
3. **Weave the pages that pass**, in the page's own voice and section, not as an appendix. Keep
   sentences short enough for `check-concept-prose.py`, append the article slug to the
   `connected_articles:` facet and add the inline wikilink in the same edit, and stamp `updated`.
4. **Record both halves with evidence** (see Record shape below), then run the screen gate, the prose
   gate, the updated-bump gate and US English over every woven page, and rebuild the site before the
   commit.

## The significance bar

- **Budgets are tripwires, not quotas.** One empirical paper usually changes one to three concept
  pages; a multi-strand report with separate results per research question, task or medium changes
  four to six. Beyond that the screen is annotating the source, not recording what it changed.
- **Name the gap in the record.** Each integrated slug is followed by what the page was missing
  (`was missing the distinction between ...`). If that sentence cannot be written honestly, the weave
  does not belong. `check-concept-screen.py` fails an integration that does not state it.
- **A page that would only gain an example, an analogy or a name is a `no_change`.** A naming
  parallel across fields, an extra taxonomy in a field that counts its taxonomies, one more
  corroborating case beside better evidence already on the page: all fail.
- **Measure saturation before weaving, not after.** Count named-study citations per 1,000 characters
  (grep a `[[slug|Author (year)]]` pattern, divide by `len(body)/1000`). At or above roughly 1.0 the
  page is already a study catalogue: another paragraph is marginal by construction, because what the
  page lacks is synthesis rather than evidence. On such a page amend an existing paragraph or replace
  a weaker citation with the stronger one, and say so in the record — do not append a new block.
  Across eleven weaves measured in one session, pages that took a new paragraph at 0.45 to 0.99
  citations per 1k gained the most; those at 1.07 to 1.44 (trust-calibration, learning-design,
  secondary-education, cognitive-offloading) gained the least from one more study.
- **The weave's first sentence must state the new claim, never the agreement.** "A national review
  reaches the same conclusion from the other direction" is filler: it tells the reader the page was
  already right and delays what the source adds. Write the missing claim first ("Who gains is a
  separate question from how much"), then the evidence. This defect survives every gate, because the
  paragraph is novel in wording and redundant in purpose.
- **When one source earns several pages, check the weaves against each other.** A multi-strand paper
  can prompt a paragraph on every candidate that could carry it, and two will say the same thing: one
  disciplinary-acceptance finding landed on the model page, the differential-effects page and the
  design page at once. One page per distinct claim; the second and third get the finding only if
  their own argument needs it, and the record says what each page was missing rather than what the
  source contains.
- **Over-correction is the usual cause of padding.** A screen that has just been told it ignored a
  whole category (disciplines, levels, a pedagogy it never touches) starts wiring in everything
  nearby. The correction is to apply the same evidentiary standard to that category, not to lower it
  for everything else; most discipline and level pages still end in `no_change`, with a coverage
  count from that page as the evidence.
- **"Was missing" means a missing claim, not a missing citation.** A page that already carries the
  mechanism, boundary or class of evidence does not lack the source because it does not cite this
  particular study; never manufacture a gap sentence just to satisfy the record shape. Record
  `no_change` with coverage, and reject a delegated verdict whose only gap is that the page lacks
  this study. A batch of perspective or benchmark papers can legitimately yield zero weaves; if
  every article returns several pages, suspect the screening brief or the required-gap format rather
  than the corpus.

## Disciplines and levels are candidates, never settings

- When `discipline:` or `level:` names a concept page, that page is a candidate on the same standard
  as any process page. A domain finding and a process finding are different sentences on different
  pages, and a screen that writes only the process one has skipped the disciplines.
- A dismissal requires a coverage count from THAT page, written next to its slug
  (`teacher-education ('group formation' 0)`). The gate fails a discipline or level dismissal without
  one, because "it is only a setting" is a claim nobody checked.
- **A count is proof the page was read, not proof it covers the claim.** Count the keyword the source
  is about, not a generic one. `physics-education ('learning' 22)` clears the gate while hiding that
  the page never mentions the paper's actual subject, and a zero for the source's own construct
  (`language-learning ('LOTE' 0)`, `statistics-and-data-science-education ('conversational' 0)`) is a
  gap to weave, not a dismissal to defend.
- **Broad hub pages get the same read.** `benchmark`, `assessment`, and `learning-analytics` are long
  and look saturated, but every new benchmark or evaluation construct still has to be checked against
  the section it would touch. Search the page for the source's missing axis
  (`student-profile-contingent safety`, `rubric-structure shift`, `annotation-reference reliability`);
  a zero there is a gap to test for a weave, not a dismissal. One article keyword counted on every
  candidate is not page-specific evidence, and passing `check-concept-screen.py` does not make that
  screen real.
- **Discipline pages are field surveys indexed by theme, so a design or implementation paper rarely
  matches one.** What such a paper usually contributes is the field's implementation gap, or a
  construct the survey has not named yet. Read the page's section headings against the paper's central
  construct before writing `no_change`; a survey that covers tutoring and assessment can still have
  nothing on plumbing, oral assessment, or under-resourced languages.
- **Sweep, do not spot-check.** After a batch lands, run `check-concept-screen.py` over every article
  added in the window rather than `--changed`: the changed form sees only articles whose file moved,
  so screens written by a cron ingest are never gated and drift into unsupported dismissals.

## Two sources, one body of work

When related releases arrive together (a benchmark and an ablation on one of its strands), decide
before drafting which page each finding lands on. The duplication gate rejects the same claim written
into two weaves, so split the strands between the pages and cross-link the articles instead of
repeating the argument twice.

## Record shape

```
Woven into cs-education ('QWK' 0, 'graded programs' 0): was missing any graded-program result,
and the code strand supplies one.
```

```
higher-ed ('QWK' 2, 'validity' 3): its Connected Concepts already route to the pages that now
carry these claims.
```

`concept-screen.yaml` is append-only and gitignored, so it has no git recovery: copy it aside, extend
the parsed list, re-emit every entry and assert the count went up. Never rebuild it from a text split.
Listed integrations are dereferenced into page bodies, so a `## Connected Articles` line alone does not
satisfy the gate; the narrative must mention the article.

## What to report

- Per weave: the claim in one line. Per drop: that it was screened on evidence, not overlooked.
- That every woven page is now stale in each locale that translates it, so a locale refresh is queued
  work rather than a surprise.

## Auditing weaves already applied

When the maintainer challenges the volume of recent weaves, audit before defending: extract the day's
article-to-concept pairs from the ingest commits and compare each current concept page with its
pre-ingest revision (`git show <day-start-commit>:content/en/concepts/<slug>.md`). Judge each inserted
passage with the delete test and return keep or remove per pair.

- Remove only the new paragraph or bullet and the article's inline link, not pre-existing sentences
  that share a rewritten line; verify every removal string against `git show` before editing.
- A rejected pair also loses its `connected_articles:` slug, moves from `integrated` to `no_change` in
  `concept-screen.yaml` with page-side coverage evidence, and runs `facet_copy.py --replace` for the
  concept's locale twins. A page left with no kept weave can be restored to its pre-ingest file; a
  page that keeps one weave while losing another is still changed relative to HEAD, so bump its
  `updated:` and run `check-concept-updated-bump.py --changed` before the gate suite.
- Do not rescue a rejected weave by relocating the same claim to another concept page; if no page
  passes, the batch records zero integrations.

## Fanning a page list out to subagents

- **The authoritative page list is the registry, not memory.** Parse `concepts.registry.yaml`
  (`sections` -> `groups` -> `items`), keep the slugs that have a file on disk, and paste that list
  into the brief verbatim. A list typed from memory invents plausible slugs (`peer-instruction`,
  `flipped-classroom`, `multimedia-learning`, `flow`, `retrieval-practice`) and silently omits real
  ones (`icap-framework`, `help-seeking`, `pedagogical-patterns`, `student-experience`). A fan-out on
  a wrong list burns the agents on files that do not exist while the pages that needed the work are
  never assigned.
- **Run one existence check over the whole list before dispatching** and fix the list, not the briefs:
  `for s in $SLUGS; do [ -f content/en/concepts/$s.md ] || echo MISSING:$s; done`.
- **Pass the candidate set as a file, never as prose in the task.** A screen child needs the exact
  slugs the gate will check, and a list typed into the prompt gets invented by whoever writes it: a
  batch of thirteen screens once ran against made-up slugs (`higher-education`, `academic-writing`,
  `structural-equation-modeling`) while the real candidates (`higher-ed`, `writing-education`,
  `quantitative-research`) went undecided. Compute the set with one script — typed facet values plus
  inline wikilinks, intersected with the files on disk — write `{article, candidates, prior_pass}` to a
  JSON per article, and have the child read that path. Have the child write
  `screen_results/<article>.json` with `integrated` entries carrying `slug`, `gap`, `claim` and `where`,
  and `no_change` entries carrying `slug` and `reason`; the `claim` and `where` pair lets the parent draft
  the weave in the right section without rereading the paper. Then verify the returned file before
  applying it: `set(candidates) == set(integrated) | set(no_change)`.
- **Tell the agents the list is verified**, so a missing file is reported as a defect rather than
  quietly skipped, and ask each to report per page whether it wove or declined.
