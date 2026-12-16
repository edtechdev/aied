---
title: "Learner History and Calibration for Generated Mathematics Questions"
created: "2026-12-16T15:07:00-05:00"
updated: "2026-12-16T15:07:00-05:00"
type: article
authors: ["Philipp Bogdan"]
venue: "NeurIPS 2026 Workshop on Mathematical Reasoning and AI (MATH-AI)"
published: "2026-10-03"
source_url: "https://openreview.net/forum?id=9uPqgPvXtJ"
sources: ["raw/papers/bogdan-learner-history-math-question-calibration-2026.md"]
confidence: medium
evidence_context: educational
technology: [llm, generative-ai, adaptive-learning, intelligent-tutoring, knowledge-tracing, student-modeling, learning-analytics]
methods: [quantitative-research]
discipline: [math education]
level: [secondary]
audience: [researchers, educational technology developers, learning analytics designers]
page_kind: [evaluation]
research_method: [secondary analysis]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Bogdan (2026) asks whether a [[llm|language model]] can use a pupil's practice record to predict how that pupil will perform on a newly generated mathematics question. The study reanalyzes fixed forecasts from a real [[intelligent-tutoring|tutoring]] system used in two English secondary schools, comparing question-only context with context plus prior practice in the terms of [[knowledge-tracing|knowledge tracing]] and [[student-modeling|student modeling]]. Adding history modestly improved probability forecasts after supervised calibration, but the gain became uncertain under stricter holdouts and on later dates, and simple logistic models were competitive with the language model. The practical conclusion is not that history fails but that it needs calibration data and out-of-sample validation, and that predicting recorded skill credit is not the same as showing that an [[adaptive-learning|adaptive]] tutor chooses better questions or improves learning in [[math-education|mathematics education]].

## Key Findings

1. **Prior practice predicts skill credit modestly.** Adding learner history improved ranking and calibrated probability scores over question-only forecasts; a mismatched history performed near chance.
2. **Calibration carries much of the result.** The clearest gain appeared after a two-parameter calibration fitted on other pupils; the raw Brier improvement interval included zero.
3. **Stricter tests weaken the claim.** When calibration excludes both test pupils and matching question contexts, or when forecasts move to later dates, history still points positive but intervals include zero.
4. **Simple numerical models are competitive.** Logistic regression with history, question shape and skill intercepts nearly matched the language model, and no later-date difference was established.
5. **Calibration needs enough pupils.** With only ten earlier pupils used to fit the map, the later-period Brier score was worse than raw history forecasts.
6. **Prediction is not a learning intervention.** The study predicts recorded skill credit retrospectively; it does not show that choosing a question based on the forecast improves learning.

## The forecast task and the data

Bogdan uses a tutor's records from 1 June to 16 July 2026 in two English secondary schools. Its curriculum contains 1,934 small skills joined by 4,616 prerequisite links, and the deployment archive holds 6,648 generated questions and 26,466 marked attempts from 363 pupils. The reanalysis works with the smaller forecast sample: 1,412 paired observations from 276 pupils on 439 questions, with 1,201 attempts. The outcome is binary credit for a particular skill on a question, not whether the whole answer is correct.

The archived forecasts were produced by claude-sonnet-5 with one fixed prompt and no fine-tuning. Every condition sees the target skill, question stem, intended solution steps, marks and stored difficulty band; the history condition adds counts and recency for up to 60 practiced skills, frozen before the target attempt. The model never sees a pupil image, student answer, target credit decision, school label or pupil identity. This matters for interpreting the result: the experiment tests whether structured practice records help a fixed [[llm|LLM]] forecast recorded credit, not whether it can diagnose a misconception from a fresh response.

## What calibration and learner history add

With the same calibration procedure, history lowered the Brier score from 0.2148 to 0.2027, a gain of 0.0121 with a 95% interval of [0.0018, 0.0265] when pupils and questions are resampled and the maps are refitted. Without calibration, AUC rose from 0.5643 to 0.6516, a clearer ranking gain of 0.0873, but the raw Brier score improvement had an interval that included zero. Across 30 five-fold pupil splits, calibrated Brier gains remained positive, from 0.0106 to 0.0123.

