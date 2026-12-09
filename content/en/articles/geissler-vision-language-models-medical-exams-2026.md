---
title: "Comparison of vision language models on medical examination questions including medical image modalities"
created: "2026-12-01T09:25:09-05:00"
updated: "2026-12-01T10:10:00-05:00"
type: article
published: "2026"
doi: "10.1186/s12909-026-10929-w"
sources: ['raw/papers/geissler-vision-language-models-medical-exams-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
discipline: [medical education]
level: [higher ed]
audience: [medical educators, assessment professionals]
pedagogy: []
technology: [multimodal, llm]
assessment: [assessment-validity]
methods: [benchmark, quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Geissler and colleagues put GPT-4o, Claude Sonnet 3.5 and Gemini-1.5-pro through 1,051 USMLE-style questions from the Amboss platform — 451 with clinical images, 600 text-only — and compared them with aggregated student performance on the same items. GPT-4o answered 82% of image and 91% of text-only questions correctly, against 74% and 85% for Claude, 46% and 59% for Gemini, and 61% and 63% for medical students. Every model did worse with images than without, and accuracy fell as [[item-response-theory|item difficulty]] rose. The paper's most useful contribution is not the headline but the structure of the gap: image modality and clinical specialty change performance substantially, reproducibility across five runs was high, and the authors confine specialty-level comparisons with thin item counts to descriptive status because a handful of items can swing those estimates by double digits.

## Key Findings
1. **Text-only items were easier for every model.** GPT-4o scored 91% against 82% on images, Claude 85% against 74%, and Gemini 59% against 46%.
2. **The models exceeded students on both formats.** Students averaged 61% on image and 63% on text-only questions, below every model except Gemini on images.
3. **The model gap was large.** GPT-4o led Claude by 8 points on images and 6 on text and led Gemini by 36 and 32 points.
4. **Image class mattered.** GPT did best on skin and body surface (90%), histology (89%) and radiology (83%), and worst on unclassified images (54%); Gemini peaked on ECG (79%).
5. **Difficulty depressed accuracy for all models.** For image items Claude fell from 85% at the easiest level to 38% at the hardest.
6. **Results were reproducible.** Five repeated runs varied by about 3%, with GPT near 80% on images and 88% on text.
7. **Specialty spread was wide.** GPT-4o ranged from 93% in neurology to 73% in epidemiology, biostatistics and medical informatics.

## How the comparison was built

Questions were extracted with permission from Amboss and filtered to those with at least one image (up to four). Images were sorted into radiology, histology, skin and body surface, ECG, table and laboratory report, and unclassified (26 images that could not be confidently assigned). Each model was prompted identically through its API, and answers were scored by correctness. Student comparison data came from aggregated historical responses on the platform, collected under unproctored, [[self-directed-learning|self-directed]] study conditions — a real-world benchmark rather than a controlled comparison, which is why the paper reports the student figures as context. The design is a [[benchmark|benchmark]] study, and its value lies in the per-modality and per-specialty breakdown rather than in a single accuracy number.

## What the pattern means for assessment use

Three findings constrain any claim that these models are ready for exam-style assessment work. First, vision still costs accuracy: a 9- to 13-point drop from text to image items across models means an item bank's image share changes expected scores. Second, performance is unevenly distributed across image types, and the weakest class — unclassified images, which includes the ones authors could not confidently categorize — is exactly where a clinical user would face the least structured input. Third, difficulty interacts with all of this: Claude's slide from 85% to 38% across difficulty levels shows that a model's headline average can hide a collapse on hard items, which is where clinical reasoning is actually tested. The authors also note unanswered questions arising from [[guardrails|guardrails]] and inconclusive outputs, a failure mode that scoring as incorrect understates.

## What this means for practice

- **Medical educators.** Do not treat a high overall accuracy as evidence of clinical reasoning; check performance on hard items and on the image modalities your [[curriculum-design|curriculum]] uses.
- **Assessment teams.** Match item format to the task: if your bank is image-heavy, expect lower and more variable model performance than text-only pilot results suggest.
- **Curriculum designers.** Use these models as practice-question generators and tutors under supervision, not as graders of image-based reasoning, until modality-specific accuracy is established.
- **Researchers.** Report per-modality and per-difficulty breakdowns; pooled accuracy hides the pattern that matters.

## Limitations

- **Item caps per specialty.** No more than 40 image and 40 text-only questions per specialty, so specialty-level estimates are descriptive only.
- **Imbalanced modality distribution.** Some image classes had few examples, making cross-modality comparison statistically fragile.
- **Historical student comparison.** Student data were aggregated, unproctored and self-directed, not a matched control group.
- **Multiple-choice only.** Correctness on exam items is a narrow proxy for clinical [[usability-research|usability]].
- **Model vintage.** GPT-4o, Claude Sonnet 3.5 and Gemini-1.5-pro were current at testing, and newer models may perform differently.

## Citation

Geissler, M. E., Pfeiffer, K., Bereuter, J.-P., Spasovski, J., Klimová, A., Diek, M., Geissler, R. B., & Ferber, D. (2026). [*Comparison of vision language models on medical examination questions including medical image modalities*](https://doi.org/10.1186/s12909-026-10929-w). BMC Medical Education. https://doi.org/10.1186/s12909-026-10929-w
