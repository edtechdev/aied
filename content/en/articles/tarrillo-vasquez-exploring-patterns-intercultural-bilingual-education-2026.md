---
title: "Exploring patterns in intercultural bilingual education in Peru using machine learning"
created: "2026-12-20T18:56:28-05:00"
updated: "2026-12-20T18:56:28-05:00"
published: "2026-06-05"
type: article
authors: ["Jenny Tarrillo Vásquez", "Lina Mamani", "Esteban Tocto-Cano", "Hasnain Iftikhar", "Ronny Ivan Gonzales Medina", "Juan Jesús Soria-Quijaite"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1832249"
source_url: "https://doi.org/10.3389/feduc.2026.1832249"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [k 12]
audience: [administrators, learning analytics designers, policymakers, researchers]
technology: [machine-learning, learning-analytics]
ethics: [bias-mitigation, equity-in-ai-education, explainable-ai, multilingual-learning]
sources: ["raw/papers/tarrillo-vasquez-exploring-patterns-intercultural-bilingual-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [bias-mitigation, culturally-relevant-pedagogy, equity-in-ai-education, explainable-ai, global-south, k-12, learning-analytics, machine-learning, multilingual-learning, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Tarrillo Vásquez et al. (2026) apply [[machine-learning|machine learning]] to administrative records from Peru's Intercultural Bilingual Education (IBE) system, classifying 27,979 institutions into five implementation scenarios and comparing eight classifiers. The study is a [[quantitative-research|quantitative research]] secondary analysis of a single-year dataset, not an evaluation of student learning. Ensemble methods, especially Gradient Boosting, separate the scenarios more accurately than linear models, and the authors use [[explainable-ai|explainable AI]] tools to identify the engineered features for educational level and IBE service modality, plus regional authority and department, as the strongest predictors. They interpret this pattern as evidence that IBE implementation depends on interacting institutional and geographic conditions, and they connect it to [[learning-analytics|learning analytics]] for localized planning, [[multilingual-learning|multilingual learning]], [[equity-in-ai-education|educational equity]], and [[bias-mitigation|bias mitigation]]. Because the target is a pre-existing scenario label and no external validation was conducted, the results identify stable patterns in recorded data, not causal effects or improvements in educational quality.

## Key Findings
1. Ensemble classifiers sort Peruvian intercultural bilingual education institutions into five implementation scenarios more accurately than logistic regression and linear support vector machines.
2. Gradient Boosting leads the comparison on accuracy and F1 score, with K-nearest neighbors, a multilayer perceptron, and random forest performing close behind.
3. Performance stays stable across four train-test splits and five-fold cross-validation, including when only 10% of the data is used for training.
4. Per-class results are fairly even across the five scenarios, with the fifth scenario strongest and the fourth scenario weakest on F1.
5. Feature importance and SHAP identify educational level combined with IBE service modality, and regional authority combined with department, as the leading predictors of scenario membership.
6. The model relies mainly on institutional and geographic conditions, which the authors read as evidence that IBE implementation is context-sensitive, but it classifies pre-existing scenario labels rather than student outcomes or causal effects.

## What the models were trained to classify
Peru's Intercultural Bilingual Education (IBE) system aims to provide culturally and linguistically relevant instruction for Indigenous students, a commitment grounded in [[culturally-relevant-pedagogy|culturally relevant pedagogy]] within a system where many Indigenous languages coexist with Spanish. The study asks whether machine learning can distinguish five implementation scenarios recorded for educational institutions in 2019. The starting dataset contained 84,558 institutional records and 17 variables on location, educational level and modality, IBE service form, and administrative identifiers. Removing columns with more than 50% missing values left 27,979 records and 15 columns. They filled categorical gaps as "Unknown," used medians for numeric gaps, dropped high-cardinality identifiers such as DRE or UGEL supervision and populated center, and built DRE_Dept, Level_EIB, and Populated_Center_Length. The reported six-feature final matrix conflicts with a longer predictor table, hindering exact replication. They compared eight classifiers across four train-test splits and applied five-fold cross-validation to a subset.

## How the classifiers performed, and what drove them
Across the four splits, accuracy ranged from 0.72 to 0.78 and F1 from 0.62 to 0.75. On the 80/20 split, Gradient Boosting reached 0.7706 accuracy and 0.7415 F1, ahead of K-nearest neighbors, the multilayer perceptron, and random forest, while linear models trailed. Five-fold cross-validation gave Gradient Boosting a mean accuracy of 0.7738 and mean F1 of 0.7457, while LightGBM posted the highest mean F1 at 0.7513. Standard deviations stayed below 0.007.

Feature importance and SHAP point to Level_EIB (educational level plus IBE service type) as the strongest predictor, followed by DRE_Dept (regional education authority plus department). Annex and Modular Code contributed more for resource-constrained or geographically dispersed institutions, and department and populated-center measures helped distinguish urban from rural conditions. These [[explainable-ai|explainable AI]] results are rankings and qualitative summaries, not numerical effect sizes; they show which conditions the model uses without quantifying how much each changes a school's classification.

## What the results can support, and what they cannot
The authors present the pipeline as a decision-support tool for deploying bilingual teachers, designing culturally relevant curricula, and targeting infrastructure. Their policy argument is that uniform national averages can mislead when linguistic diversity, institutional capacity, and geography interact. That argument fits a [[global-south|Global South]] setting where administrative data are uneven and remote [[k-12|schools]] may be underrepresented. The study does not test an intervention, track students, or show that acting on the classifications improves learning. It classifies existing scenario labels, and its indicators stand in for [[equity-in-ai-education|equity]] without measuring access, achievement, or cultural inclusion directly. Use the model as a screening aid for asking where support is concentrated, not as a causal or accountability system. [[bias-mitigation|Bias mitigation]] is essential because regional reporting differences can shape both the labels and the predictions.

## What this means for practice
- **Policymakers.** Use classifications to locate regions and institution types that may need bilingual teachers, materials, or infrastructure, then verify priorities with local data.
- **Administrators.** Treat predicted scenarios as screening signals for planning, not judgments about school quality or student performance.
- **Learning analytics designers.** Document the reported feature set, retain local context, and report per-class performance and uncertainty alongside overall accuracy.
- **Researchers.** Test the framework on later years and independent datasets, add community and socioeconomic measures, and check whether predictions change after policy shifts.

## Limitations
- The models use a single-year 2019 dataset, so they cannot show how IBE implementation changes over time or responds to policy.
- No external validation on an independent dataset or later years was conducted; cross-validation and alternative splits test internal stability only.
- Preprocessing reduced 84,558 records to 27,979 and removed high-cardinality variables such as supervising DRE or UGEL and populated center, which may discard local context.
- The target is the existing Scenario 2019 label, and predictors are administrative and geographic proxies; the study does not measure student learning, teaching quality, or causal impact.
- Reporting is uneven: the six-feature final matrix conflicts with a longer predictor table, and XGBoost and LightGBM appear only in cross-validation.
- The authors include no socioeconomic, community-level, or qualitative data and acknowledge no exhaustive hyperparameter search.

## Citation

Tarrillo Vásquez, J., Mamani, L., Tocto-Cano, E., Iftikhar, H., Gonzales Medina, R. I., & Jesús Soria-Quijaite, J. (2026). [Exploring patterns in intercultural bilingual education in Peru using machine learning](https://doi.org/10.3389/feduc.2026.1832249). Frontiers in Education, 11, 1832249.
