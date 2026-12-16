---
title: "Design and preliminary validation of an AI enhanced game based learning environment for computational thinking in upper secondary education"
published: "2026-10-30"
created: "2026-11-02T09:12:23-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
sources: ['raw/papers/hengsawat-ai-game-based-learning-computational-thinking-2026.md']
source_url: "https://doi.org/10.1007/s44217-026-02362-4"
doi: "10.1007/s44217-026-02362-4"
confidence: high
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [cs education, stem education]
level: [secondary, k 12]
audience: [instructors, educational technology developers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
foundations: [computational-thinking]
pedagogy: [game-based-learning, constructivist, scaffolding, problem-based-learning]
technology: [generative-ai, adaptive-learning, pedagogical-agent]
methods: [design-based-research]
---

> **Synthesis:** Hengsawat, Junruang, and Kanjug (2026) report a Type I developmental study that builds and preliminarily validates a [[generative-ai|generative-AI-enhanced]] [[game-based-learning|game-based learning]] environment for [[computational-thinking|computational thinking]] in upper [[secondary-education|secondary school]]. Built on Roblox inside an authentic Smart Greenhouse (IoT) scenario, it bundles six components: [[problem-based-learning|problem-based]] scenarios, a resource room, collaborative spaces, a CT enhancement center, [[adaptive-learning|adaptive]] [[scaffolding|scaffolding]], and an AI coaching system pairing a GPT-4 non-player character with a rule-based difficulty engine. Expert appraisal met the item–objective congruence threshold on most criteria before revision, then 30 Grade 11 students in northeastern Thailand used it across eight weekly sessions in a one-group pretest–posttest design. CT scores rose 3.07 points on a 20-point test and achievement rose 5.90 points on a 15-item test, and students reported high satisfaction across six [[technology-acceptance-model|technology acceptance model]] dimensions. The authors stress that this design cannot attribute those gains to the environment or any component within it.

## Key Findings

1. **Feasible, but unevenly appraised.** The build ran for eight 60-minute sessions with the [[teacher-role|teacher]] as facilitator; 37 of 47 criteria cleared the expert-agreement threshold, with content rated highest, media and technology weakest (7 of 11 met) and [[learning-design|instructional design]] close behind (20 of 26).
2. **CT total rose 3.07 points.** Scores climbed from about 15.7 out of 20 to about 18.8, with the spread among students shrinking sharply as scores approached the ceiling.
3. **Four of five dimensions moved; algorithm design did not.** Decomposition, pattern recognition, abstraction and evaluation all improved significantly after correction for multiple tests; algorithm design barely moved and did not reach significance.
4. **Achievement gains were larger and coarser.** Scores rose from 7.27 to 13.17 on a 15-item test, a 5.90-point gain on an instrument whose pilot reliability was only moderate.
5. **Both distributions hit the ceiling.** All 30 students reached the top CT band at posttest against half the class at pretest, and almost all reached the top achievement band, which inflates the standardized effect sizes.
6. **Acceptance was high but shallow.** Satisfaction was high overall across six dimensions and highest for CT-skills support, though the ease-of-use scale was unreliable.

## Six components and a two-role AI

The transferable design idea is that "AI support" becomes two operationally distinct roles rather than one [[conversational-ai|chatbot]]. The coach is learner-initiated and dialogic: a GPT-4 [[pedagogical-agent|non-player character]] reached through an API, with messages routed to an intermediary server where tokenization and intent classification extract problem context. A prompt of roughly 150–300 Thai words forbids direct answers, requires hints mapped to the five CT dimensions, and caps replies at two to three sentences, with temperature at 0.2–0.4 and history at three or four turns. The second role is system-initiated and behavioral — a rule-based engine with a basic [[machine-learning|machine learning]] component that calibrates difficulty from time-to-solution, logical-error rate, and hint-request frequency. That split makes the environment genuinely adaptive, and it operationalizes [[constructivist|constructivism]] contingent tutoring instead of answer dispensing.

## Where the gains appeared, and where the instrument ran out

The dimension profile tracks what the environment emphasized, not a uniform lift: abstraction moved most (d_av = 1.89), then evaluation (1.53), pattern recognition (1.32), and decomposition (1.07). Algorithm design was flat on the full sample, partly by measurement — 33.3% of students had already hit that dimension's maximum at pretest. An exploratory subset of the 20 students below it rose from 2.95 to 3.50 (p = .012, d_av = 1.05), which the authors label hypothesis-generating only, since conditioning on baseline invites regression to the mean. Achievement carries the same signature: 46.7% sat in the lowest band at pretest and 96.7% in the highest at posttest, compressing variance and inflating d_av. Raw gains of 3.07 and 5.90 points are the summaries the authors prefer.

## Why the authors refuse a causal claim

Type I developmental research was chosen over the multi-cycle theory generation of [[design-based-research|design-based research]] because the aim was one product, documented and initially validated within a bounded cycle. That leaves one-group validity threats intact; the supplementary analyses only contextualize them. Pre–post correlations were near zero (total r = .05), not the pattern a uniform practice effect would produce, yet item familiarity cannot be excluded. Students above the pretest median (n = 12) still gained d_av = 2.49, more than regression alone would predict. Nothing separates the bundle, though: coach, adaptive engine, collaboration, instructional time, and repeated testing arrived together, and the logs collected were never analyzed, so no mechanism claim is testable here.

## What this means for practice

- **Instructors.** Treat this as a pilot, not a validated intervention: the authors position it as ready for controlled evaluation, and the 3.07-point gain is causally unattributable by design.
- **Instructors.** Brief students to use the coach as a hint source, not an answer key — direct solutions are prohibited and replies capped at two to three sentences — and plan for follow-up questioning.
- **Instructors.** Do not assume uniform dimension coverage: algorithm design did not move in the full sample and a third of students were already at its ceiling, so schedule that work separately.
- **Designers of instructional materials.** Copy the two-role architecture and budget an expert review round: ten of 47 criteria fell below 0.50 IOC and were fixed only because appraisal preceded validation.

## Limitations

- The sample was 30 Grade 11 students (10 male, 20 female) in one intact class at one school in northeastern Thailand, with no control condition, leaving testing, maturation, history, and expectancy effects open.
- Ceiling compression disqualifies the standardized effects as magnitude estimates: all 30 students reached the top CT band at posttest, 83% of posttest dimension ratings sat at the four-point maximum, and 33.3% were at the algorithm-design maximum at pretest.
- The achievement test had KR-20 = 0.60 with two near-zero or negative-discrimination items, and the answer key was not archived, so validation-phase item statistics were unobtainable.

## Citation

Hengsawat, P., Junruang, C., & Kanjug, I. (2026). [*Design and preliminary validation of an AI enhanced game based learning environment for computational thinking in upper secondary education*](https://doi.org/10.1007/s44217-026-02362-4). *Discover Education*, 5, 1276.
