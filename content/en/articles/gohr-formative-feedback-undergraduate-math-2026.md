---
title: "Evaluating LLM-Generated Formative Feedback for Undergraduate Mathematics Through the Lens of Feedback Theory"
created: "2026-12-16T15:50:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Aron Gohr", "Marie-Amelie Lawn", "Kevin Gao", "Inigo Serjeant", "Stephen Heslip"]
venue: "Proceedings of the 21st Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2026)"
published: "2026-07"
doi: "10.18653/v1/2026.bea-1.55"
source_url: "https://aclanthology.org/2026.bea-1.55/"
sources: ["raw/papers/gohr-formative-feedback-undergraduate-math-2026.md"]
confidence: medium
evidence_context: educational
technology: [llm, generative-ai]
assessment: [feedback, assessment-validity]
pedagogy: [metacognition]
methods: [quantitative-research]
discipline: [math education]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, researchers]
page_kind: [evaluation]
research_method: [design and evaluation study]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Gohr et al. (2026) evaluate whether [[llm|LLMs]] can give undergraduate [[math-education|mathematics]] students feedback that is mathematically correct and pedagogically useful. They generated feedback on 65 proof-writing exercises using two models and two workflows, one of which supplied a precomputed mark scheme and worked example, and had two independent LLM evaluators rate the feedback against Hattie and Timperley's feedback framework. GPT-5 produced higher-quality feedback on the rated dimensions, and the mark-scheme workflow improved grade correlation with human experts for both generation models. The work is useful evidence that [[feedback|formative feedback]] can be evaluated by theory-grounded dimensions, but it is a small, controlled study with LLM evaluators and no student-outcome data; the authors also find that metacognitive self-regulation support remains a gap.

## Key Findings

1. **Feedback quality can be judged against feedback theory.** The authors rated generated feedback along Hattie and Timperley's dimensions, including task, process, and self-regulation level.
2. **The model matters.** GPT-5 produced higher-quality feedback than GPT-4.1 across the rated dimensions.
3. **Mark schemes improve grade agreement.** A workflow with a precomputed mark scheme and worked example improved grade correlation with human experts for both GPT-4.1 and GPT-5.
4. **Precomputation supports auditing.** Because mark schemes do not depend on student submissions, instructors can inspect them before deployment.
5. **Metacognitive feedback remains weak.** The system often failed to diagnose why a student made a mistake and gave limited feedback aimed at self-regulation.
6. **The design is small and controlled.** The evaluation uses 65 author-written proof exercises from one course, and no controlled tests with students were conducted.

## What the study evaluates

The authors focus on free-form undergraduate proof-writing tasks, where feedback has to address mathematical reasoning rather than a single right answer. They evaluate feedback on 65 exercises from one institution and course, using two generation models, GPT-4.1 and GPT-5, under two workflows. The baseline workflow generates feedback from the question and student response. The mark-scheme workflow supplies a precomputed solution or mark scheme and a worked example before generating feedback. Two independent LLM evaluators then grade the generated feedback against Hattie and Timperley's framework, which distinguishes feedback about the task, the process, self-regulation, and the self. The study also reports grade correlation: a separate grader predicts a grade from the feedback alone, and the correlation between those grades and human grades is measured with Kendall's tau.

This design treats feedback as something to be validated, not simply as text that looks helpful. A correct but vague comment can score poorly on process or self-regulation, while a detailed but wrong comment can receive a high grade-correlation score only if the feedback implies the right grade. The authors explicitly compare grade correlation with theory-based quality ratings and stress that grade correlation is a useful screening tool but not a sufficient measure. The setup is controlled: the exercises are author-written rather than drawn from authentic student work, and the feedback is judged by models rather than by the students who would use it.

## What the evaluation shows

GPT-5 produced higher-quality feedback than GPT-4.1 across the rated dimensions. The mark-scheme workflow improved grade correlation for both models: the reported Kendall tau rose from +0.306 to +0.561 for GPT-4.1, and from +0.136 to +0.296 for GPT-5, against a human inter-grader baseline of +0.387. The two independent LLM evaluators both rated GPT-5 feedback higher, giving some consistency to the model comparison. The authors also found that precomputed mark schemes are practical for instructors because they can be audited before students submit work; in a stress test, they traced failures to errors in model-generated mark schemes, and lightweight teacher hints improved even GPT-5 on deliberately difficult problems.

The limitations of the evaluation are as informative as the gains. Grade correlation did not consistently favor the reasoning model even though other metrics did, so the authors argue that feedback evaluation needs multiple dimensions. The feedback often gave correct task-level comments but failed to diagnose why a student made a mistake or how to regulate the next attempt. That gap matters for [[assessment-validity|validity]]: a comment can be mathematically correct and still not support the learner's [[metacognition|metacognitive]] monitoring. The study does not show that students who receive this feedback learn more or revise better; that would require a controlled study with students, which the authors say remains future work.

## Scope and open questions

The dataset contains 65 controlled, author-written proof exercises from a single university course. Authentic student errors may be more varied and frequent than the errors represented here. The study uses LLM evaluators to grade feedback, and while two evaluators were used, model graders can share biases and may misread subtle mathematical issues. No students received the feedback in a controlled learning study, so the outcomes are quality ratings and grade correlations rather than learning gains. The mark-scheme workflow depends on quality precomputed solutions; if a mark scheme is wrong, the feedback can be confidently wrong. The authors acknowledge these constraints and present the work as an evaluation approach and feasibility study, not a deployment-ready tutor.

## What this means for practice

- **Instructors.** Ask vendors to make the mark scheme or solution key auditable before deployment, and review sample feedback for mathematical correctness as well as tone.
- **Assessment designers.** Evaluate feedback on multiple dimensions instead of relying on grade correlation alone; a feedback tool can pass a grade-agreement check while failing to explain the error.
- **Educational technology developers.** Precompute and expose the solution criteria, and log whether feedback addresses task, process, and self-regulation rather than only the final answer.
- **Researchers.** Run controlled student studies and compare LLM evaluators with expert human raters before claiming learning benefits.

## Limitations

- The study uses 65 author-written exercises from one course, not a large sample of authentic student work.
- Feedback quality is judged by LLM evaluators, with no controlled test of student learning or revision.
- The mark-scheme workflow depends on the accuracy of precomputed solutions and rubrics.
- Metacognitive and self-regulation feedback remains weak in the evaluated system.

## Citation

Gohr, A., Lawn, M., Gao, K., Serjeant, I., & Heslip, S. (2026). [*Evaluating LLM-Generated Formative Feedback for Undergraduate Mathematics Through the Lens of Feedback Theory*](https://aclanthology.org/2026.bea-1.55/). In *Proceedings of the 21st Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2026)*, 813–818. Association for Computational Linguistics.