The [[generative-ai|generative AI]] forecast is layered on a supervised calibration map: a two-parameter sigmoid fitted on other pupils' recorded outcomes. That calibration is part of the reported system, not a cosmetic adjustment. When calibration excludes both test pupils and matching question contexts, the Brier score moves from 0.2149 without history to 0.2043 with it, but the gain interval includes zero. On later dates, the paired comparison is 0.2216 without history and 0.2086 with history; that interval also includes zero. A mismatched history condition scores 0.2173 and drops AUC to 0.4979, near chance, which supports the history signal's specificity while leaving transport across time unresolved.

## Simple models hold their ground

The comparison against inexpensive models is one of the paper's useful design findings. Logistic regression using history, question shape and skill intercepts reaches a Brier score of 0.2029 and AUC of 0.6484, against 0.2027 and 0.6496 for the history language model; the language-model advantage is 0.0002 with an interval spanning zero. A boosted history/shape/graph model scores 0.2031, also statistically indistinguishable. On later dates the skill-intercept logistic model scores 0.2211 against 0.2086 for the language model; the best numerical model, logistic history/shape/graph, reaches 0.2154, while the boosted tree lags at 0.2176. None of the later-date differences between the language model and numerical models is established.

For [[learning-analytics|learning analytics]] and [[adaptive-learning|adaptive learning]] teams, the result argues for testing structured features before paying for an LLM call on every pupil-question pair. The practical winner may be a hybrid system in which the language model provides a modest gain only after calibration and only on some slices. With ten earlier pupils used for calibration, the median later-period Brier score is 0.2204 for the calibrated history forecast, worse than 0.2133 for raw history; calibration sample size is therefore a deployment constraint, not a footnote.

## What the design does not settle

The study is retrospective and observational. Its labels are mostly reconstructed step awards (1,121 of 1,412), with 291 live-marker outcomes; the live-label subset alone is inconclusive and there was no independent human re-marking audit. The model also misses images for 191 of 439 questions. One cached prompt and model run cannot show how forecasts vary across prompt versions or fresh generations, and the setting is one tutor, two schools and a short period. Most importantly, predicting which skill a pupil will receive credit for is not evidence that selecting the predicted-best question improves learning; that requires a separate intervention study.

## What this means for practice

- **Edtech developers.** Start with a transparent logistic model using structured skill history and question shape before adding an LLM query for each pupil-question pair. The language model must earn its cost on appropriate validation slices.
- **Learning analytics designers.** Treat probability calibration as part of the product, fit it on separate pupils and contexts, and report intervals rather than a single accuracy number. Recheck calibration when moving to later dates or new question contexts.
- **Instructors.** Use predicted skill credit as a planning signal for practice, not as a verdict on a learner's understanding. A question can be mathematically correct and still be the wrong next step.
- **Administrators.** Ask vendors for calibration methodology, out-of-sample pupil-and-context results and evidence that question selection improves learning before adopting a next-question recommender at scale.

## Limitations

- The study reanalyzes forecasts from one tutor in two English secondary schools over 1 June to 16 July 2026; it is not a prospective test of a deployed recommender.
- Most outcomes are reconstructed step awards rather than live human markings, and there is no independent re-marking audit. The 291 live-label cases alone are inconclusive.
- The history model sees text and solution descriptions but misses images for 191 of 439 questions; the language model uses one cached prompt and one model run, so prompt and model-version variation is untested.
- Prediction is about recorded skill credit, not learning gains. The paper does not establish that using these forecasts to choose questions improves retention or achievement.

## Citation

Bogdan, P. (2026). [*Learner History and Calibration for Generated Mathematics Questions*](https://openreview.net/forum?id=9uPqgPvXtJ). NeurIPS 2026 Workshop on Mathematical Reasoning and AI (MATH-AI).
