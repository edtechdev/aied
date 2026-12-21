---
title: "Heutagogy and generative AI: an empirical investigation of self-determined learning on deep learning outcomes"
created: "2026-12-21T17:03:34-05:00"
updated: "2026-12-21T17:03:34-05:00"
published: "2026-02-25"
type: article
authors: ["Ruiwen Song", "Amelia Alias", "Khairul Azhar Bin Jamaludin"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1760298"
source_url: "https://doi.org/10.3389/feduc.2026.1760298"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, thematic analysis]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
discipline: [statistics and data science education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, curriculum designers]
foundations: [agency, cognitive-offloading]
pedagogy: [self-directed-learning, metacognition, self-regulated-learning, reflection, scaffolding, self-determination-theory]
technology: [generative-ai]
assessment: [process-oriented-assessment, self-report-measures]
ethics: [ethics, ai-misuse-learning-harm]
sources: ["raw/papers/song-heutagogy-generative-empirical-investigation-self-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [agency, cognitive-offloading, ethics, generative-ai, metacognition, reflection, scaffolding, self-determination-theory, self-directed-learning, self-regulated-learning, self-report-measures, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Song, Alias, and Jamaludin (2026) ask whether a heutagogical deep learning framework can turn [[generative-ai|generative AI]] into a [[scaffolding|scaffold]] for [[self-directed-learning|self-directed learning]] instead of a shortcut around it. In a non-equivalent quasi-experiment, 300 [[undergraduate-education|undergraduates]] in a compulsory data science module either learned under the framework, which combined goal negotiation, a protocol for constructive AI use, and a weekly reflective portfolio, or under the standard instructor-led curriculum, with both groups free to use the same tools. The framework group reported higher deep approach scores, lower surface approach scores, and a marked gain in regulation of cognition, while knowledge of cognition did not move. Two validated self-report instruments supplied the outcome measures, and interviews and portfolios supplied the mechanism evidence. That evidence traces the gain to formalized critique of AI output and [[reflection]] on assumptions, which the authors frame through [[metacognition]], [[self-regulated-learning|self-regulation]], and [[self-determination-theory|self-determination theory]], and read as [[cognitive-offloading|offloading]] redirected into capability. They concede that non-randomized groups keep causal claims provisional.

## Key Findings
1. A heutagogical framework raised deep approach scores in an AI-rich data science module relative to a conventionally taught control group.
2. Surface approach scores fell sharply in the framework group while control students' surface tendencies barely changed.
3. Regulation of cognition gained more than any other measured outcome, whereas knowledge of cognition did not shift.
4. Requiring students to document prompts and justify why AI output fell short is the mechanism students named for revising their assumptions.
5. Coded interviews and portfolios showed far more constructive AI use and double-loop reflection in the framework group than among controls.
6. Framework students described a stronger sense of ownership after setting their own project criteria.

## The intervention: autonomy with mandatory critique

The eight-week study ran in a compulsory third-year module, Applied Data Science and Ethical Practices, at a [[higher-ed|university]] in China. Intervention students set their own capstone research question, methodology, and criteria for judging real-world applicability, and their instructors became [[teacher-role|orchestrators]] of learning. All students could use GenAI coding and analysis tools, but the framework group followed a structured protocol: generating comparative data models, drafting synthesis summaries, and identifying ethical constraints, with raw model output excluded from deliverables.

The second component was a weekly reflective portfolio. Process documentation recorded the prompt sequence and the initial output; critical justification asked why that output was insufficient for the student's self-defined goal and how the approach changed. The rubric rewarded revision of underlying assumptions, making double-loop learning an assessment criterion. Controls had the standard curriculum and the same unstructured access to GenAI, but no prompt records, critique, or reflective requirement, so differences can be attributed to the scaffolding rather than the tool.

## What the measures show

A mixed-design analysis of variance compared group and time on six outcomes. Group by time interactions were significant for all four study process subscales (deep motive F = 19.88, ηp2 = 0.063; deep strategy F = 24.05, ηp2 = 0.075; surface motive F = 15.12, ηp2 = 0.048; surface strategy F = 17.89, ηp2 = 0.057; all p < 0.001). The intervention group's deep motive and deep strategy rose by 0.76 and 0.77 points against 0.13 on both for controls, and its surface motive and surface strategy fell by 0.85 and 0.90 while control scores stayed relatively stable.

Regulation of cognition produced the largest interaction (F = 31.91, ηp2 = 0.097), the intervention mean rising from 3.55 to 4.32 against 3.52 to 3.60 for controls. Knowledge of cognition did not respond (p = 0.323). Portfolio reflection depth correlated with post-intervention regulation of cognition (r = 0.76, p < 0.001). Among 30 interviewees, double-loop reflection appeared for 80.0% of the framework group against 6.7% of controls, constructive use for 86.7% against 13.3%, and negotiated learning [[agency]] for 93.3% against 20.0%.

## Mechanism, meaning and open questions

Regulation of cognition covers planning, monitoring, and evaluating strategies; knowledge of cognition covers declarative awareness of those strategies and of one's own learning. The authors read the divergence as evidence that documentation and critique changed what students did more than what they believed about cognition, consistent with evidence that procedural skill responds faster to short instruction than declarative self-knowledge does. Self-set criteria and negotiated assessment also served autonomy and competence, and students described initial stress giving way to ownership.

The contribution is to give heutagogy an empirical test at the intersection of learning approaches theory and metacognitive regulation, answering critics who call it conceptually attractive but unvalidated. The study also advances a mechanism claim: [[ethics|ethically]] constrained use of generative AI, enforced through written justification, turned model output from endpoint to object of critique. The authors point toward programmatic, [[process-oriented-assessment|process-based assessment]], since summative tasks reward the finished product, and note that orchestration costs more time than didactic teaching, proposing LLM orchestration agents as one response.

## What this means for practice

- **Instructors.** Require prompt logs and a written case for why AI output falls short of the learner's own goal, and refuse raw output as a deliverable.
- **Assessment designers.** Score revision of assumptions rather than final polish, so double-loop reflection carries rubric weight.
- **Curriculum designers.** Give students authority over questions and criteria before adding AI protocols, since the scaffolding assumes self-defined goals.
- **Institutions.** Budget for orchestration workload and its feedback loops before scaling the model.
- **Researchers.** Test whether regulation gains persist and transfer without scaffolding, and add trace data to [[self-report-measures|self-report]] instruments.

## Limitations

- Groups were intact classes, so unmeasured differences may explain part of the effect.
- The intervention lasted eight weeks at one university in China, leaving transfer and other cultural contexts untested.
- Knowledge of cognition did not change, and the authors allow that longer exposure may be needed to alter declarative self-knowledge.
- Outcomes rest on self-report questionnaires, though interviews and portfolios triangulate them.
- The instructor role differed by condition, so the framework and the teaching model moved together.

## Citation

Song, R., Alias, A., & Jamaludin, K. A. B. (2026). [Heutagogy and generative AI: an empirical investigation of self-determined learning on deep learning outcomes](https://doi.org/10.3389/feduc.2026.1760298). Frontiers in Education, 11, 1760298.
