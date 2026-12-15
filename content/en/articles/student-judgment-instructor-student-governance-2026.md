---
title: "What Counts as Evidence of Student Judgment? A Four-Year Longitudinal Study of Instructor--Student Governance and Accountability in AI-Assisted Coursework"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Meng, Y.", "Zhan, J.", "Chen, R.", "Zhang, Y.", "Yang, P.", "Lu, H.", "Chen, H."]
published: "2026"
venue: "arXiv preprint (PACMHCI)"
source_url: "https://arxiv.org/abs/2612.09002"
foundations: [ai-education, critical-thinking]
technology: [generative-ai, llm]
assessment: [assessment, assessment-validity, evaluative-judgment, academic-integrity]
methods: [qualitative-research, longitudinal-research]
institutions: [governance]
ethics: [ai-use-disclosure]
level: [higher ed]
audience: [instructors, administrators, researchers]
research_method: [interviews]
page_kind: [evaluation]
sources: ['raw/papers/student-judgment-instructor-student-governance-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Following 21 university faculty in mainland China across four annual interview waves from October 2023 to October 2026, Meng and colleagues show that course rules for [[generative-ai|generative AI]] never settled into stable [[educational-policy-ai|policy]]. Twelve of the 18 instructors who completed all four waves moved from blanket prohibition to selective accommodation and then back to renewed concern, as students began chaining several models to generate, check, grade, and revise their own coursework. Instructors could still see that AI had been used — [[ai-use-disclosure|disclosures]] and process logs worked as paperwork — but they could no longer infer whether students had done any independent disciplinary thinking. The authors name this divergence the governability–assessability gap and argue for lightweight coursework that makes student judgment observable rather than merely traceable.

## Key Findings
1. **Governance moved in cycles, not toward acceptance.** Twelve of the 18 instructors who completed all four waves moved from prohibition to selective accommodation to renewed concern; three early supporters converged on similar worries by the final year.
2. **Blanket bans collapsed because they could not be enforced.** All 12 in the dominant trajectory replaced outright prohibition with tiered permissions, disclosure statements, and process logs once AI became an ordinary part of search, writing, and programming.
3. **Accommodation rested on a conditional bargain.** Rules felt workable only while instructors believed students kept the verifying, critiquing, and revising for themselves, rather than handing those steps to a model.
4. **Students delegated the oversight itself.** By Wave 4, students ran assignments through several models that cross-checked citations, graded drafts, and revised until every model approved, leaving few detectable errors.
5. **Accurate submissions stopped counting as evidence.** Error-free, rule-compliant work told instructors little about independent competence, and one instructor said they would rather read work with [[hallucination-risk|hallucinated citations]] that students had clearly written.
6. **Discipline anchored the exceptions.** Both medical instructors held firm restrictions across all four years on clinical-accountability grounds, while one philosopher dismissed AI's relevance to the discipline throughout.
7. **The proposed response is targeted coursework, not surveillance.** The authors recommend pre-AI commitments, artifact-anchored follow-ups, model-adjudication tasks, and separating disclosure logs from the assessment of competence.

## Four years, four trajectories
The study followed 21 faculty members in [[higher-ed|higher education]] across 14 disciplines, from anthropology and [[creative-writing|creative writing]] to medicine and [[engineering-education|mechanical engineering]], interviewing each of them every October from 2023 to 2026 for sessions of roughly 45 to 65 minutes. Eighteen completed all four waves, an 85.7% retention rate; the three who withdrew left for a job change or health reasons and were excluded from the trajectory classification. Interviews were conducted in Chinese and analyzed through [[qualitative-research|reflexive thematic analysis]] combined with [[longitudinal-research|longitudinal]] case analysis.

The dominant path ran from resistance through accommodation to renewed doubt; 12 participants followed it, with transitions arriving as much as a wave apart. Three others supported [[student-ai-interaction|student AI use]] from the start and ended in the same place. Two medical faculty never loosened their [[academic-integrity|integrity]] rules, and one philosopher never saw the technology as relevant to [[philosophy-of-ai-in-education|philosophical]] inquiry at all.

The authors report no clear association between trajectory and gender, age, or campus location, including peripheral campuses roughly 40 km from their city centers. The clearest clustering was disciplinary: both medical instructors stayed restrictive, while three of the early supporters taught [[physics-education|physics]] or [[cs-education|computer science]] — though a computer scientist also followed the dominant path, so discipline shaped the starting point rather than determining it.

## From prohibition to conditional accommodation
In Wave 1, all 12 [[teacher-role|instructors]] in the dominant trajectory banned [[generative-ai|generative AI]] outright, arguing that unassisted reading, reasoning, writing, coding, and revising were the learning — the [[critical-thinking|thinking]] they were grading — not the deliverable. Enforcement consumed their teaching time: [[ai-detection|AI-text detectors]], attention to writing style, comparisons with a student's earlier work, and oral explanations of process. Several also moved weight toward in-class writing, paper-and-pen exams, and oral tasks, and some began asking for drafts and revision histories because final submissions alone no longer demonstrated authorship.

By Waves 2 and 3, every one of the 12 had replaced bans with conditional permission. Every one had concluded that total prohibition was unenforceable, and several had watched legitimate student use that did not resemble the cheating they feared. What made accommodation feel safe, however, was not the technology but the paperwork: tiered permissions calibrated to course goals and task type, disclosure statements naming the tool, the stage, and the questions asked, and process records showing how generated material was verified and revised. As one instructor put it, AI "gradually became governable." That arrangement is what the authors call provisional governance — workable only under assumptions about how students divided cognitive work with the tool.

## When students delegate the oversight
Wave 4 broke those assumptions. Instructors described students chaining [[llm|large language models]] — one to read the assignment, another to draft it, a third to write the related work — then clearing the conversation windows and having several models grade and revise the result until all of them approved. One instructor's account of a [[meta-analysis-systematic-review|literature review]] — search, compile, cross-check for hallucinated citations, repair, repeat — ended with the observation that students were "zero percent intellectually involved" even though the final text contained no serious errors.

This is the delegation of oversight: [[evaluative-judgment|evaluative judgment]], the appraisal work instructors treated as the learning target, was itself outsourced. Once models audited each other, [[ai-use-disclosure|disclosure]] and revision logs still documented that checks happened without showing who performed them. The authors trace a sequence of questions that lost diagnostic power — who produced this work, how was it produced, and finally what does this process show the student knows or can do. [[assessment-validity|Assessment validity]] and [[governance|governance]] came apart: instructors could regulate AI use and simultaneously lose confidence in what a compliant submission demonstrated, a pattern consistent with the wider literature on [[cognitive-surrender|cognitive surrender]] under [[agentic-ai|agentic]] workflows.

## Coursework that elicits judgment
The design response is deliberately small, and it starts from a constraint the data make vivid: open-ended [[reflection|reflections]] justifying edits can themselves be generated, so asking for more prose about process solves nothing. Instead, the authors propose four lightweight mechanisms. [[scaffolding|Scaffolded]] pre-AI commitments capture a time-stamped hypothesis, decomposition, or shortlist of sources before any model is consulted. Artifact-anchored micro-defenses sample one or two pivotal claims from a submission and ask for a brief oral or in-platform justification. Diagnostic and model-adjudication tasks make critique the graded deliverable by supplying a flawed output or two conflicting responses.

The fourth recommendation is institutional: decouple traceability logs from core [[assessment|assessment]]. Exhaustive prompt logging costs faculty time, turns the relationship adversarial, and penalizes students who use AI for legitimate peripheral support such as language polishing or [[accessibility|accessibility accommodations]] — or who simply have less access to paid models. Concentrating checkpoints on decisions that matter keeps the evidence burden manageable.

## What this means for practice
- **Instructors.** Design at least one checkpoint per assignment that captures student reasoning before a model is consulted, and grade that artifact rather than the polish of the final submission.
- **Instructors.** Do not treat a disclosure statement or revision log as proof of learning; ask a short, targeted question about a specific claim in the submitted work.
- **Administrators.** Stop buying detection and monitoring capacity as the answer to AI use and fund assessment redesign, including oral and in-class components, instead.
- **Faculty developers.** Build workshops around the governability–assessability distinction so instructors can see why a rule that is easy to enforce may still yield unusable evidence.
- **Developers.** Separate disclosure metadata from competence evidence in courseware, and give instructors a two-minute micro-checkpoint tool tied to a single artifact.

## Limitations
- The dataset is 21 faculty interviews; there are no student interviews, no observed interaction logs, and no outcome measures, so every claim about student workflow is an instructor's inference.
- Eighteen complete cases are spread across 14 disciplines, leaving most groups at one or two instructors, which supports clustering observations but not claims about disciplines.
- Annual October interviews capture year-to-year shifts but miss within-term transitions, even though model capability and institutional guidance changed during the same period.
- All participants taught at institutions in mainland China, where domestic and international models reached parity on a different timeline than in other systems.
- Trajectory labels rest on researchers' consensus coding, with no independent check against syllabi, policy documents, or student records.

## Citation
Meng, Y., Zhan, J., Chen, R., Zhang, Y., Yang, P., Lu, H., & Chen, H. (2026). [*What Counts as Evidence of Student Judgment? A Four-Year Longitudinal Study of Instructor--Student Governance and Accountability in AI-Assisted Coursework*](https://arxiv.org/abs/2612.09002). arXiv preprint (PACMHCI).
