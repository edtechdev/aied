---
title: "Learning Companion for students’ critical reasoning and academic writing"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
authors: ["Tan, C. Y.", "Fernando, O. N. N.", "Tan, J. H. M.", "Ong, C. A.", "Merritt, T. R.", "Lim, V. F."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: https://doi.org/10.65106/apubs.2026.3364
doi: "10.65106/apubs.2026.3364"
sources: ['raw/papers/tan-learning-companion-critical-reasoning-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [system development, survey, user study]
page_kind: [design case]
level: [higher ed, graduate]
audience: [instructors, instructional designers, curriculum designers, educational technology developers]
discipline: [writing education]
technology: [conversational-ai, pedagogical-agent, llm, prompt-engineering, adaptive-learning]
pedagogy: [socratic-method, scaffolding, sociocultural-learning, productive-failure, metacognition]
assessment: [feedback, formative-assessment]
foundations: [cognitive-offloading, critical-thinking, human-ai-collaboration, agency]
ethics: [guardrails]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Tan and colleagues (2026) built [[pedagogical-agent|Learning Companion]], a web prototype that turns [[sociocultural-learning|the zone of proximal development]] and [[socratic-method|Socratic questioning]] into hard constraints inside a Dify multi-agent workflow, and piloted it with 15 [[graduate-education|postgraduate]] master's students on reading and essay revision. Every agent turn must end with an open reflective question, and a pedagogy guardrail blocks direct answers. Overall [[feedback|feedback]] drew the strongest rating (mean 4.16), the Writing Companion 4.04, and 87% agreement that the system prompted students to rethink parts of an argument. They present this as feasibility evidence for embedding [[learning-theories|learning theory]] in architecture, not as proof of learning gains.

The complaint is familiar: consumer [[generative-ai|generative AI]] answers the question instead of teaching the student to answer it, so the cognitive work writing is meant to build never happens. Tan et al. trace that to design, not model capability. In a review of 71 studies of educational chatbots from 2019 to 2023, 82% were deployed without anchoring their design in any formal learning theory. Their response is to make the pedagogy executable: [[socratic-method|Socratic questioning]] and [[scaffolding|scaffolding]] are enforced as workflow constraints, not left to the model's discretion.

## Key Findings

- **The constraint is the pedagogy.** Every response must end in an open question and no text may be produced for the student; the theory lives in the workflow, not the model.
- **Students noticed the difference.** Participants said the companion "doesn't give me the answers directly" and that its questions "lead me to have my own thoughts", the guardrail working as intended.
- **Argument revision is where the design showed.** The item asking whether the system encouraged rethinking part of an argument drew the strongest single rating, 4.13 with 87% agreement.
- **Reading and writing are not equivalent modules.** Writing Companion scored 4.04, Reading Companion 3.90, and on the reading side PDF analysis and annotation carried the value at 4.20 with 87% agreement.
- **The pilot measures perception, not learning.** No pre/post writing measure and no comparison group; the evidence is self-report across 55 items.

## What the theory gap targets

The zone of proximal development is treated as an operational boundary: the system works only in the middle band, where a learner can succeed with structured guidance, and the model takes the role of the more knowledgeable other that Vygotsky reserved for a person. Socratic dialogue supplies the mechanism, with clarification prompts that force definitions, evidence verification that tests whether premises can carry the thesis, and adversarial counter-arguments that expose gaps. A constraint requires every response to close with an open question or task, returning the cognitive burden to the student.

## What the prototype does

The application is a three-layer stack: React behind NGINX, a FastAPI backend and MongoDB for user state. The reading environment combines a document viewer, an annotation toolbar (highlights, notes, quotations, Chinese translation) and a chat panel, with automated analysis extracting main points, evidence and methodology from the uploaded paper. The writing environment pairs an essay canvas with feedback that toggles between content, structure and style.

Pedagogy runs as a Dify workflow in three phases. An intent classifier identifies the academic task without revealing an answer; an adaptive ZPD adaptor re-evaluates proficiency from the conversation and swaps instructions across three tiers, from foundational explanation to challenge of logical jumps to adversarial testing of assumptions; a pedagogy guardrail then restricts output to non-directive prompts.

## What the pilot found

Fifteen postgraduate master's students used the system for 60 minutes and completed a 55-item Likert instrument across seven constructs. Overall Feedback scored highest at 4.16 (SD = 0.92, 73% agreement), followed by Writing Companion Features at 4.04 (SD = 0.67, 67%) and the comparison with other GenAI tools at 4.03 (SD = 0.70, 53%). Higher-order Learning and Metacognition reached 3.83 (SD = 0.74, 53%) and Reading Companion Features 3.90 (SD = 0.60, 33%); Accessibility and User Experience was weakest at 3.51 (SD = 0.71, 20%).

Those percentages need care: they are aggregated within constructs per participant, so a student who valued the writing support but disliked the chat frame drags a construct down. Only two of the 55 items fell below 50% agreement, the more informative figure.

## Where the evidence stops

The study captures experience, not outcomes: no drafts were scored before and after and no comparison group used an unrestricted chatbot, so the claim that the guardrail protects reasoning rests on student testimony, not on evidence that reasoning improved.

The design also rests on an untested assumption: proficiency is inferred from message history alone, so a terse but capable writer and a fluent but confused one may receive the same instructions, and the paper does not report how often tiers changed. The qualitative data adds ordinary friction, narrow chat frames and occasional timeouts.

## What this means for practice

- **Instructors.** Ban the answer, not the tool. A rule that any AI support must end in a question the student answers is enforceable in a prompt and visible in the transcript.
- **Instructors.** Ask students to submit the questions they were asked alongside the essay, making the reasoning trail assessable rather than assumed.
- **Instructional designers.** Put the pedagogy in the workflow. Constraints built into system prompts and state machines survive model changes; instructions in a syllabus do not.
- **Educational technology developers.** Test the constraint before scaling it. A 15-student, single-session pilot establishes feasibility, not effect, so instrument revision behavior next, not only satisfaction.
- **Administrators.** Treat theory-grounded design as a procurement criterion, since the 82% figure suggests most chatbots on the market cannot show it.

## Limitations

- **Perception-only outcomes.** No writing quality measure, no pre/post comparison and no control condition.
- **Small, single-site sample.** Fifteen master's students at one [[higher-ed|university]] in one 60-minute session.
- **Unvalidated instrument.** The 55-item survey is purpose-built; reliability and validity are not reported.
- **Tiering unchecked.** Proficiency assignment was never validated against an external measure of writing or reasoning.
- **Scope.** The pilot covers essay-length writing and reading of uploaded papers.

## Citation

Tan, C. Y., Fernando, O. N. N., Tan, J. H. M., Ong, C. A., Merritt, T. R., & Lim, V. F. (2026). [*Learning Companion for students’ critical reasoning and academic writing*](https://doi.org/10.65106/apubs.2026.3364). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 376–386).
