---
title: "The ED–AI–HOW Architecture for Guided Course-Development with Generative AI"
source_url: "https://doi.org/10.3390/educsci16122048"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/dombrovskis-ed-ai-how-course-development-2026.md']
confidence: low
contributors: [editor]
evidence_context: educational
discipline: [learning sciences]
level: [higher ed]
methods: [qualitative-research]
research_method: [design and evaluation study]
audience: [instructional designers, curriculum designers]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Valērijs Dombrovskis argues that the risk of using generative AI repeatedly in [[curriculum-design|course development]] is not bad output but lost provenance: once outcomes, materials, assessment and learner-facing messages have each been drafted with a model, it becomes hard to say which pedagogical premises the educator actually chose and which the model supplied. His response is a spreadsheet toolkit built on four design requirements, plus an ED–AI–HOW architecture separating the Educator Decision, the bounded AI function and the prompt or procedure that constrains and reviews it. A worked example from a management course shows the logic in operation. The paper states plainly that no effectiveness testing was done; its claim is traceability, not learning.

## Key Findings

1. **The problem is provenance, not output quality.** Generated material can look entirely plausible while resting on assumptions about cognitive level, scope and acceptable evidence that nobody deliberately made. The more tasks a model touches, the harder the trail is to reconstruct.
2. **Final approval is not authorship.** [[human-in-the-loop-ai|Human-in-the-loop]] design gives the educator the last click, but an output can carry design assumptions the educator never established. The paper treats that gap, rather than prompt quality or oversight volume, as the problem to solve.
3. **Three roles are kept separate within a task.** ED names the pedagogically consequential decision that stays with the educator, AI names a bounded supporting function, and HOW names the [[prompt-engineering|prompt]] or procedure that contextualises, constrains and reviews it. They describe roles, not levels of automation, and the distinction is what makes responsibility visible at task level.
4. **Sequence is part of the design.** The premise is established before generation starts. Asking for "a final assessment for this course" before deciding what counts as evidence invites the model to decide it instead, and the resulting artifact is harder to challenge because it already looks finished.
5. **Guidance is proportional to reasoning demand.** Most fields stay plain; support concentrates where interpretation, alignment or professional judgment is required — an application of [[scaffolding|scaffolding]] that raises support without taking the decision away.
6. **The logic extends to students.** An assessment-specific variant, Student Decision–AI–HOW, separates the student's disciplinary judgment from the AI contribution. The contribution is not graded; the student's evaluation and transformation of it is, and where AI could perform the assessed capability an independent baseline is required.
7. **None of it was tested.** No data were collected, no comparison was run against conventional templates, and the single worked example is presented as an illustration rather than evidence.

## Study Design & Method

This is a design report, not an empirical study, and its method is conceptual derivation: constructive alignment, backward design, research on instructional designers' professional judgment, and work on prompt underspecification and human reliance on AI generate four requirements, operationalized in an artifact. The requirements are that dependencies among course components stay visible, that consequential premises stay attributable to the educator, that guidance be concentrated where reasoning is hardest, and that any AI function be bounded by an established purpose and accompanied by an explicit review procedure.

The artifact is a spreadsheet workbook, not a purpose-built system. A Course Description sheet anchors objectives, intended learning outcomes, content, workload, assessment and grading requirements; topic-level content links to outcomes, contact hours and independent work; a working layer holds guidance, checks and decision-support markers, and a separate output layer reproduces course content without them. Checks cover what can be counted: in the worked example, six topics, six handouts, two contact hours, 73 independent-work hours and 75 hours in total; an interim assessment blueprint of 20 items and 10 points; final assessment weightings summing to 100% and 10 points. Arithmetic consistency is explicitly not offered as pedagogical quality.

The worked example is a management course, "Communication and Collaboration for AI Integration", with five intended learning outcomes across six topics, a final assessment split 40% diagnostic and 60% strategic task, and ten reference patterns for tasks in which students must evaluate, challenge or transform a bounded AI contribution. Its purpose is to make the design logic inspectable, not to demonstrate that it works.

## Why a final approval step cannot preserve authorship

