---
title: "Many hands make light work? Individual and collaborative interaction with a GenAI-powered multi-agent system: Effects on learning performance and critical thinking"
doi: "10.1111/bjet.70089"
created: "2026-10-04T10:42:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/bjet-many-hands-make-light-work-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [quasi-experiment, network analysis]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers]
pedagogy: [collaborative-learning, student-ai-interaction, self-regulated-learning]
technology: [generative-ai, pedagogical-agent]
methods: [quantitative-research, network-analysis]
foundations: [critical-thinking, human-ai-collaboration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-10-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Chu and Dai (2026) report that an eight-week quasi-experiment with 87 undergraduates tests what changes when learners work alone versus in pairs with a [[generative-ai|GenAI]]-powered [[agentic-ai|multi-agent]] system in an [[learning-design|instructional design]] course. The headline is a split rather than a clean win for collaboration: pairing with the system produced the strongest final design projects, while working alone with it produced the largest gains in critical thinking awareness — and collaboration actually nudged awareness slightly down. Process analyses trace the divergence: solo learners moved from recognizing a problem straight into analytical and evaluative processing, whereas pairs reasoned in a wider, more distributed way centered on shared understanding, with more off-task talk. Neither configuration beat the no-AI peer group on a basic knowledge test. In this study, then, the [[human-ai-collaboration|human AI collaboration]] configuration seems to steer which kind of [[critical-thinking|thinking]] gets activated rather than to raise thinking overall.

## Key Findings

1. Basic knowledge came out even: across the eight-week course, students in peer collaboration, solo multi-agent work and paired multi-agent work gained about the same on the knowledge test.
2. Final design projects did separate the groups: pairs working with the multi-agent system averaged 89.64 out of 100, clearly ahead of solo multi-agent students and unaided peer pairs, which finished close together.
3. The paired multi-agent group's project advantage was specific to that configuration: it stood above both solo multi-agent work and peer collaboration, while those two did not differ from each other.
4. Critical thinking awareness moved the other way: students working alone with the system gained most, about 0.41 points on average, unaided pairs stayed nearly flat, and pairs with the system slipped slightly below where they started.
5. Among the awareness contrasts, only solo work with the system reliably beat paired work; peer collaboration differed from neither, so the advantage came from working alone with the AI, not from the AI.
6. In the collaborative pairs, one partner did most of the talking: the less active student produced only about 28% of the pair's learner-initiated turns, so shared work was often one student working.
7. [[network-analysis|Epistemic network analysis]] separated the two AI-supported groups: solo learners' talk clustered around analysis and evaluation, while pairs' talk clustered around shared understanding with more distributed links — two different cognitive routes.

## How the comparison was built

Ninety-two undergraduates began the study in a micro-course instructional design course at a public university in eastern China; five were excluded for incomplete [[self-report-measures|questionnaires]] or missing final projects, leaving 87 (32 male, 36.8%; 55 female, 63.2%), aged 18 to 21. Working with intact classes, the authors assigned students to three conditions: peer collaboration without AI support (PC, n = 26, 13 dyads), individual interaction with the GenAI multi-agent system (MAS-IL, n = 33), and paired interaction with it (MAS-CL, n = 28, 14 dyads). All conditions ran for eight weeks under the same instructor with identical objectives, content and resources. Learning performance was measured by a 10-item knowledge test (KR-20 = 0.617 pre-test, 0.788 post-test) and a 100-point design project scored on a five-criterion [[rubrics|rubric]] (ICC = 0.871). Critical thinking awareness used a four-item scale (alpha = 0.774 pre-test, 0.924 post-test), and interaction was coded against Murphy's five phases with Cohen's kappa of 0.848.

## A task-dependent split in outcomes

The outcomes refuse to collapse into one winner. On the knowledge test, gains were statistically indistinguishable across conditions (χ²(2) = 0.825, p = 0.662), with close descriptive means (4.23 for PC, 4.24 for MAS-IL, 7.14 for MAS-CL). The design project told a different story: dyad- and individual-level scores differed significantly (χ²(2) = 9.09, p = 0.011), and Dunn's post hoc tests placed MAS-CL above both PC (p = 0.039) and MAS-IL (p = 0.014), while PC and MAS-IL did not differ. Critical thinking awareness reversed the pattern. Its gain scores differed by group (χ²(2) = 6.298, p = 0.043), but the largest gain belonged to MAS-IL (M = 0.41, SD = 0.57), with PC nearly flat (M = 0.06, SD = 1.02) and MAS-CL slightly negative (M = −0.04, SD = 0.61); only MAS-IL versus MAS-CL reached significance (p = 0.039).

## Two cognitive trajectories

Lag sequential analysis and epistemic network analysis read the divergence as two cognitive trajectories rather than two ability levels. Both groups' sequential patterns departed from chance (MAS-IL: χ²(25) = 127.88, p < 0.01; MAS-CL: χ²(25) = 38.90, p = 0.04), but the significant transitions differed. Individuals showed few dominant moves — notably Recognize → Analyze and an Evaluate → Evaluate self-transition — and their epistemic network clustered around analysis and evaluation, which the authors read as sustained internal monitoring beneath the overt sequence. Pairs produced a wider, more distributed set: reciprocal recognize ↔ analyze, analyze → evaluate, and transitions involving understanding and creation, with a network centered on understanding. Off-task exchanges were also more frequent in pairs, interpreted as rapport-building and grounding rather than distraction. ENA separated the groups along its horizontal axis (U = 861.00, p = 0.01, r = −0.33).

## What this means for practice

- **Instructors.** Align the human–AI configuration with the goal: use collaborative multi-agent interaction for complex sense-making and design tasks, and individual multi-agent interaction when critical thinking awareness or [[self-regulated-learning|self-regulation]] is the target, since only the individual group gained there.
- **Instructional designers.** When learners collaborate with peers and agents at once, build in explicit [[reflection|reflection]] or critical-thinking [[scaffolding|scaffolds]] to offset the reduced individual [[metacognition|metacognitive]] monitoring the authors observed, and structure participation so both partners contribute.
- **Program leaders and administrators.** Read the split honestly: the paired AI condition won on the design product but not on the knowledge test, so treat a project-score gain as evidence about one outcome, not about learning overall.
- **Researchers.** The explanatory mechanisms — cognitive load and diffusion of responsibility — are the authors' post hoc interpretations and were not tested; the paper itself calls for fully crossed or randomized designs to separate AI support from collaboration structure.

## Limitations

- The system ran on the Coze AI multi-agent framework with the DeepSeek [[llm|large language model]] at temperature 0.8, using four role-specialized agents with 3D [[ai-avatars-and-synthetic-instructors|avatar]]s and [[speech-and-voice-technologies|text-to-speech]]. The eight-week intervention was administered under IRB approval recorded as Zhejiang University [2025-17] and the paper was received in February 2026; the paper does not state the calendar dates of data collection. Both the model and the multi-agent tooling are tied to that window and have since moved on.
- The quasi-experimental design assigned by intact class, producing baseline imbalances in gender (χ²(2) = 13.51, p = 0.001) and major (χ²(12) = 150.87, p < 0.001). AI presence and collaboration structure varied together, and prior collaborative experience and prior course performance were not measured as covariates.
- The study sits in a single context — 87 undergraduates in one micro-course design course at one public university in eastern China — which the authors say limits generalizability across disciplines, educational levels and collaborative arrangements.
- Measurement was narrow: the knowledge test was short, only overall project scores were available rather than rubric dimensions, critical thinking awareness was four self-reported items, and the process analysis relied solely on dialogue data.
- Dyadic responses were not fully statistically independent, and turns from paired learners were tracked individually but aggregated at the condition level; the authors flag this as a reason for cautious interpretation of the process findings.

## Citation

Chu, X., Dai, H., & Zhai, X. (2026). [Many hands make light work? Individual and collaborative interaction with a GenAI-powered multi-agent system: Effects on learning performance and critical thinking](https://doi.org/10.1111/bjet.70089). *British Journal of Educational Technology, 00*, 1–25.