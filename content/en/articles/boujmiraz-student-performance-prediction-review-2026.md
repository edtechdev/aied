---
title: "Predicting student performance: A comprehensive review of machine learning, deep learning, and explainable AI approaches"
created: "2026-12-14T08:52:05-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
sources: ['raw/papers/boujmiraz-student-performance-prediction-review-2026.md']
confidence: high
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
audience: [researchers, learning analytics designers, administrators]
level: [higher ed, secondary]
technology: [learning-analytics, machine-learning]
ethics: [explainable-ai]
methods: [meta-analysis-systematic-review]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Salma Boujmiraz, Hassane Darhmaoui and Ahmed Drissi el Maliani report a [[meta-analysis-systematic-review|PRISMA systematic review]] of 72 peer-reviewed studies published between 2017 and 2024 on [[machine-learning|machine learning]], deep learning and [[explainable-ai|explainable AI]] for student performance prediction, a core task in [[learning-analytics|learning analytics]]. Most of the studies ask whether a student is at risk or will pass rather than what grade they will earn, lean on two public datasets (OULAD and the UCI repository), and train tree-based ensembles and neural networks. Only a handful of the studies that build black-box models go on to explain them. The review compares reported accuracy across studies, so it can say which models score well on which datasets, but not whether any prediction changed what a teacher or a student did.

## Key Findings

1. **Almost everyone predicts a category, not a grade.** The binary question — at-risk or not, pass or fail, dropout or retention — is what most of the 72 studies answer, because the institutional purpose is early warning; grade regression is the smaller strand, and its error figures are not comparable across studies.
2. **Two public datasets anchor the field.** Eight studies use the Open University Learning Analytics Dataset and five the UCI mathematics and Portuguese records; many of the rest use proprietary single-institution data, and more than 74% of reported datasets hold fewer than 4,000 instances.
3. **Tree ensembles are the most-used models, with neural networks close behind.** Random forests and decision trees appear most often, but reported accuracy overlaps heavily across model families, so architecture alone does not explain the spread.
4. **Explanation is rare and mostly local.** Only 6 studies — 14% of those using neural or ensemble models — applied a post-hoc method, SHAP in 5 and LIME in 1, and few studies carry a prediction through to a teaching decision.
5. **The review cannot say whether prediction changed practice.** Accuracy is reported on different grading scales and datasets, and the evidence stops at model performance, not at what a teacher or student did with a flag.

## From 281 records to 72 studies

The review follows PRISMA through planning, searching, selecting and extracting. It searched ScienceDirect, IEEE Xplore and Scopus for English-language full texts from 2017 to 2024 with one query combining machine learning or deep learning with student and performance, grade or success prediction. That query returned 281 records; removing duplicates left 270, screening titles and abstracts removed 173, and 97 went to full-text review, where 22 more failed the inclusion criteria. The 72 retained are peer-reviewed journal articles applying supervised learning to student performance; reviews, proceedings and books were excluded.

What the 72 represent is narrower than the count suggests. 54 are set in [[higher-ed|higher education]] and 15 in pre-tertiary schooling, mainly secondary and high school, a split the authors attribute to the availability of university data as open sources. Most evaluate on one institution's records, and a study is counted once for each algorithm family it tried, so the model frequencies sum past 72.

## The modeling picture: ensembles, neural networks, two public datasets

Traditional machine learning is reported roughly three times as often as deep learning, which the authors read as earlier and broader adoption rather than better performance. Random forests and decision trees are the most-named models, with logistic regression, gradient boosting and k-nearest neighbors close behind, while multilayer perceptrons lead the neural models. Classification carries the field because a binary flag can be acted on mid-term; grade regression is the smaller strand, and its errors are not comparable when one dataset scores on a four-point scale and another on a hundred-point scale.

Eight studies use the Open University Learning Analytics Dataset, which joins registrations, assessments, platform interactions and demographics; five use the UCI repository's mathematics and Portuguese records; most of the rest use proprietary data. More than 74% of datasets hold fewer than 4,000 instances, which the review treats as a limit on what deep learning can show and a standing risk of overfitting.

Preprocessing supplies much of the reported gain: feature selection, class-balancing and temporal academic and behavioral features — grades over time, clicks, quiz attempts — appear most often. Where models are compared, the spread within a family is wider than between families, and no algorithm consistently wins across datasets; data quality, feature engineering and tuning matter as much as architecture. A very high reported accuracy describes one label on one dataset, and almost none of the reviewed studies test whether that label means the same thing elsewhere — a [[assessment-validity|validity]] question that accuracy cannot answer.

