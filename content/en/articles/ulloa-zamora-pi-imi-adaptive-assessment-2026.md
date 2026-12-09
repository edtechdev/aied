---
title: "AI and adaptive learning in higher education: conceptual design of the Pi–IMI assessment model and descriptive analysis of scores"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-09T12:00:00-05:00"
type: article
authors: ["Ulloa-Zamora, M.", "Burbano González, D. C.", "Galeazzi, L.", "Barría-Huidobro, C.", "García Fajardo, V. A."]
published: "2026"
venue: "Frontiers in Education, 11, 1956524"
source_url: "https://doi.org/10.3389/feduc.2026.1956524"
doi: "10.3389/feduc.2026.1956524"
technology: [adaptive-learning, personalized-learning, learning-analytics]
methods: [quantitative-research]
assessment: [assessment-validity, educational-measurement]
level: [graduate, higher ed]
audience: [researchers, administrators, instructional designers]
research_method: [instrument development]
page_kind: [framework]
pedagogy: [self-regulated-learning]
ethics: [privacy, explainable-ai]
sources: ['raw/papers/ulloa-zamora-pi-imi-adaptive-assessment-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Ulloa-Zamora and colleagues (2026) propose Pi–IMI, a six-criterion rubric for evaluating AI-supported [[adaptive-learning]] environments, and then run its arithmetic over 185 records from an online master's program in Colombia. Pi reports each criterion's share of a weighted profile and IMI aggregates the level on a 0–1 scale. The application compares 79 records from an adaptive Moodle pathway with Copilot available against 106 from a linear sequence: mean pretest and posttest scores fell from 36.25 to 31.10 in the first and held near 80 in the second, with within-group pretest–posttest correlations of 0.0093 and −0.0186. The authors are unusually explicit that none of this tests the model. The two groups took different, unequated item banks, IMI turns out to be a reweighting of the posttest score rather than an independent measure of the environment, and the expert review covered perception statements that students never answered. The contribution is a transparent, editable specification with stated operations, not evidence that adaptive pathways improve learning.

## Key Findings

1. **Two groups, two test banks, and no equating.** The matrix holds 185 records, 79 in the adaptive condition and 106 in the linear one, and their pretest ranges do not overlap: 29 to 45 in the first and 71 to 91 in the second.
2. **The adaptive group's mean declined while the linear group's held.** Mean scores on the 0–100 rescaling moved from 36.25 (SD = 4.17) to 31.10 (SD = 2.31) in the adaptive group and from 80.16 (SD = 3.97) to 79.99 (SD = 4.11) in the comparison group.
3. **Individual change barely tracked prior score in either group.** The within-group pretest–posttest correlation was 0.0093 in the adaptive group and −0.0186 in the linear group, which the authors read as near-zero linear association rather than as evidence about learning.
4. **IMI is a reweighting of the posttest, not a second measurement.** Mean IMI was 0.312 (SD = 0.024) in the adaptive group and 0.800 (SD = 0.046) in the comparison group, and it correlated 0.9197 and 0.9504 with the posttest it is computed from.
5. **Expert review covered the statements, not the item bank.** Two reviewers rated 24 perception statements at an overall Aiken's V of 0.91, with ease of use at 0.67 (reworded after review) and feedback at 0.88 (targeted adjustment).
6. **The index barely responds to its own weights.** Across 44 weighting configurations, including changes of 50 percent to individual weights, mean IMI in the adaptive group ranged from 0.307948 to 0.315847, and the exact bounds over all nonnegative weights were 0.281519 to 0.364557.
7. **The posttest itself had very low internal consistency.** Cronbach's alpha for the posttest was 0.113 in the adaptive group and 0.242 in the comparison group, and 0.243 and 0.485 for the six calculation blocks.

## What Pi and IMI actually compute

The design is a six-criterion analytic rubric. Perceived usefulness and [[personalized-learning|adaptive personalization]] carry weight 0.20 each; ease of use, feedback and analytics, data security and [[privacy]], and [[explainable-ai|AI transparency]] and ethics carry 0.15 each. Raters are meant to score evidence from 0 to 5 with linked artifacts, but the analyzed matrix contains neither student responses to the 24 statements nor the supporting evidence for any score. What it does contain is twenty posttest knowledge items per student, grouped into six blocks.

That mismatch is the paper's central technical point. The formulas reuse items across blocks, so each item carries an effective weight equal to the sum of its blocks' weights divided by block size. IMI equals the posttest divided by 100 only when every effective weight is 1/20; otherwise it is a different aggregation of the same numbers. In the application, the highest Pi shares fell to perceived usefulness and adaptive personalization (18.45 and 18.41 percent in the adaptive group), and the lowest to AI transparency and ethics at 13.53 percent — which the authors explicitly refuse to read as a transparency gap, since the position follows from block size and item difficulty rather than from measured practice.

## Why the two conditions cannot be compared

The study is described as quasi-experimental with nonequivalent intact groups: four cohorts, a linear sequence in one condition, Moodle release rules and preconfigured feedback in the other, and Copilot available for consultation. Sampling was purposive, and the four cohorts are academic strata rather than repeated measurements of the same students. The authors decline to estimate an effect, and they list the reasons: no randomization, different item banks, a baseline gap of roughly 44 points, no equating evidence, and no between-group tests of gains, Welch's F, Cohen's d, or regression adjustment.

The record-level audit adds a separate caution. In the adaptive group, 79 records contain only 62 distinct posttest response sequences: 53 occur once, five twice, three three times, and one seven times. The authors keep all records, note that repeated sequences are not proof of duplicate students, and point out that the matrix has no attempt identifiers or timestamps to settle the question. They also note that IMI and pretest–posttest change share the posttest values, so their association is arithmetic dependence rather than evidence that environmental maturity predicts learning. The statement is unusually direct, and it is why the third hypothesis is reported as untested.

## What the expert review can and cannot carry

The content review is real but narrow. Two experts in pedagogy, technology, security, and ethics rated four statements per criterion on a 1–4 scale, producing an Aiken's V of 0.91 overall; with two judges, item-level values move in increments of one sixth, so 0.67 is the first increment below the 0.80 threshold. Five dimensions met the 0.80 operational threshold. The authors then draw a boundary that is easy to blur in reporting: this evidence pertains to the 24 statements, not to the twenty knowledge items, not to their scoring key, not to the positional mapping of items to criteria, and not to the posttest-derived IMI.

Read as a specification rather than a validation, the model has something to offer. It names six criteria that [[technology-acceptance-model|acceptance research]], [[learning-analytics|analytics]], and AI ethics frameworks usually treat separately, gives each an explicit weight, and makes the arithmetic reproducible. It also shows what would be required before [[assessment-validity|validity]] claims could follow: item-to-criterion correspondence verified, a wider expert panel, rubric responses actually collected, and [[formative-assessment|formative use]] evaluated against outcomes measured independently of the index. The stated aim of using the rubric as a classroom activity — students reviewing evidence and arguing about weights — is presented as a proposal, and the study collected no measure of [[ai-literacy|critical AI literacy]] that would show it worked.

## What this means for practice

- **Instructors.** Use the six criteria as a discussion scaffold for judging an adaptive tool, but do not treat a computed Pi or IMI profile as a diagnosis of the platform.
- **Administrators.** Ask vendors and internal teams for evidence tied to each criterion rather than a single composite score, and check whether the composite is computed from the same test that supposedly measures learning.
- **Educational technology developers.** Publish the weights and the item-to-criterion mapping, and report whether the index changes when weights change; here it barely moved across 44 configurations.
- **Researchers.** Separate the object of measurement from the arithmetic: a reproducible index is not a validated instrument, and an association between two values computed from the same posttest is not a finding.

## Limitations

- This is a conceptual design with a descriptive application, and the authors state that it demonstrates neither educational effectiveness nor implementation maturity.
- The two conditions used different, nonequated item banks with non-overlapping baseline ranges, so no between-condition comparison is estimable from these data.
- The content review rests on two experts and 24 statements that students never answered, and the rubric's 0–5 evidence scoring was never administered.
- Posttest internal consistency was low (alpha 0.113 and 0.242), which limits any interpretation of the scores as measures of learning.
- The sample is 185 records from one online master's program in one institution, with unequal group sizes and four cohorts treated as strata rather than replications.
- Repeated posttest response sequences in the adaptive group could not be resolved without attempt timestamps or primary records.

## Citation

Ulloa-Zamora, M., Burbano González, D. C., Galeazzi, L., Barría-Huidobro, C., & García Fajardo, V. A. (2026). [AI and adaptive learning in higher education: conceptual design of the Pi–IMI assessment model and descriptive analysis of scores](https://doi.org/10.3389/feduc.2026.1956524). *Frontiers in Education, 11*, 1956524.
