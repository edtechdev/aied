---
name: delegated-draft-normalization
description: "Use when normalizing subagent-drafted pages before install."
category: research
---

# Normalizing delegated drafts before install

A child drafts body-only text and reports it clean. The defects that survive are the ones no brief
mentions: list spacing, mixed spelling conventions, citation style, and a citation that names the
source without linking it. Fix them in one normalization pass before the page enters the corpus, so the
first gate run is about content rather than formatting.

## Procedure

1. **Inventory before editing.** For each draft: word count, H2 headings, section order, banned
   statistics tokens, and the Citation line. Children vary; three of fourteen drafts carried a
   double-italic citation (`*Author ... *Venue*, 12, 340. doi*`) that renders as bold-italic mush.
   Also read the frontmatter the child wrote: drafts arrive with house-external keys (`authors:`,
   `venue:`, `published:`, `source_url:`) copied from the paper, and they are not schema fields —
   strip them at install rather than debugging the build against them. Then check the synthesis
   blockquote links every concept the frontmatter declares, at first mention, with a piped link when
   the display text differs (`[[generative-ai|generative model]]`); a child will name the concept in
   plain words and link it three paragraphs later, which `check-concept-first-mentions.py` rejects.
2. **Rewrite the Citation yourself from the brief's verbatim metadata.** Do not trust the child's
   rendering. One corpus form: `Authors (Year). *Title*. *Venue*, vol, pages. https://doi.org/...` with
   the title italicised and the DOI bare, never wrapped in a second pair of asterisks.
3. **Tighten numbered lists.** Children separate `1.` items with blank lines and `check_list_formatting.py`
   reads each blank as a list split. Collapse the blank only when the next line starts `\d+\. ` and the
   previous non-blank line is not a heading. A regex that only matches a single-line item misses every
   item long enough to wrap — at 1400-word drafts that is most of them. Walk the lines instead.
4. **Respell to US English in the body only.** Stop at the `## Citation` heading and never touch a
   `[[slug]]` target: a blanket `judgement -> judgment` pass renamed the slug inside
   `[[thai-ai-disciplinary-judgement-management-2027|Thai (2027)]]`, and the damage surfaced two gates
   later as "listed in Connected Articles with no narrative integration" because the label still read
   correctly. After the sweep, extract every `[[slug` from the changed pages and check the file exists.
5. **Convert notation to prose, not to different notation.** `p = .00015` becomes "the paper reports it
   as statistically significant"; `M = 4.49 -> 5.93` becomes "about 4.5 rising to about 5.9". Keep exact
   printed counts and percentages — a derived percentage (`285/475 = 60.0`) fails the number-grounding
   gate because the string is not in the source. Replace it with the printed share or drop the claim.
   Expect this to be the batch's largest defect, not a stray: one seven-draft batch had nineteen
   numbered findings across four drafts carrying `p`, `CI`, `β`, `ρ` or `F(`, because a brief that bans
   notation is not read as a ban on the analysis behind it. The plain-language gate names each offending
   item by number, so work item by item and **rewrite the claim, never delete the finding** — "the
   baseline-adjusted advantage was 5.35 points on the 60-point scale, with intervals that excluded zero"
   keeps the result where "(95% CI [4.125, 6.575], p < .001)" has to go.
6. **Check the practice bullets' label form.** `- **Instructors:** ...` fails; house form is
   `- **Instructors.** ...` with a full stop inside the bold.

## What to send back to the child next time

A brief that already forbids `p =`, `β`, `d =`, `r =` and requires the citation verbatim still produced
British spellings and blank-line lists in every draft. Say the two things the brief cannot assume:
US spelling throughout, and numbered findings written as a tight list with no blank lines between items.
