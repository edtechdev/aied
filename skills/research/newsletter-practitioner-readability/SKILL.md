---
name: newsletter-practitioner-readability
description: "Use when newsletter summaries read abstract or number-heavy."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [newsletter, editing, readability, practitioners]
    related_skills: [newsletter-editorial-humanizer, newsletter-highlight-selection, newsletter-editorial-quality]
---

# Newsletter practitioner readability

Use for the final editorial pass on an issue written for educational practitioners. Apply it after the
structure and facts are settled, alongside the humanizer and highlight-selection passes. The audience is
a teacher, developer, researcher or administrator deciding what to do next, not a reader who wants the
study's parameter table.

## Every summary, not just the leads

**Write the section items in this shape, and count numerals when you finish.** Each item is
`### [The takeaway, as an instruction or a claim](article)`, then a paragraph on what the work did and found
in plain words, then a short paragraph that starts with the action or the question the reader should carry
into the week, then `See related: [FAQ](...)`. An item that opens by stating the sample size is written for
a different reader even if the number is small, because the reader learns the setting before the point.

Measured ceiling: strip link targets, table cells and frontmatter, count numerals in the prose of the
highlights and the four audience sections, and expect zero to two for the whole issue. Anything above that
is a parameter table with paragraphs around it, whatever the prose sounds like.


- Run the number test on every item in the issue: main highlights, instructor, developer, researcher and
  administrator sections, plus FAQ, concept and resource announcements.
- Keep a number only when the number itself changes the decision. `Under ten minutes a week` explains an
  implementation failure; `roughly one attempt in five` explains a leakage result. A sample size, standard
  error, effect size or percentage dump usually does not.
- Replace removed statistics with qualitative magnitude: `more accurately`, `no measurable advantage`,
  `a smaller gain`, `far fewer`. Preserve the direction and the null result.
- Keep factual nulls and non-significance. `No measurable advantage` and `the difference was not
  significant` are findings, not clutter.
- A review's study count may stay when it signals the strength of the evidence (`a review of 170 papers`),
  but participant counts in every section are usually noise.

## Write for a busy practitioner

- **Say what happened in plain words, with the subject in the sentence.** "The general tool left learning
  where it was" is a euphemism a reader has to decode; "the general chatbot did not improve learning" is the
  claim. Name who did what to whom and in which direction, and keep the study's null results as plain as its
  positives.
- **Leave out the setting unless the reader needs it to act.** The country, the university's name, the
  discipline's pedigree and the participants' demographics are rarely load-bearing. "High school students in
  the trial" carries what matters; "Flemish secondary students" spends the reader's attention on a detail
  that changes nothing they will do. Keep a setting only when the result depends on it, as when a policy
  finding is specific to one country's system.
- **One simple percentage is welcome when it shows the size of the effect.** A share a reader can picture
  ("nearly nine in ten comments were positive", "27.5% of students revised, against 12.1%") does more work
  than an effect size and is allowed. The ban is on parameter dumps, not on arithmetic the reader can follow.
- **Design the pause for them: a first attempt before the tool is allowed.** An action a reader can put in
  next week's assignment beats an implication they have to derive.

- Every item ends with a concrete action, question or consequence. A paraphrase of the finding is not an
  implication.
- Replace abstract labels with the actual move. `The prior question it forces` becomes the questions to ask
  in a vendor meeting; `the design signal` becomes what the teacher should set up; `the risk profile`
  becomes the person most likely to over-rely.
- Use one concrete example or analogy where a construct would otherwise float. Explain `information
  processing` as `input, storage, output`; explain `productive friction` as hesitation, a failed prototype,
  and revision.
- The question heading must be answerable from the article and written in the reader's words. A metaphor
  or compressed claim (`Has Bloom's ladder broken...`) fails; ask the direct question (`Does Bloom's
  taxonomy still fit AI-assisted work?`).
- Cut meta-commentary about the page or the layout. Start with the finding.

## FAQ announcements

- When the issue announces a new FAQ, label it `**New this week.**` Any FAQ substantially rewritten in the
  same window gets `**Revised this week.**` and a line saying what changed.
- If a new page and a revised sibling both appear, state the split in one sentence: the new page answers
  whether or why, the revised page answers how or what to put in the assignment. Two links without that
  sentence make the reader infer the difference.
- Before drafting a new FAQ, apply the sibling test. If the proposed question is a verdict question and an
  existing procedure page already carries most of its mechanisms, add a short verdict section to that page
  instead of creating a third page. Keep the new content to the verdict and its evidence limit.
- A user-supplied synthesis with bracketed citations and no bibliography is a map, not a source. Verify
  each claim against an ingested page before citing it; treat unsourced percentages, continuums and
  frameworks as hypotheses.

## Preserve the user's choices

- A highlight the user asked to add or keep stays in the highlights. The seven-to-nine cap is a default,
  not a reason to demote a page the user explicitly chose.
- Do not move an existing conceptual pick to the tail to make room for a new one without asking. If the user
  adds a conceptual pick, keep the earlier one unless they approve the trade.

## Verify before reporting

- Compare the URL multiset, not just the URL count. A constant count can hide a dropped concept link
  replaced by another; restore the original target.
- Keep the values of numbers that remain unchanged. Deleting a number under this pass is allowed; changing
  its value is not.
- Leave names, dates and link targets intact. Render the preview and run the newsletter link audit; check
  for broken internal targets and stray em or en dashes.
- Report what numbers were removed and which decision-relevant ones stayed, rather than claiming the issue
  is simply shorter.

## Pitfalls

- **Stripping every number.** A number that carries the practical consequence is the point of the item;
  keep it and explain it. Remove the ones that require the reader to know the study.
- **Replacing a statistic with a vaguer abstraction.** `The association was complex` is worse than the
  number. Say what changed for the student or teacher.
- **Adding a third FAQ to avoid editing the second.** A new page multiplies translation and routing work;
  a short section on the page the reader already uses is often the better shape.
- **Forgetting the sibling distinction.** Announcing a new FAQ and a revised one without saying which
  answers which question recreates the overlap in the reader's head.
- **Assuming changed-scope gates cover translation parity.** A new English FAQ heading leaves every
  translated twin one heading short; run the page-specific parity check and report the warning count.
