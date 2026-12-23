---
name: kb-faq-page-editorial
description: "Use to draft, revise, shorten, or update any AIEd FAQ answer, including practical questions and ranked lists."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, faq, editorial, practical, studies, knowledge-base]
    related_skills: [wiki-faq-pages, multi-audience-faq-page, practitioner-summary-writing, wiki-inline-links]
---

# Writing and revising AIEd FAQ answers

This skill is the single source for FAQ prose in the AI in Education wiki. Use it for any new
FAQ, substantive rewrite, shortening, clarity pass, supplied draft, or update from a study. For
page setup, metadata, links, index entries, handout markup, and verification, use
`wiki-faq-pages`. When an overview needs separate audience sections that stand on their own, add
`multi-audience-faq-page`. A mechanical metadata or broken-link fix should preserve the prose.

## When to Use

- Drafting a new FAQ answer to a practical question.
- Revising, shortening, reorganizing, or rewriting an existing FAQ answer.
- Updating an FAQ when a new study or source appears.
- Applying a whole-page draft supplied by the user.

## Write for the decision the reader can actually make

Before drafting, finish this sentence privately: "After reading this, a ___ who is about to ___
should do ___ because ___, unless ___." Identify who can make the change and what the student
should gain. If you cannot fill in the blanks, narrow the question or check whether an existing FAQ
already answers it.

- **Answer immediately.** Put the recommendation in the first sentence or two. If the answer is
  "it depends," say what it depends on and what to do in each case. Include the most consequential
  exception early. A short "If you only have a minute" opening is useful on longer answers; skip
  the heading if the answer is short.
- **Give the reader something they can use.** Supply the actual question, wording, setting,
  teaching move, or decision rule. Replace "monitor for overreliance" with "Give a different
  problem a week later. Check whether the student chooses a method without waiting for the first
  hint."
- **Use refutation text when a common belief gets in the way.** State the plausible assumption
  fairly. Show where it breaks down, explain why, and give a better action. A prediction question
  can help; answer it promptly. Avoid manufacturing an objection or making readers solve a puzzle
  before getting help.
- **Explain when the advice changes.** Contrast two realistic cases. A student thinking through a
  problem needs time. A student whose screen reader skipped the parentheses needs an accessible
  expression immediately. Keep accommodations available when you withdraw instructional hints.
- **Show how to judge the result.** Specify what to observe, when, and what to change if it fails.
  Separate the quality of AI output, the student's immediate performance, and later learning. If
  using AI well is itself the objective, check how students use, question, and correct it. An
  unaided test alone may miss that skill.
- **Put evidence beside the advice it supports.** Check the linked article and underlying source as
  needed. Preserve the relevant learners, task, comparison, timing, and limits. Distinguish a
  measured result from a proposed application. A simulation can expose a design flaw; a claim
  about students learning requires evidence from students. Use a number when it helps a decision.
  Never require a quota of studies or statistics.
- **Use the author's conversational teaching voice.** Address the reader directly. Use familiar
  words, short paragraphs, and occasional questions like "What did the student still have to
  figure out?" Define technical terms at first use. Drop throat-clearing, promotional claims, and
  long runs of study summaries. Follow the repository's US English and prose rules.
- **Let the question set the length and shape.** Use headings a reader can skim. A compact table
  works for a genuine comparison such as "What you see / What to do / What to avoid." Prefer prose
  or bullets when the table would contain paragraphs. Preserve a useful existing table. Keep
  headings, examples, and length responsive to the question; the article word budget does not
  apply.

## Show how role changes the advice

Pick the relevant readers. Most FAQs need one primary audience and perhaps a brief note for another.
Give people different actions when they control different things.

