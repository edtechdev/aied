---
title: "Same Transcript, Different Feedback: How Audio Language Models Correct Learners' Spoken French"
created: "2026-12-31T06:50:00-05:00"
updated: "2026-12-31T06:50:00-05:00"
published: "2026-12-30"
type: article
authors: ["Yanzhang Wang", "Junchi Yao", "Yi Xu", "Lijie Hu"]
venue: "arXiv"
source_url: "https://arxiv.org/abs/2612.48413"
sources: ["raw/papers/same-transcript-different-feedback-french-2026.md"]
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [language learning]
level: [adult learning]
audience: [researchers, instructors, educational technology developers]
foundations: []
pedagogy: []
technology: [speech-and-voice-technologies, llm]
assessment: [feedback, ai-feedback-quality]
institutions: []
ethics: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang et al. (2026) examine whether audio [[llm|language models]] give consistent [[feedback]] when they correctly transcribe the same spoken French error. They introduce ParleFix, a benchmark of 476 learner recordings and 1,100 synthetic recordings across six error categories, and evaluate seven audio language models in two interaction formats. All seven models improved reference edit matching under joint processing, yet two repaired fewer sentences. The authors propose a Verdict–Span–Replacement framework and a selective revision strategy, ReEdit, to diagnose and improve [[speech-and-voice-technologies|audio language model]] feedback in language tutoring.

## Key Findings

1. **Correct transcription does not guarantee correct feedback.** Models can transcribe an error faithfully yet give conflicting correction advice depending on interaction timing or format.
2. **Conventional metrics can mislead.** All seven models improved reference edit matching under joint processing, but two models repaired fewer sentences, exposing a discrepancy between matching metrics and successful correction.
3. **Span selection matters.** Causal interventions showed that increasing a model's tendency to report errors did not necessarily improve correction, while expanding the selected span increased repair success by a factor of 3.4 on a targeted set of failed edits.
4. **ReEdit improved repair without more false alarms.** The selective revision strategy improved sentence repair in the controlled evaluation without increasing false alarms.
5. **Evidence scope.** The benchmark covers 476 learner recordings and 1,100 synthetic recordings across six error categories.

## Study design

The authors built the spoken French benchmark from 476 learner recordings and 1,100 synthetic recordings across six error categories. They evaluate seven audio language models in two interaction formats and decomposed corrective [[feedback]] into error detection, span selection, and replacement generation. Causal interventions manipulated reporting tendency and span selection. The paper reports a controlled benchmark evaluation, not a classroom intervention or learning outcome study.

## What this means for practice

- **Language teachers.** Check whether an [[llm|AI tutor]] corrects an error consistently across turns; a correct transcript is not evidence of reliable [[feedback|feedback]] or [[ai-feedback-quality|feedback quality]].
- **Designers.** Separate detection, span selection, and replacement when diagnosing feedback quality; evaluate with repair success, not only edit matching.
- **Researchers.** Build benchmarks that test whether feedback is usable and stable, not only whether a model transcribes learner speech accurately.

## Limitations

The benchmark covers spoken French and six error categories, so transfer to other languages and error types needs testing. The evaluation is controlled and does not measure learner improvement over time. ReEdit is tested on a targeted set of failed edits, and the study does not establish classroom effectiveness.

## Citation

Wang, Y., Yao, J., Xu, Y., & Hu, L. (2026). [*Same Transcript, Different Feedback: How Audio Language Models Correct Learners' Spoken French*](https://arxiv.org/abs/2612.48413). *arXiv*.
