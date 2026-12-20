---
title: "Embodied presence predicts academic achievement: a cross-dataset explainable machine learning analysis of student engagement behaviors"
created: "2026-12-20T06:44:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-11-25"
type: article
authors: ["Yu, G.", "Li, W.", "Li, N."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2004151"
source_url: "https://doi.org/10.3389/feduc.2026.2004151"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [secondary]
audience: [researchers, instructors, administrators]
pedagogy: [embodied-learning, student-engagement, motivation]
technology: [learning-analytics]
sources: ["raw/papers/yu-embodied-presence-academic-achievement-engagement-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [edtech-platform, embodied-learning, explainable-ai, higher-ed, learning-analytics, learning-gains, motivation, pedagogy, secondary-education, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yu et al. (2026) ask whether the [[student-engagement|engagement behaviors]] that learning platforms already log can be read as evidence of [[embodied-learning|embodied presence]], and whether withdrawal from the learning world is the strongest negative predictor of [[learning-gains|achievement]]. They fit an [[explainable-ai|explainable machine-learning]] pipeline to two public [[secondary-education|secondary]]-school datasets, one from an e-[[edtech-platform|learning platform]] and one of Portuguese school records, and interrogate the fitted models with SHAP attributions. In the first study the classifier reached out-of-fold accuracy of .758 against a .440 majority-class baseline. In the second, a regression model explained a moderate share of the variance in final grades. Across both studies, absence ranked at or near the top of the contribution structure, with prior failure first in the second, and participation was several times higher among high-achieving students. The authors read the convergence as consistent with an embodied, four-layer model of engagement, not as proof of it: the data are secondary and correlational, the measures are proxies, and the [[pedagogy|pedagogies]] they derive remain untested.

## Key Findings

1. **Absence was the single strongest predictor of achievement class.** In the e-learning data, the absence indicator outranked every demographic, parental and school variable.
2. **Prior failure and absence were prominent in the grade model.** Prior failures ranked first among predictors and absences third.
3. **Participation behaviors followed closely.** Three of the top four predictors in the first study were voluntary actions: resource visits, hand raising and announcement views.
4. **High-achieving students participated far more than low-achieving peers.** The gap was roughly four-fold on hand raising, resource visits and announcement views in the e-learning data.
5. **The behavioral block beat the demographic block in the grade study.** Absences, study time and prior failures contributed more than the entire demographic block combined.
6. **The pattern replicated across countries, educational levels and outcome types.** One study used achievement classes, the other continuous grades.
7. **The signal was not an artifact of the algorithm.** XGBoost performed comparably to logistic regression, random forest and a support vector machine in the first study, and best in the second.

## Two public datasets and one reproducible pipeline

Study 1 used the xAPI-Edu-Data set (N = 480) from the Kalboard 360 e-learning platform; its achievement classes were Low, Medium and High, with 127, 211 and 142 students. Study 2 used the Portuguese secondary-school dataset (N = 966 after removing 78 duplicate rows from 1,044), with a final grade on a 0–20 scale. The authors excluded the two interim grades from the predictors because they are highly correlated with the final grade by construction. Both [[learning-analytics|analytics]] pipelines used five-fold cross-validation and an XGBoost model with hyperparameters fixed in advance, read with SHAP. In the first study they also ran logistic regression, random forest and a support vector machine; all four exceeded the .440 majority-class baseline and agreed within roughly four accuracy points, though the support vector machine's accuracy of .800 was highest and XGBoost's .758 lowest.

## What the attributions weighted

SHAP put the absence indicator first (mean |SHAP| = 1.056), ahead of resource visits (.696), hand raising (.631), announcement views (.560) and parent survey responses (.384). The descriptive picture matched: high-achieving students averaged 70.3 hand raises against 16.9 for low-achieving students, 78.8 resource visits against 18.3, and 53.4 announcement views against 15.6. Discussion counts also rose across the three classes, but more gently (30.83, 43.79 and 53.66). In Study 2 the model explained a moderate share of grade variance (R² = .344; RMSE = 3.13; MAE = 2.34). Prior failures ranked first (mean |SHAP| = .880), followed by subject (.803), absences (.619), mother's education (.321), family educational support (.299) and study time (.279). The behavioral block of absences, study time and failures contributed more than the entire demographic block combined. Reintroducing the interim grades raised R² to .831, which is why the exclusion matters.

## From prediction to an embodied account

The paper's theoretical contribution is a Four-Layer Generative Model: a pre-reflective bodily self, situated embodied experience, reflective meaning-making, and integrative existential practice. The authors map behavioral indicators onto the layers: attendance and participation index bodily coupling, while absence and passivity index a rupture at the foundational layers. Their three hypotheses were that participation predicts higher outcomes, that disengagement, above all absence, is among the strongest negative predictors, and that the pattern replicates across samples and outcome types. The authors call the indicators proxies, note that participation may reflect [[motivation]], self-regulation or self-selection, and describe the studies as mechanism validation rather than an intervention trial. They acknowledge that the design is correlational and that SHAP magnitudes are not causal effects. The proposed [[embodied-learning|embodied pedagogy]] — somatic awareness training, experiential workshops, embodied journaling and praxis cycles — is a design grammar of hypotheses, not a validated [[higher-ed]] curriculum. For analytics teams, it justifies treating withdrawal as meaningful, not inferring a student's inner life from a login log.

## What this means for practice

- **Instructors.** Treat absence and sudden withdrawal as the first signal worth asking about, not an administrative detail; in both datasets those indicators carried more weight than demographics.
- **Administrators.** Early-warning dashboards should prioritize attendance, resource access, hand raising and prior failure, and show that these are predictive associations rather than causes.
- **Educational technology developers.** Log participation behaviors deliberately and report model attributions with appropriate uncertainty; a SHAP ranking is not an explanation of a student.
- **Researchers.** Replicate the pipeline on university learning-management logs and test direct measures of embodiment; current evidence comes from secondary-school behavior.
- **Faculty developers.** Present the proposed embodied practices as hypotheses to evaluate, not evidence-based prescriptions.

## Limitations

- Both datasets are secondary, cross-sectional and observational; the authors say the associations are correlational and reverse causality cannot be ruled out.
- Behavioral indicators are proxies for embodied presence, not direct physiological or phenomenological measures.
- Both samples are from secondary education, while the framework is aimed at higher education; transfer requires university trace data.
- No intervention was tested; the proposed pedagogies are derived design principles awaiting experimental evaluation.
- In Study 1 XGBoost was not the most accurate classifier tested, and the grade model leaves most variance unexplained.
- The abstract describes a roughly four-fold participation gap across all engagement variables, while the reported group means show it on three of the four; discussion counts rise more gently.

## Citation

Yu, G., Li, W., & Li, N. (2026). [Embodied presence predicts academic achievement: a cross-dataset explainable machine learning analysis of student engagement behaviors](https://doi.org/10.3389/feduc.2026.2004151). *Frontiers in Education, 11*, 2004151.
