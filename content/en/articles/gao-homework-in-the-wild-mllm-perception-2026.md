---
title: "Homework in the Wild: Revealing the Perception-Reasoning Imbalance in Multimodal Foundation Models"
created: "2026-12-09T09:06:54-05:00"
updated: "2026-12-09T10:05:23-05:00"
type: article
authors: ["Gao, F.", "Liu, Y.", "Zhang, Z.", "Qi, J.", "Yang, J.", "Zhao, D.", "Shi, C.", "Yuan, C.", "Chen, C.", "Chuan, M."]
published: "2026"
venue: "arXiv preprint (cs.CV)"
source_url: "https://arxiv.org/abs/2612.13392"
technology: [multimodal, llm]
methods: [benchmark, ai-ed-evaluation]
assessment: [automated-assessment]
level: [k 12]
audience: [educational technology developers, researchers, instructors]
research_method: [design and evaluation study]
page_kind: [evaluation]
sources: ['raw/papers/gao-homework-in-the-wild-mllm-perception-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Gao and colleagues (2026) test how well frontier multimodal models read homework as students actually photograph it. They pair 100 real student photographs with clean digital versions of the same problems, then evaluate 15 models on both copies of each item. Accuracy fell by 21 to 60 percentage points on the photographs, with a mean drop of 33.9, even though human annotators could read every item from the photographs. Longer reasoning did not close the gap, and a hand audit found that 87.8 percent of the paired failures were perceptual rather than mathematical: misread glyphs, reversed spatial relations, and student pencil marks taken as part of the printed problem. For [[multimodal]] homework help and [[intelligent-tutoring]], the finding is that the model's reasoning is not the binding constraint; its reading of the page is.

## Key Findings

1. **Photographs cost accuracy that clean images do not reveal.** Across 15 frontier models, wild-image accuracy trailed clean-image accuracy by 21.0 to 60.0 percentage points, with a mean paired drop of 33.9 points.
2. **Flagship models were not protected by strong clean-image performance.** Eight flagship models scored 81.0 to 93.0 percent on clean images but only 55.0 to 63.0 percent on photographs, a mean fall from 88.3 to 59.4.
3. **Extended reasoning helped a little and sometimes hurt.** Mean wild accuracy rose from 46.9 to 51.1 percent with extended reasoning, the best model reached 69.0 percent, the mean gap still stood at 30.9 points, and four models regressed, the largest by 13.0 points.
4. **The failures were perceptual, not mathematical.** Of 288 audited clean-correct and wild-incorrect responses, 87.8 percent contained a perceptual error: glyph recognition in 35.1 percent, spatial relation binding in 34.4 percent, and printed-versus-handwritten separation in 28.1 percent, while mathematical reasoning appeared in 3.5 percent.
5. **Humans read the same photographs without difficulty.** Two STEM graduate annotators transcribed every retained photograph blind to the clean version, judged all 100 problems solvable from the images, and agreed at a kappa of 0.98 on solvability and artifact labels.
6. **Training on degraded views improved robustness modestly.** A [[llm-training-and-fine-tuning|self-alignment]] method that pairs a model's own verified clean-image solutions with synthetically degraded views raised wild accuracy by 7.0 to 9.0 points and cut the gap by 23.7 to 31.6 percent, at a cost of 2 to 3 points of clean-image accuracy.
7. **The benchmark is not just a camera-noise test.** On published camera-captured [[benchmark|benchmarks]] the same models showed gaps of 0.15 to 6.90 percentage points, far below the 29 to 30 points they showed here, and the gap widened to 37.5 points on items where handwriting intrudes on the problem.

## A benchmark built to separate reading from reasoning

The construction is what makes the result interpretable. Matching 1.072 million mobile homework queries against a question bank of a million items produced 482 candidate pairs; manual review cut that to 245; blind transcription, in which annotators saw only the photograph, reduced it to 168; and stratified selection yielded 100 pairs spanning [[math-education|mathematics]] (73 percent), structured reading (19 percent), physics (3 percent), and university-level engineering, computing, and biology (5 percent). Grading uses an image-specific answer key rather than a single canonical answer, which matters for multi-step work where a correct method can land on a differently written result. Because the clean and wild versions are the same problem, any accuracy difference is attributable to the image, and the authors check that humans can recover the premises, so a failure is a model failure rather than an unreadable photograph.

## What the failure audit shows about the perception-reasoning split

The audit is the paper's most useful contribution for educators, because it names what goes wrong. In one chemistry item a shadow over a digit turned a signed fraction into a different value, and every model tested, with and without extended reasoning, misread it the same way; removing the shadow locally restored the correct answers. In a circuit diagram rotated ninety degrees, models read the component labels correctly and then reversed the polarity of a dependent source, solving correctly from a false premise. In a counting problem, pencil shading on two printed objects was taken as part of the pattern, changing the arithmetic. The authors' attention analysis and their interventions, image rotation correction and handwriting removal, are consistent with these categories, and their error distribution shows the pattern is not concentrated in one weak model: mathematical reasoning errors ranged from zero to three cases per model.

## What this changes about AI homework help

The practical consequence is that an AI tutor's answer to a photographed worksheet is only as good as its reading of that worksheet, and neither scale nor longer reasoning fixes a misread premise. A student who photographs a page and receives a fluent derivation may be receiving a correct solution to a different problem. That also reframes [[automated-assessment]] and [[intelligent-tutoring]] evidence collected on clean digital items: a benchmark run on question-bank images overstates what the same system does in a dorm room. The self-alignment result is encouraging but modest, and it trades a few points of clean-image accuracy for the gain, which is a trade an application has to choose deliberately rather than a free improvement. The benchmark, code, and de-identified image pairs are released publicly at https://github.com/AllSpark-Research/HIW-100.

## What this means for practice

- **Instructors.** Do not assume an AI's answer to a photographed assignment used the problem the student meant; ask students to type or crop the question when the answer matters.
- **Educational technology developers.** Evaluate on photographs with shadows, rotation, and student marks, not on clean question-bank images, and consider rotating or de-shadowing the image before inference.
- **Researchers.** Report clean and photographed accuracy together; a single benchmark score hides a gap that reached 33.9 points on average in this study.
- **Tutors and learning-center staff.** Treat a confident derivation on photographed work as unverified until the transcribed problem is checked against the page.

## Limitations

- The benchmark has 100 problem groups, curated from Chinese mobile homework queries and skewed toward mathematics at 73 percent, so multilingual curricula, essays, and general scene images are untested.
- Models were evaluated in Chinese with deterministic decoding, and all 15 are commercial systems current at the time of writing, so the ranking is a snapshot rather than a property of multimodal models in general.
- The wild photographs differ from the clean versions in edition and framing as well as capture quality, and 39 percent showed edition differences, so some of the gap reflects document differences rather than photographic artifacts.
- The audit covers clean-correct and wild-incorrect responses only, which characterizes the drop rather than all errors the models made.
- The self-alignment method was trained and tested within the same benchmark, so its gain has not been shown to transfer to new problems or other languages.

## Citation

Gao, F., Liu, Y., Zhang, Z., Qi, J., Yang, J., Zhao, D., et al. (2026). [Homework in the Wild: Revealing the Perception-Reasoning Imbalance in Multimodal Foundation Models](https://arxiv.org/abs/2612.13392). arXiv preprint.
