---
name: newsletter-inline-linking
description: "Use when newsletter summaries need inline concept links."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [newsletter, editing, links, concepts, readability]
    related_skills: [newsletter-practitioner-readability, newsletter-editorial-humanizer, wiki-inline-links]
---

# Newsletter inline linking

Use after the issue's summaries are drafted and before the final preview, or whenever a rewrite has
removed links and the user asks for more inline linking. The links belong to the reader's prose, not to
a separate reference list.

## Procedure

1. Save the pre-edit issue outside the repository, for example
   `$HERMES_SCRATCH/<issue-date>.pre-links.md`.
2. Inventory the existing concept and FAQ links before rewriting anything. A later count is not enough;
   a rewrite can drop one target and add another without changing the total.
3. Add a link at each meaningful mention, at most once per target inside a single summary block. The same concept may be linked again in a different summary; repeat the link when the reader meets the construct in a new item. Do not link headings, and do not link text that is already inside a link.
4. Use the canonical page, not the nearest article. The newsletter links to explanation pages; the item's
   heading already links to the study.
5. Re-read each inserted label in its sentence. A lexically correct phrase can point at the wrong sense;
   use the more specific page when one exists, and leave the term plain when no page carries that sense.
6. After any summary rewrite, compare the URL multiset with the pre-edit copy and restore every dropped
   link. Re-add the target rather than accepting a same-count swap.
7. Check all targets against `dist/`, render the preview, and run the newsletter link audit.

## Canonical targets

Base URL: `https://edtechdev.github.io/aied/`. Use the trailing slash.

| Practitioner term | Target |
| --- | --- |
| over-reliance | `concepts/cognitive-offloading/` |
| cognitive surrender | `concepts/cognitive-surrender/` |
| confidence in one's ability | `concepts/self-efficacy/` |
| confidence-versus-skill match | `concepts/self-assessment/` |
| trust in AI output | `concepts/trust-calibration/` |
| feedback (general) | `concepts/feedback/` |
| AI feedback quality | `concepts/ai-feedback-quality/` |
| accessibility | `concepts/accessibility/` |
| fairness or equity gap | `concepts/equity-in-ai-education/` |
| rubric | `concepts/rubrics/` |
| assessment (general) | `concepts/assessment/` |
| process-oriented assessment | `concepts/process-oriented-assessment/` |
| oral defense or oral assessment | `concepts/oral-assessment/` |
| teacher role | `concepts/teacher-role/` |
| agentic AI | `concepts/agentic-ai/` |
| learning theory | `concepts/learning-theories/` |
| supervision or human oversight | `concepts/human-in-the-loop-ai/` |
| Bloom's taxonomy | `concepts/bloom-taxonomy/` |
| adaptive tutor | `concepts/adaptive-learning/` |
| automated grader | `concepts/automated-assessment/` |
| embodied action | `concepts/embodied-learning/` |
| AI literacy | `concepts/ai-literacy/` |
| self-regulated learning | `concepts/self-regulated-learning/` |
| scaffolding | `concepts/scaffolding/` |
| intelligent tutoring | `concepts/intelligent-tutoring/` |
| collaborative learning | `concepts/collaborative-learning/` |

Common FAQ targets: `faqs/reducing-over-reliance/`, `faqs/faculty-development-ai/`,
`faqs/redesign-assessment-ai-era/`, `faqs/ai-feedback-at-scale/`,
`faqs/ai-bias-fairness-education/`, `faqs/ai-disabled-neurodivergent-learners/`.

## Numbers and links together

- A humanization-only pass preserves the digit multiset. A readability pass may delete a number that
  does not change the decision; every surviving number keeps its value. The number rules live in
  `newsletter-practitioner-readability`.
- Removing a statistic must not remove the surrounding concept link. The link is part of the
  explanation; the number is the part being trimmed.
- Report the number policy used: preserved, or removed with a list of what went. Do not claim "numbers
  preserved" after a deliberate trim.

## Verification

- Count link targets per summary block. A target may repeat across items, but never twice inside one item.
- All concept and FAQ targets resolve in the built site. Check one path per target, not only the URL
  count.
- Run the newsletter link audit and check for broken internal targets and stray em or en dashes.
- The audit exits nonzero on duplicate article summaries. Lead-plus-section repeats are house style;
  report the count instead of deleting the second summary.
- Render the preview and confirm the added links sit in the prose, not in headings or list chrome.

## Pitfalls

- **A stable URL total hides a swap.** Compare multisets before and after a rewrite; a dropped
  `scaffolding` link can be masked by a new `feedback` link.
- **Linking the abstract noun because the page exists.** `assessment` does not mean
  `assessment-validity`; `confidence` in grading is not `self-efficacy`. Read the sentence before
  choosing the target.
- **Repeating a target inside one summary.** One link per target per item is the limit. Repeating the same target twice in one summary turns the prose into a link farm; linking it again in a different summary is correct because the reader has moved to a new item.
- **Linking a heading.** The heading already links the study; a second link there is visual noise and breaks the heading's single-purpose route.
- **Linking only the lead.** Run the pass across main highlights, instructor, developer,
  researcher, administrator, FAQ, concept and resource items.
- **Treating an unsourced user synthesis as a source.** Use it to find candidate terms, then verify the
  claim and the link target against the ingested pages.
