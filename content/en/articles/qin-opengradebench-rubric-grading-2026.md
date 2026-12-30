---
title: "OpenGradeBench: A Teacher-Rubric Benchmark for Multimodal Open-Ended Response Grading"
created: "2026-12-30T04:18:00-05:00"
updated: "2026-12-30T04:18:00-05:00"
published: "2026-12-29"
type: article
authors: ["Qin, H.", "Sun, Z.", "Su, R.", "Yang, Y.", "Jiang, G.", "Ji, N."]
venue: "arXiv preprint cs.CL"
doi: "10.48550/arXiv.2612.46110"
source_url: "https://arxiv.org/abs/2612.46110"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research, benchmark]
discipline: []
level: [k 12, primary education, secondary]
audience: [assessment designers, instructors, educational technology developers, researchers]
assessment: [automated-assessment, rubrics, assessment-validity, assessment]
technology: [multimodal, llm, ocr-handwriting-recognition]
sources: ["raw/papers/qin-opengradebench-rubric-grading-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Qin and colleagues (2026) introduce OpenGradeBench, a reference-free [[benchmark]] for [[automated-assessment|automated grading]] of handwritten Chinese [[k-12]] open-ended responses from images. It organizes teacher-defined answer operations into three task families and asks graders to assign four verdicts—correct, incorrect, partially correct, or unanswered—while pointing to the handwritten evidence that justifies the decision. Across more than a thousand answered targets, the best [[multimodal|multimodal]] grader reaches about 72% exact accuracy, and every model struggles most at the partial-credit boundary. The authors attribute most errors to [[rubrics|rubric]] proposal and application, then show that rubric-first supervised fine-tuning lifts compact graders by more than ten points and roughly doubles partial-credit recall. They argue that [[assessment-validity|assessment validity]] for open-ended automated grading depends on criterion-level evidence, not a single canonical answer, and that grader reports should separate partial-credit accuracy from overall accuracy.

## Key Findings

1. **Even the best graders miss more than a quarter of targets.** On over a thousand answered targets, the top two models reach about 72% exact verdict accuracy.
2. **Partial credit is the main bottleneck.** On logic tasks, partial-credit F1 trails accuracy sharply across frontier models, which struggle to separate partial from full or no credit.
3. **Rubric proposal and application dominate errors.** Across two base models, those stages account for about three quarters of attributed disagreements.
4. **Task families differ markedly.** Most frontier models peak on constrained language tasks and score lowest on logic, where multiple valid responses are hardest to verify.
5. **Rubric-first training helps compact models.** After dual-prompt fine-tuning, the 35B and 125B graders gain about a dozen and nine points and narrow the gap to frontier models.
6. **Training shifts the error mix.** Fine-tuning halves application errors but increases rubric-proposal errors, leaving proposal as the main open bottleneck.
7. **Verbose reasoning costs efficiency.** A frontier model spent roughly seven times as many output tokens per question as the tuned compact grader for slightly higher accuracy.

## The benchmark

OpenGradeBench evaluates 660 multi-slot questions and 1,302 answered targets, mostly objective-open items with a smaller subjective subset. A nine-subject taxonomy organizes teacher-defined answer operations into three task families: Language-Learning, Logic-Reasoning, and Scoring-Point. Graders receive a single homework image, may use [[ocr-handwriting-recognition|OCR]] and layout assistance, and must return one of four verdicts with evidence from the student's writing. The protocol is reference-free: no gold solution is provided, and teachers use curriculum guides to decide what evidence warrants credit. The [[multimodal|multimodal]] benchmark compares 12 graders across frontier and base models, then trains compact graders on a 250K mixed dataset of open-response and determinate examples. Evaluation reports exact verdict accuracy, partial-credit F1, per-family scores, and a five-stage attribution that separates perception, understanding, rubric proposal, rubric application, and other errors.

## What the diagnosis found

The best observed accuracies come from Qwen4-Max (72.2%) and Claude Opus 5.5 (72.0%), yet both miss more than a quarter of slots. On logic tasks, partial-credit F1 falls well below accuracy across frontier models, which suggests difficulty distinguishing partial from full or no credit. Seven of eight frontier models peak on constrained language tasks and all eight score lowest on logic. The five-stage analysis finds that rubric proposal and application account for 603 of 798 attributed disagreements (75.6%). With the prompt held fixed, application errors fall from 179 to 111 at 35B and from 188 to 104 at 125B, while proposal errors rise from 115 to 130 and from 121 to 143. The authors read this as evidence that the remaining bottleneck is proposing the right criteria, not applying them.

## Training and efficiency

With the evaluation prompt fixed, dual-prompt fine-tuning raises correct verdicts by 12.8 points at 35B and 9.1 points at 125B. Most extra hits come from partially correct responses: 145 net additional partial verdicts at 35B and 143 at 125B. Partial-credit recall roughly doubles at both sizes (27.00% to 54.00% at 35B; 30.17% to 56.80% at 125B), while precision rises at 35B but dips slightly at 125B as false partial judgments increase. The accuracy–token tradeoff is large: Doubao averages 10,601 output tokens per question at 71.04% accuracy, whereas the 35B fine-tuned grader averages 1,390 tokens at 68.43%, about 87% fewer tokens for a little less accuracy. The authors conclude that rubric-first training narrows the frontier gap mainly by recovering partial credit, not by raising performance on fully correct or fully wrong answers.

## Why partial credit changes the task

The paper's design argument is that open-ended responses differ from determinate items in what a grader must verify. A determinate item admits a canonical result; an objectively scorable open item accepts multiple valid responses that satisfy explicit constraints; a subjective item requires evidence of relevance and completeness against item-specific criteria. Because these regimes can coexist within one response, a grader that derives one answer and compares it fails whenever a student poses another valid question or gives a partially justified claim. The authors argue that a training mixture dominated by determinate exercises rewards binary judgments and can let aggregate accuracy rise while the model loses the ability to recognize valid but incomplete responses. Their rubric-first framework therefore asks the grader to propose explicit criteria first and verify the response point by point, which makes the scoring decision inspectable and separates rubric understanding from rule application. For [[feedback|feedback]] and [[assessment|assessment]], the implication is that a single accuracy figure conceals the exact boundary teachers most need help with.

## What this means for practice

- **Instructors.** Review partially correct work separately from right-or-wrong items, and treat automated partial-credit judgments as the place most likely to need a human check.
- **Assessment designers.** Write item-specific rubrics that name what evidence earns partial credit; do not assume a single correct-answer comparison can grade open-ended work.
- **Educational technology developers.** Prompt or train graders to propose criteria before applying them, and report proposal and application errors separately when evaluating a system.
- **Administrators.** Ask vendors for partial-credit accuracy and error-stage reporting, not only overall agreement with teacher scores.

## Limitations

- Evaluations permit auxiliary OCR and layout inputs, decoupling rubric reasoning from upstream recognition error; full end-to-end single-image performance across providers is not measured.
- The benchmark covers Chinese K-12 non-essay schoolwork, so multilingual curricula, long-form essays, and human-audited criterion-level matching remain outside its scope.
- The five-stage failure attribution works over verdict disagreements and does not trace the earliest failure through all six stages.
- The model training uses supervised fine-tuning only; reinforcement learning and rubric-aligned online search were not tested.
- The benchmark currently contains 660 questions, with an expansion to about 1,000 planned, and hosted API checkpoints may change over time.

## Citation

Qin, H., Sun, Z., Su, R., Yang, Y., Jiang, G., & Ji, N. (2026). [*OpenGradeBench: A Teacher-Rubric Benchmark for Multimodal Open-Ended Response Grading*](https://doi.org/10.48550/arXiv.2612.46110). arXiv:2612.46110 [cs.CL].
