---
title: "The ED–AI–HOW Architecture for Guided Course-Development with Generative AI"
source_url: "https://doi.org/10.3390/educsci16122048"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---
> **Synthesis:** Dombrovskis (2026) argues that the risk of using [[generative-ai|generative AI]] across [[curriculum-design|course development]] is not bad output but lost provenance: once outcomes, materials, [[assessment|assessment]] and learner-facing messages have each been drafted with a model, it becomes hard to say which pedagogical premises the [[teacher-role|educator]] chose and which the model supplied. The response is a spreadsheet toolkit and an ED–AI–HOW architecture that, for each AI-supported task, separates the Educator Decision, the bounded AI function, and the prompt or procedure that constrains and reviews it. A worked example from a management course shows the logic across outcomes, content, workload and assessment. The paper reports no data and no comparison: its claim is traceability, not effectiveness, and its review cycle still depends on the educator noticing a bad suggestion.

## Key Findings

1. **The problem is provenance, not output quality.** Generated material can look plausible while resting on assumptions about cognitive level, scope or acceptable evidence that nobody deliberately made.
2. **Final approval is not authorship.** Human-in-the-loop design gives the educator the last click, but an output can carry design assumptions the educator never established.
3. **Three roles are kept separate within a task.** ED names the decision that stays with the educator, AI names a bounded function, and HOW names the prompt or procedure that constrains and reviews it.
4. **Sequence is part of the design.** The premise is established before generation starts; asking for a final assessment before deciding what counts as evidence invites the model to decide it.
5. **Guidance is proportional to reasoning demand.** Most fields stay plain, and support concentrates where interpretation, alignment or professional judgment is genuinely required from the educator.
6. **The logic extends to students.** A student variant separates the student's disciplinary judgment from the AI contribution; the contribution is not graded, the student's evaluation of it is.
7. **None of it was tested.** No data were collected, no comparison was run against conventional templates, and the single worked example is an illustration rather than evidence.

## What the architecture is

This is a design report, not an empirical study. Its method is conceptual derivation: constructive alignment, backward design, research on instructional designers' professional judgment, and work on prompt underspecification and human reliance on AI generate four requirements, operationalized in an artifact. The requirements are that dependencies among course components stay visible, that consequential premises stay attributable to the educator, that guidance be concentrated where reasoning is hardest, an application of [[scaffolding|scaffolding]], and that any AI function be bounded by an established purpose and accompanied by an explicit review procedure.

The artifact is a spreadsheet workbook, not a purpose-built system. A Course Description sheet anchors objectives, intended learning outcomes, content, workload, assessment and grading requirements; topic-level content links to outcomes, contact hours and independent work; a working layer holds guidance, checks and decision-support markers, and a separate output layer reproduces course content without them. Checks cover what can be counted: in the worked example, six topics, six handouts, 2 contact hours, 73 independent-work hours and a total of 75. An interim assessment blueprint totals 20 items and 10 points. The worked example is a management course, "Communication and Collaboration for AI Integration," with five intended learning outcomes across six topics, a final assessment split 40 percent diagnostic and 60 percent strategic task, and ten reference patterns for tasks in which students must evaluate or transform a bounded AI contribution.

## Why a final approval step cannot preserve authorship

The argument rests on a specific failure mode. When a [[prompt-engineering|prompt]] is underspecified, a model does not stop; it fills the gap with an assumption about level, emphasis or acceptable evidence, and the result reads as though the educator had decided. Research on prompt underspecification shows these inferred requirements are unstable across prompts and models, so the same course can quietly acquire different premises on a second attempt. The paper's example is a request to "improve this learning outcome," which can return cleaner prose while shifting what the outcome asks students to do.

The second move is against the comfort of [[human-in-the-loop-ai|human-in-the-loop]] oversight. Having the chance to accept, reject or edit generated content is not the same as having criteria for judging it, and the reliance literature shows that access to AI recommendations, even with explanations, does not produce appropriate reliance. Meaningful review depends on the reviewer holding criteria the output did not supply. ED–AI–HOW is an attempt to write those criteria down before generation rather than after.

## What the design buys, and what it costs

The gain claimed is inspectability. A reader can see, for a given task, what the educator decided, what the model was asked to do and how the result was checked; the same structure runs across outcomes, materials, video scripts, assessment and learner-facing pages, so a change to a learning outcome leaves a visible trail to dependent components. Automatic checks catch inconsistencies in counts, points and hours, errors that survive review because they are boring.

The costs are acknowledged rather than measured. Making dependencies visible increases documentation work; tightly bounding AI functions gives up some of the efficiency that made generation attractive; and common structures can drift into prescribing [[pedagogy|pedagogy]] rather than exposing it. There is also a circularity the author names: the review cycle depends on the educator noticing a bad suggestion, and the architecture cannot supply that competence. An AI proposal may legitimately expose a weak premise, or may quietly reframe the problem, and telling those apart is professional judgment, not procedure.

## What this means for practice

- **Programme directors.** Before scaling generated course materials, require a one-line record of the pedagogical premise behind each consequential artifact. If it cannot be stated, it was probably inferred by the model.
- **Instructional designers.** Write the HOW down: what the model may change, what it may not touch, and what counts as an unacceptable suggestion. A prompt library without that is a shortcut, not a method.
- **Assessment designers.** Make the AI contribution the object of student judgment rather than the deliverable, and keep a task that establishes what students can do unaided.
- **Institutions procuring tools.** Prefer environments that keep decision provenance visible over ones that merely generate faster. Prompt collections solve interaction, not placement.
- **Researchers.** Test whether the distinctions survive practice: do educators record premises first, or reconstruct them afterwards to fit what the model produced?

## Limitations

- The paper is a non-empirical design account and says so repeatedly: no educators were observed, no course was compared against a conventional template, and no outcome was measured.
- The worked example is a single management course at one institution, produced by the toolkit's designer, so artifact and account share a source and were not independently examined.
- The assessment patterns and the student variant are design propositions with no validation behind them.
- The implementation is thinner than the architecture: the spreadsheet cannot track dependencies automatically and has no version control or model connection, so substantive dependencies still depend on the educator remembering to look.
- Transfer across disciplines, levels and assessment traditions is untested, and the author concedes the architecture cannot compensate for weak design judgment or a model that plausibly redirects the educator's reasoning.
- The criteria offered for judging whether the structure was implemented as intended are explicitly not quality evidence, but they read like an evaluation instrument, and nothing prevents them being used as one.

## Citation

Dombrovskis, V. (2026). [*The ED–AI–HOW Architecture for Guided Course-Development with Generative AI*](https://doi.org/10.3390/educsci16122048). *Education Sciences*, 16, 2048.
