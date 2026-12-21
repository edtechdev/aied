---
title: "Leveraging artificial intelligence (AI) to enhance student engagement and academic performance in higher education"
created: "2026-12-21T13:55:32-05:00"
updated: "2026-12-21T13:55:32-05:00"
published: "2026-03-18"
type: article
authors: ["Abubakar Hassan"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13946-w"
source_url: "https://doi.org/10.1007/s10639-026-13946-w"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, survey]
methods: [mixed-methods-research, quantitative-research]
discipline: [business education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, administrators]
pedagogy: [student-engagement, scaffolding]
technology: [generative-ai, learning-analytics]
assessment: [summative-assessment]
sources: ["raw/papers/hassan-leveraging-artificial-intelligence-enhance-student-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, cognitive-offloading, critical-thinking, generative-ai, learning-analytics, mixed-methods-research, problem-solving, quantitative-research, scaffolding, self-regulated-learning, student-engagement, summative-assessment]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Hassan (2026) asks whether the value of artificial intelligence in teaching lies in how it is used rather than in access to it, comparing [[student-engagement]] and academic performance across three consecutive academic years in two [[undergraduate-education|undergraduate]] economics and business modules at a UK [[higher-ed|university]]. The [[mixed-methods-research]] design pairs [[quantitative-research|quantitative]] institutional [[learning-analytics]] records of independent study hours, attendance and assessment grades with a small post-intervention survey, and treats a year of unguided AI access and a year of [[scaffolding|scaffolded]] integration as contrasting conditions. Access to [[generative-ai]] tools is therefore held constant while pedagogical structure varies. Mediation analysis indicates that engagement rose under structured guidance and carried the effect on grades, whereas unguided access did not reliably raise engagement or performance and lowered [[summative-assessment|final examination]] results in one module. The author concludes that institutions should invest in instructional design and staff capability rather than tool provision alone. The qualification is the design: two modules, one instructor, small cohorts, a single engagement proxy and no random assignment.

## Key Findings
1. Unguided access to AI tools did not reliably improve academic performance and in one module was associated with lower final examination performance.
2. Structured, pedagogically guided AI use was accompanied by higher independent study hours and better attendance than in the unguided year.
3. Independent study hours met the study's test for mediation of the guided AI effect on performance, while the same test failed for unguided AI use.
4. Engagement remained positively associated with overall grades in both modules after attendance was controlled.
5. Structured AI use was associated with gains in problem solving and critical thinking, while communication skills showed weaker and less consistent evidence.
6. Students surveyed in the intervention year reported greater confidence, improved time management and appreciation of guided AI use, alongside concern about over-reliance.

## Design: three periods and a mediation test

The study follows two modules, BU31010 (Competition and Market Regulation) and BU32006 (Big Data Analytics for Business Transformation), taught by the same instructor. Period one is 2022/23, before ChatGPT-style tools were widespread; period two is 2023/24, when students had AI without guidance; period three is 2024/25, when AI use sat inside structured tasks, guidance and reflective activities. The quantitative dataset holds 31 student-level observations for BU31010 and 103 for BU32006, drawn from Blackboard VLE Analytics, the SEAtS attendance app and final module results in eVision; a post-intervention survey added perceptions from 9 students in BU31010 and 18 in BU32006.

A two-stage analysis follows. Probit and log-linear models test whether independent study hours predict guided use but not unguided use, which the author reads as mediation evidence for guidance. Regressions then decompose the effect into a direct path from unguided AI access, an indirect path through engagement and a total effect, each controlling for attendance. Estimates use ordinary least squares and are repeated with Robust Least Squares because of outliers and heteroskedasticity.

## What changed in the guided year

In BU31010 the total-effect models put unguided AI use at θ₁ = −3.80 and engagement at θ₂ = 9.5 for overall performance, and at θ₁ = −8.05 and θ₂ = 14.68 for the final examination, the component where guided use mattered most for [[problem-solving]]. BU32006 is gentler: unguided access is small and unstable, positive in OLS but not in the robust model, while engagement stays at θ₂ = 3.61. Against the unguided year, independent study hours rose 100% in BU31010 (p = 0.0226) and 118% in BU32006 (P = 0.0000), with attendance up 78% (p = 0.0271) and 52% (P = 0.0000). Survey responses agree: 72.2% rated decision-tree workshops helpful or extremely helpful, and 62.9% reported engagement gains.

## Mechanism, and the terms of the claim

Two explanatory threads run through the paper. The first is engagement: [[self-regulated-learning]] and sustained study effort are the route by which guidance becomes grades, in contrast to passive consumption of generated answers that risks [[cognitive-offloading]]. The second is task framing: guided students met AI inside scaffolded tutorials, workshops and case research, which the paper links to stronger [[critical-thinking]] on essays and reports, though that coefficient is marginal (θ₂ = 3.19, p < 0.1). The paper sets these results against studies finding no cognitive or communication benefit, such as Gerlich (2024), and against accounts treating access as the lever. It also flags integrity: unguided use was associated with cheating risk and superficial learning, so [[academic-integrity]] expectations are an enabling condition.

## What this means for practice
- **Instructors.** Treat AI as a task companion inside lessons, using guided tutorials, decision-tree or case workshops, and prompts that require students to justify and verify outputs instead of accepting them.
- **Curriculum designers.** Sequence AI use so early tasks model critique and verification, then fade support toward independent problem solving in later assessments.
- **Assessment designers.** Protect high-demand summative tasks, because unguided access depressed final examination performance, and add short reflective components that make student reasoning visible.
- **Faculty developers.** Build workshops around choosing and sequencing AI tasks within a module, since guidance skills rather than tool skills carried the measured gains.
- **Institutions.** Fund instructional design and staff development before adding licenses, and evaluate uptake through engagement and outcomes rather than usage counts alone.

## Limitations
- Two modules at one UK university, taught by one instructor, limit transfer to other disciplines and levels.
- Cohort sizes are uneven (31 and 103 student-level observations), and outcomes are compared by period rather than tracked for individuals.
- Periods were assigned by academic year, so cohort composition, wider AI familiarity and assessment changes cannot be separated from the intervention.
- Engagement is operationalized solely as logged independent study hours, which the author acknowledges cannot capture its multidimensional nature.
- The survey drew 9 and 18 respondents and is descriptive, so perceived gains are self-report, and the period-level mediation models leave causal ordering resting on modeling assumptions.

## Citation

Hassan, A. (2026). [Leveraging artificial intelligence (AI) to enhance student engagement and academic performance in higher education](https://doi.org/10.1007/s10639-026-13946-w). Education and Information Technologies, 31(11), 3835-3861.
