---
title: "An Exploratory Machine Learning Approach to Understanding Determinants of Future ChatGPT Use in Higher Education"
doi: "10.1016/j.caeai.2026.100613"
created: "2026-09-01T14:00:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
methods: [quantitative-research]
sources: ["raw/papers/determinants-chatgpt-use-higher-education-2026.md"]
pedagogy: [student-engagement]
technology: [learning-analytics, technology-acceptance-model]
assessment: [educational-measurement]
confidence: medium
research_method: [survey]
audience: [institutions, instructors, policymakers]
level: [higher ed]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Verma (2026) uses an exploratory [[machine-learning|machine learning]] (ML) framework to identify which educational, perceptual, and demographic factors are associated with university students' intended future use of [[generative-ai|ChatGPT]] for academic work. Survey data were collected from 166 students (final analytical sample of 111 after conservative outlier removal), and the analysis deliberately prioritizes educational interpretation over raw algorithmic performance. The authors position their contribution not in new algorithms but in a pedagogically grounded operationalization of established adoption theories.

The work integrates four complementary theoretical lenses: the Technology–Organization–Environment (TOE) framework as the primary contextual structure; the [[technology-acceptance-model|Technology Acceptance Model]] (TAM) and the Unified Theory of Acceptance and Use of Technology (UTAUT) to operationalize individual perception constructs such as perceived usefulness, ease of use, and facilitating conditions; and [[self-determination-theory|Self-Determination Theory]] (SDT) with connectivist principles to interpret learner [[motivation|motivation]], engagement, and networked knowledge practices. Survey items were specified a priori and mapped to these theories before analysis.

Methodologically, the study runs an exploratory factor analysis to check that the survey items held together, then a principal component analysis to derive 22 components explaining 57.1% of cumulative variance for use as model inputs. Five classifiers — logistic regression, a support vector classifier, random forest, CatBoost and XGB — were compared under stratified 10-fold cross-validation, with synthetic minority oversampling for class imbalance. SHAP values, partial dependence plots and interaction analyses were used to interpret model outputs in educational terms, and calibration was assessed with the Brier score and expected calibration error.

## Key Findings

- **[[pedagogy|Pedagogical]] factors dominate adoption.** Across both statistical group comparisons and SHAP-based explanations, *Learning Support & [[accessibility|accessibility]]* and *Academic Assistance & Engagement* were the most influential predictors of future ChatGPT use, while [[usability-research|usability]] and performance perceptions showed comparatively weaker and more context-dependent effects.
- **Significant perceptual group differences.** Future users and non-users differed clearly on Learning Support & Accessibility and on Academic Assistance & Engagement, whereas most other perception components — adoption and satisfaction, efficiency, verification behavior — did not separate them.
- **Demographic moderators.** Age, gender and geographic region were each associated with future use, with users concentrated in the 18–21 age range and men more likely than women to intend use (71.1% against 51.1%). Academic specialization, study level, year of study, and AI experience were not.
- **Overall adoption intent.** About two thirds of respondents wanted to use ChatGPT for academic work in the future. The sample skewed male and young: mostly men, mostly bachelor's students, average age about 21, and over half educated in Asia.
- **Model performance.** No classifier clearly beat the others. A support vector classifier balanced precision and recall best, logistic regression was the most precise, and random forest caught the most actual users; the spread across data splits was wider than the spread between algorithms, so how the features were represented mattered more than the choice of model.
- **Nonlinearity and interaction.** The relationships are not additive — learning support, reliability and accuracy concerns, and overall satisfaction interact — which supports machine learning over purely linear models.
- **Calibration and robustness.** The best-calibrated model's predicted probabilities tracked observed outcomes closely, and performance held across random seeds, sampling strategies and component thresholds. An ablation study showed that component reduction helps linear models but can hurt ensemble models.

## What this means for practice

- **Instructors.** Embed ChatGPT in guided activities with explicit instructions on appropriate use, verification strategies, and reflective engagement instead of leaving adoption to independent student experimentation, since Learning Support & Accessibility was the most influential predictor.
- **Instructors.** Tie AI use to [[feedback|feedback]], explanation, and [[formative-assessment|formative support]], because Academic Assistance & Engagement carried the strongest association with intended future use.
- **Administrators.** Adopt balanced [[governance|governance]] — academic-integrity guidelines plus support for pedagogical innovation — rather than purely restrictive controls, which do not map onto what predicts adoption.
- **Administrators.** Target training and support by student group: adoption intent differed sharply by gender, age, and region, while [[academic-integrity|integrity]] concerns did not separate users from non-users.
- **Administrators.** Require interpretable, calibrated models — with explanations and calibration checks reported — whenever predictive insight is used for educational decisions.

## Limitations

- Convenience sampling and a modest sample: 166 responses were collected and only 111 remained in the final analytical sample after conservative outlier removal, which the authors note may introduce bias and limit generalizability.
- No external validation: despite stratified 10-fold cross-validation with SMOTENC, the models were never tested on an independent population, restricting their applicability beyond this sample.
- The design is cross-sectional and [[self-report-measures|self-report]], predicting intended future use rather than observed behavior, and SHAP explanations describe model behavior rather than causal mechanisms.
- The sample is skewed — 72.9% male, mean age 21.4 years, 77.1% bachelor's students, and 57.2% educated in Asia — so group contrasts rest on uneven cells.

## Citation

Verma, C., & Kumar, D. (2026). [An Exploratory Machine Learning Approach to Understanding Determinants of Future ChatGPT Use in Higher Education](https://doi.org/10.1016/j.caeai.2026.100613). *Computers and Education: Artificial Intelligence*, 10, 100613.
