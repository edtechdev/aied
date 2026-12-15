---
title: "AI and adaptive learning in higher education: conceptual design of the Pi–IMI assessment model and descriptive analysis of scores"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Ulloa-Zamora et al. (2026) propose Pi–IMI, a six-criterion [[rubrics|rubric]] for evaluating AI-supported [[adaptive-learning|adaptive-learning]] environments, and then run its arithmetic over records from an online [[graduate-education|master's program]] in Colombia. Pi reports each criterion's share of a weighted profile and IMI aggregates the level on a bounded scale. The application compares records from an adaptive Moodle pathway with Copilot available against a linear sequence: mean pretest and posttest scores fell in the first and held steady in the second, with almost no within-group association between pretest and posttest. The authors are unusually explicit that none of this tests the model. The two groups took different, unequated item banks, IMI turns out to be a reweighting of the posttest score rather than an independent measure of the environment, and the expert review covered perception statements that [[higher-ed|students]] never answered. The contribution is a transparent, editable specification with stated operations, not evidence that adaptive pathways improve learning.

## Key Findings

1. **Two groups, two test banks, and no equating.** The matrix holds records from an adaptive condition and a linear one, and their pretest ranges do not overlap.
2. **The adaptive group's mean declined while the linear group's held.** On the percentage scale the adaptive group fell while the comparison group stayed flat, with scores tightly clustered around those means.
3. **Individual change barely tracked prior score in either group.** Pretest and posttest scores were essentially unrelated in both groups, which the authors read as no linear association rather than evidence about learning.
4. **IMI is a reweighting of the posttest, not a second measurement.** Mean IMI in the adaptive group tracked the posttest it is computed from almost exactly, and the comparison group's mean tracked its own.
5. **Expert review covered the statements, not the item bank.** Reviewers rated the perception statements and judged content validity high overall, though ease of use fell below the review threshold and [[feedback|feedback]] needed adjustment.
6. **The index barely responds to its own weights.** Even drastic reweighting barely moves it: large changes to individual weights left mean IMI in the adaptive group within a hundredth of its value.
7. **The posttest itself had very low [[educational-measurement|internal consistency]].** Its items hung together poorly, and the six calculation blocks were only modestly better, so the score the whole index rests on is close to noise.

## What Pi and IMI actually compute

The design is a six-criterion analytic rubric. Perceived usefulness and [[personalized-learning|adaptive personalization]] carry weight 0.20 each; ease of use, feedback and analytics, data security and [[privacy]], and [[explainable-ai|AI transparency]] and ethics carry 0.15 each. Raters are meant to score evidence from 0 to 5 with linked artifacts, but the analyzed matrix contains neither student responses to the 24 statements nor the supporting evidence for any score. What it does contain is twenty posttest knowledge items per student, grouped into six blocks.

That mismatch is the paper's central technical point. The formulas reuse items across blocks, so each item carries an effective weight equal to the sum of its blocks' weights divided by block size. IMI equals the posttest divided by 100 only when every effective weight is 1/20; otherwise it is a different aggregation of the same numbers. In the application, the highest Pi shares fell to perceived usefulness and adaptive personalization (18.45 and 18.41 percent in the adaptive group), and the lowest to AI transparency and [[ethics|ethics]] at 13.53 percent — which the authors explicitly refuse to read as a transparency gap, since the position follows from block size and [[item-response-theory|item difficulty]] rather than from measured practice.

## Why the two conditions cannot be compared

The study is described as [[quantitative-research|quasi-experimental]] with nonequivalent intact groups: four cohorts, a linear sequence in one condition, Moodle release rules and preconfigured feedback in the other, and Copilot available for consultation. Sampling was purposive, and the four cohorts are academic strata rather than repeated measurements of the same students. The authors decline to estimate an effect, and they list the reasons: no randomization, different item banks, a baseline gap of roughly 44 points, no equating evidence, and no between-group tests of gains, Welch's F, Cohen's d, or regression adjustment.

The record-level audit adds a separate caution. In the adaptive group, 79 records contain only 62 distinct posttest response sequences: 53 occur once, five twice, three three times, and one seven times. The authors keep all records, note that repeated sequences are not proof of duplicate students, and point out that the matrix has no attempt identifiers or timestamps to settle the question. They also note that IMI and pretest–posttest change share the posttest values, so their association is arithmetic dependence rather than evidence that environmental maturity predicts learning. The statement is unusually direct, and it is why the third hypothesis is reported as untested.

## What the expert review can and cannot carry

The content review is real but narrow. Two experts in [[pedagogy|pedagogy]], technology, security, and ethics rated four statements per criterion on a 1–4 scale, producing an Aiken's V of 0.91 overall; with two judges, item-level values move in increments of one sixth, so 0.67 is the first increment below the 0.80 threshold. Five dimensions met the 0.80 operational threshold. The authors then draw a boundary that is easy to blur in reporting: this evidence pertains to the 24 statements, not to the twenty knowledge items, not to their scoring key, not to the positional mapping of items to criteria, and not to the posttest-derived IMI.

Read as a specification rather than a validation, the model has something to offer. It names six criteria that [[technology-acceptance-model|acceptance research]], [[learning-analytics|analytics]], and AI ethics frameworks usually treat separately, gives each an explicit weight, and makes the arithmetic reproducible. It also shows what would be required before [[assessment-validity|validity]] claims could follow: item-to-criterion correspondence verified, a wider expert panel, rubric responses actually collected, and [[formative-assessment|formative use]] evaluated against outcomes measured independently of the index. The stated aim of using the rubric as a classroom activity — students reviewing evidence and arguing about weights — is presented as a proposal, and the study collected no measure of [[critical-ai-literacy|critical AI literacy]] that would show it worked.

## What this means for practice

- **Instructors.** Use the six criteria as a discussion scaffold for judging an adaptive tool, but do not treat a computed Pi or IMI profile as a diagnosis of the [[edtech-platform|platform]].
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
