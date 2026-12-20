---
title: "Effect of the “Neuro-Adapter” generative AI environment on ninth-grade students’ spatial imagination skills across analytical and visual cognitive processing styles"
created: "2026-12-20T17:31:33-05:00"
updated: "2026-12-20T17:31:33-05:00"
published: "2026-07-23"
type: article
authors: ["Rawan Mahmoud Abu-Seif", "Alia Assali", "Abedalkarim Ayyoub"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1889349"
source_url: "https://doi.org/10.3389/feduc.2026.1889349"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [social sciences education]
level: [k 12]
audience: [instructors, researchers, curriculum designers]
foundations: [cognitive-offloading]
pedagogy: [scaffolding, cognitive-load-theory]
technology: [generative-ai, adaptive-learning]
assessment: [assessment]
ethics: [equity-in-ai-education]
sources: ["raw/papers/abu-seif-effect-neuro-adapter-generative-environment-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, assessment, cognitive-load-theory, cognitive-offloading, differential-effects-across-learner-groups, equity-in-ai-education, feedback, generative-ai, k-12, quantitative-research, scaffolding, visualization]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Abu-Seif et al. (2026) ask whether a generative AI learning environment, "Neuro-Adapter", can narrow the gap in spatial imagination between ninth-grade students with visual and analytical cognitive processing styles in geography. Using a quasi-experimental pre-test/post-test [[assessment]] with 45 students in one Palestinian [[k-12|school]], the study taught one class with the AI environment and the other with the standard textbook curriculum across a four-week geography unit. Framed as a [[quantitative-research|quantitative]] evaluation of [[generative-ai|generative AI]] as a cognitive [[scaffolding|scaffold]], it found that right-hemisphere dominant students scored higher at baseline, that the experimental group outperformed the control group afterward with a very large effect size, and that the processing-style gap inside the experimental group was no longer statistically significant. The authors read this as [[equity-in-ai-education|cognitive equity]] achieved through [[adaptive-learning|adaptive]] support, [[cognitive-load-theory|cognitive load]] relief, and [[cognitive-offloading|offloading]] of visualization to the system, while conceding the subgroup comparison was underpowered and the single-school design limits generalization.

## Key Findings
1. Students classified as right-hemisphere dominant outperformed analytical peers on the spatial imagination pre-test before any intervention.
2. The experimental group outperformed the control group on the post-test after the four-week unit.
3. The post-test advantage of the experimental group carried a very large effect size.
4. Within the experimental group, the post-test gap between holistic-visual and sequential-analytical students was no longer statistically significant.
5. The environment adapted its support to processing style, breaking spatial content into sequential text for analytical learners and supplying multi-angle visuals for visual learners.
6. The authors reframe the system as an operational equalizer rather than a way to change biological hemispheric dominance.

## How the environment adapted to processing style

The Neuro-Adapter was developed with the ADDIE instructional design model and built with Google's Gemini Pro API and the Flutter framework. A Cognitive Processing Style Inventory assigned students to right-hemisphere (holistic-visual) or left-hemisphere (sequential-analytical) dominance. For analytical learners the system decomposed three-dimensional geographic structures into sequential, textually annotated steps; for visual learners it supplied dynamic, multi-angle representations. Branching was triggered in real time by quiz performance, time-on-task thresholds, and hint requests, and support was meant to fade as mastery appeared.

The authors interpret the design through [[cognitive-load-theory]]: conventional map instruction imposes extraneous load on students who must mentally [[visualization|visualize]] three-dimensional landscapes from flat maps, and the system acted as an external processing unit so working memory could go to schema construction. They also invoke [[feedback]] research, noting that a wrong answer brought an immediate rotated map or highlighted border rather than a bare mark. Prompts were hardcoded and generation used a zero temperature setting (T = 0).

## Evidence on scores and the subgroup comparison

Two intact ninth-grade classes (N = 45, experimental n = 22, control n = 23) took part in one school. Baseline equivalence was checked with independent samples t-tests on general achievement (t = 0.17, p = 0.86) and spatial imagination (t = 0.25, p = 0.80). On the pre-test, right-dominant students averaged 7.76 (SD = 0.778, n = 25) and left-dominant students 5.45 (SD = 0.686, n = 20), t = 10.414, p < 0.001.

On the post-test the experimental group averaged 17.68 (SD = 1.086) against 10.96 (SD = 1.609) for the control group, t = 16.358, p < 0.001, with eta squared of 0.86. Inside the experimental group, holistic-visual students averaged 18.00 (SD = 0.775) and sequential-analytical students 17.45 (SD = 0.522), with 11 students per profile, df = 20, t = 1.936 and Sig = 0.067. The authors report Cohen's d = 0.58 for that comparison and describe the result as a failure to reject the null at the 0.05 level rather than proof of equivalence. They also withdraw their earlier framing of "whole brain dominance", writing that a four-week intervention does not scientifically alter biological cortical hemispheric dominance.

## What the study adds and where its claims remain contested

The study contributes a domain-specific generative AI scaffold for geography, an instructional-fidelity procedure in which the regular teacher delivered both conditions, and a design that targets [[differential-effects-across-learner-groups]] by stratifying on processing style. Theoretically, it casts the system as a cognitive prosthesis that harmonizes processing style with content type. The tension sits in the evidence: classes were assigned without individual randomization, the subgroup test rests on about 11 students per profile, and the authors report that a post-hoc power analysis showed limited ability to detect small differences. The instrument's internal consistency was 0.656, which they defend as acceptable for a multidimensional spatial test but which limits how precisely individual change can be read. The teacher's role also differed by condition, facilitator against lecturer, so software and pedagogy move together.

## What this means for practice

- **Instructors.** Use the tool as a scaffold that translates spatial content into sequential forms for analytical learners while the teacher keeps the narrative role.
- **Curriculum designers.** Build adaptive generative environments around hardcoded, curriculum-aligned prompts and a zero temperature setting.
- **Educational technology developers.** Route learners using quiz performance, time-on-task, and help-seeking signals, and plan for connectivity failures.
- **Policymakers.** Treat single-school trials as promising but insufficient, and fund larger replications before mandating adaptive platforms.
- **Researchers.** Pre-register subgroup comparisons, report their power, and add follow-up tests of persistence.

## Limitations

- The study used one school and two intact classes, limiting randomization and generalization.
- The total sample of 45 students left roughly 11 per subgroup in the experimental group, limiting statistical power.
- The test's alpha was 0.656, and 10 of its initial 30 items were removed after a small pilot.
- The intervention lasted four weeks, covered one unit, and included no delayed post-test.
- Teacher role differed by condition, facilitator against lecturer, entangling software with pedagogy.
- Assignment by class rather than by student, with analysis of covariance adjusting for pre-test covariates.

## Citation

Abu-Seif, R. M., Assali, A., & Ayyoub, A. (2026). [Effect of the “Neuro-Adapter” generative AI environment on ninth-grade students’ spatial imagination skills across analytical and visual cognitive processing styles](https://doi.org/10.3389/feduc.2026.1889349). Frontiers in Education, 11, 1889349.
