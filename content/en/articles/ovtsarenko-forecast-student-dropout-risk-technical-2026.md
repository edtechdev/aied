---
title: "Using AI to forecast student dropout risk in technical education using a learning analytics approach"
created: "2026-12-21T13:45:20-05:00"
updated: "2026-12-21T13:45:20-05:00"
published: "2026-03-23"
type: article
authors: ["Olga Ovtšarenko"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-44919-1"
source_url: "https://doi.org/10.1038/s41598-026-44919-1"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [engineering education]
level: [higher ed]
audience: [administrators, instructors, researchers]
foundations: [learning-design]
pedagogy: [student-engagement]
technology: [learning-analytics, machine-learning]
assessment: [assessment-validity]
ethics: [privacy]
sources: ["raw/papers/ovtsarenko-forecast-student-dropout-risk-technical-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, bloom-taxonomy, explainable-ai, human-in-the-loop-ai, learning-analytics, learning-design, machine-learning, privacy, quantitative-research, student-engagement, student-support-and-success]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ovtšarenko (2026) examines whether Moodle activity logs from technical education can support early warning of students at risk of academic failure. The paper analyzes [[learning-analytics|learning analytics]] records from two elective CAD courses at TTK [[higher-ed|University]] of Applied Sciences in Estonia and proposes a weighted attribute method that scores each learning resource for cognitive level, difficulty, expected study time and [[student-engagement|engagement]]. These attributes feed [[machine-learning|machine learning]] classifiers, logistic regression and Random Forest, evaluated through stratified cross-validation and a held-out test set in a [[quantitative-research|quantitative]] design. Reported cross-validated accuracy favors Random Forest, while a reprocessed test set favors logistic regression at more modest values, and the author treats cross-validation as the main evidence. The contribution is best read as a [[learning-design|learning design]] diagnostic showing which course components track a constructed effectiveness indicator, rather than as a validated forecast of individual dropout. The paper calls the modeling exploratory, acknowledges [[assessment-validity|validity]] and generalizability limits, and reports [[privacy|privacy]] safeguards for the log data.

## Key Findings

1. Weighted resource attributes combining cognitive level, difficulty, planned time and engagement can be computed from standard learning management system logs.
2. Complex, multi-step tasks such as modeling exercises and test assignments carry the highest effectiveness scores among the resources examined.
3. Introductory and administrative resources score lowest, consistent with their lighter cognitive and temporal demands.
4. Behavioral indicators of engagement intensity are the strongest predictors of the modeled outcome across both classifiers.
5. Random Forest attains the better cross-validated performance, while logistic regression proves steadier across folds.
6. An initial hold-out evaluation returned perfect scores that the author attributes to leakage or preprocessing artifacts rather than genuine model accuracy.
7. The proposed workflow ends in faculty-facing alerts and intervention options rather than automated decisions about students.

## What the model predicts

The target variable matters more than the accuracy figures. The supervised label is `success_binary`, created by median-splitting a normalized resource-level success score built from the weighted attribute formulas, so the classifiers learn to separate resources above and below the median on that composite. The title and abstract frame the work as dropout risk forecasting, and the abstract reports six CAD courses, 99,104 activity records and 154 students. The methods section instead reports 12,941 Moodle activity logs from 80 students and 49 learning resources in two courses. The results describe resource effectiveness, not individual student attrition. The author states that student-level predictive models lie beyond resource-level aggregation and belong to future work. Construct validity therefore rests on whether the weighted success score is a plausible proxy for learning, a question the paper raises but does not test.

## Evidence and the perfect-score episode

Cross-validation gave Random Forest an accuracy of 0.8756 and an F1 of 0.8267, the best average; logistic regression was slightly lower and more stable. A first hold-out evaluation produced 1.0000 on both metrics, which the author treats as overfitting, leakage or preprocessing inconsistency. After the test set was reprocessed separately, logistic regression reached 0.800 accuracy and 0.750 F1, and Random Forest reached 0.700 and 0.571. The author prioritizes the cross-validated figures and reads the episode as evidence that single control groups are fragile at this sample size. Standardized coefficients and tree importances converge on time-based and difficulty features, with log-derived [[student-engagement|engagement]] counts contributing less. The paper links this pattern to [[bloom-taxonomy|Bloom level]] in its resource coding and interprets it as support for deep, time-intensive tasks, though the median split guarantees a balanced label and does not establish that harder tasks cause learning. Interpretability here is feature-level, not [[explainable-ai|explanation]] designed for a stakeholder.

## From analytics to interventions

In the implementation workflow, alerts appear on faculty dashboards and are not sent to students; faculty interpret signals, adjust resources, add examples or prompts, offer clarification, restructure pacing, and review alerts against qualitative evidence. False positives are handled through human review, false negatives through weekly monitoring. Training for staff covers the indicators, the effectiveness flag and historical cases, and rollout follows a Plan-Do-Study-Act cycle with threshold recalibration. This is a [[human-in-the-loop-ai|human-in-the-loop]] design in which the model nominates candidates for attention. It also leaves open what [[student-support-and-success|student success]] staff would do differently, since the unit of analysis remains the resource.

## What this means for practice

- **Instructors.** Treat dashboard risk flags as prompts to inspect course design, not as verdicts about a student, and check alert logic against your own reading of the cohort.
- **Learning analytics designers.** Report the level at which a model predicts, whether resource, activity or student, and publish cross-validated metrics beside any hold-out result; perfect scores on small pilot data should trigger a leakage audit.
- **Administrators.** Before procurement or rollout, ask for independent-cohort validation, a stated construct for the success label, and a documented review path for false positives.
- **Educational technology developers.** Expose weighted attribute inputs in the dashboard so instructors can see which behaviors drive a flag.
- **Researchers.** Replicate the weighted attribute method on multi-cohort, cross-disciplinary data before treating its indicators as transferable.

## Limitations

- The sample is small and single-institution: 12,941 logs from 80 students in two CAD courses, with 49 resources, so tree-based estimates are unstable and external validation is absent.
- The outcome is a median-split resource-effectiveness label derived from the same weighted formulas used as features, so predictive performance partly reflects internal consistency of the framework.
- The abstract reports six courses, 99,104 activity records and 154 students while the methods report two courses, 12,941 records and 80 students; the discrepancy is unresolved in the text.
- The behavioral patterns come from iterative CAD design work and may not transfer to other disciplines or course formats.
- The published text mixes a literature-review framing with the empirical study and retains a sentence addressed to a reviewer.
- Cohort type was retained as a feature after part-time engagement differences were judged non-significant, a claim reported without statistics.

## Citation

Ovtšarenko, O. (2026). [Using AI to forecast student dropout risk in technical education using a learning analytics approach](https://doi.org/10.1038/s41598-026-44919-1). Scientific Reports, 16(1), 14616.
