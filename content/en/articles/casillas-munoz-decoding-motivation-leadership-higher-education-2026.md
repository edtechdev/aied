---
title: "Decoding motivation for leadership in higher education: leveraging machine learning for a future education"
created: "2026-12-21T14:27:52-05:00"
updated: "2026-12-21T14:27:52-05:00"
published: "2026-03-12"
type: article
authors: ["Fidel Antonio Casillas-Muñoz", "Inés Alvarez-Icaza", "Michael T. Tworek", "Carlos Escobar-Díaz", "Gabriela Sanchez-Zuno", "Ruben Morales-Menendez", "María Soledad Ramírez-Montoya"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1718468"
source_url: "https://doi.org/10.3389/feduc.2026.1718468"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [administrators, instructors, policymakers, researchers]
pedagogy: [motivation, self-determination-theory]
technology: [machine-learning, learning-analytics]
sources: ["raw/papers/casillas-munoz-decoding-motivation-leadership-higher-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, explainable-ai, learning-analytics, machine-learning, motivation, personalized-learning, quantitative-research, self-determination-theory, self-report-measures, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Casillas-Muñoz et al. (2026) test whether self-reported [[motivation|motivational]] value profiles predict leadership and entrepreneurial participation among 1,796 students admitted to a Mexican [[higher-ed|university]] leadership program. In a [[quantitative-research|quantitative research]] design, they feed seven motivational dimensions from the Innermetrix Advanced Insights Profile into three supervised [[machine-learning|machine learning]] models and compare results by gender. Random forest separates four levels of participation with near-ceiling accuracy, far ahead of logistic regression and gradient boosting, and the seven dimensions receive almost identical importance weights. The authors read this as consistent with a multidimensional account grounded in [[self-determination-theory|self-determination theory]]: leadership potential draws on several value orientations at once. They use standardized score bands to sketch a two-way framework for top-down institutional planning and bottom-up student development. The caveat: the held-out set is small, the sample favors students already disposed to leadership, no formal overfitting assessment was run, and the authors treat the near-perfect accuracy as potentially inflated rather than generalizable. This is a proof of concept for [[learning-analytics|learning analytics]], not a validated screening tool.

## Key Findings

1. Entering students' leadership and entrepreneurial participation followed a four-level ladder, with more than half the training sample already at the top level.
2. All seven motivational values contributed signal, with random forest importance weights clustered in a narrow band.
3. Random forest separated the four levels with near-ceiling accuracy on held-out records, while logistic regression collapsed onto one category.
4. Gradient boosting fell between them, with high overall accuracy but weaker separation of less frequent categories.
5. Accuracy was similar for female and male students when models used motivational scores alone, though gender differences in the scores were not tested.
6. Standardized score bands turned the seven profiles into a two-way framework for institutional planning and student-led development.

## What the models were trained to do

The data come from the Programa de Líderes del Mañana at Tecnológico de Monterrey, which had engaged 2,326 participants by December 2024. The analysis uses 1,796 students from nine cohorts admitted between 2014 and 2023, with records taken at admission and at entry to [[undergraduate-education|undergraduate]] study. The outcome is a four-level ordinal measure of leadership engagement: no participation, participation in a leadership or entrepreneurship project, coordination of such a project, and development and leadership of a project. In the training set, 53.20% sat in the top category.

Seven scores from the Innermetrix Advanced Insights Profile, a [[self-report-measures|self-report]] instrument, served as predictors: aesthetic, economic, individualistic, political, altruistic, regulatory and theoretical values. The authors compared logistic regression, random forest and gradient boosting with a stratified train-test split. The test set held 61 records.

Logistic regression reached 54.10% accuracy, predicted only one category and posted an average macro F1 of 0.18. Random forest reached 99.94%, with precision, recall and F1 of 1.00 in every category. Gradient boosting reached 78.94%.

## Near-ceiling accuracy is a property of this dataset

Random forest accuracy is the headline and the problem. The authors call 99.94% potentially inflated, attributing it to class imbalance, the structured motivational variables and the small sample. No formal overfitting assessment was conducted, and the test set held 61 records, so one split carries most of the evidence. The comparison establishes feasibility, not generalization.

The importance weights tell a quieter story. Across the seven dimensions random forest values ran from 0.151331 for theoretical to 0.138488 for political, a range the authors report as 13.8 to 15.0%. No value dominated. That fits self-determination theory and the claim that leadership participation emerges from a configuration of motives. The spread is narrower than the uncertainty this design can resolve.

Gender comparisons point the same way. Random forest accuracy was 0.994113 for female students and 0.997085 for male students. The authors read this as preliminary evidence for gender-neutral interventions, while noting that they did not analyze gender differences in motivational scores.

## From score bands to a two-way development model

The third research question is practical. Using the seven score means and standard deviations, the authors place each student relative to the mean by one standard deviation and read the pattern as a leadership orientation. Low aesthetic scores with high political scores suggest a pragmatic, results-driven style; high altruistic scores suggest a collaborative, empathy-centered approach.

That reading supports two directions of action. Institutions can use aggregated profiles to plan programs, mentoring and support. Students can use their own profiles to choose [[personalized-learning|personalized learning]] routes, micro-credentials or competency-based pathways, which the authors connect to [[adaptive-learning|adaptive learning]] and data-informed leadership development.

The proposal stops short of a tested intervention. No post-program leadership outcome was collected, the model uses only seven motivational scores, and emotional intelligence, interpersonal skills, resilience and context are missing. The authors also flag interpretability: tree ensembles behave as black boxes, and educators would need [[explainable-ai|explainable AI]] before profile outputs could guide decisions. Their next steps include cross-validation, external datasets, Bayesian neural networks and generative AI for data generation.

## What this means for practice

- **Administrators.** Use aggregated profiles to plan leadership programs and support, and keep individual predictions out of admission or selection decisions until external validation exists.
- **Instructors.** Treat the seven value orientations as a broad menu for project roles and reflection, so students can test different leadership styles instead of a fixed label.
- **Policymakers.** Ask for class-level recall and calibration evidence, not just overall accuracy, before approving predictive tools for student development.
- **Researchers.** Report performance for every participation level, use cross-validation and external samples, and test whether profile-matched pathways change outcomes.

## Limitations

- The sample comes from one selective Mexican leadership program and skews toward students already disposed to leadership.
- The test set held 61 records, the classes were imbalanced, and no formal overfitting assessment was run.
- The model uses only seven motivational scores and omits emotional intelligence, interpersonal skills, resilience and context.
- The analysis is cross-sectional and reports no leadership outcome after students leave, and the tree ensembles are hard to interpret.
- The gender comparison did not examine differences in the motivational scores themselves.

## Citation

Casillas-Muñoz, F. A., Alvarez-Icaza, I., Tworek, M. T., Escobar-Díaz, C., Sanchez-Zuno, G., Morales-Menendez, R., & Ramírez-Montoya, M. S. (2026). [Decoding motivation for leadership in higher education: leveraging machine learning for a future education](https://doi.org/10.3389/feduc.2026.1718468). Frontiers in Education, 11, 1718468.
