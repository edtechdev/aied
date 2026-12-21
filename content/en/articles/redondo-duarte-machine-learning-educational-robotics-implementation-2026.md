---
title: "Machine learning and educational robotics, an implementation in initial university teacher training and for practicing teachers in primary education"
created: "2026-12-21T17:03:34-05:00"
updated: "2026-12-21T17:03:34-05:00"
published: "2026-02-27"
type: article
authors: ["Sara Redondo-Duarte", "Daniel Pattier", "Adrian Neubauer", "Jose-Manuel Sáez López"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1778718"
source_url: "https://doi.org/10.3389/feduc.2026.1778718"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [teacher education, stem education]
level: [higher ed, primary education]
audience: [instructors, faculty developers, researchers]
foundations: [computational-thinking]
pedagogy: [constructivist, self-efficacy]
technology: [educational-robotics, machine-learning]
sources: ["raw/papers/redondo-duarte-machine-learning-educational-robotics-implementation-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [computational-thinking, constructivist, educational-robotics, inclusive-learning, machine-learning, quantitative-research, self-efficacy, self-report-measures, teacher-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Redondo-Duarte et al. (2026) evaluate a hands-on training sequence in visual block programming, [[educational-robotics|educational robotics]] and introductory [[machine-learning|machine learning]] for future and practicing primary teachers. The study uses a [[quantitative-research|quantitative]], quasi-experimental design with 170 participants in Spain: first-year pre-service teachers at a public [[higher-ed|university]] and in-service primary teachers in seven schools, working with micro:bit boards, Maqueen robots and MakeCode. Instruction followed Papert's [[constructivist|constructionism]] and covered sequences, loops, conditionals and sensors. After the intervention, pre-service teachers outscored practicing teachers on a coding, robotics and machine learning knowledge test and reported stronger [[self-efficacy|technological self-confidence]], especially for block programming and game engines. Group membership was the only significant predictor of test performance, although the model explained little variance. The authors conclude that structured initial training develops [[computational-thinking|computational thinking]] and confident technology use more effectively than accumulated classroom experience, and recommend ongoing professional development for in-service teachers; the nonrandom groups, short duration and self-report attitude scales limit causal and long-term claims.

## Key Findings
1. Pre-service primary teachers outscored practicing teachers on a test of coding, robotics and machine learning knowledge after the same training sequence.
2. Group membership was the only significant predictor of knowledge test performance; teaching experience and gender did not predict it.
3. Pre-service teachers reported stronger perceived competence than practicing teachers in block programming and in using game engines for educational purposes.
4. Both groups rated programming highly as a resource for including students with special educational needs, and pre-service teachers agreed more consistently.
5. Correlations showed that knowledge of sequences, loops and conditionals formed a coherent cluster of basic programming concepts in both groups.
6. Practicing teachers linked programming-based innovation to curricular applications more consistently, especially in mathematics, natural sciences and social studies.

## Design and instrumentation

The study ran during the 2024-2025 academic year in seven schools and one public university. Its non-probabilistic purposive sample was 170: 83 first-year undergraduates in a [[primary-education|Primary Education]] degree and 87 in-service primary teachers. Both groups received the same four sessions, materials, duration and objectives, using micro:bit boards with temperature and light sensors, Maqueen robots and the micro:bit MakeCode environment.

Dimension 1 used the Coding, Robotics and Machine Learning Test (CRMT), a 10-item knowledge test whose items had Aiken's V values greater than 0.75 from 11 expert judges and Cronbach's alpha above 0.80. Dimension 2 used three Likert-type scales with Aiken's V greater than 0.75; internal consistency was 0.918 for teachers and 0.911 for students.

## Knowledge outcomes and the group gap

After the intervention, university students averaged 6.31 out of 10 on the CRMT and practicing teachers averaged 5.59 out of 10. Levene's test (p = 0.053) supported equality of variances, and an independent-samples t-test found the difference significant (p = 0.002) with a small-to-medium effect size (Cohen's d = 0.441). In the multiple regression, the model was significant, F (3,166) = 3.19, p = 0.025, but explained 5.4% of the variance (R2 = 0.054; adjusted R2 = 0.037). Only group membership was significant (B = 1.132, β = 0.337, t = 2.58, p = 0.011): students scored on average 1.13 points higher than teachers after controlling for experience and gender. Teaching experience (B = 0.025, p = 0.345) and gender (B = 0.199, p = 0.530) were not significant.

## Attitudes, curricular links and inclusion

On the Likert items, students scored higher in programming knowledge, knowledge of machine learning, perceived importance of machine learning, prior block programming experience, game engine programming, block programming for primary content, art and music, and support for students with special educational needs (Mann-Whitney U tests, all p < 0.01; effect sizes r = 0.22 to 0.31). Practicing teachers scored slightly higher on natural sciences (3.13 versus 3.01). Spearman correlations were strong within basic programming concepts in both groups; in teachers, sequences, loops and conditionals correlated at ρ = 0.781, ρ = 0.697 and ρ = 0.819, and the student pattern was similar. Teachers also linked programming-based educational innovation to mathematics (ρ = 0.663) and natural sciences (ρ = 0.575), while students linked block-based programming to primary content (ρ = 0.558). Both groups rated the [[inclusive-learning|inclusive potential]] of programming highly.

## What this means for practice

- **Instructors.** Treat block programming and robotics as a way to teach sequences, loops and conditionals explicitly; the intervention paired programming concepts with working micro:bit and Maqueen builds.
- **Faculty developers.** Put the sequence at the front of [[teacher-education|initial teacher education]], then add game engines and machine learning once basic concepts are secure; the study attributes the pre-service advantage to recent formal training rather than accumulated experience.
- **Curriculum designers.** Plan for cross-curricular use, connecting programming and robotics to mathematics, natural sciences and social studies; teachers already see those links more consistently than pre-service teachers do.
- **Policymakers.** Fund sustained professional development for in-service primary teachers, with time and materials, because teaching experience alone did not predict knowledge of computational concepts or machine learning.
- **Researchers.** Replicate with random assignment, pre-test measures and longer follow-up; the present design cannot separate the intervention from pre-existing group differences.

## Limitations

- The sample was non-probabilistic and groups were formed from existing classes, so selection bias and weak causal inference remain; no control-group contrast is reported despite the design describing one.
- The gender imbalance in the pre-service group (92.8% female) and in-service group (48.3% female) limits analysis of gender differences in response to the intervention.
- The intervention was short and confined to seven schools and one university, so long-term retention and transfer to actual classroom practice are unknown.
- The instrument combines a knowledge test with [[self-report-measures|self-report Likert scales]]; self-perception may not match observed classroom use.
- The reported Mann-Whitney result claims differences on 10 variables while the accompanying table lists 8, a reporting inconsistency readers should note.

## Citation

Redondo-Duarte, S., Pattier, D., Neubauer, A., & Sáez López, J. (2026). [Machine learning and educational robotics, an implementation in initial university teacher training and for practicing teachers in primary education](https://doi.org/10.3389/feduc.2026.1778718). Frontiers in Education, 11, 1778718.