| Reader | Example of guidance for that role |
| --- | --- |
| Student | Ask for one practice question at a time. Close the chat and try a new one tomorrow. |
| Instructor | Have students mark the evidence for a claim before asking AI for feedback. Give them time to revise. |
| Parent or caregiver | Ask "Where did you get stuck?" Offer a hint, an example, or time to talk it through. |
| Instructional designer | Underline the verb in the objective. Check whether the learner or the software actually performs it. |
| Faculty developer | Have colleagues revise an assignment, try it, and bring back anonymized examples of what changed. |
| Educational software developer | Try a valid solution missing from the key. If the tutor rejects it, add a way to ask for the student's reasoning and retest. |
| Administrator or policymaker | Before requiring a tool, try the alternative route and the appeal process. Find out who can correct an error before a deadline. |
| Researcher | Count who couldn't start, who withdrew, and who finished. Check what each comparison permits you to conclude. |

These are examples for the writer. Do not paste this table into every answer.

## Two examples of the standard

### Example 1. A tutor that gives away the skill

**Vague advice**

"Teachers should ensure AI provides appropriate scaffolding."

**Practical rewrite**

"If the lesson is about choosing the mean or the median, don't have the tutor ask, 'How would you
find the median?' It's just made the one decision the student was supposed to make. Try 'If the
company president's salary doubled, what would happen to each measure? Which would you report to a
job applicant?' If the student is practicing how to calculate a median, naming it is fine."

### Example 2. An evaluator that misses bad advice

**Vague advice**

"Regularly evaluate the quality of AI feedback."

**Practical rewrite**

"Suppose you have 100 comments. The evaluator approves 95. Which ones would you read? I'd look at
some of the 95, too. Reading only the five it flagged won't tell you what it missed. If it approves
comments that complete the student's assignment, pause automatic delivery and test the fix on fresh
examples."

Keep invented classroom examples clearly distinguishable from research findings.

## Let the question determine the shape

Avoid making these headings compulsory.

### Ordinary FAQ

Give the answer, show what to do, explain the exception, and give a way to check the result. A
question about research or how something works can lead with a clear conclusion and an example of
what the reader can reasonably infer.

### FAQ about selecting, building, or using a tool

Keep an existing useful `## Try this on your own AI tool` section. Add one when readers can learn
something by trying it. Give a fictional input, what to vary or compare, acceptable behavior, a
warning sign, and what to change or stop if it fails. Never require real student records. Do not
pretend a demonstration establishes a learning effect.

### Ranked or numbered list

Use this guidance only when the question promises a list.

- **Keep the promised count.** If the title promises a count, deliver it and check the count after
  revision. If the page also has argument sections below the list, map each numbered item to the
  section that carries it.
- **Two sentences of orientation, then the list.** Say what the entries bear on (what to assign,
  how to assess, what to buy) and what each entry gives. Do not explain how the list was assembled,
  why these were chosen over others, or that recency was not a criterion. Selection meta reads as a
  blog post and costs the reader the first screenful.
- **No marketing register.** No "this list applies a harder test," no "what most people get wrong,"
  no promises about what the page will transform. A knowledge base states and stops.
- **One bold numbered entry per item, leading with the claim, not the citation:**
  `**1. Plain chatbot access cut exam scores by 17% ([[author-study-slug|Bastani et al., 2025]]).**`
  Then give the design and sample, the figures, and the decision it changes. Name the audience only
  where it differs from the general reader ("For faculty developers, ...", "Administrators can ...").
- **Order by consequence for practice:** classroom decisions first, then systems, procurement, and
  measurement. A reader who stops after three entries should have the three that change most.
- **Every entry carries its links.** The study itself is a link on the citation,
  `([[slug|Author et al., 2025]])`, not a bare author name and not a link only in a reference list.
  Each entry ends with one related link line, the same convention newsletters use:
  `See related: [[concept-or-faq-slug|Short label]]`. One related link per entry, pointing at the
  concept page or FAQ that carries the topic forward. Link concepts inline on first mention where
  the phrase carries weight (closed-book exam, free recall, proctoring, fabricated references).
  One link per target per page. The limitations section links the evidence-base concept
  (`limitations-in-aied-research`), because that is where a reader goes next when the caveats
  matter.
