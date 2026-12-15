---
title: "Predicting student performance: A comprehensive review of machine learning, deep learning, and explainable AI approaches"
created: "2026-12-14T08:52:05-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---
> **Synthesis:** Boujmiraz et al. (2026) reviewed peer-reviewed studies on using [[machine-learning|machine learning]] and deep learning to predict student performance, a core task in [[learning-analytics|learning analytics]]. Most studies sort students into groups — at risk or not, pass or fail — rather than forecast grades, because the point is early intervention. Tree-based models and neural networks dominate, and a few open datasets supply much of the evidence; reported accuracy varies more with the data and the preparation than with the model type. Only a handful of studies using black-box models explained their predictions, and few connect a prediction to a teaching decision. Data preparation — choosing features and balancing rare outcomes — accounts for much of the reported gain. The review can say which models score well on which data, not whether a flag changed what a [[teacher-role|teacher]] or student did; newer work is absent because its search closed early in 2024.

## Key Findings

1. **Most prediction flags a category, not a grade.** Reviewed studies typically sort students as at risk, passing, failing or likely to drop out, because the aim is an early warning.
2. **Two open datasets carry much of the evidence.** Most studies use the Open University's learning analytics dataset or UCI records; many others rely on one institution's private data.
3. **Tree ensembles and neural networks dominate the reviewed studies.** Reported accuracy overlaps across model families, and the review finds no algorithm that wins on every dataset.
4. **Data work matters as much as the model.** Feature selection and class balancing account for much of the reported gain, and many datasets are small.
5. **Explanation is rare.** Only a few studies using black-box models add tools such as SHAP or LIME to show which factors drove a student's flag.
6. **Predictions rarely reach a teaching decision.** The review finds little evidence connecting a risk flag to what a teacher or student did next in practice.

## What the review covered

The authors followed the standard [[meta-analysis-systematic-review|systematic-review]] procedure — a fixed search, explicit inclusion rules, screening, then extraction — and kept 72 peer-reviewed journal articles on supervised learning and student performance, published between 2017 and early 2024. Reviews, conference papers and books were excluded. Most of the studies are in [[higher-ed|higher education]], with a smaller group in [[secondary-education|secondary]] and high school, reflecting how much more university data is available.

They compared datasets, input features and labels, algorithms, and how performance was reported, and asked whether studies made the model's reasoning visible — their [[explainable-ai|explainable AI]] question. Because a pass/fail flag and a numeric grade are different tasks, classification and regression studies are compared separately.

## What it found

The dominant task is classification. Studies usually ask whether a student belongs to a group such as at-risk or not, pass or fail, dropout or retained, because that flag can trigger support during a course. Predicting an actual grade is the smaller strand, and its error figures cannot be compared across studies when one uses a four-point scale and another a hundred-point scale.

Two public datasets anchor the field: the Open University's learning analytics dataset, which links registrations, [[assessment|assessments]], platform activity and demographics, and the UCI [[math-education|mathematics]] and Portuguese school records. Many other studies build on a single institution's private records. Most datasets are modest in size, which limits what deep learning can show.

Model families range from logistic regression and decision trees to neural networks and hybrids. Tree ensembles and neural networks are the most common, but the review finds no consistent winner: reported accuracy swings more within a family than between families, and the same algorithm behaves differently depending on features, tuning and class balance. Feature selection, balancing for rare outcomes, and behavioral signals such as platform activity and assessment performance recur among the strongest predictors.

That is the argument for explainability. Simple models such as decision trees and logistic regression show their reasoning; ensembles and neural networks do not. Of those using neural or ensemble models, only a minority applied a post-hoc method, mostly SHAP, rarely LIME. Where explanations were produced, they showed that two students with the same risk score can be flagged for different reasons, and that factors which predict well across a population can fail for an individual. That is why the review argues for local explanations before acting on a flag, and treats missing a struggling student as the more serious error.

## What to watch in your own data

The review's most useful warning is about [[transfer-of-learning|transfer]]. A model trained on one institution's records learns that institution's patterns. A high accuracy figure describes one label on one dataset and does not tell a school whether the same signal holds for its students.

The second warning is about proxies. Explanations lean on what is easy to measure — clicks, time on task, assessment access — while affective and social factors stay in the background. Interpretability alone does not fix a biased label or an unbalanced sample. And a flag becomes support only through people: an analytics team working with teaching staff, with an agreed routine for what happens next.

## What this means for practice

- **Instructors.** Treat a risk flag as a question about one student, not a verdict. Ask what drove it for that student before changing support, because the same score can have different causes.
- **Learning analytics designers.** Report the grading scale and metric definitions alongside accuracy, and build an explanation step into any model that will inform a decision. Simple models may be enough where transparency matters most.
- **Administrators.** Test any model on your own records before adopting it, and name who acts on a flag and how. Most published results come from a single institution.
- **Researchers.** Report errors in comparable terms, explain black-box models in the same study, and test across settings; the review finds both rare.
- **Policymakers.** Ask for local validation and a route to appeal before predictive flags affect student options, since the evidence says nothing about effects on students.

## Limitations

- The search stops in early 2024, so later work is absent, and only English-language peer-reviewed journal articles were eligible; conference findings are invisible. Screening and extraction were done by one reviewer rather than a second independent coder.
- Accuracy figures are not comparable: regression metrics depend on the grading scale, studies report different metrics, and ranges replace pooled estimates.
- The evidence leans on a few public datasets plus single-institution records, mostly small, so it says nothing about whether a model transfers to another school.
- The review covers model performance, not consequences: it cannot say whether a flag changed a grade, a teacher's behavior or a student's persistence.

## Citation

Boujmiraz, S., Darhmaoui, H., & Drissi el Maliani, A. (2026). [*Predicting student performance: A comprehensive review of machine learning, deep learning, and explainable AI approaches*](https://doi.org/10.1016/j.caeai.2026.100548). Computers and Education: Artificial Intelligence, 10, 100548.
