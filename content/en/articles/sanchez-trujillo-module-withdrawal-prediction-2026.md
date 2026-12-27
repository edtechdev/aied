---
title: "Explainable Prediction of Module Withdrawal and Academic Risk with Longitudinal Learning Data"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/sanchez-trujillo-module-withdrawal-prediction-2026.md"]
authors: ["María de los Ángeles Sánchez Trujillo", "David Alberto García Arango", "Delia Sáenz-Egúsquiza", "Natalia Andrea Builes Quintero", "Marco Aurelio Mejía Cardona", "Eduardo Carreón Muñoz"]
venue: "Information"
doi: "10.3390/info17121311"
source_url: "https://doi.org/10.3390/info17121311"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, educational technology developers, instructors, researchers]
foundations: []
pedagogy: [student-support-and-success]
technology: [learning-analytics, machine-learning]
assessment: []
ethics: [explainable-ai, differential-effects-across-learner-groups]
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

> **Synthesis:** Sánchez Trujillo et al. (2026) test how well four [[machine-learning|machine learning]] classifiers predict two future outcomes for Open University students still enrolled at three cutoffs: subsequent module withdrawal, and an extended risk combining withdrawal with failure. The study uses the Open University Learning Analytics Dataset, a public [[learning-analytics|learning analytics]] corpus, and validates score-free models with student-grouped folds and a later-cohort temporal test. At the final cutoff, student-grouped AUC-ROC was approximately 0.71 for withdrawal and 0.83 for extended risk, with weaker performance on later presentations. [[explainable-ai|TreeSHAP]] explanations emphasized recent activity and submission timing. The paper designs a [[student-support-and-success|student support]] procedure but does not test whether alerts improve retention.

## Key Findings

1. Predicting withdrawal among students still enrolled was modestly better than chance, with grouped AUC-ROC near 0.71 at the final cutoff.
2. Predicting the composite of withdrawal or failure was substantially easier, near 0.83.
3. The eligible pool shrank at each cutoff and withdrawal became rarer, so later warnings concern a different population.
4. Transfer to a later cohort lowered discrimination for both outcomes.
5. A conventional probability threshold flagged almost no true withdrawals; lower thresholds raised recall at the cost of many more alerts.
6. Explanations shifted toward recent activity and submission timing as the course ran, and the two boosting models produced similar rankings.
7. Subgroup audits found materially different recall and false-positive rates by disability status despite similar ranking.

## Who is eligible for a warning

Predictions are made at the end of days 30, 60, and 90. An enrollment is eligible only when its registration date is known and no later than the cutoff, and its unregistration date is absent or later than that cutoff. Records with unknown registration or withdrawal dates are excluded. The eligible set falls from 27,350 enrollments at the first cutoff to 25,458 at the last; withdrawal prevalence falls from 18.06% to 11.93% and extended risk from 43.77% to 39.57%. The predictor set combines background fields, dated [[student-engagement|platform activity]], and assessment participation, but not scores, because the data carry no grade-release dates. That exclusion matters: a model fitted to all enrollments can exploit inactivity that follows a withdrawal already recorded. The authors note that day-90 XGBoost AUC fell from 0.883 in their earlier all-enrollment analysis to 0.713 once eligibility, score exclusion, and student grouping applied. Because those conditions changed together, their separate contributions are unknown.

## Discrimination and alert tradeoffs

Under student-grouped validation, AUC-ROC at the final cutoff ranged from 0.700 to 0.713 for withdrawal and from 0.825 to 0.833 for extended risk. At the default threshold the models identified almost no subsequent withdrawals; the day-90 random forest produced two alerts and both were false positives. Differences between algorithms were small, with a paired AUC gap of 0.0036 between the two boosting models. The [[longitudinal-research|temporal test]], trained on earlier presentations and evaluated on a later cohort of six modules with no shared students, produced lower estimates for both outcomes. Alert scenarios made the workload tradeoff explicit: a threshold that flagged roughly a sixth of enrollments reached precision 27.49% and recall 35.39%. Training-fitted sigmoid recalibration did not improve grouped probability accuracy, and it altered the temporal calibration slope without a meaningful gain in Brier score. No threshold is optimal without an institutional decision about capacity and the costs of missed and unnecessary alerts.

## Explanations shift toward current activity

TreeSHAP contributions covered every held-out enrollment for both boosting models and both outcomes. In the LightGBM withdrawal profiles, mean submission delay rose from 8.66% to 12.67% of normalized attribution across the cutoffs, and clicks in the last two weeks rose from 1.40% to 7.33%, while background fields lost share. Rankings agreed broadly between the two models, with correlations of 0.922 to 0.966 in matched folds, though between-fold agreement was lower. A matched comparison of 25,446 enrollments eligible at all three cutoffs showed the same drift: the platform-activity group grew from 29.80% to 38.14% of importance while background fields declined. Signed contributions were negative for the most recent activity and positive in older bins, often nonmonotonically. These are predictive associations, not causal effects: requiring more clicks is not thereby justified. Removing the four recent-window features changed discrimination by no more than 0.0021, so explanatory prominence did not imply added predictive value. Adding assessment scores under assumed release lags raised grouped discrimination modestly, but temporal results were inconsistent. Subgroup audits found recall of 0.538 for enrollments with a reported disability against 0.324 without one, while AUC was similar at 0.706 — a case of [[differential-effects-across-learner-groups|differential error exposure]].

## What this means for practice

- **Administrators.** Decide the support capacity first, then choose a threshold: a high cut-off produced almost no true withdrawals, while a low cut-off would flood staff with alarms.
- **Educational technology developers.** Build alerts from dated, score-free activity and submission features available at prediction time, and show the explanation beside the score rather than as a verdict.
- **Instructors.** Treat a risk score as a trigger for a conversation about recent participation and missed deadlines, and expect it to miss many students who later withdraw.
- **Researchers.** Separate prediction among active students from classification of final outcomes, report eligibility and validation conditions, and move to prospective tests of support.

## Limitations

- The data come from one open and distance university in 2013–2014; the later-presentation test covers six previously observed modules and does not establish transfer to another institution or an unseen module.
- Three grouped folds, a compact hyperparameter grid, and bootstrap intervals conditional on fixed predictions leave model-selection uncertainty largely unmeasured.
- Grade-release dates and revision histories are unavailable, so score-based results rest on assumed availability lags.
- No intervention was evaluated, so the study cannot show whether alerts or explanations improve retention or advising decisions.
- Subgroup analyses are descriptive and small in places; they document different error rates rather than test equity.

## Citation

Sánchez Trujillo, M. de los Á., García Arango, D. A., Sáenz-Egúsquiza, D., Builes Quintero, N. A., Mejía Cardona, M. A., & Carreón Muñoz, E. (2026). [*Explainable Prediction of Module Withdrawal and Academic Risk with Longitudinal Learning Data*](https://doi.org/10.3390/info17121311). *Information, 17*(12), 1311. https://doi.org/10.3390/info17121311
