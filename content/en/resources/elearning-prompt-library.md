---
title: "eLearning Prompt Library and ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-11-28T17:58:00-05:00"
type: resource
summary: "Sunil Iyer's two instructional-design repositories: a prompt library of 22 copy-paste AI prompts each tagged with the learning theory it applies, and ActionMap Prompt Studio, a browser-only builder that turns a performance goal and an SOP into a JSON prompt and renders the model's reply in a fixed accessible shell."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT (the prompt library; the studio states none)"
last_verified: "2026-11-28"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: drafting
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---

**eLearning Prompt Library** is a GitHub repository by Sunil Iyer that collects [[prompt-engineering|AI prompts]] written for instructional designers, eLearning developers and L&D project managers. Twenty-two prompt files sit in seven category folders — [[learning-design|instructional design]], content development, Articulate Storyline and Rise, assessment, project management, QA and review, and AI media. Each file is a copy-and-paste block with bracketed placeholders, and each names the [[learning-theories|learning theory]] it applies; a companion reference document lists sixty theories in six families. The author's framing is that generic prompts produce content which looks instructional without being grounded in how people learn, and that tagging every prompt with a named theory is what makes the set usable.

**ActionMap Prompt Studio** is the same author's browser-only companion, at [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). It takes a performance goal and a source procedure, selects a primary and secondary theory from the same sixty-theory set, and assembles a master prompt whose output is restricted to JSON. The prompt is copied into Gemini, Claude or [[generative-ai|ChatGPT]] by hand; the reply is pasted back; and a fixed course shell renders it into a single self-contained `.html` file. Nothing runs on a server, and no API key is involved.

## What you can do with it

The library is organized by production task rather than by tool. Its instructional-design prompts cover gap analysis against [[bloom-taxonomy|Bloom's taxonomy]], a cognitive-load audit, turning SME notes into a lesson plan, selecting a theory, planning a Gagné nine-events module, action mapping and a UDL accessibility audit. Content prompts build storyboard shells, narration scripts and an ARCS motivation review. The Storyline and Rise prompts address trigger logic, Rise block sequencing and HTML5 interaction specifications; the assessment prompts cover branching scenarios, question banks and Kirkpatrick evaluation planning; and two project-management and two QA prompts round out the set.

The prompts are tool-agnostic — the README says they run in Claude, ChatGPT or Gemini — and the contribution guide asks each author for three to five short "Notes" carrying iteration tips.

The studio turns the same theory set into a production path with three steps. You enter the goal and the SOP; the decision engine picks the theories and embeds Revised Bloom verb rules and a grade-8 readability ceiling into the prompt; you copy that prompt into a model and paste the JSON back. The shell then supplies the layout, so a model that writes poor markup cannot break the page.

Its repository includes two exports made from one source document, a phishing-response SOP: a passive study page with flip cards and Correct/Incorrect grading, and an action-mapped simulation that opens on a spoofed executive email and reports consequences on a timeline. That pair is the clearest demonstration of the author's claim, and it is the author's own comparison rather than an independent test.

Output is a single HTML file, which the README says suits web hosting, a Rise 360 embed or SCORM wrapping.

## Who it is for

Instructional designers and educational technology developers who want a theory-tagged starting point rather than an empty prompt box, and L&D teams building Articulate Rise or Storyline courses. It suits someone who already knows which theory fits a project and wants the prompt scaffold. It is a professional-production set aimed at adult and [[professional-training|workplace learning]], not a classroom tool for students.

The studio fits the same person at a later stage, when the deliverable is a scenario rather than a document. It asks for a source procedure, so it is a workplace or compliance tool before it is a teaching one.

## Notes and caveats

- **The counts disagree.** The library README badge and its category table both say 23 prompts; the repository holds 22 Markdown prompt files, and its own index table stops at 22.
- **Theory tagging is the author's own mapping.** Nothing validates that a prompt applies the theory it names. "Evidence-based" and "production-ready" are the author's claims, and each output still needs subject-matter checking before it goes into a course. The studio's sixty-theory library is the same unvalidated mapping.
- **Accessibility is a claim, not an audit.** The studio's shell is described as locked and WCAG 2.1 AA compliant, and no third-party check is reported. Treat it as a better starting point than a model-written page, not as a compliance record.
- **The demo comparison is the author's.** Two exports from one SOP show a passive page beside an action-mapped simulation; whether the second teaches more is not measured.
- **Licensing differs between the two.** The prompt library is MIT licensed, free to copy and adapt with attribution. The studio repository states no license, so its code is readable but not licensed for reuse.
- **Very young and unvetted.** The library has one contributor and two stars and was created on 15 November 2026; the studio was created on 26 November 2026 with eight commits and two stars. No releases are published for either. Adoption counts are as read on 28 November 2026.
- **Model-dependent.** The studio's output quality rests on the JSON a model returns; a malformed reply and an unsuitable theory choice both land in the shell unchanged.