- **New evidence goes into the item it changes, not into a new item.** Cite the study with its
  design and sample, keep every figure grounded in the source page, and let the item's existing
  claim carry the new result. A top-N page that grows by appending has stopped being sorted by
  decision.
- **A list of findings is not a list of studies.** Decide which one the title promises and make the
  entries match it; mixing a findings claim with a study profile in one entry reads as neither.
- **Do not restate the same decision in every entry.** If four entries end "For instructors, ...",
  the audience clause has become boilerplate; keep it only where it adds information.
- **Related links are not decoration.** A ten-entry page with two related links fails the convention
  more visibly than one with none, because the pattern is established in the first entry.

### Overview

Use a short shared takeaway with direct audience links. Each role's section must still make sense
if sent to that reader alone. Explain the limits of the evidence and link to useful next steps.
Reserve separate audience sections for genuinely different decisions. See
`multi-audience-faq-page` for the shared guidance applied to each audience.

## Handouts are optional and independently useful

A handout earns its place when someone would print, share, or reuse it away from the FAQ. Avoid a
second copy of the answer or a required PDF download. Keep the content in the body so it remains
available on the web, in PDF, and in EPUB. For markup, heading levels, fragment IDs, and handout
verification, use `wiki-faq-pages`; for the eight `takeaways` roles, keep the public H2s, order,
jump links, and download names in `src/data/takeawayAudiences.ts` intact and use
`multi-audience-faq-page`.

## Revision procedure

Follow this procedure for any substantive FAQ edit, including an update from a new study.

1. Read the complete current FAQ. Identify its primary reader, the decision, the current
   recommendation, and any misleading or buried qualification. Check the adjacent FAQs so you do
   not duplicate their job.
2. For new evidence, ask: "Would this change what someone does, who should do it, when to stop, or
   how confident to be?" Check the population, comparison, and outcome. If the paper merely repeats
   the point, leave the answer alone unless the assignment explicitly asks for an evidence refresh.
3. For a substantive change, edit the affected recommendation and example together. If the bottom
   line changed, update the opening and any relevant table, test, or handout. Explain conflicting
   findings through the conditions that differ. Avoid appending a running list of studies.
4. For a clarity rewrite, move the answer up, replace generic advice with actions, and remove
   duplication. Preserve substantive qualifications, counterevidence, and useful links. Account for
   any removed source or materially changed claim. Use no percentage reduction target.
5. Compare old and new side by side. Can the intended person name a better next move and tell when
   to reconsider it? If only the tone improved, check whether the advice was already specific enough.

**Example of an evidence update.** A new study reports higher practice scores with a tutor, with no
later test. Keep the finding about practice. Do not upgrade "helps finish the assignment" to
"improves learning." Suggest checking a new task later. If the study does not change the answer, it
may belong only in an article or concept summary.

## Working from a supplied draft

A complete user-supplied draft is authoritative prose. Copy the attached markdown over the FAQ as
written; keep its wording, tables, links, em dashes, and frontmatter `ai_assist`/`updated` entries.
Do not humanize or house-style rewrite it. When the user explicitly asks you to check, fix, or
enhance frontmatter or inline links, keep the prose authoritative but correct the metadata, facet
placement, wikilinks, reciprocal `connected_faqs`, and gates; report what changed rather than
rewriting the draft. Verify its `[[wikilinks]]`, frontmatter, handout anchors, and build, and report
a gate result rather than silently changing the draft. A zip of revised drafts
is the same case at batch scale: apply each file as written, then validate facets, US English, and
`check-faq-index.py`, run the full gates, build, confirm each page, and regenerate the English llms
files. Do not drop a draft because it departs from auto-draft house style.

For a partial draft or a note asking for a revision, use the revision procedure above. Preserve the
page's title, slug, original `created`, weight, typed facets, provenance, and connected resources
and media unless the task calls for a specific change. Bump the quoted `updated` timestamp and
append the actual revision to `ai_assist`; never invent human review. Flag translated copies that
need refresh.
