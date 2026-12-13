---
name: contested-theory-caveat
description: "Use when a page or issue must flag a contested theory."
version: 1.0.0
author: hermes-agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, editorial, caveat, provenance, prose-gates]
    related_skills: [wiki-page-prose-gates, newsletter-editorial-quality, wiki-concept-narrative]
---

# Adding an evidence-base caveat

Use when the user says a theory, framework or measure the corpus summarizes is disputed and asks for a
caveat, or supplies a critique to link. The site editor is himself the author of several such
critiques (`edtechdev.wordpress.com`), so the caveat usually has an in-house source rather than a
journal citation, and it belongs in the page's own voice at the top, not as a footnote.

## Procedure

1. **Read the critique before writing the caveat.** Fetch the whole post; a 2009-era critique usually
   separates conceptual complaints from methodological ones, and the caveat is only credible if it
   carries the actual argument rather than "has been criticized".
2. **Distil it to two or three load-bearing claims**, alternating one conceptual and one
   methodological where the post supports both. Example shape, for cognitive load theory: the three
   load types cannot be told apart before instruction, so any result can be explained afterwards
   (conceptual); the standard measure is a single self-rating and the lab tasks are brief, so findings
   shrink or reverse in classrooms (methodological).
3. **Put the caveat directly under the definition blockquote** of the concept page, before
   `## Questions to Consider` / `## Introduction`, as its own blockquote:
   `> **A caution about the evidence base.** …` with the author-year link at the end of the last
   sentence: `([the maintainer, 2009](https://edtechdev.wordpress.com/…))`. The definition blockquote states
   what the theory claims; the caution states what is wrong with the evidence for it, so the reader
   meets both before any study.
4. **Mirror a shorter version wherever the page is summarized** — a newsletter item, a roundup, an
   issue highlight. One or two sentences, same claims, same link, placed after the summary's own
   point rather than replacing it.
5. **Keep the disputed content.** The caveat qualifies the page; it does not delete the studies. Do not
   remove the body's evidence or the concept links while adding it.

## Prose limits that apply to the caveat itself

- Every added sentence on a concept page is at most **55 words**; an added paragraph at most **150**.
  `check-concept-prose.py --changed` fails `ADDED SENTENCE 59 WORDS (max 55)` and warns on the
  paragraph. A three-claim caveat naturally runs long: split it into three short sentences rather
  than compressing the argument into one 60-word run-on.
- No statistical notation in a synthesis or Key Findings block, and no numbers the critique does not
  state. Phrase the complaint as "the standard measure is a single self-rating", not as an effect
  size.
- Bump `updated` with a quoted timestamp when the caveat lands, like any other body edit.

## Pitfalls

- **A caveat that names no mechanism reads as hedging.** "The theory has been criticized" is worthless
  to a practitioner; "its three load types cannot be told apart before instruction" tells them what to
  discount.
- **Do not relocate the caveat into Limitations.** On a concept page there may be no Limitations
  section, and the reader who needs it is the one deciding whether to trust the page in the first 200
  words.
- **Do not paraphrase the critique into a stronger claim than it makes.** The published post is often
  careful ("a failure?" as a joke, then a list of problems); the caveat keeps that posture.
- **The user may ask for the caveat in the newsletter only.** Mirroring it onto the concept page is the
  next request; do both in the same pass and say so.
