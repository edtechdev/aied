---
title: "Predicting Student Outcomes in Open High Schools Using Educational Data Mining"
created: "2026-12-21T04:44:35-05:00"
updated: "2026-12-21T04:44:35-05:00"
published: "2026-08-07"
type: article
authors: ["Ahmet Polat", "Mehmet Barış Horzum"]
venue: "The International Review of Research in Open and Distributed Learning"
doi: "10.19173/irrodl.v27i3.8858"
source_url: "https://doi.org/10.19173/irrodl.v27i3.8858"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [secondary]
audience: [administrators, institutions, instructors, policymakers, researchers]
pedagogy: [self-regulated-learning, student-support-and-success]
technology: [learning-analytics, machine-learning]
ethics: [privacy]
sources: ["raw/papers/polat-predicting-student-outcomes-open-high-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [explainable-ai, learning-analytics, machine-learning, open-education, privacy, quantitative-research, secondary-education, self-regulated-learning, student-engagement, student-support-and-success, theories-and-frameworks]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Polat and Horzum (2026) ask whether the administrative records Turkish open high schools already hold can separate students who graduate on time from those who finish late or leave without a diploma, a three-way distinction that binary dropout models miss. The study is a [[quantitative-research|secondary analysis]] of anonymized national records for 484,158 students who first enrolled in 2013, applying educational data mining, a branch of [[learning-analytics]], with five [[machine-learning]] classifiers tested across four preprocessing scenarios; access was granted under ministry permission and the records carry [[privacy]] safeguards. Accuracy was highest after nominal features were simplified, and the authors read the ranking of predictors as evidence that academic momentum, and the [[self-regulated-learning|self-regulation]] it depends on, carries more weight than demographic background in a setting with little social integration. Two qualifications matter. Students in the delayed-graduation class were identified poorly, and the records hold no measure of [[student-support-and-success|support provision]], engagement, or intention, so reported accuracy reflects what static administrative data can support.

## Key Findings

1. Administrative records already held by open high schools predict end-of-program status accurately enough to justify early warning.
2. Among the five classifiers compared, J48, a pruned decision tree, produced the best results.
3. Accuracy peaked after nominal features were consolidated and region replaced district-level address data.
4. Total credit accumulation was the most important predictor of whether a student graduated, stalled, or dropped out.
5. Initial enrollment type ranked second, above demographic attributes such as gender and employment status.
6. Dropout and graduation were predicted reliably, while students still enrolled past the standard program length were often missed.

## What the model achieves

The authors followed the CRISP-DM process in RapidMiner, training a decision tree, J48, k-nearest neighbors, naïve Bayes, and random forest with default parameters on a 70% training split and scoring them on 30% held out through stratified sampling. The outcome distribution was uneven: dropout 62.7%, active or delayed graduation 26.2%, graduated 11.1%. They declined to resample, relying on kappa and per-class recall. Four preprocessing stages progressed from minimal transformation to discretization of continuous variables, and correct classification across them ranged from 73.36% to 80.47%, highest at stage three. There J48 reached a kappa of 0.61, which the authors treat as substantial agreement.

The confusion matrix explains the average. Recall reached 91.5% for dropout and higher still for graduation, but only 45.8% for the active class, and the largest error pools sat on the boundary between dropout and active status. For an early warning system, recall on the dropout class matters most, since a missed dropout receives no intervention.

## Academic momentum outranks background

Credit accumulation and enrollment type sit at the top of the feature weights, with age, disability status, region, employment, and gender further down. The authors connect the ranking to persistence theory, drawing on Tinto's (1975) account of academic and social integration and Bean and Metzner's (1985) model of nontraditional student attrition. Those [[theories-and-frameworks|theories]] fit a population that reaches high school through [[open-education]] routes while carrying work and family obligations; Tinto's social integration is close to absent here, so progress on credits becomes the binding attachment. The reasoning also implicates [[self-regulated-learning|self-regulation]], since passing courses at a distance depends on self-management that the credit total registers only indirectly.

Enrollment type is read as a proxy for unobserved prior achievement, socioeconomic position, and adaptation, because students transferring after failure in conventional [[secondary-education|secondary school]] arrive with higher risk. That academic and administrative features outrank demographics challenges assumptions imported from face-to-face dropout research. Age appears in the top three predictors, which fits a population spanning adolescents and adults returning to study.

## The delayed-graduation gap

Students who remain enrolled beyond the standard four years are the class institutions most need to read correctly and the class the model reads worst. The authors attribute this to heterogeneity inside the group and to the static nature of the records: nothing in the file captures login frequency, assignment activity, or stated intent, the dynamic signals that would separate a slow progressor from someone quietly disengaging. The J48 tree, with 2,832 branches and 2,045 leaves, splits most often on total credit count, which keeps its logic expressible as IF-THEN rules but also shows how much of its reasoning collapses to one cumulative count.

They propose [[student-engagement|engagement]] traces from course management systems, clustering by trajectory, and survival models for the next round of research, alongside [[explainable-ai]] methods that keep accuracy and legibility together.

## What this means for practice

- **Institutions.** Build credit accumulation monitoring into the student information system, and staff the follow-up that alerts require before deployment.
- **Administrators.** Trigger contact when credit accumulation slows relative to enrollment duration, and pair low-credit alerts with counseling, review sessions for failed courses, and mentors for transfers who left conventional school after failure.
- **Instructors.** Treat a stalled credit count as a prompt to reach out, noting that transfer status is knowable at enrollment, before any model runs.
- **Policymakers.** Enrich the national enrollment record with prior achievement, socioeconomic indicators, and distance education readiness; the authors treat the absence of those fields, rather than the choice of algorithm, as the binding constraint.
- **Researchers.** Report per-class recall as the headline when outcomes are imbalanced, and evaluate deployed warning systems for effects on retention rather than fit alone.

## Limitations

- Features come from a single administrative system: no prior achievement such as middle school GPA, no family background, psychometric measures, login activity, or nuanced socioeconomic indicators.
- Some fields, employment status among them, rest on self-report within the enrollment record.
- A stratified holdout split stood in for k-fold cross-validation because of computational constraints with the full dataset.
- Algorithms ran with default parameter settings, and neither resampling nor hyperparameter tuning was attempted.
- Data cover one intake year (2013), so the models describe that cohort's progress under the 12-year compulsory education regime.

## Citation

Polat, A., & Horzum, M. B. (2026). [Predicting Student Outcomes in Open High Schools Using Educational Data Mining](https://doi.org/10.19173/irrodl.v27i3.8858). The International Review of Research in Open and Distributed Learning, 27(3), 293-320.
