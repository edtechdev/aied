---
title: "Ensemble machine learning framework with SHAP and LIME for accurate early prediction of student success in online learning environments"
created: "2026-12-21T10:50:15-05:00"
updated: "2026-12-21T10:50:15-05:00"
published: "2026-04-28"
type: article
authors: ["Essa E. Almazroei"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-49894-1"
source_url: "https://doi.org/10.1038/s41598-026-49894-1"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [learning analytics designers, researchers, instructors]
pedagogy: [student-engagement]
technology: [learning-analytics, machine-learning]
assessment: [assessment]
ethics: [explainable-ai]
sources: ["raw/papers/almazroei-ensemble-machine-learning-shap-lime-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment, explainable-ai, higher-ed, learning-analytics, machine-learning, online-teaching-and-learning, privacy, quantitative-research, student-engagement, student-support-and-success, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Almazroei (2026) asks whether a unified [[machine-learning]] pipeline can predict student success early enough to support intervention in online learning, and whether those predictions can be made intelligible to the people who act on them. The study merges seven datasets covering demographics, assessment history, registration and virtual learning environment records, then compares four classifiers under stratified fivefold cross-validation with SMOTE applied inside the training folds. XGBoost reaches 95.04% accuracy, and the authors report that a Bagging ensemble was competitive but not superior. Global and local explanations from SHAP and LIME converge on cumulative [[assessment]] performance, withdrawal timing and [[student-engagement]] intensity as the leading predictors. The work sits within [[learning-analytics]] and adopts [[explainable-ai]] deliberately, treating transparency as a condition of use in an educational setting. The main qualification is that everything rests on one public dataset from a single distance-learning institution, so the accuracy is a within-dataset result, and [[quantitative-research]] of this kind establishes predictability rather than the effects of intervening.

## Key Findings
1. Merging demographic, assessment, registration and virtual learning environment records gave the models a wider feature space than earlier single-source studies used.
2. Tree-based ensembles outperformed the linear and neural baselines in cross-validation and on the held-out test set.
3. XGBoost was the strongest model overall, and the Bagging ensemble was competitive without surpassing it.
4. Training with SMOTE inside each fold let the models keep recall for at-risk learners without leaking test information.
5. SHAP placed most predictive weight on cumulative assessment performance, withdrawal timing and engagement intensity.
6. LIME explanations for individual students ranked the same features that SHAP ranked globally.
7. The authors present the pairing of ensemble prediction with global and local explanation as the study's main advance over prior models.

## One pipeline from seven data files
The data came from a public Kaggle release of the Open University Learning Analytics Dataset (OULAD), split across seven CSV files covering student information, virtual learning environment clicks, assessment submissions and schedules, module registrations and course calendars. Merging and cleaning produced 32,593 student records and, after encoding, 49 predictors. Elsewhere the authors refer to 87 engineered explanatory variables and to about 6500 students, so the reported counts differ between sections. Outcomes came from the final_result field: Pass and Distinction counted as success, Fail and Withdrawn as at-risk. Numeric gaps were imputed with medians, categorical gaps with the modal category. SMOTE was placed inside the pipeline so oversampling touched only training folds, and the split was 80% training (n = 26,074) and 20% testing (n = 6519). A decision-tree Bagging ensemble tested whether aggregation improved on individual models.

## What the models learned and what the explanations show
In cross-validation, XGBoost recorded a mean ROC-AUC of 0.987948 and Random Forest 0.986458, with Logistic Regression and the multilayer perceptron lower at 0.984126 and 0.979606. On the test set XGBoost reached 95.40 accuracy, F1 of 0.952 and ROC-AUC of 0.988, while Bagging reached 0.9504 test accuracy and 0.9470 cross-validation F1. At the class level, at-risk precision was 0.98 with recall of 0.93, and successful precision 0.93 with recall 0.98. XGBoost missed 227 at-risk cases and flagged 73 false at-risk cases among 6,519 students, a miss rate of 4.96%.

SHAP put total weighted score at the top with a mean absolute impact of +1.54, followed by the withdrawal or unregistration date and weighted average score; days active, assessments submitted and clicks on virtual learning environment resources filled the next ranks. LIME explanations for individual cases repeated the pattern: a very low total_weighted_score, early unregistration and no clicks on key resources pushed an at-risk prediction, while high engagement and strong assessment performance supported a success prediction. The authors read the agreement between the two methods as evidence that the model's reasoning is stable.

## How far the evidence reaches
The comparison table sets 95.04% against earlier OULAD models reporting 85.0, 83.41, 88.23 and 92.88 accuracy, and the authors read the gap plus the lower miss rate as improvement. The comparison is descriptive: the studies differ in features, outcome definitions and evaluation protocols, and no common benchmark on identical splits was run. For [[online-teaching-and-learning]], the design is static. Features summarize the whole module record rather than a sequence observed week by week, so early prediction here classifies a completed record; it does not issue warnings at a defined point in the term. The authors acknowledge this and point to recurrent or transformer models.

No intervention was evaluated. No advising conversation, dashboard or support referral was tested, so accuracy is the outcome and [[student-support-and-success]] remains an intended application. Fairness is discussed mainly as class balance; the analysis does not test error rates across demographic groups, disability, or region. In [[higher-ed]] settings where [[trust]] and [[privacy]] govern whether analytics can be used, that gap matters more than another point of accuracy.

## What this means for practice
- **Learning analytics designers.** Report global and local explanations and state when each feature becomes available.
- **Instructors.** Treat flags as prompts for inquiry and ask which features drove a prediction.
- **Administrators.** Ask for subgroup error rates and local validation before adopting a model trained on another institution's data.
- **Educational technology developers.** Keep preprocessing, resampling and evaluation in one reproducible pipeline so SMOTE does not leak test information.
- **Researchers.** Pair predictive comparisons with a deployment or decision study, because explanation quality has not been tied to changed practice here.

## Limitations
- The evidence comes from one public OULAD release and one institution; generalization to other courses, platforms or populations is untested.
- The feature set is static and ignores behavioral change over time.
- SMOTE can introduce perturbations that the paper does not quantify.
- Reported counts and accuracy differ across sections, including 49 and 87 predictors and accuracy values of 95.04%, 95.40 and 95.1%.
- No fairness audit by demographic group and no evaluation of an intervention or dashboard was conducted.
- SHAP and LIME show model attribution, not causal effects of the ranked behaviors.

## Citation

Almazroei, E. E. (2026). [Ensemble machine learning framework with SHAP and LIME for accurate early prediction of student success in online learning environments](https://doi.org/10.1038/s41598-026-49894-1). Scientific Reports, 16(1), 19506.