## Explainability: six studies, two methods, a policy gap

Decision trees, k-nearest neighbors and logistic regression show their reasoning directly; ensembles and neural networks do not, and the review draws the choice as a trade-off curve rather than a rule. Only 6 studies — 14% of those employing neural or ensemble models — applied a post-hoc method: SHAP in 5 and LIME in 1. Anchors and integrated gradients, common in the wider explainable AI literature, appear in none of the 72, which the review reads as SHAP and LIME having become the field's default vocabulary.

SHAP analyses put behavioral engagement — clicks, assessment access, platform navigation — and continuous assessment performance at the top of the importance rankings, and those factors line up with formative assessment principles and [[self-regulated-learning|self-regulated learning]] theory; that alignment, not accuracy, is the review's case for XAI's educational value. The same analyses show high engagement does not reliably mean success: students with similar activity diverge, and a global ranking hides the individual case. A local SHAP example shows a single at-risk student whose risk is pushed up by low homework grades and thin peer connections and pulled down by strong results on particular assessments. LIME on a deep regression model found cumulative GPA contributing positively to accurate predictions and negatively in mispredicted ones, an instability a population-level ranking would never surface.

The case rests on a cost asymmetry: failing to identify a struggling learner is worse than offering support nobody needed, so an explanation of why one student was flagged beats a list explaining why the average student succeeds. The reasons for low adoption are organizational more than technical. Explanations are built inside single institutions, so an important feature may be a local pattern rather than a principle, and feature-based explanation favors what is easy to measure — clicks, time on task, assessment performance — while affective and sociocultural factors stay underexplored. Attribution becomes action only through people: the review points to analytics teams and data-scientist–pedagogy partnerships, and warns that interpretability alone does not repair an imbalanced dataset or an unfair label.

Its agenda is empirical: study how educators read explanations, design explanations that bridge computational reasoning and pedagogical understanding, test whether better explanation produces learning gains, and attend to equity and bias. The review shows that explanation is possible; it cannot show that explanation, or prediction, made [[adaptive-learning|adaptive instruction]] work better for anyone.

## What this means for practice

- **Learning analytics designers.** Publish the grading scale and metric definitions with every accuracy figure, since the review's comparison is hobbled by incomparable errors, and treat explanation as a designed feature with its own test: only 6 reviewed studies explained a black-box model.
- **Instructors.** Read a risk flag as a question about one student, not a verdict: two flagged students can differ in what drives the risk, and missing a struggling learner costs more than offering support nobody needed.
- **Administrators.** Compare models on your own records before adopting whatever tops the table — most results come from one institution — and set [[educational-policy-ai|institutional policy]] requiring local validation and a named owner per flag.
- **Researchers.** Report normalized error metrics, explain the black-box model in the same study, and test across institutions: more than 74% of the datasets here hold fewer than 4,000 instances, and 14% of black-box studies explained anything.

## Limitations

- The search closes in January 2024, covers only 2017 to 2024, and leaves the final year incomplete; everything published since is absent.
- Only English-language peer-reviewed journal articles were eligible; conference proceedings, reviews and books were excluded, so work reported only at conferences is invisible here.
- One reviewer did all screening and extraction, cross-checked iteratively but without a second coder, so selection and coding rest on a single person's judgment.
- Accuracy figures are not commensurable: regression metrics depend on the grading scale, several studies report one metric or none, and ranges replace pooled estimates, so a high percentage is not evidence that one algorithm beats another.
- Evidence concentrates on OULAD, the UCI repository and proprietary single-institution records, overwhelmingly under 4,000 instances, so nothing here establishes cross-institutional generalization.
- The review synthesizes prediction performance, not effects: it cannot say whether a flag changed a grade, an instructor's behavior or a student's persistence, and it supports no causal claim about learning.

## Citation

Boujmiraz, S., Darhmaoui, H., & Drissi el Maliani, A. (2026). [*Predicting student performance: A comprehensive review of machine learning, deep learning, and explainable AI approaches*](https://doi.org/10.1016/j.caeai.2026.100548). Computers and Education: Artificial Intelligence, 10, 100548.
