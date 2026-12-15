---
title: "Seeing Is Solving: MLLMs, Reasoning, and Refusal in Visual Math"
created: "2026-11-05T19:50:53-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/croteau-mllm-visual-math-reasoning-refusal-2025.md']
confidence: high
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [math education]
level: [middle school]
audience: [researchers, educational technology developers]
technology: [multimodal, llm, generative-ai, intelligent-tutoring]
assessment: [automated-assessment]
methods: [benchmark, quantitative-research, qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Croteau and Heffernan evaluate six [[multimodal|multimodal large language models]] — three reasoning models and three non-reasoning models — on 376 [[math-education|middle-school mathematics]] items from Illustrative Mathematics whose figures carry task-critical information. Each model attempted every item three times with and without the figure: with images the best reasoning models solved 57.7% and 52.4% of items, while without images the models refused rather than guessed in 95.4%–98.9% of runs. The authors argue that [[intelligent-tutoring|tutoring]] systems should gate [[automated-assessment|automated scoring]] and [[student-modeling|learner-model updates]] on visual-evidence availability, and that [[accessibility|accessibility]] systems should treat no-image refusals as missing-context signals rather than guesswork.

## Key Findings

1. **A Required set of 376 items.** From a pool of image-containing, auto-scorable items, the authors classified 376 as Required, with the rest split among Useful, Not Required, and Insufficient; a handful were downgraded from Required to Useful in a conservative refinement pass.
2. **Reliability of the image-role labels.** On a stratified audit set, a second rater agreed on most items across the four labels and at the Required versus non-Required boundary — substantial agreement at both levels.
3. **With images, reasoning models led.** o4-mini solved 57.7% of items at majority-correct and o3 52.4%; non-reasoning models trailed in the mid-thirties to low-forties, and every model answered the same items consistently across its runs.
4. **Without the figure, models refused rather than guessed.** Refusals dominated almost every run per model, with guess-wrong and lucky-correct answers each a small fraction.
5. **Moderate cross-model agreement.** Agreement on which items are solvable was moderate across families and closer within them than across; 76 items were solved by all six models at majority-correct and 61 on every run, released as gold and ultra-gold benchmarks.
6. **Visual misreading dominated the qualitative audit.** Across the contrastive items where the two families separate, most non-reasoning losers were labeled Visual misread, while most reasoning winners were labeled No-error.

## Image-role labels and the Required set

The dataset begins with 541 unique image-containing, auto-scorable middle-school items from Illustrative Mathematics (Grades 6–8, standard and accelerated), each with a stable identifier, original text, one pedagogical image and a machine-scorable final response. Items whose images appeared only in answer options, items with multiple stem images, and items whose only "image" is a rendered mathematical expression were excluded. Each item was then coded with a four-way image-role taxonomy: Required (the image contributes at least one task-critical constraint needed for a unique solution), Useful (text alone suffices and the image is redundant-but-helpful), Not Required (the image adds no constraints) and Insufficient (underspecified even with the image).

Because the Required–Useful boundary is judgment-based, the authors ran a conservative flag-then-review refinement restricted to Required candidates: model behavior only prioritized human review, and an item was downgraded Required→Useful only when the text alone supported a unique solution with no added assumptions. Six items were downgraded, yielding the final set of 376 Required items. Reliability was checked on a stratified audit coded blind by a second rater; agreement was stronger on the high-stakes Required boundary than across the full four labels, with disagreements concentrated near the Required–Useful boundary. The authors treat the labels as operational categories rather than ground truth and release both initial and refined labels with the reproducibility materials.

## Accuracy, stability and refusal across conditions

Each model attempted every Required item in three independent runs per condition, with correctness scored by automated algebraic equivalence rather than qualitative judgment. With images, the two strongest reasoning models led: o4-mini solved 57.7% of items at majority-correct and o3 solved 52.4%, while the non-reasoning models trailed in the mid-thirties to low-forties. Run stability was high across the board, and refusal rates with images were model-dependent and not uniformly lower for the reasoning family.

Family-level permutation tests shuffling model-to-family assignments did not detect reliable differences: the reasoning minus non-reasoning contrast was positive but not significant for solved rate, with-image refusal, and consistency. Without images, calibration shifted sharply: refusals dominated almost every run. grok-4 refused most often, o4-mini produced the most lucky-correct answers, grok-2 the most guess-wrong answers, and gpt-4.1 the highest no-image item-level consistency. Refusals were treated as incorrect in all accuracy and solvability calculations, so the without-image condition measures whether models abstain appropriately rather than how well they guess.

## Cross-model agreement and the gold benchmarks

Using majority-correct labels per item, pairwise Cohen's κ across the six models averaged about a half, with meaningful structure: agreement was higher within each family than across families, so it tracks shared model behavior more than shared accuracy. Raw Jaccard overlaps on solved sets mirrored the pattern. Two reproducible benchmark subsets emerge from this overlap: 76 items solved by all six models at majority-correct and 61 items solved on every run, released along with code, prompts, and summary artifacts on the Open Science Framework for replication.

## Visual misreading dominates the audit

The qualitative audit covered the contrastive Required items on which the two families separate under a run-level rule: at least one model in one family succeeds on some runs while all models in the other family fail on every run. This yields a main stratum where reasoning wins and non-reasoning fails, and a counter-stratum where the roles reverse. Winner and loser responses were drawn from the same problem content, with model names masked in the coder view; the coding unit was a single response with steps and final answer.

Visual misread was the dominant error category. In the main stratum, non-reasoning loser responses were labeled Visual misread in most cases, while most reasoning winners were No-error — and some still visually misread, the "right answer for the wrong reason" pattern. In the counter-stratum, reasoning losers mostly refused or were labeled Visual misread, while non-reasoning winners split between No-error and Explanation/format issues. The authors read this as a pipeline difference: non-reasoning failures originate in visual evidence extraction, while both families' residual gaps are largely communicative.

## What this means for practice

- **Tutoring-system designers.** Gate automated scoring and learner-model updates on visual-evidence availability: the strongest model solved only 57.7% of Required items with images, and no-image refusals should be treated as missing-context signals rather than learner errors when deciding whether to assign credit or update mastery.
- **Scaffold designers.** Require explicit visual-evidence binding before algebra: visual misreading accounted for most non-reasoning losers' failures in the contrastive audit, so scaffolds that force the model to cite figure evidence address the dominant failure mode.
- **Accessibility teams.** Treat no-image refusals as requests for the figure or a structured description, and use the released gold (76 items) and ultra-gold (61 items) subsets as a testbed for description-substitution experiments that compare original figures with vetted textual descriptions.
- **Evaluation practice.** Adopt a reliability-first stance in educational settings: repeated runs and cross-model corroboration distinguish broadly solvable items from model-idiosyncratic ones, so single-run accuracy is a weak basis for deployment decisions.

## Limitations

- The corpus comes from a single curriculum (Illustrative Mathematics, Grades 6–8) with relatively consistent diagram conventions, so results may not transfer across grades, formats, or more heterogeneous visual styles.
- IM materials are public, so training-data exposure could inflate without-image "lucky-correct" behavior; the authors audited Required items that were solved without images but do not claim to fully rule out contamination.
- Image-role labels began with a single rater; reliability was checked on a 153-item audit, and the Required–Useful boundary remains judgment-based.
- The qualitative audit covers only 83 contrastive items and is treated as mechanism-finding rather than statistically powered evidence; fine-grained visual errors were merged into a single Visual misread category due to rater disagreement.
- No human baseline (student or teacher performance) was included, so the models cannot be compared with learner-level perception or explanation clarity.

## Citation

Croteau, E., & Heffernan, N. (2025). *Seeing Is Solving: MLLMs, Reasoning, and Refusal in Visual Math*. *Journal of Educational Data Mining*, 17(2), 244-285.