The argument rests on a specific failure mode. When a request is underspecified, a model does not stop; it fills the gap with an assumption about level, emphasis or acceptable evidence, and the result reads as though the educator had decided. Research on prompt underspecification shows these inferred requirements are unstable across prompts and models, so the same course can quietly acquire different premises on a second attempt. The paper's example is a request to "improve this learning outcome", which can return cleaner prose while shifting what the outcome asks students to do.

The paper's second move is against the comfort of oversight. Having the chance to accept, reject or edit generated content is not the same as having criteria for judging it, and the reliance literature it cites shows that access to AI recommendations, even with explanations, does not produce appropriate reliance. Meaningful review depends on the reviewer holding criteria the output did not supply. ED–AI–HOW is an attempt to write those criteria down before generation rather than after.

## What the design buys, and what it costs

The gain claimed is inspectability. A reader can see, for a given task, what the educator decided, what the model was asked to do and how the result was checked; the same structure runs across outcomes, materials, video scripts, assessment and learner-facing pages, so a change to a learning outcome leaves a visible trail to dependent components. Automatic checks catch inconsistencies in counts, points and hours, errors that survive review because they are boring.

The costs are acknowledged rather than measured. Making dependencies visible increases documentation work; tightly bounding AI functions gives up some of the efficiency that made generation attractive; and common structures can drift into prescribing pedagogy rather than exposing it. There is also a circularity the author names: the review cycle depends on the educator noticing a bad suggestion, and the architecture cannot supply that competence. An AI proposal may legitimately expose a weak premise, or may quietly reframe the problem, and telling those apart is professional judgment, not procedure.

## Connection to the broader knowledge base

It belongs with work on [[assessment|assessment]] design under generative AI, where the recurring problem is that AI makes it cheap to produce artifacts whose alignment with outcomes nobody checked. Its assessment patterns — students judging a provisional AI solution and defending what they keep or change — sit close to arguments that [[assessment-validity|validity]] depends on what the task actually requires students to do, not on how polished the submission looks. It also speaks to the teacher-education literature on AI-supported design, which finds that structured interaction with a model does not by itself produce critical engagement with its suggestions; ED–AI–HOW is an attempt to build the missing criteria into the workflow rather than assume them.

## What this means for practice

- **Programme directors.** Before scaling generated course materials, require a one-line record of the pedagogical premise behind each consequential artifact. If it cannot be stated, it was probably inferred by the model.
- **Instructional designers.** Write the HOW down: what the model may change, what it may not touch, and what counts as an unacceptable suggestion. A prompt library without that is a shortcut, not a method.
- **Assessment designers.** Make the AI contribution the object of student judgment rather than the deliverable, and keep a task that establishes what students can do unaided.
- **Institutions procuring tools.** Prefer environments that keep decision provenance visible over ones that merely generate faster. Prompt collections solve interaction, not placement.
- **Researchers.** Test whether the distinctions survive practice: do educators record premises first, or reconstruct them afterwards to fit what the model produced?

## Limitations

- The paper is a non-empirical design account and says so repeatedly. No educators were observed, no course was compared against a conventional template, and no outcome — coherence, efficiency, decision quality — was measured. The worked example is one management course at one institution, produced by the toolkit's designer, so artifact and account share a source and were not independently examined. The ten assessment patterns and the SD–AI–HOW extension are design propositions with no validation behind them.
- The implementation is thinner than the architecture. The spreadsheet cannot track dependencies automatically, has no version control or model connection, so substantive dependencies still depend on the educator remembering to look. Transfer across disciplines, levels and assessment traditions is untested, and the author concedes that the architecture cannot compensate for weak design judgment, inaccurate output, or a model that plausibly redirects the educator's reasoning. Finally, the criteria offered for judging whether the structure was implemented as intended are explicitly not quality evidence, but they read like an evaluation instrument, and nothing prevents them being used as one.

## Citation

Dombrovskis, V. (2026). [*The ED–AI–HOW Architecture for Guided Course-Development with Generative AI*](https://doi.org/10.3390/educsci16122048). *Education Sciences*, 16, 2048.
