---
name: multi-audience-faq-page
description: "Use when one FAQ must carry lessons for every audience."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, faq, editorial, audiences, overview]
    related_skills: [kb-faq-page-editorial, practitioner-summary-writing, wiki-page-prose-gates]
---

# The overview FAQ: one page, several audiences

Use when the ask is "the main lessons and takeaways from this corpus for each audience", or when an
existing page has to become the centrally important answer a reader lands on first. `kb-faq-page-editorial`
covers the other FAQ genus, the top-N list; this one covers the umbrella page whose H2s are audiences.

## A handout inside an audience section

Keep the public H2 in place. In `takeaways.md`, start each of the eight sections with
one standalone sheet. A heading of the same rank ends the sheet.

```markdown
## If you are a student

### Handout for students studying with AI

Ask for one practice question. Predict your answer. Try a new example tomorrow
without the hints and explain what you did.

### How much are you actually learning?
```

Write the short version, example and action together once. The next H3 begins
the longer discussion. Keep its evidence and See also links. Check all eight
original public fragments, filenames, short downloads and full prints. Readers
of the website, PDF and EPUB should be able to use the handout without following
a link. See `wiki-faq-pages` for the optional pattern on any FAQ.

## Shape

1. **Find the spine before writing a section.** The overview is one argument told seven times, so name the
   mechanism that organizes it — usually "effects follow the design, not the model" — and support it with
   two or three studies that carry numbers. Without the spine the sections read as seven unrelated pages
   stapled together.
2. **One `##` per audience, titled to the reader**: "If you are a student", "If you teach", "If you build
   educational software". Order by consequence: the readers with the least power to change the system
   first, the ones who build it next, the ones who set policy after them.
3. **Each section is a case, not a findings list.** Interleave what to stop doing or believing with what to
   start, each bullet leading with the claim in that reader's terms ("**Stop treating 'AI allowed' as a
   policy.**"), then the measured consequence, then the decision it changes. A section of findings with no
   verbs is a literature note; the request is about practice and belief.
4. **Quote every source at its own precision.** "38.0% of software and product papers" is not "software
   papers"; "all seven reading measures" is not "all seven outcome measures". Widening the noun phrase
   breaks the number-grounding trace and is the most common defect in a synthesis written from concept
   pages rather than from the papers.
5. **Close with two required sections**: "What the research cannot tell you yet" (short studies, narrow
   samples, self-report outcomes, model versions already gone, theories still moving, publication and
   vendor incentives) and "Where to go next" linking the sibling FAQs. An overview that omits its own
   limits reads as advocacy, the one register a knowledge base cannot hold.

## Wiring it in

- **`src/data/faqIndex.ts` lists every FAQ exactly once** (`check-faq-index.py` fails otherwise). An overview
  goes first under `Start here`, ahead of the top-N and misconceptions pages.
- **`weight` does not place a page.** The index renders section order from the array, so editing the weight
  alone leaves the page filed where the array puts it.
- **The section blurb states its item count** ("Two broad questions worth reading..."); update it when the
  count changes or the page contradicts itself on screen.
- **Give the siblings a reciprocal `connected_faqs` entry** and bump their `updated` in the same commit: the
  index makes the overview reachable, but the pages a reader is already on should point at it too.
- **`audience:` carries every enum token the page serves** — `learners`, `instructors`, `faculty developers`,
  `software developers`, `administrators`, `researchers`, `parents and families` — from
  `src/content.config.ts`; the headings route the reader, the facet records the scope. Copy the tokens; an
  invented `parents` or `educational software developers` fails `validate-facets.py`.

## Verify before shipping

```bash
cd <WIKI>
python3 tooling/scripts/check-self-reference.py --changed
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/check-faq-index.py
python3 tooling/scripts/run-gates.py --changed
```

Then read the rendered page: H2 order, that the first heading is the organizing finding rather than an
audience, and that every internal link resolves. The 750-2,000 article budget does not apply (the corpus's
largest FAQ is 6,665 words); padding is still padding.

## Pitfalls

- **The self-reference gate rejects a primer's natural voice.** `check-self-reference.py` fails on "this
  page", "this knowledge base", "in this corpus", "carry out of this page". It matches the register, not
  one string, so rephrasing around it usually fails too — write about the subject ("the literature", "each
  role") or replace the pointer with an in-page anchor (`[the limitations section](#...)`).
- **A plausible concept slug in `connected_concepts` that is not a page fails the facet gate.** Check each
  new link against `content/en/concepts/` before writing it into frontmatter; inline links fail visibly at
  build time, facets fail the gate earlier.
- **Do not attach every adjacent FAQ.** The overview links the handful that carry whole arguments (top-N,
  misconceptions, what-not-to-do, detectors, assessment redesign); a page that lists fifteen siblings buries
  the five that matter.
- **The sections are not summaries of the concept pages.** They answer "what does this mean for me", which
  the concept pages deliberately do not; copying their paragraphs produces a page with no addressee.
