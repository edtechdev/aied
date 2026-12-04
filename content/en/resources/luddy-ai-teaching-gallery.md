---
title: "Luddy AI Teaching Gallery"
created: "2026-11-28T17:08:50-05:00"
updated: "2026-11-28T17:08:50-05:00"
type: resource
summary: "Akesha Horton's index of AI teaching tools built for faculty and students at Indiana University's Luddy School: a course-audit consultant, a structured AI-response activity, eleven Canvas plugins, a six-month faculty program, and faculty guides, each with a live page and most with source code."
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-28"
    agent: hermes-agent
---
**Luddy AI Teaching Gallery** is Akesha Horton's curated index of AI work made for faculty and students at Indiana University's Luddy School of Informatics, Computing, and Engineering. It mixes live programs, working tools, prototypes and personal projects, and the teaching subset is the part a reader can put to work. Each item opens a live page, and most tools are published as separate repositories under [github.com/akesha](https://github.com/akesha) rather than linked from the gallery itself.

## What you can do with it

The strongest item for [[learning-design|course design]] is **Luddy Course Coach** ([course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)), an AI consultant that audits one course in about 45 minutes. It sorts every graded element into *Bedrock*, work students must own unassisted, and *Signature*, work where AI is a collaborator, then rates each for AI-substitution risk. It stress-tests large projects against a lazy AI and a savvy student, and ends with a Strategic Audit Report carrying paste-ready AI-status language for each assignment. The page states that a human signs off on every grade, that no AI detector is used, and that it works within IU's data rules.

**DAIL** ([akesha.github.io/dail](https://akesha.github.io/dail/)) is the student-facing counterpart: a structured audit of one AI response in which a learner states their own answer first, builds a deliberate [[prompt-engineering|prompt]], labels what the output gets right and wrong, scores it, and revises. It exports an "AI Use Note" recording what the learner accepted and rejected, which makes it a [[process-oriented-assessment|process]] record rather than a score, and a concrete route into [[ai-literacy|AI literacy]].

The **Canvas plugins** gallery ([akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/), source: [akesha/canvasplugins](https://github.com/akesha/canvasplugins)) holds eleven single-file HTML tools — weekly schedule, workflow graph, sprint board, estimate calibration, retrospective. Each computes something from what the student entered and hands it back while the work can still change, and each stores nothing outside the student's browser.

The faculty side includes **100 Days of #AIinED** ([akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/), source: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)), a six-month [[educational-development|faculty learning program]] from October to March with an April showcase, which counts a defensible decision *not* to use AI as a correct finish. Three guides sit alongside it: a field guide with a built-in Q&A assistant, an evidence hub for CS faculty, and a retrospective over 176 teaching blog posts.

Student tools cover AI role-play practice for professional conversations ([akesha/scenario](https://github.com/akesha/scenario)), a tutor built to refuse the answer, and in-browser tutorials for the terminal and Git.

## Who it is for

Instructors and instructional designers deciding what AI should touch in one course, and faculty developers running a cohort program rather than a one-hour workshop. The student tools suit a course where the goal is [[evaluative-judgment|judgment]] about AI output rather than fluency with a model.

## Notes and caveats

- **A showcase, not a product line.** The gallery says as much: some items are live programs, some working tools, some prototypes with mock data. The tarot app, vision board and music videos on the same page are personal work.
- **No license, almost no adoption.** As read on 28 November 2026 the educational repositories state no license and show no stars; only one repository in the account carries MIT. Public code is readable but not licensed for reuse.
- **One designer's body of work.** This is not a maintained ecosystem with a support channel, and items vary between released tools and prototypes.
- **The compliance claims are the author's.** "WCAG 2.2 AA", "aligned with IU data policy" and "no AI detectors, ever" appear on the pages; none is independently audited.
- **Course Coach gives advice, not evidence.** It cannot show that a redesign improves learning, and its recommendations inherit whatever the attached [[assessment|assessment]] materials say.
- **Some items are gated.** Syllabus Studio requires an IU login, so readers outside the university see only the description.
