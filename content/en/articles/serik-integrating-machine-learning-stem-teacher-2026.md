---
title: "Integrating machine learning into STEM teacher education: design and pilot evaluation of a model for building future computer science teachers’ readiness to teach machine learning"
created: "2026-12-21T09:35:25-05:00"
updated: "2026-12-21T09:35:25-05:00"
published: "2026-12-18"
type: article
authors: ["Meruyert Serik", "Nassipzhan Duisegaliyeva", "Temirzhan Mussalimov", "Danara Tleumagambetova", "Aigul Sadvakassova", "Gulmira Nurbekova"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1993343"
source_url: "https://doi.org/10.3389/feduc.2026.1993343"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, instrument development]
methods: [quantitative-research]
discipline: [cs education, teacher education, stem education]
level: [higher ed, undergraduate, graduate]
audience: [instructors, researchers, curriculum designers, faculty developers]
foundations: [ai-literacy, teacher-ai-competency]
pedagogy: [tpack, self-regulated-learning]
technology: [machine-learning]
assessment: [self-report-measures]
institutions: [educational-policy-ai]
sources: ["raw/papers/serik-integrating-machine-learning-stem-teacher-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, assessment-validity, cognitive-load-theory, educational-policy-ai, machine-learning, misconceptions, quantitative-research, self-assessment, self-regulated-learning, self-report-measures, teacher-ai-competency, teacher-education, tpack]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Serik et al. (2026) describe a model for preparing future [[cs-education|computer science]] teachers to teach [[machine-learning|machine learning]] and report a pilot evaluation at [[higher-ed|universities]] in Kazakhstan. The model responds to a national reform that adds artificial intelligence to school informatics, and to a gap: pre-service teachers usually meet machine learning as technical content without a teaching strand. It joins design blocks and content modules with explicit pedagogical content knowledge work grounded in [[tpack|TPACK]] and [[self-regulated-learning|self-regulated learning]], set against [[educational-policy-ai|AI education policy]] and [[ai-literacy|AI literacy]] frameworks. The pilot used a posttest-only quasi-experiment, a [[quantitative-research|quantitative]] design with non-equivalent intact groups, [[self-report-measures|self-report]] readiness scales, and a short knowledge test. Reliability was adequate, but a general factor dominated the scales. Group differences were small and non-significant on every outcome, and self-reported readiness was unrelated to tested knowledge. More experimental students reached the top knowledge band, an exploratory result. The authors do not claim the model improves readiness; they offer checked instruments, planning estimates for a powered trial, and evidence that confidence scales alone cannot establish [[teacher-ai-competency|readiness to teach]].

## Key Findings

1. The model pairs technical ML modules with a pedagogical content knowledge strand that asks future teachers to explain ideas for school pupils.
2. The readiness scales and the knowledge test showed good internal consistency.
3. Parallel analysis indicated a single general factor under the scales, so subscales are best read as facets of one general readiness judgment.
4. Students taught with the model did not differ significantly from the control group on any readiness or knowledge outcome.
5. Self-reported readiness was essentially unrelated to tested ML knowledge, while students rated their knowledge highly and scored below half on average.
6. More experimental-group students reached the high-performance level on the knowledge test, a result the authors treat as exploratory.

## A model that pairs ML content with a teaching strand

The model has four blocks: normative (anchored in Kazakhstan's Law on Education), target (preparing teachers competent in ML fundamentals who can teach school students), content-organizational (methods, formats, two modules and a pedagogical content knowledge strand), and expected-result (readiness across four components). The design draws on TPACK, [[cognitive-load-theory|cognitive load theory]], and self-regulated learning research.

Module 1 covers classical algorithms for classification, clustering, and ensembles. Module 2 covers computer vision for object detection, segmentation, and face recognition. In both, the pedagogical strand asks students to explain ML ideas without code, anticipate pupil [[misconceptions|misconceptions]] such as the belief that AI thinks like a human, plan a school lesson with an ML element, design pupil assessment tasks, and use school-appropriate tools. The course carried five ECTS credits (15 h of lectures, 30 h of practical classes, 105 h of independent student work, 150 h in total). The control group followed the current informatics teacher curriculum; the same two instructors, both co-authors, taught both conditions.

## What the pilot measured and found

The pilot was a posttest-only quasi-experiment with non-equivalent intact groups at L.N. Gumilyov Eurasian National University (ENU) and Kh. Dosmukhamedov Atyrau University. Of 171 respondents, four declined consent, leaving N = 167 (EG n = 98, CG n = 69). Groups did not differ by study level or year, but 26 of the 27 Atyrau students were in the EG, so university was controlled in adjusted analyses.

Readiness was measured with four five-item Likert scales and a 12-item knowledge test. Reliability was adequate (α = 0.84 to 0.87; KR-20 = 0.75). Exploratory factor analysis retained one factor: the first eigenvalue (9.86) accounted for 49% of the variance, and all 20 items loaded 0.58 to 0.75.

EG means were descriptively higher on motivational, organizational, and pedagogical readiness (g = 0.20 to 0.22); content-related [[self-assessment|self-assessment]] was virtually identical (g = 0.00). No difference was statistically significant, and Mann-Whitney tests and adjusted regressions agreed. Mean knowledge scores were 49.8% vs. 47.3% (g = 0.10). More EG students reached the high level of 75% or above (23.5% vs. 8.7%; χ2(2) = 7.51, permutation p = 0.021). Self-report scales were unrelated to test scores (motivational r = 0.11, organizational r = −0.02, composite r = 0.06), although students rated their knowledge near 4 on the five-point scale while average test scores stayed below 50%.

## Interpreting the null result

Ceiling effects are one explanation: means near 4 limit the sensitivity of self-report. Both groups studied the same core ML content. With effects this small, detecting g = 0.20 at 80% power would require about 400 students per group.

The contribution is methodological: instruments with reported reliability and structure, effect-size estimates for a powered evaluation, and a design lesson. Readiness to teach ML cannot be inferred from confidence scales, because [[self-assessment|self-assessment]] and tested knowledge were essentially unrelated. The authors recommend composite scoring, confirmatory factor analysis, and pretest-based matched or cluster-randomized designs.

## What this means for practice

- **Curriculum designers.** Embed a pedagogical strand in ML [[teacher-education|teacher education]]: unplugged explanations, misconceptions, school tools, and pupil assessment.
- **Faculty developers.** Pair readiness surveys with a knowledge test and a performance task, since confidence ratings did not track knowledge.
- **Instructors.** Teach the weak concepts directly: clustering inputs, pixel-level segmentation, overfitting, and data diversity.
- **Researchers.** Use the reported effect sizes to plan a matched or cluster-randomized trial with a pretest and adequate power.
- **Assessment designers.** Check dimensionality before interpreting subscales; these scales behaved largely as one general readiness judgment.

## Limitations

- Only posttest data were collected; no pretest with the present instruments was available, so within-person change cannot be established.
- Groups were intact, non-equivalent, differed sharply by university, and were nested in a few academic groups; a university covariate only partly addresses this.
- Instructors were co-authors, so expectancy effects cannot be excluded; ethical approval at the Atyrau site came partway through the course.
- The scales are new with only exploratory [[assessment-validity|validity]] evidence, and the knowledge test is short and author-developed.
- The intervention ran one semester per university, and the high-level comparison was not pre-registered.

## Citation

Serik, M., Duisegaliyeva, N., Mussalimov, T., Tleumagambetova, D., Sadvakassova, A., & Nurbekova, G. (2026). [Integrating machine learning into STEM teacher education: design and pilot evaluation of a model for building future computer science teachers’ readiness to teach machine learning](https://doi.org/10.3389/feduc.2026.1993343). Frontiers in Education, 11, 1993343.
