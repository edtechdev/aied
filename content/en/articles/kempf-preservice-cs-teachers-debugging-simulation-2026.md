---
title: "Enacted Diagnostic-Interventive Activities of Pre-Service Computer Science Teachers in a Debugging Simulation"
created: "2026-12-03T09:16:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
published: "2026-12-01"
sources: ['raw/papers/kempf-preservice-cs-teachers-debugging-simulation-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
discipline: [cs education, teacher education]
level: [higher ed]
audience: [instructors, researchers]
pedagogy: [scaffolding, problem-solving]
technology: [simulating-students, virtual-and-augmented-reality, generative-ai]
assessment: []
methods: [qualitative-research]
institutions: []
ethics: []
foundations: [teacher-role]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Kempf, Jaschke, and Jacobs built a [[virtual-and-augmented-reality|virtual reality]] simulation in which pre-service computer science teachers hold spoken debugging conversations with [[simulating-students|GenAI-simulated students]] that can talk in real time, edit and run Python code. Twelve pre-service teachers in [[cs-education|computer science education]] worked through three debugging scenarios each, and 1,009 coded activities across 36 scenarios showed a predominantly interventive repertoire: 62.9% of codings were interventions, with intervention implementation alone at 45.6%, against 37.1% diagnostic activity. Conversations almost always opened with a diagnostic question, but its share fell from 45.0% to 5.6% across the scenario, and half the scenarios ended without any check of whether the intervention worked. The study uses a simulation to make [[teacher-role|diagnostic teaching]] visible, and it finds the gap between what teachers report and what they enact.

## Key Findings
1. **Intervention dominated diagnosis.** Of 1,009 codings, 62.9% were interventive activities and 37.1% diagnostic; intervention implementation alone accounted for 45.6% (460 codings).
2. **Almost every conversation began diagnostically.** In 35 of 36 scenarios the first coded activity was a diagnostic question, and 28 opened with an open beginning.
3. **Diagnosis faded as the conversation proceeded.** Diagnostic questioning fell from 45.0% of activities in the first fifth of a scenario to 5.6% in the final fifth.
4. **Intervention peaked and then eased.** Intervention implementation rose from 22.5% in the first fifth to 61.2% in the fourth, then fell to 46.3% in the final fifth.
5. **Half the scenarios never checked the effect.** Evaluation was absent from the first two fifths of scenarios and reached 26.0% in the final fifth, but roughly half ended without a learning check.
6. **Reported and enacted repertoires diverged.** The card-sorting [[self-report-measures|self-report]] showed a broader diagnostic repertoire than participants actually used in the simulation.

## How the simulation worked

The environment is a VR classroom with simulated students that respond in real time and can edit and run code, so a pre-service teacher can question, intervene and observe the result. The [[generative-ai|GenAI]] student is the technical enabler: it lets a teacher candidate practice a debugging conversation without a real learner, and it makes the conversation recordable for analysis.

Twelve pre-service CS teachers each completed three debugging scenarios, giving 36 recorded conversations. Data included the recordings, cued retrospective think-aloud protocols and a post-interview with card sorting. Activities were coded into seven categories using [[qualitative-research|qualitative]] content analysis, then placed on a scenario timeline so their sequence could be examined.

## What the sequence reveals

The aggregate split matters less than the trajectory. Starting with a diagnostic question is the right instinct, and most participants had it. What decays is the diagnostic stance: as the conversation proceeds, teachers shift to implementing fixes, and the share of diagnostic questioning collapses. Evaluation appears late if at all.

The consequence is a familiar [[pedagogical-patterns|teaching pattern]] made measurable. A teacher who diagnoses briefly, intervenes at length and rarely checks the effect is not modeling the debugging cycle students are supposed to learn. The simulation exposes that gap in a way a self-report cannot, because the self-report said the repertoire was broader.

## Why the method matters for teacher education

The study's contribution is as much methodological as empirical. Simulated students give teacher educators a rehearsal space for diagnostic talk, and the timeline analysis gives them a way to show candidates where their own process breaks down. The card-sort comparison adds a caution: asking teachers what they do is not a substitute for observing what they do.

The limits are the usual ones for a small qualitative simulation study. Twelve participants, one simulation, three scenarios and a coding scheme that imposes categories on talk. The GenAI student's realism is assumed rather than validated against real learners, which matters because a simulated student may be easier to diagnose than a confused novice.

## What this means for practice

- **CS teacher educators.** Use simulated debugging conversations to rehearse diagnosis, and review the timeline with candidates rather than only the outcome.
- **Teacher candidates.** Close every debugging cycle with an explicit check of whether the fix worked; half the scenarios here did not.
- **Simulation designers.** Validate the simulated student against real learner behavior before treating diagnostic success as transfer.
- **Researchers.** Treat self-reported diagnostic repertoire as a hypothesis; the enacted repertoire was narrower.

## Limitations

- Twelve pre-service teachers, one VR simulation and three scenarios per participant.
- The GenAI-simulated student's realism is not validated against real students.
- Qualitative coding of 1,009 activities with a seven-category scheme; category boundaries are interpretive.
- The study describes one [[teacher-education]] context and does not test transfer to classroom teaching.

## Citation

Kempf, M., Jaschke, S., & Jacobs, S. (2026). [*Enacted Diagnostic-Interventive Activities of Pre-Service Computer Science Teachers in a Debugging Simulation*](https://arxiv.org/abs/2612.02721). arXiv:2612.02721.
