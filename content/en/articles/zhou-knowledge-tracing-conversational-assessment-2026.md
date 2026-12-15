---
title: "Knowledge Tracing in Open-ended GenAI Conversational Assessments"
created: "2026-12-09T12:43:11-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Zhou, Y.", "Baker, R. S.", "Joksimovic, S.", "Scarlatos, A.", "Dawson, S.", "Barthakur, A."]
published: "2026"
venue: "Preprint (not peer reviewed)"
technology: [knowledge-tracing, llm, conversational-ai, learning-analytics, student-modeling]
methods: [quantitative-research, benchmark]
pedagogy: [help-seeking]
foundations: [reducing-ai-misuse]
assessment: [formative-assessment, automated-assessment, psychometrically-aware-ai]
level: [graduate]
audience: [learning analytics designers, assessment designers, researchers]
research_method: [secondary analysis]
page_kind: [evaluation]
discipline: [statistics and data science education]
sources: ['raw/papers/zhou-knowledge-tracing-conversational-assessment-2026.md']
confidence: low
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Zhou et al. (2026) take [[knowledge-tracing|knowledge tracing]] — the model family that [[student-modeling|estimates what a learner knows]] from their responses — out of the well-structured [[math-education|mathematics]] settings where it was developed and into open-ended [[generative-ai|GenAI]] dialogue. The data are [[conversational-ai|chat logs]] from a [[graduate-education|postgraduate]] [[statistics-and-data-science-education|Data Science]] course at a large Australian public [[higher-ed|university]] across two semesters, yielding 398 annotated turn pairs. Five models were compared — classical, deep-learning and LLM-based variants — on the same annotated stream, so differences come from how each represents the dialogue rather than from the data it saw. A partial-credit LLM model predicting four levels of correctness led most metrics. The headline is sober: dialogue semantics helped, partial credit helped a lot over binary correctness, and recording that a student asked for help added nothing. The setting was one ungraded, engagement-only course read by a single annotator, absolute accuracy stayed far below what knowledge tracing reaches on structured item banks, and the work is a preprint.

## Key Findings

1. **Partial credit beat binary correctness on every metric.** Scoring on a partial-credit scale predicted quiz performance better than marking right or wrong did, and the advantage held on all five metrics the authors compared.
2. **Dialogue semantics carried most of the signal.** Models using semantic content of student turns outperformed those relying only on knowledge components and scores; the deep model with semantic features was second on most metrics.
3. **The absolute performance was weak.** Prediction accuracy stayed far below the levels knowledge tracing reaches on structured item banks, and the paper reports it plainly rather than as a success story.
4. **RMSE barely moved across models.** Prediction error clustered around the constant predictor that always outputs the training mean, which means RMSE distinguishes little here — the metric choice matters more than the model choice.
5. **[[help-seeking|Help requests]] did not improve prediction.** Adding whether students sought help did not consistently raise performance; the authors argue that why a student seeks help is the more promising representation than the bare event.
6. **Human and [[automated-assessment|machine ratings]] agreed substantially on the [[rubrics|rubric]].** The LLM annotator's scores tracked a human rater's closely on the first quiz, though not perfectly, and the human was slightly stricter on average.
7. **The setting was [[formative-assessment|formative]] and ungraded for correctness.** Only engagement counted toward the grade, students could ask follow-ups freely across four quizzes per semester, and the conversational format replaced static multiple-choice questions in earlier offerings.

## What the pipeline actually did

The rubric defines four levels of knowledge evidence in a dialogue turn, an [[llm|LLM]] annotates every turn pair against it, knowledge components are extracted for the topic, and each model predicts the next state from prior turns. That sequencing is what makes the comparison fair: all five models consume the same annotated stream.

The annotator's κ = 0.776 is the load-bearing number for everything downstream. With 398 turn pairs, the label noise bounds how well any model could score, and the authors use that to interpret the modest AUC rather than treating it as a modeling failure.

## Why this matters for conversational assessment

[[assessment|Conversational assessment]] will only scale as adaptive questioning and personalized [[feedback|feedback]] if something can estimate knowledge state mid-dialogue. This paper shows the estimate is possible in an open-ended domain and that preserving partial correctness is essential — a binary right/wrong label discards most of what a [[intelligent-tutoring|tutor]] dialogue conveys.

It also shows the ceiling. In a course where students may ask for hints freely and are graded on engagement, the behavioral signal is thin; the next gains are more likely to come from better representations of what students are trying to do than from another architecture.

## What this means for practice

- **Learning analytics designers.** Predict partial credit, not correctness, when the evidence comes from dialogue; the binary formulation lost on every metric here.
- **Assessment designers.** Do not treat help-seeking as a proxy for low knowledge. In this dataset it added no predictive value, and the authors' reading — that the reason for help matters more than its occurrence — fits a tutoring design that logs intent.
- **Instructors.** Ungraded, engagement-only conversational quizzes produce genuine dialogue but weak [[educational-measurement|measurement]] signal; if you want knowledge estimates, some graded correctness is what the models need.
- **Researchers.** Report RMSE alongside AUC and QWK; with a constant-predictor baseline at 0.305, an RMSE in the 0.30s says almost nothing about model quality.

## Limitations

- Preprint, not peer reviewed, with no venue or DOI at the time of writing.
- One postgraduate Data Science course, 65 students across two semesters, 398 annotated turn pairs — small for a model comparison and drawn from one platform whose name is withheld.
- The LLM annotator was validated against a single human rater; no second human coder or inter-human agreement is reported.
- Engagement-only grading removes the stakes that would normally produce informative variation in student effort.
- Help-seeking was represented as an event indicator; the richer intent representation the authors recommend is not tested.

## Citation

Zhou, Y., Baker, R. S., Joksimovic, S., Scarlatos, A., Dawson, S., & Barthakur, A. (2026). Knowledge Tracing in Open-ended GenAI Conversational Assessments [Preprint].
