---
title: "Learning Analytics to Uncover Ethnic Bias in Educational Texts"
created: "2026-12-21T17:03:34-05:00"
updated: "2026-12-21T17:03:34-05:00"
published: "2026-02-25"
type: article
authors: ["Josmario Albuquerque", "Bart Rienties", "Martin Hlosta", "Wayne Holmes"]
venue: "Journal of Learning Analytics"
doi: "10.18608/jla.2026.8905"
source_url: "https://doi.org/10.18608/jla.2026.8905"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, curriculum designers, educational technology developers, instructors, learning analytics designers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [online-teaching-and-learning]
technology: [learning-analytics, machine-learning]
ethics: [bias-mitigation, equity-in-ai-education, explainable-ai]
sources: ["raw/papers/albuquerque-learning-analytics-uncover-ethnic-bias-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [bias-mitigation, culturally-relevant-pedagogy, educational-nlp, equity-in-ai-education, explainable-ai, human-ai-collaboration, human-in-the-loop-ai, inclusive-learning, learning-analytics, machine-learning, online-teaching-and-learning, open-education, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Albuquerque et al. (2026) report an empirical [[learning-analytics]] evaluation asking whether [[machine-learning]] classifiers can flag ethnic bias in text-based online learning materials. The authors reuse 345 excerpts from open educational resources that [[higher-ed|higher education]] students in the UK and US had rated for bias, then engineer linguistic, psycholinguistic and contextual features and compare traditional and stacked classifiers. Content tagged to the social sciences, activity-type materials, verb ratio and an aggressiveness marker all correlated with bias scores, while sentences targeting the ethnic majority correlated negatively. On held-out data support vector machines and random forests led on the primary metric, naive Bayes reached the highest precision, and bootstrap comparisons favored random forests and stacking. The authors present the classifier as a pre-screening aid for [[human-ai-collaboration|human review]] in [[online-teaching-and-learning]], aligned with [[explainable-ai|explainability]] and [[bias-mitigation]] for [[equity-in-ai-education]]. As a [[quantitative-research]] study on a small, English-language, higher education sample, it offers a baseline rather than a deployable detector.

## Key Findings

1. Perceived ethnic bias correlated with disciplinary context, most strongly with social sciences content.
2. Activity-type materials scored higher on perceived bias than lesson-type materials.
3. Linguistic abstraction and psycholinguistic markers, including verb ratio and aggressiveness, tracked bias scores.
4. Self-reference and emotional stability measured in the surrounding excerpt added signal beyond the sentence.
5. Features marking the ethnic majority, including the target group, correlated negatively with bias.
6. Support vector machines and random forests led on test-set F1, with a stacked ensemble close behind.
7. Naive Bayes reached the highest precision but weak recall, suiting review where false alarms are costly.

## What the features reveal

The corpus comes from an earlier mixed-methods study of [[open-education|open educational resources]]: 345 contextualized sentences annotated by 193 higher education students in the UK and US from Asian, Black, mixed and white backgrounds. Raters judged sentences in context against a target ethnic group. The authors derived a continuous score, the proportion of "biased" minus "not biased" marks, and a binary label set to biased when either the underrepresented (Group 1) or majority (Group 2) group scored above zero.

Five feature families were built with [[educational-nlp|natural language processing]] tools: psycholinguistic markers, linguistic abstraction (abstract wording as a signal of intergroup attitudes), VADER valence, ethnic group mentions from a keyword list of over 1,000 terms, and contextual attributes. Pearson correlations with Benjamini-Hochberg adjustment guided selection; a Spearman check disagreed on four out of 17 features. Activity type (r = 0.204, p < 0.001), verb ratio and aggressiveness (r = 0.193, p < 0.001 each) and social sciences content (r = 0.163, p = 0.002) correlated positively; the target group (r = -0.173, p = 0.001) and excerpt self-reference (r = -0.158, p = 0.003) correlated negatively. Social sciences courses discuss ethnicity and intergroup dynamics directly.

## How the classifiers compared

Seven algorithms were trained (logistic regression, decision tree, naive Bayes, support vector machines, K-nearest neighbors, random forest, extreme gradient boosting), and stacking combined two to seven into 120 configurations. Data were split 80/20, with SMOTE applied only inside training folds; the class balance was 75 biased against 270. F1 was the primary metric.

On the test set SVM and the stack both reached accuracy 0.75, with average F1 of 0.71 and 0.69; random forest followed at 0.71 accuracy and 0.70 F1, and logistic regression fell to 0.58 accuracy. Naive Bayes recorded the highest precision (0.75) but recall of 0.49. A bootstrap over 10,000 resamples found random forest robustly more accurate than logistic regression, KNN and decision tree, and favored random forest and stacking overall.

Weighted averages hide the minority class: SVM's biased-class F1 is 0.19 with recall of 0.13, the stack's is 0.11, and naive Bayes alone has reasonable biased-class recall (0.80).

## What the study adds, and where it strains

Earlier learning analytics work on fairness concentrated on predictive models of student outcomes or on bias in general-purpose text. This study turns the lens on the instructional material itself and keeps the classifier interpretable: features are chosen by correlation and remain inspectable, and annotations come from students of different ethnic backgrounds. Previous work using large language models on course transcripts struggled to align with diverse student perceptions; this feature-based approach is modest in accuracy but auditable. The labeled dataset is also released, a practical baseline for [[culturally-relevant-pedagogy|culturally responsive]] content review and [[inclusive-learning]].

The label is coarse: a sentence is called biased when either group's score is positive, so it records a perception, not a settled judgment. The test set holds 69 items, of which 15 are biased, so headline averages rest on a small minority.

## What this means for practice

- **Curriculum designers.** Treat flags as a triage queue, starting with social sciences content and activity-type materials.
- **Instructors.** Check set texts for ethnic generalizations and dated terminology, and treat disagreement about a passage as information about context.
- **Learning analytics designers.** Set a precision target and optimize minority-class recall; choose random forest or stacking for balanced triage and naive Bayes when false positives are costly.
- **Educational technology developers.** Keep the released feature set and dataset as a baseline, show reviewers why an item was flagged, and treat flags as prompts for [[human-in-the-loop-ai|human review]], so [[educational-technology-developers|teams building educational tools]] should explain flagged items rather than issue opaque scores.
- **Researchers.** Extend the corpus beyond US and UK higher education, test ordinal or multi-type labels, and benchmark feature-based models against language models on the same annotations.

## Limitations

- The corpus is 345 OER excerpts annotated by 193 higher education students in the UK and US, so transfer to other cultures, languages and institutions is untested.
- The binary label loses degrees of bias, and marking a sentence biased when either group scores positive compresses disagreement.
- The test set is small at 69 items with 15 labeled biased, widening uncertainty around reported averages.
- Pre-defined features may miss implicit or narrative bias; images, video and other media are excluded.
- The authors treat bootstrap differences as indicative because several confidence intervals included zero.

## Citation

Albuquerque, J., Rienties, B., Hlosta, M., & Holmes, W. (2026). [Learning Analytics to Uncover Ethnic Bias in Educational Texts](https://doi.org/10.18608/jla.2026.8905). Journal of Learning Analytics, 13(1), 143-162.
