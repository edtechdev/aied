---
title: "Explainable AI in educational data mining: LightGBM and SHAP for enhancing learner performance prediction"
created: "2026-12-20T11:22:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Zakaria Alj", "Anas Bouayad"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1954446"
source_url: "https://doi.org/10.3389/frai.2026.1954446"
evidence_context: educational
page_kind: evaluation
research_method: experiment
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [researchers, instructors]
assessment: [assessment]
sources: ["raw/papers/alj-bouayad-explainable-ai-lightgbm-shap-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment, item-response-theory, learning-analytics]
source_depth: full text
verified: [citation, numbers]
technology: [learning-analytics]
---
> **Synthesis:** Alj and Bouayad (2026) evaluate LightGBM for learner performance prediction within three established learner-modeling frameworks: [[item-response-theory|Item Response Theory]], Performance Factor Analysis and Dynamic Aspects of Student Skill with History. The study uses seven real-world educational datasets and compares LightGBM with traditional logistic regression using the area under the ROC curve and accuracy. It also applies SHapley Additive exPlanations (SHAP) to identify the contributions of user-, item- and skill-level features. The results show that LightGBM generally improves predictive performance compared with logistic regression, particularly in capturing nonlinear relationships, temporal patterns and skill-dependent learner behaviors. The SHAP analysis provides insight into the relative importance of different feature types. The authors also note that interpretability can help practitioners see which features drive a prediction, but a model's explanation is not a causal account of student learning. The study evaluates prediction and explanation, not instructional change. The study suggests that model design should serve the decisions it informs.

## Key Findings
1. LightGBM is evaluated within IRT, PFA and DAS3H learner-modeling frameworks.
2. The study uses seven real-world educational datasets.
3. LightGBM generally improves prediction over logistic regression.
4. The gains appear especially in nonlinear relationships, temporal patterns and skill-dependent behavior.
5. SHAP identifies the relative importance of user-, item- and skill-level features.
6. The study evaluates predictive performance and interpretability, not instructional outcomes.

## What the study contributes
The paper addresses a practical tension in educational data mining: more accurate models are often less interpretable, while interpretable models may miss complex patterns. LightGBM is a gradient-boosting model that can capture nonlinear relationships and interactions. Integrating it with IRT, PFA and DAS3H gives the model a learner-modeling structure rather than treating prediction as a generic classification task. SHAP then provides a way to examine which features contribute to a prediction. For [[learning-analytics]] and [[assessment]], that combination is useful because a prediction is more actionable if a teacher or adviser can see what is driving it.

The results suggest that LightGBM can improve prediction over logistic regression across the seven datasets. The improvement is most relevant where learner behavior is nonlinear or depends on history. A simple logistic model may miss the interaction between a student's past performance and the difficulty of a new item. SHAP can show whether the model is relying on plausible features or on artifacts. That is important in education, where a model trained on historical data may reproduce past inequities or spurious correlations. The study's contribution is methodological: it shows how to combine predictive performance with interpretability in established learner-modeling frameworks.

## What prediction and explanation can and cannot show
The study evaluates AUC and accuracy, and uses SHAP for feature attribution. It does not report whether a teacher or student changes behavior when given the predictions or explanations. A model can be accurate and interpretable and still not improve learning. The paper also uses seven real-world datasets, but their contexts, populations and outcome definitions may vary. The results are averaged or compared across datasets; a school considering such a model would need to validate it on its own data. SHAP explanations are also model-based: they show which features contributed to a prediction, not necessarily a causal explanation of why a student is struggling.

For early-warning systems and [[assessment]], the practical lesson is to treat prediction as a decision aid. A dashboard that flags a student may be useful if it leads to a conversation, a support referral or a change in teaching. It can be harmful if it labels a student without a path to support or if the model's explanations are not intelligible to the people using them. The paper's use of IRT, PFA and DAS3H suggests that domain-informed features matter; a model built only on clickstream data may be less meaningful. The authors' contribution is a technical approach, not evidence of improved student outcomes.

## What this means for practice
- **Learning-analytics developers.** Combine predictive models with learner-modeling frameworks and explanation tools such as SHAP.
- **Instructors and advisers.** Use predictions as a prompt for inquiry and support, not as a label.
- **Institutional researchers.** Validate models on local data and check for bias and spurious features.
- **Researchers.** Study whether interpretable predictions change teaching decisions and student outcomes.

## Limitations
- The study evaluates predictive performance and interpretability, not instructional or student outcomes.
- The seven datasets vary in context and outcome definition and may not represent a local institution.
- SHAP explanations are model-based and do not establish causal relationships.
- The paper does not report a deployment or a teacher-facing evaluation.

## Citation

Alj, Z., & Bouayad, A. (2026). [Explainable AI in educational data mining: LightGBM and SHAP for enhancing learner performance prediction](https://doi.org/10.3389/frai.2026.1954446). Frontiers in Artificial Intelligence, 9, 1954446.
