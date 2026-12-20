---
title: "Explainable machine learning for early classification of middle school student performance"
created: "2026-12-20T17:31:33-05:00"
updated: "2026-12-20T17:31:33-05:00"
published: "2026-07-23"
type: article
authors: ["Mohamed El Jihaoui", "Oum El Kheir Abra", "Khalifa Mansouri"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1877184"
source_url: "https://doi.org/10.3389/feduc.2026.1877184"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [middle school]
audience: [administrators, instructors, researchers]
technology: [machine-learning, learning-analytics]
assessment: [assessment]
ethics: [explainable-ai, equity-in-ai-education]
sources: ["raw/papers/el-jihaoui-explainable-machine-learning-early-classification-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment, automation-bias, bias-mitigation, educational-measurement, equity-in-ai-education, explainable-ai, human-in-the-loop-ai, learning-analytics, machine-learning, secondary-education, student-support-and-success]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** El Jihaoui et al. (2026) develop and evaluate an interpretable [[machine-learning]] framework that classifies [[secondary-education|middle school]] students as likely to pass or fail their end-of-year examinations from first-semester data alone. The work sits in school [[learning-analytics]] and draws on 561,538 student records from the Rabat-Salé-Kénitra region of Morocco, merging Massar administrative schooling data with area-level poverty indicators. Seven classifiers were compared inside a pipeline that combines class weighting, per-model threshold tuning, and Borda Count model selection. CatBoost was selected and reached a balanced accuracy of 88.8% on a held-out test set. Three post hoc [[explainable-ai]] methods, SHAP with LIME and ELI5 as cross-checks, attribute predictions mainly to first-semester continuous [[assessment]] and examination averages, with poverty as the strongest contextual predictor. The authors position it as a decision-support signal for [[equity-in-ai-education|equitable]] early warning, roughly five months before terminal examinations so teachers can act. Main qualifications are a single-region dataset, administrative variables only, and no deployment study.

## Key Findings
1. A gradient-boosted classifier separated end-of-year pass and fail outcomes with strong, balanced performance on the held-out test set.
2. First-semester continuous assessment and examination averages carried by far the largest share of the predictive signal.
3. Area-level poverty was the strongest contextual predictor and shifted predictions toward failure as it rose.
4. Individual subject grades formed a middle band of influence, with Islamic Education and French ranking just above Math.
5. Prior-year average, repetition, class size, age, and school type contributed much less, with school type acting as a moderator.
6. Local explanations decomposed individual predictions into per-feature contributions, and LIME and ELI5 agreed on top academic drivers while diverging on poverty.
7. The stated use is early flagging for human follow-up, with explanations meant to prompt inquiry rather than replace it.

## How the study built its classifier

Data merged two Moroccan administrative sources: Massar supplied demographics, results, and schooling history, and the High Commission for Planning supplied school-zone poverty rates. After cleaning and restricting to students aged 14 to 19, 561,538 records remained, split into stratified sets with 84,231 held out for final testing. Feature screening with mutual information and random forest Gini importance excluded only variables that scored low on both; five were dropped, including disability and support flags. Imbalance (76.66% pass, 23.34% fail) was handled by reweighting the training loss rather than resampling, and thresholds were tuned on validation data to maximize balanced accuracy, a convention tied to [[educational-measurement]] practice. Model selection used Borda Count, which sums ranks across metrics; CatBoost's lowest score (17.0) indicated the most consistent profile, reaching balanced accuracy 0.8882, MCC 0.7063, and F1 0.9144 on the test set. For the fail class precision was 0.67 against recall 0.91, so many flags are false alarms, a defensible operating point for screening where a missed at-risk student costs more than a conversation.

## What the explanations show

Global SHAP rankings are dominated by three academic features: CA Average (S1) at 1.618, Exam Average (S1) at 1.141, and Overall Average (Y-1) at 0.580; higher values push toward pass. Poverty is the top contextual variable at 0.366, the only one in the top half, running the other way. The individual subjects form a smaller middle band, led by EIS at 0.290 and French at 0.285, ahead of Math at 0.200.

Local force and waterfall plots explain single students; one misclassified case, a student who passed yet was predicted to fail, shows low first-semester averages outweighing a poverty contribution. Interaction scores put Poverty x Class Size at 5.38 and the two semester averages at 5.31, and poverty appears in nine of the top twenty pairs, which the authors read as moderation of the academic signal. The LIME cross-check agrees on direction for the main drivers but gives Poverty far less weight, which the authors attribute to a linear surrogate unable to represent interactions. They treat explanation fidelity, stability, and actionability as open questions, not measured properties.

## What the study adds and where the tension lies

The contribution is a middle-school application of an approach mostly demonstrated in higher education, with model selection made robust to metric choice. The tension is that explanations rest on a model trained with cost-sensitive weights, and prior work shows balancing can reshape feature attributions. They bound the risk by reweighting rather than resampling and by the wide gap between leading academic features and the rest, but never test stability empirically. Second, sparse disability and support flags were dropped as statistically weak, which likely reflects low prevalence, so risk for these students may be under-represented. Work on [[bias-mitigation]] and validation of the explanation layer belongs to [[human-in-the-loop-ai]] practice, where explanations invite scrutiny rather than feed [[automation-bias]].

## What this means for practice
- **Instructors.** Read a flag as the start of a conversation; local plots identify the current-semester signals behind it and name a remediation target.
- **Administrators.** Treat the model as triage across schools, expecting a share of false alarms by design.
- **Assessment professionals.** Scrutinize threshold and class-weighting choices, which set the tradeoff between catching at-risk students and over-flagging them.
- **Researchers.** Replication in other regions and stability analysis under alternative imbalance handling are the next steps.
- **Policymakers.** Poverty behaving as a moderator points to context-sensitive allocation of [[student-support-and-success|student support]].

## Limitations
- All data come from one administrative region and the model was not validated elsewhere, which matters most for the poverty effect.
- The feature set omits attendance, parental education, parental involvement, motivation, and well-being, so only risk captured by administrative variables is represented.
- Administrative data reduce students' circumstances to quantifiable points; intersecting hardship such as food insecurity and housing instability cannot appear.
- Disability and support-need flags were dropped for low importance, yet low prevalence depresses both measures, so those risks may be understated.
- Explanation stability under weighted training was argued rather than measured, and no fidelity, stability, or actionability benchmarks were run.
- Deployment, dashboard design, teacher usability, and field validation are out of scope, and the private dataset limits replication.

## Citation

El Jihaoui, M., Abra, O. E. K., & Mansouri, K. (2026). [Explainable machine learning for early classification of middle school student performance](https://doi.org/10.3389/feduc.2026.1877184). Frontiers in Education, 11, 1877184.
