---
title: "MAGR: Towards Automatic Rubric-Based Grading for Mathematics"
created: "2026-12-24T08:23:21-05:00"
updated: "2026-12-24T08:23:21-05:00"
published: "2027"
type: article
authors: ["Quang-Luc Do", "Quoc-Thang Dong", "Duc-Tuan Luu", "Duc-Vu Nguyen", "Thin Van Dang", "Vinh-Tiep Nguyen", "Ngan-Luu Thuy Nguyen"]
venue: "Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2027)"
source_url: "https://openaccess.thecvf.com/content/WACV2027/papers/Do_MAGR_Towards_Automatic_Rubric-Based_Grading_for_Mathematics_WACV_2027_paper.pdf"
evidence_context: educational
page_kind: [evaluation, framework]
research_method: [system development, instrument development]
methods: [benchmark, quantitative-research]
discipline: [math education]
level: [middle school, secondary]
audience: [assessment designers, researchers, software developers]
foundations: [human-ai-collaboration]
pedagogy: [problem-solving]
technology: [multimodal, ocr-handwriting-recognition, llm]
assessment: [rubrics, automated-assessment, feedback, assessment-validity]
ethics: [explainable-ai]
sources: ["raw/papers/do-magr-automatic-rubric-grading-mathematics-2027.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Do et al. (2027) introduce MAGR, a [[multimodal|multimodal]] pipeline for [[automated-assessment|automated grading]] of handwritten mathematics against step-by-step teacher [[rubrics|rubrics]]. They also release a [[benchmark|benchmark]] of 1,968 annotated student solutions that marks, with bounding boxes, where each rubric criterion fails, and propose a localization metric that scores spatial overlap together with mathematical meaning. The pipeline transcribes a page into steps, aligns those steps to rubric criteria, assigns a verdict for each criterion, and points to the erroneous region. Across several [[llm|multimodal language models]], dividing grading into stages outperformed single-pass grading, with the strongest model reaching 94.49% step-level accuracy. The authors argue that fair partial-credit grading of mathematical reasoning depends on explicit rubric alignment and visual evidence rather than a final-answer check.

## Key Findings
1. **Multi-stage grading beats a single pass.** Pipelines that transcribe the solution before judging it scored higher on step-level accuracy and localization than a one-shot grader across the tested models and datasets.
2. **Implicit alignment leads on localization.** Skipping the explicit step-to-rubric map gave the best localization score in nine of ten configurations, which the authors attribute to avoiding a bottleneck.
3. **Explicit alignment buys traceability.** The full four-stage pipeline led localization on one dataset and accuracy for most models on the other, and uniquely exposes which step answers which criterion.
4. **Errors cluster early and cascade.** Mistakes typically begin among the first few steps and persist, so a wrong early move drags down the steps that depend on it.
5. **Localization quality needs a semantic measure.** Human raters credited loosely fitted boxes that captured the decisive wrong symbol, and the metric matched them best when overlap and semantic similarity were weighted equally.
6. **The benchmark was rebuilt and hand-checked.** Seven annotators reviewed every criterion, verdict, and explanation, removed invalid source instances, and corrected transcript errors before the corpus was kept.

## Separating transcription from mathematical judgment
Grading handwritten mathematics requires reading the page and judging each step. MAGR splits this into four modules. The first uses [[ocr-handwriting-recognition|handwriting recognition]] to turn the image into numbered LaTeX steps and forbids repairing mistakes, so a wrong sign survives into the text. The second maps steps onto the synthetic rubric, allowing one step to satisfy several criteria and vice versa. The third gives each criterion a verdict with a short explanation a teacher could use as [[feedback|feedback]]; equivalent notation is accepted, but a correct answer reached through an invalid step still fails. The fourth sends each failed criterion back to the image and returns boxes around the responsible symbols.

Switching modules on and off yields three paradigms: one-stage end-to-end grading passes image, problem, and rubric in one call; multi-stage implicit alignment adds transcription but skips the step-to-rubric map; multi-stage explicit alignment runs all four stages. For [[math-education|mathematics education]], the question is whether spelling out the alignment improves grading or merely adds another place to fail.

## A benchmark that marks the exact misstep
The authors extend FERMAT, an existing collection of annotated handwritten solutions, releasing 1,968 solutions from 529 problems in algebra, geometry, and calculus across grades 7 to 12. Each sample pairs an unstructured handwritten solution with a step-by-step rubric generated from a canonical teacher solution and checked by seven annotators; review removed invalid source instances and brought transcript errors close to zero.

Each criterion names what a correct step must establish, and each failed criterion is tied to polygons around the symbols at fault, including non-contiguous regions. Standard overlap metrics ignore meaning: a box that captures the right digit but shifts slightly may lose credit, while a box over an identical expression elsewhere may score well. The proposed Semantic-Aware Localization Metric adds a cosine similarity between formula embeddings to ordinary intersection over union. As an [[assessment-validity|assessment validity]] check, twenty annotators scored 200 box pairs; agreement peaked when the components were weighted equally and stayed high across the upper half of the range.

## How the grading paradigms compare
Staging matters. One-stage grading kept reasonable accuracy for strong models but collapsed on localization: Gemini 3.1 Pro fell to 42.09 on the Gemini-based split, and smaller open models dropped to single digits. The authors call this the cost of asking one pass to handle perception, transcription, and rubric alignment together.

Implicit alignment led accuracy on the Gemini-based split at 94.49% and produced the highest localization in most configurations. Explicit alignment reached the best localization on that split, 51.13%, and higher accuracy for most models on the GPT-based split. It also uniquely shows a grader which step answers which criterion, which matters for [[explainable-ai|explainability]] and teacher review. The trade-off is that an early alignment error propagates downstream, while implicit alignment offers a stronger accuracy-to-cost balance. Open-weight Gemma-4-31B-Instruct reached 94.69% accuracy on the GPT-based explicit split, suggesting private local deployment is feasible. Regenerating rubrics with a second model left the ranking intact, a check against self-preference.

## What this means for practice
- **Assessment designers.** Build rubrics from a canonical solution and require a verdict and visual evidence for each criterion, so partial credit reflects process, not just answers.
- **Instructors.** Treat step-level scores as a first pass of [[human-ai-collaboration|human-AI collaboration]]: verify flagged regions and watch for valid routes a canonical rubric rejects.
- **Educational technology developers.** Prefer staged pipelines over one-pass grading when localization matters, and budget for the extra inference calls.
- **Researchers.** Report accuracy beside a human-validated localization measure, and test rubrics from more than one model to rule out source bias.

## Limitations
- The synthetic rubric encodes one canonical path, so students who take another valid [[problem-solving|problem-solving]] route may be marked wrong.
- Data cover middle- and high-school algebra, geometry, and calculus; university proofs and diagram-based tasks remain untested.
- Multi-stage pipelines cascade errors: an early transcription or alignment mistake can be scored as a reasoning failure.
- The localization metric counts only matched box-polygon pairs, so unmatched predictions and regions go unpenalized and scores may be overstated.
- Evidence comes from one benchmark dataset, with no classroom deployment or student outcome data.

## Citation

Do, Q.-L., Dong, Q.-T., Luu, D.-T., Nguyen, D.-V., Dang, T. V., Nguyen, V.-T., & Nguyen, N. L.-T. (2027). [*MAGR: Towards Automatic Rubric-Based Grading for Mathematics*](https://openaccess.thecvf.com/content/WACV2027/papers/Do_MAGR_Towards_Automatic_Rubric-Based_Grading_for_Mathematics_WACV_2027_paper.pdf). *Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2027)*, 2937–2946.
