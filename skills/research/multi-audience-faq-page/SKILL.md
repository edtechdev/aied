---
name: multi-audience-faq-page
description: "Use for an AIEd overview with independently useful guidance and optional handouts for distinct audiences."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, faq, editorial, audiences, overview, handouts]
    related_skills: [kb-faq-page-editorial, wiki-faq-pages, practitioner-summary-writing, wiki-page-prose-gates]
---

# The overview FAQ: one page, several audiences

Use when the ask is "the main lessons and takeaways from this corpus for each audience," or when an
existing page has to become the central answer a reader lands on first. This skill applies the
guidance in `kb-faq-page-editorial` to each audience. Use `wiki-faq-pages` for page setup,
metadata, links, index entries, handout markup, and verification.

## Handouts inside audience sections

Keep the current inline mechanism. A handout earns its place when someone would print, share, or
reuse it away from the FAQ. Avoid a second copy of the answer or a required PDF download.

For the eight `takeaways` roles, retain the public H2s, order, jump links, and download names in
`src/data/takeawayAudiences.ts`. Place a standalone `### Handout for ...` immediately under each
role heading. The next heading of equal or higher rank ends it. In the takeaways FAQ the longer
discussion resumes with another H3. For an ordinary FAQ, use `## Handout for ...` where appropriate.
Keep existing fragment IDs stable. Keep the content in the body so it remains available on the web,
in PDF, and in EPUB. When a future task edits an actual handout, check the short print and
download, the full section, keyboard controls, and both offline formats at the next build.

Replace the narrow illustrative handout with a complete miniature example such as the following.
Keep the live page's own heading when editing existing content. The final H3 marks where the longer
discussion resumes.

```markdown
## If you are an instructor or teacher

### Handout for instructors helping students learn with AI

**The short version.** Try one of your own assignments with AI. What could you get full credit for
without having to understand it?

In [[generative-ai-guardrails-harm-learning|a high school math experiment]], students using a
general-purpose chatbot did better on practice problems and worse on a later exam without AI than
students who practiced without it. What would your homework scores tell you?

- **Before assigning it**, identify the decision students need to make. If they're evaluating
  evidence, ask why they rejected one plausible source.
- **When explaining AI use**, give one permitted example and one that does the work you're
  assessing. Show how to get help either way.
- **Before the grade is final**, let students use feedback to revise. Ask which suggestion they
  rejected and why.
- **A week later**, ask them to evaluate an unfamiliar source. Keep accommodations in place. If
  they still need the same prompt, give them another chance to practice choosing evidence.

### A little thought experiment
```

A real handout should connect the guidance to a relevant, verified finding when useful. Keep its
main point understandable without clicking. A single exercise may illustrate a takeaway; it cannot
carry a whole role's guidance. See `wiki-faq-pages` for applying the optional handout pattern on
any FAQ.

## Shape

Apply the shared guidance in `kb-faq-page-editorial` to each audience. Let the question and the
real differences in decisions determine which sections exist; avoid making these headings
compulsory.

1. **Find the spine before writing a section.** The overview should carry one shared argument, so
   name the mechanism that organizes it, usually "effects follow the design, not the model," and
   support it with two or three studies that carry numbers. Without the spine the sections read as
   unrelated pages stapled together.
2. **Use separate audience sections only when readers make genuinely different decisions.** Title
   each section to the reader: "If you are a student," "If you teach," "If you build educational
   software." Order by consequence: the readers with the least power to change the system first, the
   ones who build it next, the ones who set policy after them. Each role's section must still make
   sense if sent to that reader alone.
3. **Each section is a case, not a findings list.** Interleave what to stop doing or believing with
   what to start, each bullet leading with the claim in that reader's terms ("**Stop treating 'AI
   allowed' as a policy.**"), then the measured consequence, then the decision it changes. A section
   of findings with no verbs is a literature note; the request is about practice and belief.
4. **Quote every source at its own precision.** "38.0% of software and product papers" is not
   "software papers"; "all seven reading measures" is not "all seven outcome measures." Widening
   the noun phrase breaks the number-grounding trace and is the most common defect in a synthesis
   written from concept pages rather than from the papers.
5. **Close by explaining the limits of the evidence and linking useful next steps.** A short limits
   section can cover small studies, narrow samples, self-report outcomes, model versions already
   gone, theories still moving, and publication or vendor incentives. Linking the sibling FAQs
   gives readers somewhere useful to go. An overview that omits its own limits reads as advocacy,
   the one register a knowledge base cannot hold.

## Wiring it in

- **`src/data/faqIndex.ts` lists every FAQ exactly once** (`check-faq-index.py` fails otherwise). An
  overview goes first under `Start here`, ahead of the top-N and misconceptions pages.
- **`weight` does not place a page.** The index renders section order from the array, so editing the
  weight alone leaves the page filed where the array puts it.
- **The section blurb states its item count** ("Two broad questions worth reading..."); update it
  when the count changes or the page contradicts itself on screen.
- **Give the siblings a reciprocal `connected_faqs` entry** and bump their `updated` in the same
  commit: the index makes the overview reachable, but the pages a reader is already on should point
  at it too.
- **`audience:` carries every enum token the page serves.** Copy the tokens from
  `src/content.config.ts`; for the takeaways roles that is `learners`, `instructors`,
  `parents and families`, `instructional designers`, `faculty developers`,
  `educational technology developers`, `administrators`, `policymakers`, and `researchers`. The
  headings route the reader, the facet records the scope. An invented `parents` or
  `educational software developers` fails `validate-facets.py`.

## Verify before shipping

```bash
cd <WIKI>
python3 tooling/scripts/check-self-reference.py --changed
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/check-faq-index.py
python3 tooling/scripts/run-gates.py --changed
```

Then read the rendered page: the heading order, that every internal link resolves, and that each
role's advice makes sense without the surrounding sections. The 750-2,000 article budget does not
apply (the corpus's largest FAQ is over 6,000 words); padding is still padding.

## Pitfalls

- **The self-reference gate rejects a primer's natural voice.** `check-self-reference.py` fails on
  "this page," "this knowledge base," "in this corpus," "carry out of this page." It matches the
  register, not one string, so rephrasing around it usually fails too. Write about the subject
  ("the literature," "each role") or replace the pointer with an in-page anchor
  (`[the limitations section](#...)`).
- **A plausible concept slug in `connected_concepts` that is not a page fails the facet gate.**
  Check each new link against `content/en/concepts/` before writing it into frontmatter; inline
  links fail visibly at build time, facets fail the gate earlier.
- **Do not attach every adjacent FAQ.** The overview links the handful that carry whole arguments
  (top-N, misconceptions, what-not-to-do, detectors, assessment redesign); a page that lists
  fifteen siblings buries the five that matter.
- **The sections are not summaries of the concept pages.** They answer "what does this mean for
  me," which the concept pages deliberately do not; copying their paragraphs produces a page with
  no addressee.
