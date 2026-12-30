---
title: "EduGrade-All: Diagnosing Multimodal LLMs at Knowledge-Point Granularity on Authentic K-12 Student Work"
created: "2026-12-30T04:16:00-05:00"
updated: "2026-12-30T04:16:00-05:00"
published: "2026-12-29"
type: article
authors: ["Zhang, S.", "Qin, H.", "Su, R.", "Han, S.", "Chen, J.", "Ji, N.", "Yang, Y.", "Jiang, G."]
venue: "arXiv preprint cs.CL"
doi: "10.48550/arXiv.2612.46072"
source_url: "https://arxiv.org/abs/2612.46072"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research, benchmark]
discipline: [stem education]
level: [k 12, primary education, secondary]
audience: [assessment designers, instructors, educational technology developers, researchers]
assessment: [automated-assessment, assessment-validity, assessment]
technology: [multimodal, llm, ocr-handwriting-recognition]
sources: ["raw/papers/zhang-edugrade-all-k12-grading-2026.md"]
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

> **Synthesis:** Zhang and colleagues (2026) built EduGrade-All, a [[k-12]] [[automated-assessment|automated grading]] [[benchmark]] of authentic Chinese student exercises, linked to an expert curriculum knowledge graph covering hundreds of textbooks and over a thousand concepts. They evaluated 24 proprietary and open-weight [[multimodal|multimodal]] models and found that aggregate slot accuracy overstates classroom readiness: because students answer most slots correctly, an always-accept baseline beats most graders, and top models miss roughly a fifth to a third of actual student errors. Whole-question accuracy falls well below per-slot accuracy as questions gain parts, and models across families share blind spots in geometry and spatial reasoning while handling routine procedures well. Fine-grained visual perception, such as reading symbols and diagrams, does not improve reliably with model size, so [[assessment-validity|assessment validity]] in AI grading depends on testing error detection and multi-slot correctness, not only overall [[assessment|assessment]] accuracy.

## Key Findings

1. **Grading accuracy overstates readiness.** Students answer about 86% of slots correctly, so a baseline that accepts every answer beats most models; only 4 of 17 models surpass it on the main cohort.
2. **Models miss student errors.** Top frontier graders miss roughly a fifth of judged errors on the smaller diagnostic set, and the leading main-cohort grader misses nearly a third.
3. **Errors compound across multi-slot questions.** Whole-exercise accuracy trails per-answer accuracy by 8 to 26 points and falls to 43.25% on exercises with six or more slots.
4. **Spatial and geometric concepts are a shared blind spot.** Seven of the eight lowest-scoring concepts with at least 100 exercises involve geometry or spatial reasoning, while basic multiplication reaches 86.51%.
5. **Subject scores follow the same pattern.** Average slot accuracy is highest in Chinese and lowest in chemistry and mathematics, and error detection lags most in biology and Chinese.
6. **Performance falls with grade level.** Accuracy degrades monotonically from primary school through senior high, and each model's weakest 70 concepts lag its overall average.
7. **Scaling does not fix visual perception.** Larger models improve reading and logic but not fine-grained symbol perception, and a model can accept more answers without detecting more errors.

## The benchmark

EduGrade-All contains 28,911 authentic exercises and 96,555 answer slots across eight subject groups, spanning [[primary-education|primary school]] through pre-Gaokao senior high. Expert teachers compiled a four-level [[knowledge-graph|knowledge graph]] from 340 textbooks and annotated the exercises against 1,224 concepts. The benchmark links three units—the individual answer slot, the whole exercise, and the textbook knowledge point—and separates a large Main cohort from a smaller diagnostic set of 2,000 exercises (Pub-2K). [[multimodal|Multimodal]] models receive a unified grading prompt, support for [[ocr-handwriting-recognition|OCR]] and layout, and structured JSON output. Evaluation reports slot accuracy, whole-exercise Case accuracy, an item-level error-detection rate (IAR), a knowledge-point macro score, and a Tail-70 score that averages each grader's weakest concepts. The authors also release an error taxonomy of 15 diagnostic axes and their evaluation code.

## What the health check found

The headline is that high per-slot accuracy hides two operational failures. First, error blindness: even top frontier graders on Pub-2K miss about one fifth of judged student errors, while the leading main-cohort grader misses nearly a third. Rank order can reverse between slot accuracy and error detection, and a model can look strong on one metric while lagging on the other. Second, multi-slot collapse: whole-exercise accuracy trails slot accuracy by 8 to 26 points, dropping to 43.25% on exercises with six or more slots even when per-slot accuracy is 84.32%, so most long exercises contain at least one error. Accuracy degrades monotonically from primary through senior high. By subject, Chinese averages highest while [[chemistry-education|chemistry]] and [[math-education|mathematics]] average lowest; error detection peaks in English but lags in biology and Chinese. Across 696 concepts with at least 30 exercises, seven of the eight weakest with at least 100 exercises are geometry or spatial-reasoning topics, led by reflection symmetry, views of objects, and perpendicular lines.

## Where the errors concentrate

The 696-concept atlas shows shared rather than idiosyncratic weaknesses: median correlation across the top-10 models' concept profiles is 0.71, so different model families fail on the same curriculum points. An error taxonomy across perception, comprehension, formatting, and grading decisions finds that proprietary frontier models differ in shape—Claude keeps a tighter envelope with some sensitivity to format and marks, while [[llm|GPT]] and Gemini retain errors on reading, logic, symbols, and marks. Among open models, Qwen Max has the smallest envelope, while DeepSeek and Qwen Flash spike on reading, logic, knowledge, and visual marks. Scaling is asymmetric: moving from Qwen3-VL 2B to 32B cuts reading errors from 33.6 to 18.7 per 1,000 verdicts, but symbol errors stay flat at 10.9, 9.3, and 11.0. Larger models can also trade error recall for conservative acceptance, rejecting fewer correct answers while detecting fewer mistakes.

## What this means for practice

- **Instructors.** Do not read a high grading accuracy as evidence that the model catches mistakes; spot-check errors, especially on multi-part work and geometry.
- **Assessment designers.** Report per-item accuracy and whole-question accuracy separately, and test the concepts and response formats your curriculum actually uses.
- **Educational technology developers.** Target fine-grained visual perception and complex formats such as line matching and symbol reading; adding parameters alone does not close the gap.
- **Administrators.** Ask for error-detection evidence and whole-exercise accuracy before adopting automated grading for high-stakes work.

## Limitations

- The benchmark covers Chinese K-12 curricula and objective or structured-response exercises; open-ended essays, audio tasks, and other languages remain outside its scope.
- Concept tags at the finer levels are predicted by a high-accuracy classifier rather than exhaustively hand-labeled, and human verification used sequential two-stage review rather than blinded independent re-annotation.
- Multi-slot grading is sensitive to output-formatting instructions and parser design, and hosted API checkpoints may change over time.
- The always-accept baseline is high because students answer roughly 86% of slots correctly in this sample; different correctness mixes would shift that reference point.
- Data come from one country's curriculum and school system; the paper does not test whether the concept-level weaknesses transfer to other textbooks, languages, or handwriting conventions.

## Citation

Zhang, S., Qin, H., Su, R., Han, S., Chen, J., Ji, N., Yang, Y., & Jiang, G. (2026). [*EduGrade-All: Diagnosing Multimodal LLMs at Knowledge-Point Granularity on Authentic K-12 Student Work*](https://doi.org/10.48550/arXiv.2612.46072). arXiv:2612.46072 [cs.CL].
