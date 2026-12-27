---
title: "Classifying Cohort-Level Qualification Non-Completion Across All NZQCF Levels: A Temporal Evaluation of Traditional and Ensemble Machine Learning Models Using 17 Years of National Data"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/fayyaz-qualification-noncompletion-nzqcf-2026.md"]
authors: ["Asif Fayyaz", "Shahbaz Pervez", "Muneer Ahmad", "Seyed Ebrahim Hosseini", "Mohsin Iftikhar", "Peer Azmat Shah"]
venue: "Information"
doi: "10.3390/info17121289"
source_url: "https://doi.org/10.3390/info17121289"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis, longitudinal study]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, policymakers, researchers]
foundations: []
pedagogy: []
technology: [machine-learning, learning-analytics]
assessment: []
ethics: [equity-in-ai-education]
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

> **Synthesis:** Fayyaz and colleagues (2026) classified cohort-level qualification non-completion across all ten levels of the New Zealand Qualifications and Credentials Framework, using 17 years of national Ministry of Education data covering 680 cohorts defined by year, qualification group, gender, and student type. Tested on later years than those used for training, a heterogeneous stacking ensemble ranked cohorts better than logistic regression but no better than random forest or each cohort profile's historical mean. Random cross-validation overstated performance, and discrimination fell once qualification group was held constant. The outcome is a same-year non-completion ratio, related to dropout but not a validated measure of it.

## Key Findings

1. Random forest was the strongest classifier on the future years, and a stacking ensemble of four base learners added nothing measurable over it.
2. A simple historical baseline using only each cohort profile's average ratio matched the ensemble models.
3. Random cross-validation gave every model a higher score than testing on unseen years, and it inflated the stacking ensemble most.
4. Once cohorts were compared only within their qualification group, discrimination fell for every model.
5. Restricting the analysis to Certificates 1–4, where the ratio depends least on program length, lowered accuracy further.
6. Domestic and male cohorts had higher non-completion ratios than international and female cohorts in every year of the series.
7. Most errors in the primary test were false negatives, and error rates rose in later test years as non-completion shifted above what the training years predicted.

## What the study classified

This is a study in [[learning-analytics|learning analytics]] at system level rather than individual early warning. It asks how well traditional and ensemble [[machine-learning|machine learning]] models flag cohorts with high non-completion. The data are aggregated enrollment and completion counts for all NZQCF levels from 2008 to 2024, published by the Ministry of Education and supplemented with gender-disaggregated tables supplied on request. Each record is one year of one profile, defined by qualification group, gender, and domestic or international status. The same profiles repeat every year, giving 680 records across 40 profiles.

Features are year, qualification group, gender, student type, and enrollment count. The label is binary: a cohort counts as high when its same-year non-completion ratio is at or above the median. Completion counts and the ratio itself are excluded from the predictors to prevent leakage. The authors are explicit that the ratio counts students mid-program as non-completions, so it is an indicator of cohort-level risk, not a dropout rate.

Evaluation trains on 2008–2019 and tests on the 2020–2024 cohorts, with the threshold set from training years only. Comparisons include logistic regression, a decision tree, random forest, gradient boosting, and three baselines that use no machine learning: qualification group alone, the profile's mean ratio, and its previous-year ratio. That baseline set is the design's strongest feature, because each cohort's own history is available to every model.

## Why the ensemble did not win

The stacking ensemble combines the four base learners under a logistic regression meta-learner. On the later years it reached a ROC-AUC of 0.899, above logistic regression at 0.833 and the qualification-only baseline at 0.731. But random forest scored 0.905, the profile-mean baseline 0.891, and the previous-year baseline 0.888. Only the differences from logistic regression and the qualification-only model were significant after correction.

The authors therefore report their main hypothesis as unsupported: the ensemble did not outperform established ensemble methods or a cohort's own history. They offer two explanations. Random forest and gradient boosting are themselves ensembles and also serve as base learners, so correlated errors leave little for a meta-learner to combine. More fundamentally, cohort-level non-completion is stable: each profile appears every year and its position relative to others moves slowly, so its history already carries most of the signal the five features can supply. A stacking study cited by the authors reported the same pattern, with no significant difference from gradient boosting and weaker performance on an independent dataset.

