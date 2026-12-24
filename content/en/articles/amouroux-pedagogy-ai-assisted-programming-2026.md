---
title: "Towards a pedagogy for deliberate AI-assisted programming in computer science education"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Edouard Amouroux", "Michael Cowling", "Thanh Pham", "Tom Hyunh"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3353"
source_url: "https://doi.org/10.65106/apubs.2026.3353"
evidence_context: educational
page_kind: [framework]
research_method: [design and evaluation study]
methods: [design-based-research, mixed-methods-research]
discipline: [cs education, information technology]
level: [higher ed, undergraduate]
audience: [curriculum designers, instructors, researchers]
foundations: [learning-design, cognitive-offloading, critical-thinking]
pedagogy: [cognitive-load-theory, productive-failure, scaffolding, metacognition, problem-solving, reflection]
technology: [generative-ai, prompt-engineering]
assessment: [assessment-validity, academic-integrity]
sources: ["raw/papers/amouroux-pedagogy-ai-assisted-programming-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Amouroux et al. (2026) propose a five-stage pedagogical framework for deliberate AI-assisted programming in first-year computing. They argue that the question is not whether students may use [[generative-ai|generative AI]] but how its use is structured. The model draws on the team's introductory teaching, published studies of novice AI-assisted coding, and software engineering practice. It sequences problem decomposition and [[prompt-engineering|requirements-to-prompt framing]] before any prompting, then structured prototype interaction, code engagement, and [[reflection|retrospective reflection]]. Each stage answers a documented failure: premature prompting, vague requests, uncritical acceptance of generated code, or bypassed guardrails. Design choices rest on [[cognitive-load-theory|cognitive load theory]] for [[cognitive-offloading|selective offloading]], [[productive-failure|productive failure]] for delaying AI, and the expertise reversal effect for [[scaffolding|scaffolding]] that fades. The paper reports no results: it offers a first design cycle, the framework, and an evaluation plan for two first-year cohorts.

*This page summarizes a conceptual paper. It reports no new data: the framework is derived from the authors' teaching experience, prior empirical studies of novice AI-assisted programming, and established software engineering practice.*

## Key Findings
1. **The debate is about structuring use, not permitting tools.** The authors frame generative AI as a structured-use question, so educators must design conditions that keep reasoning and responsibility with students.
2. **Problem decomposition comes before any AI contact.** Students clarify the task structure and outline an approach first, protecting the reasoning that early outsourcing removes.
3. **Prompts are framed from requirements and constraints.** Prompting is treated as an interactive reasoning process, not a request for surface functionality.
4. **Prototype interaction is iterative refinement.** Students use AI step by step to modify and extend an emerging solution rather than accepting a single generated answer.
5. **Students must read, trace, debug, and edit generated code.** Direct code work keeps student decisions visible and counters the autocomplete-dependent pattern reported in prior studies.
6. **Reflection closes the cycle.** Students review what worked, what failed, and how the solution evolved, making the AI exchange a source of monitoring and learning.
7. **Three theories justify specific design choices.** Cognitive load theory permits offloading boilerplate but not reasoning, productive failure motivates decomposition first, and the expertise reversal effect calls for scaffolding that fades.

## Why the problem is pedagogical
Students already meet generative AI tools in everyday study, while professional software work shifts from line-by-line implementation toward intention specification and guided revision with AI. First-year students therefore must build foundational programming knowledge while using tools that produce working solutions cheaply.

Novices often lack the disciplinary understanding to evaluate, test, or adapt generated solutions, and the [[metacognition|metacognitive]] capacity to interpret requirements and regulate their reasoning. Prior studies describe premature prompting, an "autocomplete-dependent" relationship with code, and vague prompts aimed at surface functionality. Broader research warns that poorly structured reliance may encourage cognitive offloading and thinner skill development. The authors treat this as a [[learning-design|learning design]] problem and ask how a staged framework can preserve [[problem-solving|problem solving]], code understanding, and metacognitive awareness without eroding [[critical-thinking|critical thinking]].

If students generate working code without explaining, testing, or adapting it, the authors argue that neither learning nor sound judgment has occurred. They tie this to [[assessment-validity|assessment validity]] and [[academic-integrity|academic integrity]], since both depend on demonstrated reasoning.

## Five stages and the theory behind them
The framework runs across five moments before, during, and after AI use. Students first decompose the problem, identifying task structure and clarifying requirements, then frame requirements as prompts stating intent and constraints. Structured prototype interaction treats AI as a partner in incremental refinement. Code engagement requires students to read, trace, debug, and edit what is generated. Retrospective reflection closes the cycle by examining what worked and what failed.

Each stage is matched to a failure pattern from the literature: premature prompting, vague surface-focused requests, uncritical acceptance of code, and bypassed guardrails. Three theories explain the sequencing. Cognitive load theory justifies selective offloading of boilerplate but not reasoning. Productive failure explains why decomposition precedes AI contact: grappling with structure creates the difficulty that supports learning. The expertise reversal effect explains why the design is novice-specific and its scaffolding should fade as competence grows. Planned classroom observations will refine, not validate, the framework.

## How the team plans to test it
The paper is the first design cycle of a design-based research study. The framework becomes a reusable workshop for two first-semester courses, Computer Science and Information Technology, where students complete individual Python tasks. Participants will be first-year students in 2027 Semester 1, about 200 per course, with prior experience captured by a short entry questionnaire.

Evaluation triangulates what students report against what they did. A post-workshop survey maps onto the five stages, pairing five-point Likert items on confidence and behavior with open items on reasoning. An in-house platform records prompts, interaction traces, iterative artifacts, and written reflections. Closed items will be summarized descriptively, and open responses and traces analyzed thematically using the stages as an initial deductive frame.

## What this means for practice
- **Instructors.** Require decomposition and a written prompt plan before students open an AI tool, then have them trace, debug, and edit the generated code.
- **Curriculum designers.** Sequence the five stages into first-year programming tasks rather than leaving AI use to informal choice.
- **Assessment designers.** Ask for artifacts that make reasoning, prompt framing, and code revision visible, so validity does not rest on final code alone.
- **Educational technology developers.** Log prompts, traces, and reflections so process evidence can be compared with self-report.

## Limitations
- No empirical results yet: this is the first design cycle, reporting a framework and an evaluation plan.
- The framework was assembled from teaching experience, selected prior studies, and software engineering practice, with no separate validation study.
- Evaluation will run in two introductory courses at one university with volunteers, limiting generalization.
- The design is deliberately novice-specific, so its stages and fading scaffolding may not suit advanced learners, and students may bypass the staged process.

## Citation

Amouroux, E., Cowling, M., Pham, T., & Hyunh, T. (2026). [*Towards a pedagogy for deliberate AI-assisted programming in computer science education*](https://doi.org/10.65106/apubs.2026.3353). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 462–467).
