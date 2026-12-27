---
title: "Economics students’ curiosity and learning performance: a sequential mediating role of AI-driven self-regulated learning and self-efficacy"
created: "2026-12-27T08:57:32-05:00"
updated: "2026-12-27T08:57:32-05:00"
published: "2026"
type: article
sources: ["raw/papers/arthur-economics-curiosity-ai-srl-2026.md"]
authors: ["Francis Arthur", "Silas Afutu Quaye", "Ernest Opoku", "Emmanuel Quayson", "Francis Obeng Gyedu", "Eric Boateng", "Sharon Abam Nortey", "Dorcas Frempong"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1934936"
source_url: "https://doi.org/10.3389/feduc.2026.1934936"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [business education]
level: [higher ed]
audience: [instructors, researchers]
foundations: []
pedagogy: [self-regulated-learning, self-efficacy, self-determination-theory]
technology: [generative-ai]
assessment: [self-report-measures]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Arthur et al. (2026) surveyed 543 higher education economics students with prior experience of AI-supported learning, using a cross-sectional [[self-report-measures|self-report]] design analyzed with partial least squares structural equation modeling. Both interest-type and deprivation-type curiosity were positively associated with [[self-efficacy|self-efficacy]], AI-driven [[self-regulated-learning|self-regulated learning]], and reported learning performance. Self-efficacy and AI-driven self-regulated learning mediated the curiosity–performance associations individually and in sequence, though all relations are correlational and performance was self-reported.

## Key Findings

1. Both interest-type and deprivation-type curiosity were positively associated with self-reported learning performance, self-efficacy, and AI-driven self-regulated learning.
2. Deprivation-type curiosity was the stronger predictor of AI-driven self-regulated learning, while interest-type curiosity showed the stronger direct association with learning performance.
3. Self-efficacy carried the largest coefficients in the model, predicting both AI-driven self-regulated learning and learning performance.
4. Self-efficacy and AI-driven self-regulated learning each mediated the curiosity–performance association, and the sequential pathway through both was also significant.
5. The model explained 36.1% of the variance in learning performance and 30.3% in AI-driven self-regulated learning, but only 9.2% in self-efficacy.
6. Model fit was mixed, with one conventional index acceptable and another falling below its benchmark.

## The survey and the model behind it

The study used a descriptive cross-sectional design in [[business-education|business education]]. A purposive sample of 543 higher education economics students answered structured questionnaires administered face to face in classes, taking about 30 minutes each. Participation required prior engagement with AI-supported learning or digital instructional tools. Instruments were adapted for economics contexts: eight curiosity items split evenly between interest-type curiosity, the enjoyment of exploring new material, and deprivation-type curiosity, the tension of an unresolved knowledge gap; four items each for AI-driven self-regulated learning and self-efficacy; and three for learning performance. All items used a five-point Likert scale.

Analysis ran in SmartPLS 3 with 5,000 bootstrap resamples. The final measurement model kept 18 indicators after one self-efficacy item was dropped for a low loading. Reliability, convergent and discriminant validity, and common method bias checks met conventional thresholds: alpha 0.801 to 0.854, average variance extracted 0.625 to 0.773, HTMT ratios below 0.85, a single factor below the 50% variance cutoff, and inner VIF values of 1.532 to 2.234. The authors frame the model with [[self-determination-theory|self-determination theory]] and social cognitive theory. The ethics statement names a University of Cape Coast review board; the paper gives no further detail on the sample's setting. The paper does not report which AI tools students used, so the model describes AI-supported learning broadly rather than [[generative-ai|generative AI]] specifically.

## Two curiosity routes, both small

All nine direct paths were significant and positive. Deprivation-type curiosity predicted AI-driven self-regulated learning more strongly than interest-type curiosity did (0.250 against 0.115), which fits the idea that a perceived gap drives deliberate planning and information seeking. Interest-type curiosity showed the larger direct association with learning performance (0.181 against 0.113), which the authors read as exploratory interest sustaining cognitive engagement. Curiosity's effect sizes on performance were small, however: f-squared values of 0.013 and 0.019, against 0.145 for self-efficacy and 0.166 for AI-driven self-regulated learning.

The curious student in this model is not strongly distinguished by curiosity alone. The paths from curiosity to self-efficacy were also modest (0.190 for interest-type, 0.155 for deprivation-type). The authors are explicit about this: self-efficacy's relatively low explained variance means curiosity accounted for only a limited share of it, and the significant curiosity–self-efficacy links should not be read as substantial explanatory power.

## Self-efficacy, self-regulated learning, and what one time point can show

Self-efficacy was the hub of the estimated model. It predicted AI-driven self-regulated learning at 0.357 and learning performance at 0.345. AI-driven self-regulated learning predicted performance at 0.171. The indirect paths were statistically significant but tiny: the serial paths through self-efficacy and then AI-driven self-regulated learning were 0.009 for deprivation-type curiosity and 0.012 for interest-type curiosity. Model fit was mixed: the SRMR of 0.064 was satisfactory, but the NFI of 0.797 fell below the conventional 0.90 benchmark, which the authors treat as a supplementary diagnostic.

Data came from one time point, so the ordering curiosity → self-efficacy → self-regulated learning → performance is a specification, not an observed sequence. The authors say the serial result "should not be interpreted as evidence that curiosity temporally precedes self-efficacy," and note that reverse or alternative orderings cannot be ruled out. Learning performance was measured only as students' own reports of their progress and efficiency, not as examination scores or course grades. Scale adaptation changed items about general academic confidence into economics-specific statements, so the instruments are adapted rather than independently validated for this population.

## What this means for practice

- **Instructors.** Design activities that serve both curiosity forms: exploratory, inquiry-based questions for interest-driven students and explicit gap-identifying tasks for students motivated by unresolved problems. Do not assume either activity automatically produces curiosity.
- **Instructional designers.** Build in explicit guidance for planning, monitoring, evaluating, and reflecting with AI tools rather than assuming the tools support self-regulated learning on their own.
- **Educational technology developers.** Expose progress and knowledge-gap information in a form students can act on, since the model's strongest paths run through self-efficacy and self-regulation rather than through curiosity directly.
- **Researchers.** Pair self-report performance with examination or grade data and test the proposed sequence with longitudinal or experimental designs before treating it as a mechanism.

## Limitations

- The cross-sectional design cannot establish temporal order or causality, and the authors caution against reading the mediation paths as a process.
- Learning performance was entirely self-reported, with no objective achievement indicator; common method variance and social desirability remain possible.
- The sample was 543 economics students purposively selected for prior AI experience in one institutional context, limiting generalization.
- Self-efficacy and learning performance each rested on three items, and one self-efficacy item was dropped for a low loading.
- Model fit was mixed, and the model omitted variables such as AI literacy, learning strategies, and institutional support.

## Citation

Arthur, F., Quaye, S. A., Opoku, E., Quayson, E., Gyedu, F. O., Boateng, E., Nortey, S. A., & Frempong, D. (2026). [*Economics students’ curiosity and learning performance: a sequential mediating role of AI-driven self-regulated learning and self-efficacy*](https://doi.org/10.3389/feduc.2026.1934936). *Frontiers in Education, 11*, 1934936. https://doi.org/10.3389/feduc.2026.1934936
