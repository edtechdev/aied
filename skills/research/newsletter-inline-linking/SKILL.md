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
    related_skills: [newsletter-editorial-quality, newsletter-editorial-quality, wiki-inline-links]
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
3. Put the single link for a target on its **first meaningful mention in the paragraph**, not on a later restatement. Repeat the link only when the reader meets the construct in a different summary block; never twice inside one block. Do not link headings, and do not link text that is already inside a link. A link left only on the last mention reads as an afterthought, and the reader has already passed the term.
4. **Never collect concept links in parentheses at the end of a paragraph.** A trailing
   `([curriculum design](...), [student engagement](...))` is a reference list wearing prose, and the user
   rejects it on sight. Put the link on the term where the sentence uses it: "a tutor built into the
   [curriculum design]" rather than "a tutor built into the module ([curriculum design])". If the sentence
   never names the concept, the concept does not belong in that item.
5. Use the canonical page, not the nearest article. The newsletter links to explanation pages; the item's
   heading already links to the study.
6. Re-read each inserted label in its sentence. A lexically correct phrase can point at the wrong sense;
   use the more specific page when one exists, and leave the term plain when no page carries that sense.
7. After any summary rewrite, compare the URL multiset with the pre-edit copy and restore every dropped
   link. Re-add the target rather than accepting a same-count swap.
8. Check all targets against `dist/`, render the preview, and run the newsletter link audit.

## Canonical targets

Base URL: `https://edtechdev.github.io/aied/`. Use the trailing slash.

| Practitioner term | Target |
| --- | --- |
| chatbot, conversational assistant | `concepts/conversational-ai/` |
| tutor, tutoring system, tutor built into a course | `concepts/intelligent-tutoring/` |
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

## Coverage audit

**Every highlighted summary links the paper's primary concept inline, and it belongs in the first two
sentences.** The heading already links the study, so the concept link is the reader's route to the
explanation page, and the concept the study is about is the one they most likely want. Secondary concepts
are optional; the primary one is not. An item with no concept link at all is a defect, not a style choice.

Audit mechanically before the preview: split the issue into items, print the concept and FAQ targets under
each one, and look for the empty rows. This catches the case that survives a read-through, where a summary
names its subject in plain words ("how students wrote prompts") and the page it should point at never gets
linked. The one-line tail list is exempt: those items carry a label and no summary.

**Locales are named once and always linked.** A locale's only route is its home page, so an unlinked
language name is a dead end; a name that appears twice in one paragraph turns into either a duplicate link
or an unlinked repeat. Restructure the sentence so each locale appears once, for example leading with the
exceptional case ("[Polish] has caught up ... so Thai is the only newcomer that carries the full set") and
then listing the rest. Link the locale list on the home page (`#languages`) once, where a reader can find
every language and its offline files.

## Link labels

The tail list ("also added this week") and any bullet whose link is the item's name need a label that says
what the thing is, because the URL is the only other context the reader gets.

- **Never ship a bare proper noun as the link text.** `Scout`, `AIDetx2`, `AID-CIF` and `AI Power Up` say
  nothing to a reader who has not already met them. Name the object: "Scout: a game that shows the token,
  energy and water cost of AI help".
- **Never carry the paper's metaphor into the label.** "The temptation of the silver platter" and "trust but
  verify" are allusions that only decode after reading. State the mechanism instead: "Why AI that hands over
  the answer stops students practicing judgment", "Libraries can name AI ethics problems more easily than
  they govern them".
- **Do not paste the title, truncated.** A label ending in an ellipsis mid-phrase ("...for K-12…") and a
  label that is raw metadata ("Jabeen Trust But Verify Ai Governance Libraries 2026") both read as broken.
- **Prefer the finding when the paper has one, and the object plus scope when it does not.** "Supervision of
  AI use in Latin American universities: 49 studies" is honest; inventing a conclusion for a review that
  reports none is not.
- Keep labels under about 80 characters so the bullet stays one line on a phone.

## Numbers and links together

- A humanization-only pass preserves the digit multiset. A readability pass may delete a number that
  does not change the decision; every surviving number keeps its value. The number rules live in
  `newsletter-editorial-quality`.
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
- **Linking a heading, especially through substring replacement.** The heading already links the study; a second link there is visual noise and breaks the heading's single-purpose route. A plain `str.replace` keyed on a phrase that also occurs in a `###` heading will rewrite the heading first and produce a nested link such as `### [Question about a [webcam](concept) ...](article)`. Apply link replacements to body paragraphs only, skip lines beginning with `#`, and after the pass assert that no heading contains `[[` or two Markdown links (`](`) before inspecting the headings.
- **Linking only the lead.** Run the pass across main highlights, instructor, developer,
  researcher, administrator, FAQ, concept and resource items.
- **Treating an unsourced user synthesis as a source.** Use it to find candidate terms, then verify the
  claim and the link target against the ingested pages.