This is an unusually clear negative result about method choice. Adding model complexity buys nothing when the input features cannot express anything the historical average does not already show.

## Evaluation design changed the answer

Under repeated stratified cross-validation that mixed all years, the stacking ensemble reached a mean AUC of 0.958, close to the 0.959 reported in the authors' earlier analysis. Under temporal validation it reached 0.899. Every model scored lower out of time. The gap has a mechanical cause: random folds let the same cohort profile appear in training and test, and let later years inform predictions about earlier ones.

The statistical comparison mattered as much as the split. Corrected resampled t-tests, which allow for overlap between training folds, removed the large advantages the original analysis had reported against every baseline. Under that design stacking still did not differ from random forest, gradient boosting, or the previous-year baseline.

Two sensitivity checks reinforced the point. Comparing each cohort only with others in its qualification group lowered the stacking ensemble to 0.788 and random forest to 0.810. Restricting the test to Certificates 1–4, where program length distorts the ratio least, lowered machine learning AUCs to 0.60–0.72. In both checks the previous-year baseline was the strongest model, at 0.834 and 0.818. The high scores under the global median therefore rest largely on separating long programs from short ones.

## What the ratio reflects

The mean same-year non-completion ratio is 0.621, meaning recorded completions matched about 38% of that year's enrollments. That figure is not a dropout rate. The ratio rises with program length: doctoral cohorts have a median of 0.859 and bachelor's cohorts 0.809, while Certificates 2–4 sit at 0.528–0.555. Degree cohorts also vary little from year to year, so the global median label sorts qualification groups more than it sorts cohorts inside them.

Domestic cohorts have a higher mean ratio than international cohorts in every year, and male cohorts higher than female cohorts, with gaps of 0.06–0.10 for student type and 0.04–0.09 for gender in most years. The authors treat gender as a key [[equity-in-ai-education|equity]] indicator, then warn that study mode may explain part of both gaps: 43.0% of domestic enrollments were part-time against 27.8% of international enrollments, and part-time students take longer to complete. A 2020 divergence, domestic up and international down, is consistent with border closures, but the aggregated data cannot confirm the cause.

Error analysis shows the same fragility. The stacking ensemble misclassified 18.5% of test cohorts, mostly false negatives, and its error rate rose to 27.5% in 2023 as non-completion shifted above what the training years predicted. Per-level results rest on 20 test records each and should be read as indicative.

## What this means for practice

- **Researchers.** Report temporal validation and a historical baseline beside any model comparison; here a random split and ordinary fold-level tests produced advantages that disappeared under correction.
- **Administrators.** For system-level monitoring, a cohort profile's recent history plus one established ensemble model such as random forest gives results comparable to a more complex stack, provided the model is retrained as new years arrive.
- **Policymakers.** Do not read a same-year non-completion ratio as a dropout rate; it inflates longer programs and part-time study, and it cannot identify individual learners for support.
- **Instructors.** These cohort-level classifications cannot flag individual students, because the features describe a whole year and the outcome describes that same year.

## Limitations

- The analysis is at cohort level, so it cannot predict individual outcomes; patterns for cohorts may not apply to individual learners.
- The same-year ratio counts students still progressing and part-time students as non-completions, and it has not been validated against student-level dropout.
- Only 20 test records exist per qualification group, the test period includes COVID-19 years, and 2024 completion figures were provisional.
- The 680 records come from 40 profiles repeated each year, so they are not independent and the effective sample is smaller than 680.
- All five features refer to the same year as the outcome, so the models classify cohorts in unseen years but do not forecast before a year begins.

## Citation

Fayyaz, A., Pervez, S., Ahmad, M., Hosseini, S. E., Iftikhar, M., & Shah, P. A. (2026). [*Classifying Cohort-Level Qualification Non-Completion Across All NZQCF Levels: A Temporal Evaluation of Traditional and Ensemble Machine Learning Models Using 17 Years of National Data*](https://doi.org/10.3390/info17121289). *Information, 17*(12), 1289. https://doi.org/10.3390/info17121289