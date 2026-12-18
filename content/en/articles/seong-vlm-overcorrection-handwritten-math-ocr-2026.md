---
title: "When VLMs ’Fix’ Students: Identifying and Penalizing Over-Correction in the Evaluation of Multi-line Handwritten Math OCR"
created: "2026-12-16T15:35:00-05:00"
updated: "2026-12-18T11:04:00-05:00"
type: article
authors: ["Jin Seong", "Wencke Liermann", "Minho Kim", "Jong-hun Shin", "Soojong Lim"]
venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing"
published: "2026-10"
doi: "10.18653/2026.emnlp-main.476"
source_url: "https://aclanthology.org/2026.emnlp-main.476/"
sources: ["raw/papers/seong-vlm-overcorrection-handwritten-math-ocr-2026.md"]
confidence: high
evidence_context: educational
technology: [multimodal, llm, generative-ai, ocr-handwriting-recognition]
assessment: [assessment-validity, automated-assessment]
methods: [benchmark, quantitative-research]
discipline: [math education]
audience: [researchers, assessment designers, educational technology developers]
page_kind: [evaluation]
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

> **Synthesis:** Seong et al. (2026) examine whether [[multimodal|vision-language models]] can faithfully transcribe a student's multi-line handwritten mathematics, not merely produce a plausible correct solution. Existing [[ocr-handwriting-recognition|OCR]] evaluation relies on lexical metrics such as BLEU, which reward a neat final answer even when the model has changed the student's work. The authors identify a systematic failure they call over-correction: VLMs silently "fix" errors, erasing the very mistakes that educational assessment needs to detect. They propose PINK, a rubric-based [[llm|LLM]] scoring method that compares a transcription with an oracle and penalizes changes that improve the mathematics. Evaluating 15 VLMs on the FERMAT dataset, PINK reverses BLEU's ranking: a model ranked third by BLEU falls sharply when its aggressive corrections are penalized, while Gemini 2.5 Flash rises to first. Human experts preferred PINK over BLEU in judging OCR outputs, but PINK remains one evaluation axis, not a comprehensive measure of tutoring or [[assessment-validity|assessment validity]].

## Key Findings

1. **Over-correction is common, not an edge case.** Across 15 models, 42–66% of transcriptions contained corrections of student work, and stronger models were not immune.
2. **BLEU hides the mistake.** A model that replaces a student's wrong intermediate step with a correct one can score well on lexical similarity while destroying the evidence a teacher needs.
3. **PINK changes the ranking.** GPT-4o ranks third under BLEU but is penalized under PINK for aggressive correction; Gemini 2.5 Flash rises from tenth by BLEU to first by PINK.
4. **Human experts preferred the new metric.** In a sample of 200 handwritten-math transcriptions, annotators preferred PINK over BLEU for judging OCR faithfulness.
5. **Metric design is part of assessment design.** Faithful transcription and mathematical correctness are different targets; evaluating OCR only for downstream final-answer accuracy can mask recognition failures.
6. **Prompting alone does not fix it.** Explicit instructions to avoid correction yielded marginal changes and sometimes degraded transcription accuracy, suggesting a deeper model trade-off.

## What the study evaluates

The authors focus on multi-line handwritten mathematical solutions in [[math-education|mathematics education]], where a student's working includes formulas, diagrams, crossed-out steps, and intermediate errors. Prior OCR benchmarks often use single-line expressions and measure lexical overlap with BLEU, which treats LaTeX variants and semantically equivalent expressions inconsistently and cannot tell whether the model preserved a student's error. The FERMAT dataset supplies 2,244 handwritten solution samples with intentionally introduced student errors, making it possible to test both recognition fidelity and downstream grading.

PINK is built around a comparison between a model transcription and an expert-verified oracle. It first computes a semantic rubric-based score for the transcription, then identifies over-correction events: places where the model's output changes a student's expression in a way that makes the mathematics more correct or more complete. A penalty is applied to those changes, and the final score reflects both semantic agreement and faithfulness to the student's actual work. The procedure uses GPT-5 as the primary LLM judge; the authors also run cross-grader validation with an open-source Qwen judge. The metric is validated against three expert annotators with university-level mathematics grading experience on 200 FERMAT samples transcribed by Ovis2-8B.

## What the evaluation shows

BLEU and PINK produce materially different conclusions about model quality. Under BLEU, GPT-4o scores 0.735 and ranks third; under PINK it is heavily penalized for correcting student work. Gemini 2.5 Flash moves from tenth under BLEU (0.614) to first under PINK (0.935), reflecting its more faithful transcription. The authors report a link between model scale and over-correction frequency, suggesting that stronger reasoning can come at the cost of faithfulness. In the human evaluation, experts preferred PINK over BLEU 55.0% of the time versus 39.5% for BLEU, and PINK scores correlated more strongly with human judgments. This is a meaningful warning for educational AI systems that use an OCR front end before grading: if the transcriber corrects the student, a downstream [[automated-assessment|auto-grader]] may never see the error it was supposed to assess, and a [[benchmark|benchmark]] that rewards the final answer can conceal it. The paper's contribution is a diagnostic metric that makes this failure visible, not proof that a particular model is safe for high-stakes use.

## What the evaluation does not settle

The study evaluates one dataset, FERMAT, because publicly available multi-line handwritten math datasets with intentional errors are scarce. PINK is an LLM-based metric, so its scoring depends on a proprietary judge and may inherit that judge's biases; the Qwen cross-check supports but does not eliminate this concern. The human validation is small — three annotators on 200 samples — because finding raters with mathematics, LaTeX, and pedagogical expertise is difficult. A high PINK score is not a universal sign of a superior VLM; it measures transcription faithfulness with respect to over-correction, one axis among several. The experiments are on math OCR in a benchmark setting, not on live classroom grading or learning outcomes. Prompt-based mitigation did not solve over-correction, so the underlying training or architecture problem remains open.

## What this means for practice

- **Assessment designers.** Test OCR and grading systems on how faithfully they preserve student errors, not only on final score accuracy. A grader that sees corrected work can report the wrong diagnosis.
- **Educational technology developers.** Do not let an OCR front end silently normalize a student's solution. Log or flag corrections and evaluate transcription fidelity separately from downstream scoring.
- **Instructors.** Review auto-graded work that depends on handwriting recognition, especially when a student's error is central to the feedback. A polished transcription may erase the evidence of what went wrong.
- **Researchers.** Report OCR quality on multiple axes, including over-correction, and use metrics that account for semantic equivalence without rewarding mathematical correction.

## Limitations

- The evaluation uses one dataset, FERMAT, and cannot cover all handwriting styles, languages, subjects, or diagram types.
- PINK relies on an LLM judge, primarily GPT-5, so scoring depends on proprietary infrastructure and judge behavior; the open-source cross-check is partial.
- The human validation is small, with three expert annotators and 200 samples from one transcriber, and does not establish a universal human preference.
- The study addresses transcription quality, not downstream grading outcome or student learning; prompt-level mitigation showed no net gain.

## Citation

Seong, J., Liermann, W., Kim, M., Shin, J., & Lim, S. (2026). [*When VLMs ’Fix’ Students: Identifying and Penalizing Over-Correction in the Evaluation of Multi-line Handwritten Math OCR*](https://aclanthology.org/2026.emnlp-main.476/). In *Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing*, 10932–10953. Association for Computational Linguistics.
