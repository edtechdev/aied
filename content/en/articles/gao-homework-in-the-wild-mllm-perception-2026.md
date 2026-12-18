---
title: "Homework in the Wild: Revealing the Perception-Reasoning Imbalance in Multimodal Foundation Models"
created: "2026-12-09T09:06:54-05:00"
updated: "2026-12-18T11:04:00-05:00"
type: article
authors: ["Gao, F.", "Liu, Y.", "Zhang, Z.", "Qi, J.", "Yang, J.", "Zhao, D.", "Shi, C.", "Yuan, C.", "Chen, C.", "Chuan, M."]
published: "2026"
venue: "arXiv preprint (cs.CV)"
source_url: "https://arxiv.org/abs/2612.13392"
technology: [multimodal, llm, ocr-handwriting-recognition]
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: link classification
    date: "2026-12-18"
    agent: "Codex"
source_depth: full text
---

> **Synthesis:** Gao and colleagues (2026) test how well frontier multimodal models [[ocr-handwriting-recognition|read homework]] as students actually photograph it. The [[ai-ed-evaluation|evaluation set]] is built from real homework queries students photographed and sent for help, so the images carry shadows, rotation, handwriting and pencil marks; the authors pair each photograph with a clean digital version of the same problem and evaluate a set of models on both copies. Accuracy fell sharply on the photographs, even though human annotators could read every item from them. Longer reasoning did not close the gap, and a hand audit found that most paired failures were perceptual rather than mathematical: misread glyphs, reversed spatial relations, and student pencil marks taken as part of the printed problem. A training method that pairs a model's own verified clean-image solutions with degraded views recovers part of the loss, at a small cost in clean-image accuracy. For [[multimodal]] homework help and [[intelligent-tutoring]], the finding is that the model's reasoning is not the binding constraint; its reading of the page is.

## Key Findings

1. **Photographs cost accuracy that clean images do not reveal.** Across the models tested, photographed homework trailed the clean digital version by a wide margin, with accuracy falling by tens of percentage points.
2. **Flagship models were not protected by strong clean-image performance.** Models that scored near the top on clean images fell to the middle of the pack on photographs, so a strong clean score did not predict accuracy on a phone photo.
3. **Extended reasoning helped a little and sometimes hurt.** Allowing a model to reason longer lifted average accuracy on photographs only slightly, the best model still missed about a third of items, and several models got worse.
4. **The failures were perceptual, not mathematical.** Among responses correct on the clean image but wrong on the photograph, most contained a perceptual error: misread glyphs, reversed spatial relations, or confused handwriting.
5. **Humans read the same photographs without difficulty.** Annotators transcribed every retained photograph blind to the clean version, judged all problems solvable from the images, and agreed closely on solvability and artifact labels.
6. **Training on degraded views improved robustness modestly.** A [[llm-training-and-fine-tuning|self-alignment]] method pairing a model's own verified clean-image solutions with degraded views raised wild-image accuracy by a few points and shrank the gap, at a small cost in clean-image accuracy.
7. **The gap is not just camera noise.** On published camera-captured [[benchmark|benchmarks]] the same models showed gaps of only a few percentage points, far below the drop seen here, and the gap widened where handwriting intrudes on the problem.

## A benchmark built to separate reading from reasoning

The construction is what makes the result interpretable. Matching 1.072 million mobile homework queries against a question bank of a million items produced 482 candidate pairs; manual review cut that to 245; blind transcription, in which annotators saw only the photograph, reduced it to 168; and stratified selection yielded 100 pairs spanning [[math-education|mathematics]] (73 percent), structured reading (19 percent), [[physics-education|physics]] (3 percent), and [[higher-ed|university-level]] [[engineering-education|engineering]], computing, and [[biology-education|biology]] (5 percent). Grading uses an image-specific answer key rather than a single canonical answer, which matters for multi-step work where a correct method can land on a differently written result. Because the clean and wild versions are the same problem, any accuracy difference is attributable to the image, and the authors check that humans can recover the premises, so a failure is a model failure rather than an unreadable photograph.

## What the failure audit shows about the perception-reasoning split

The audit is the paper's most useful contribution for educators, because it names what goes wrong. In one [[chemistry-education|chemistry]] item a shadow over a digit turned a signed fraction into a different value, and every model tested, with and without extended reasoning, misread it the same way; removing the shadow locally restored the correct answers. In a circuit diagram rotated ninety degrees, models read the component labels correctly and then reversed the polarity of a dependent source, solving correctly from a false premise. In a counting problem, pencil shading on two printed objects was taken as part of the pattern, changing the arithmetic. The authors' attention analysis and their interventions, image rotation correction and handwriting removal, are consistent with these categories, and their error distribution shows the pattern is not concentrated in one weak model: mathematical reasoning errors ranged from zero to three cases per model.

## What this changes about AI homework help

The practical consequence is that an AI tutor's answer to a photographed worksheet is only as good as its reading of that worksheet, and neither scale nor longer reasoning fixes a misread premise. A student who photographs a page and receives a fluent derivation may be receiving a correct solution to a different problem. That also reframes [[automated-assessment]] and [[intelligent-tutoring]] evidence collected on clean digital items: a benchmark run on question-bank images overstates what the same system does in a dorm room. The self-alignment result is encouraging but modest, and it trades a few points of clean-image accuracy for the gain, which is a trade an application has to choose deliberately rather than a free improvement. The benchmark, code, and de-identified image pairs are released publicly at https://github.com/AllSpark-Research/HIW-100.

## What this means for practice

- **Instructors.** Do not assume an AI's answer to a photographed assignment used the problem the student meant; ask students to type or crop the question when the answer matters.
- **Educational technology developers.** Evaluate on photographs with shadows, rotation, and student marks, not on clean question-bank images, and consider rotating or de-shadowing the image before inference.
- **Researchers.** Report clean and photographed accuracy together; a single benchmark score hides a gap that reached a third of the score on average in this study.
- **Tutors and learning-center staff.** Treat a confident derivation on photographed work as unverified until the transcribed problem is checked against the page.

## Limitations

- The benchmark has 100 problem groups, curated from Chinese mobile homework queries and skewed toward mathematics at 73 percent, so [[multilingual-learning|multilingual]] curricula, essays, and general scene images are untested.
- Models were evaluated in Chinese with deterministic decoding, and all 15 are commercial systems current at the time of writing, so the ranking is a snapshot rather than a property of multimodal models in general.
- The wild photographs differ from the clean versions in edition and framing as well as capture quality, and 39 percent showed edition differences, so some of the gap reflects document differences rather than photographic artifacts.
- The audit covers clean-correct and wild-incorrect responses only, which characterizes the drop rather than all errors the models made.
- The self-alignment method was trained and tested within the same benchmark, so its gain has not been shown to [[transfer-of-learning|transfer]] to new problems or other languages.

## Citation

Gao, F., Liu, Y., Zhang, Z., Qi, J., Yang, J., Zhao, D., et al. (2026). [Homework in the Wild: Revealing the Perception-Reasoning Imbalance in Multimodal Foundation Models](https://arxiv.org/abs/2612.13392). arXiv preprint.
