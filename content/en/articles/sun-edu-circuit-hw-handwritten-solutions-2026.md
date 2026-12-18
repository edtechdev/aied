---
title: "EDU-CIRCUIT-HW: Evaluating Multimodal Large Language Models on Real-World University-Level STEM Student Handwritten Solutions"
created: "2026-12-16T15:35:00-05:00"
updated: "2026-12-18T11:04:00-05:00"
type: article
authors: ["Weiyu Sun", "Liangliang Chen", "Yongnuo Cai", "Huiru Xie", "Yi Zeng", "Ying Zhang"]
venue: "Findings of the Association for Computational Linguistics: ACL 2026"
published: "2026-07"
doi: "10.18653/v1/2026.findings-acl.751"
source_url: "https://aclanthology.org/2026.findings-acl.751/"
sources: ["raw/papers/sun-edu-circuit-hw-handwritten-solutions-2026.md"]
confidence: high
evidence_context: educational
technology: [multimodal, llm, generative-ai, ocr-handwriting-recognition]
assessment: [assessment-validity, automated-assessment]
methods: [benchmark, quantitative-research]
discipline: [engineering education]
level: [higher ed, undergraduate]
audience: [researchers, assessment designers, educational technology developers]
page_kind: [evaluation, framework]
research_method: [system development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: link classification
    date: "2026-12-18"
    agent: "Codex"
verified: [citation, numbers]
---

> **Synthesis:** Sun et al. (2026) release EDU-CIRCUIT-HW, a dataset of more than 1,300 authentic handwritten solutions from a university-level circuit-analysis course, with expert-verified verbatim transcriptions and grading reports. Their aim is to test [[multimodal|multimodal language models]] on both halves of an [[automated-assessment|auto-grading]] pipeline: recognizing a student's handwritten formulas, diagrams, and reasoning, and assigning the resulting grade. Current evaluations often look only at the downstream grade, which can hide serious recognition errors that happen to fall outside the rubric. The authors compare upstream [[ocr-handwriting-recognition|recognition fidelity]] with downstream grading and expose a wide gap: models can produce a plausible grade while misreading the student's work. A case study then uses identified error patterns to route a small fraction of assignments to human graders and improve reliability on unseen solutions. The paper is an evaluation resource for [[engineering-education|engineering education]] and a warning about trusting a polished grading report without checking the transcription beneath it.

## Key Findings

1. **Grading accuracy can hide recognition failures.** An auto-grader can give the right score while the model has misread parts of the student's handwritten solution that the rubric did not weigh.
2. **The dataset is authentic and substantial.** EDU-CIRCUIT-HW contains more than 1,300 student solutions from a real university STEM course, with expert-verified transcriptions and grading reports.
3. **Recognition and grading must be evaluated separately.** Measuring only the final grade probes a subset of recognized content and misses failures that matter for feedback and conceptual diagnosis.
4. **A small human routing fraction can help.** In a case study that used identified error patterns to detect and correct recognition errors, routing 3.3% of assignments to human graders while the rest went to a GPT-5.1 grader improved robustness on unseen student solutions.
5. **Diagrams and tangled working are hard.** Intertwined formulas, circuit diagrams, and textual reasoning are a substantial challenge for multimodal models, and the benchmark is built to expose that challenge.
6. **The study is a benchmark and case study, not proof of classroom safety.** It shows current reliability limits and a promising selective-automation pattern; it does not establish learning effects for students.

## What the dataset contains

The data come from a circuit-analysis course in [[engineering-education|engineering education]] at the university level. The authors collected handwritten student solutions to homework problems and paired them with expert-verified transcriptions and grading reports. The dataset has two groups: an observation set of 513 solutions from 11 students, with manual proofreading of both recognition and grades, and a test set of 821 solutions from 18 students with ground-truth grades but without expert-verified recognition for every sample. Both groups cover 62 unique questions. Together they exceed 1,300 authentic solutions, with student solution accuracy around 72% in the dataset. The observation set can be used to identify patterns in recognition errors, while the test set supports evaluation on unseen solutions.

The authors emphasize that the work is about the full pipeline rather than a new grading model. A vision-language model reads a student's solution, a grader judges it against a rubric, and the final report is returned to an instructor. Recognition errors may fall outside the rubric and leave the final grade unchanged, creating "latent" failures that are invisible in a grade-only evaluation. To expose them, the authors build a taxonomy of recognition errors and compare model transcriptions with expert-proofread references for the observation set in this [[benchmark|benchmark]] study. They then analyze how those errors propagate into the downstream grading task.

## What the evaluation shows

The authors evaluate several multimodal large language models on upstream recognition fidelity and downstream auto-grading. Their central finding is that high-level grade agreement can conceal recognition errors that matter for instructional feedback: a model may receive a plausible score while changing a formula, missing a label on a circuit diagram, or misreading an intermediate step. This makes grade-only evaluation insufficient for high-stakes educational use. The study also identifies error patterns that recur across solutions; in a case study, those patterns are used to detect and preemptively correct recognition mistakes, routing a small share of assignments to human graders while the rest go to a GPT-5.1 grader. The reported 3.3% human-routing rate is a trade-off between automation and reliability, not a claim that the rest are free of error.

For [[assessment-validity|validity]] in educational assessment, the paper's point is structural: the construct being graded is the student's written reasoning, not the model's reconstructed version of it. If recognition alters the evidence, the grade's interpretation changes even when the numerical score is unchanged. The dataset can therefore support research on error-aware grading, confidence and escalation policies, and human-in-the-loop workflows. It also gives developers a realistic test bed that includes diagrams and multi-line working, rather than clean printed text or isolated single-line expressions.

## Scope and limits

The dataset covers handwritten solutions in one university-level circuit-analysis course. Although circuit analysis integrates mathematics, physics, and engineering, its diagrams and formulas may not represent other STEM domains such as complex geometry graphs. The analysis of error propagation focuses on auto-grading, not other downstream tasks such as visual question answering, which may respond differently to recognition errors. Grading labels and rubrics come from a small set of doctoral experts; despite detailed criteria and verification, subjective judgments remain possible. The case study reports one mitigation approach and does not establish a general deployment policy. As with most benchmark studies, the results measure model performance on a curated dataset rather than student learning or long-term classroom outcomes.

## What this means for practice

- **Educational technology developers.** Evaluate the OCR or vision layer separately from the final grader. Log recognition confidence and flag changes to a student's formulas or diagrams before they become a grade.
- **Assessment designers.** Use selective routing rather than all-or-nothing automation. A small human review fraction can catch error patterns that a language model misses, but the routing rule must be tested on unseen work.
- **Instructors.** Check the transcription behind an auto-grade when feedback refers to a student's reasoning. A grade can look correct even when the model misread the step that matters.
- **Researchers.** Build domain-authentic handwritten benchmarks with expert-proofread references and study how recognition errors propagate into different educational tasks.

## Limitations

- The dataset comes from one circuit-analysis course; other STEM domains, diagram types, and handwriting styles are not covered.
- Only auto-grading is studied as a downstream task; effects on feedback quality, visual question answering, or learning outcomes are not measured.
- Grading reports and rubrics come from a small number of domain experts; subjectivity and rater variance remain.
- The human-routing case study demonstrates a mitigation pattern, not a fully validated or general deployment policy.

## Citation

Sun, W., Chen, L., Cai, Y., Xie, H., Zeng, Y., & Zhang, Y. (2026). [*EDU-CIRCUIT-HW: Evaluating Multimodal Large Language Models on Real-World University-Level STEM Student Handwritten Solutions*](https://aclanthology.org/2026.findings-acl.751/). In *Findings of the Association for Computational Linguistics: ACL 2026*, 15281–15314. Association for Computational Linguistics.
