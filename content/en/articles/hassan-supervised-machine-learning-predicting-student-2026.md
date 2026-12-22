---
title: "Supervised machine learning models for predicting student mathematics performance in Somaliland primary examinations 2023"
created: "2026-12-21T20:31:44-05:00"
updated: "2026-12-21T20:31:44-05:00"
published: "2026-01-03"
type: article
authors: ["Mukhtar Abdi Hassan", "Abdisalam Hassan Muse", "Saralees Nadarajah", "Yahye Hassan Muse"]
venue: "Scientific Reports"
doi: "10.1038/s41598-025-33971-y"
source_url: "https://doi.org/10.1038/s41598-025-33971-y"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [math education]
level: [primary education]
audience: [administrators, policymakers, researchers]
pedagogy: [student-support-and-success]
technology: [machine-learning, learning-analytics]
assessment: [summative-assessment]
ethics: [equity-in-ai-education, global-south]
institutions: [educational-policy-ai]
sources: ["raw/papers/hassan-supervised-machine-learning-predicting-student-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [differential-effects-across-learner-groups, educational-policy-ai, equity-in-ai-education, global-south, learning-analytics, machine-learning, math-education, multilingual-learning, primary-education, quantitative-research, rural-education, student-support-and-success, summative-assessment]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Hassan et al. (2026) ask how well six supervised [[machine-learning]] models predict whether a student passes or fails mathematics on Somaliland's national primary examination, and which student and school characteristics distinguish the two outcomes. The [[quantitative-research|quantitative study]] applies logistic regression, decision tree, random forest, Naive Bayes, support vector machine and K-nearest neighbors to examination records for a national cohort, comparing them on accuracy, sensitivity, specificity, F1-score and AUC. It is a [[learning-analytics]] study built from a [[summative-assessment|summative national examination]] rather than from new survey data, and the authors present it as rare predictive work in a low-resource [[global-south]] setting with [[equity-in-ai-education|equity]] implications. The main finding is that Naive Bayes reaches 98.6% accuracy, far ahead of the other models, while English proficiency emerges as the strongest predictor and regional, sex and school-type gaps are wide. The qualification matters: cross-validated accuracy is lower, correlated subject scores may inflate the result, and the authors' proposal for an early warning system and [[educational-policy-ai|policy]] use goes beyond what concurrent examination data can support, which makes this a case for [[student-support-and-success|targeted student support]] before deployment.

## Key Findings
1. Naive Bayes predicted mathematics pass and fail more accurately than the other five supervised models.
2. English proficiency was the strongest predictor of mathematics performance across models.
3. Failure rates clustered by region, with Awdal and Maroodi Jeeh highest and Sanaag and Buhodleh lowest.
4. Urban schools recorded higher failure rates than rural schools.
5. Male students failed mathematics more often than female students.
6. Public school students were more likely to pass than private school students.
7. Cross-validation lowered the best model's accuracy and correlated subject scores may inflate it.

## Design and predictive performance

The study is a secondary analysis of the 2022/2023 Somaliland National Examination database, covering 20,950 students. The outcome is a binary pass or fail in mathematics, set at a score of 50. Predictors are region, district, urban or rural residence, gender, school type, school accommodation, and pass or fail in Somali, Arabic, English and Science. Because the records come from [[primary-education]], the task is classification of concurrent results rather than a forecast of later learning.

On the holdout test, Naive Bayes led with accuracy of 98.6%, sensitivity of 98.5%, specificity of 99.0% and an AUC of 0.999. K-nearest neighbors reached 80.3% accuracy and an AUC of 0.868. Random forest and logistic regression reported accuracies from 78.0% to 79.4% with an AUC of 0.856, the decision tree reached 78.0% accuracy with an AUC of 0.806, and the support vector machine trailed at 70.3% accuracy with an AUC of 0.745. Under 10-fold stratified cross-validation, the Naive Bayes mean fell to 95.8% with a standard deviation of 0.7, while random forest and logistic regression held near 79.0% and 78.5%. The authors note the single split slightly overestimated performance and correlated predictors may explain the result.

## What predicts mathematics performance

Logistic regression gave the clearest account of the demographic pattern. Relative to Awdal, Sanaag carried an odds ratio of 18.878 and Buhodleh 14.943; relative to Badhan district, Sheekh carried 30.122. Urban residence was associated with lower odds of passing (0.395), public school with higher odds (1.295), and male gender with lower odds (0.851). Subject variables dominated: passing English carried an odds ratio of 7.114 and passing Science 7.018, followed by Arabic at 4.926 and Somali at 3.076.

Feature importance agreed that English proficiency was the most influential predictor, with K-nearest neighbors leaning unusually hard on it and tree models spreading importance across Somali and regional context. Because these subject scores come from the same examination sitting, they describe co-occurrence in [[math-education]] rather than causal influence, a distinction the early warning proposal blurs.

## Disparities and what they imply

Failure was 78.88% in Awdal and 81.49% in Maroodi Jeeh, against pass rates of 83.48% in Sanaag and 80.00% in Buhodleh. Urban schools recorded 67.64% failure against 45.21% in rural schools, private schools 68.08% against 62.21% in public schools, and boys 67.17% against 63.52% for girls. Language tracked mathematics closely: among students who failed English, 86.62 percent failed mathematics, against 47.64 percent among those who passed.

These patterns undercut the usual [[rural-education]] deficit narrative and assumptions of private-school superiority, and fit the paper's [[differential-effects-across-learner-groups|differential effects]] framing better than a school-quality story. The proposed remedy integrates language and mathematics, echoing [[multilingual-learning]] research, plus an early warning system at the start of Grade 8. That last proposal needs prior-year language scores; with same-year subject results the model classifies concurrent outcomes and cannot forecast. Laasqoray's 100% pass rate rests on 3 students.

## What this means for practice

- **Policymakers.** Read the regional gaps as an allocation question and investigate why urban schools fail more often, rather than assuming a rural-deficit story or private-school advantage.
- **Curriculum designers.** Build language support into mathematics instruction, since English proficiency carried the strongest predictive signal and the authors recommend integrating language and content.
- **Instructors.** Flag students whose other subject results are weak, especially in English, but treat any model output as a prompt for support rather than a verdict on a child.
- **Administrators.** Review why public schools in this dataset outperform private ones and what curriculum alignment or teacher support could explain it.
- **Learning analytics designers.** Report cross-validated metrics alongside holdout figures and present performance by region and school type so disparities stay visible.

## Limitations

- The dataset holds examination records only, leaving household income, parental education, teacher qualifications, classroom practice and learning materials unobserved.
- The design is cross-sectional across one examination year and cannot support causal claims or learning trajectories.
- Six classical algorithms were tested; gradient boosting, deep neural networks and hybrid ensembles were not.
- The pass/fail split was imbalanced at 64/36 and handled only with stratified splitting and imbalance-sensitive metrics, and the support vector machine and decision tree performed poorly.
- Same-year subject scores limit the early warning claim, and the single national context may not transfer to other education systems.

## Citation

Hassan, M. A., Muse, A. H., Nadarajah, S., & Muse, Y. H. (2026). [Supervised machine learning models for predicting student mathematics performance in Somaliland primary examinations 2023](https://doi.org/10.1038/s41598-025-33971-y). Scientific Reports, 16(1), 3927.
