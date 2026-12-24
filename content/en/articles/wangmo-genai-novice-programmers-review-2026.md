---
title: "GenAI and novice programmers’ conceptual understanding: A systematic review"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Sonam Wangmo"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3134"
source_url: "https://doi.org/10.65106/apubs.2026.3134"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, curriculum designers, researchers]
foundations: [learning-design, limitations-in-aied-research]
pedagogy: [problem-solving, reflection]
technology: [generative-ai]
assessment: [assessment-validity, learning-gains]
ethics: [ai-misuse-learning-harm]
sources: ["raw/papers/wangmo-genai-novice-programmers-review-2026.md"]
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
> **Synthesis:** Wangmo (2026) synthesizes 16 empirical studies of [[generative-ai|generative AI]] in introductory higher education [[cs-education|computer science education]] to ask whether AI help builds novice programmers' conceptual understanding or only working code. The review applies a three-part framework: understanding programming constructs, reasoning about program behavior, and holding a mental model of program execution. Evidence is strongest for the first dimension, mixed for the second, and almost absent for the third. Several studies found that better task completion, productivity, or [[learning-gains|learning gains]] did not consistently signal deeper understanding. Students used AI in varied ways, from code generation to debugging and iterative questioning, and the review argues that these differences may explain the inconsistent results. Wangmo concludes that benefits cluster at surface level and weaken as cognitive demands rise, and calls for measures such as explanation, prediction, and debugging tasks.

## Key Findings
1. **Basic programming constructs drew the most attention.** Understanding of constructs appeared in 14 studies, split evenly between direct and indirect contributions.
2. **Results at that first layer were mixed.** Some studies found gains in syntax comprehension and concept reinforcement, while others found no consistent advantage over alternative approaches or lesser AI use.
3. **Evidence on reasoning about program behavior is inconclusive.** Eleven studies addressed it, and several reported that AI-assisted learners did not reason more strongly about solutions or execution.
4. **Mental models of program execution are nearly unstudied.** Only two studies touched this dimension, both indirectly; none tested how GenAI shapes understanding of variables, memory, and state changes.
5. **Performance gains do not guarantee understanding.** Four studies found that improved productivity, task completion, or programming performance did not necessarily correspond to stronger learning outcomes.
6. **Reliance may undercut independent reasoning.** Several studies raised concerns that dependence on GenAI could limit independent reasoning and long-term retention, though one found that AI interactions prompted learners to justify and evaluate their understanding.
7. **Usage patterns vary widely and may explain the mixed results.** Seven studies examined how students used GenAI for code generation, debugging, questions, and iterative exchanges.

## Three layers of programming understanding
Wangmo (2026) organizes the review with a conceptual understanding framework drawn from computing education research. The first layer covers what variables, decision structures, repetition, functions, and data structures are for. The second covers tracing code, predicting output, and explaining why a program produces a particular result. The third covers how assignment, memory, and state changes interact during execution. Each study's contribution is classified as direct when conceptual outcomes were measured, and indirect when the study examined behaviors, perceptions, or performance that might influence understanding without measuring it. That distinction does real work here, because a study reporting faster completion or better grades may say nothing about [[problem-solving|problem solving]] with concepts. The review followed PRISMA guidance, searched IEEE Xplore, Scopus, and Google Scholar for 2022–2026 work, and screened 16 eligible empirical studies.

## Evidence thins as the concepts deepen
The construct layer attracted the most attention: 14 studies, evenly split between direct and indirect contributions. Within it, some studies reported positive outcomes from syntax assistance, code examples, concept explanations, and coding support. Others found limited or mixed learning gains, and several found that productivity or task completion improved without stronger understanding. At the reasoning layer, 11 studies offered five direct and six indirect contributions, and the picture was less consistent; several found no reasoning advantage for AI-assisted learners. The mental-model layer had two indirect contributions and no direct test. Wangmo draws the implication plainly: performance and completion are unreliable proxies for learning. For [[assessment-validity|assessment validity]], that means measuring explanation, prediction, and debugging rather than output alone. The gap is consequential because mental models of execution support debugging and transfer to new problems, while reasoning about behavior separates genuine understanding from pattern reproduction.

## How students use AI, and what it does to reasoning
Seven studies examined [[student-ai-interaction|student-AI interaction]] during programming tasks. Students used GenAI to generate code, debug, ask questions, and iterate on attempts. Wangmo reads this variation as a possible explanation for mixed outcomes at every layer: the effect may depend on how a learner engages, not only on the tool. Some studies warned that dependence could limit independent reasoning and long-term retention, and students in one study voiced that concern about ChatGPT themselves. Against that, another study found that AI-supported exchanges prompted learners to justify and evaluate their answers, a [[reflection|reflective]] move rather than a shortcut. The review treats these as competing possibilities rather than settled effects. Around these findings sit wider [[limitations-in-aied-research|limitations in AI education research]] about proxy measures and brief interventions, and the [[learning-design|learning design]] implication is to build tasks that require students to explain their reasoning. The risk of [[ai-misuse-learning-harm|misuse that harms learning]] is therefore less about cheating than about students appearing competent while understanding stays shallow.

## What this means for practice
- **Instructors.** Ask students to explain, trace, and predict code rather than submit only working programs, and make that reasoning visible in class.
- **Assessment designers.** Build explanation, prediction, and debugging tasks into grading so completion and productivity cannot stand in for understanding.
- **Curriculum designers.** Teach the mental-model layer explicitly, since AI support at the construct level does not reliably reach it.
- **Researchers.** Measure conceptual understanding directly and over longer periods, because current evidence rests on short, varied, often small studies.

## Limitations
- A systematic review of 16 empirical studies, so conclusions are bounded by what that literature measured and reported.
- Most included studies were small, based in specific courses and institutions, and run for short periods.
- Contributions at the construct and reasoning layers mix direct and indirect evidence, and the classification rests on the author's reading.
- Eligibility was limited to peer-reviewed English-language journal and conference papers from 2022 to 2026.
- No direct study of mental models of execution was found, leaving that dimension inferred rather than reviewed.

## Citation

Wangmo, S. (2026). [*GenAI and novice programmers’ conceptual understanding: A systematic review*](https://doi.org/10.65106/apubs.2026.3134). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 877–882).
