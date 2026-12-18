---
title: "Classify by Position, Not by Label: Deploying an LLM Pipeline to Make US Early Learning Standards Machine-Readable"
created: "2026-12-09T09:06:54-05:00"
updated: "2026-12-18T15:17:04-05:00"
type: article
authors: ["Cheyne, E."]
published: "2026"
venue: "arXiv preprint (cs.CY)"
source_url: "https://arxiv.org/abs/2612.13280"
foundations: [curriculum-design]
technology: [llm, educational-nlp, ocr-handwriting-recognition]
institutions: [institutional-ai-infrastructure]
methods: [ai-ed-evaluation]
level: [preschool]
discipline: [learning sciences]
audience: [educational technology developers, curriculum designers, policymakers]
research_method: [system development]
page_kind: [implementation]
sources: ['raw/papers/chen-early-learning-standards-machine-readable-2026.md']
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Cheyne (2026) describes a deployed pipeline that turns state [[early-childhood-elementary-ai-education|early learning]] standards, published as differently formatted PDFs, into one structured schema. The hard part is not reading the text but recovering the hierarchy: an indicator means something only under its domain, strand, and sub-strand, and the surface clues to that structure vary by state. One inexpensive [[llm|model call]] infers each document's nesting levels and how they appear on the page, after which every element is classified by its position in that map rather than by its label. Because the map is inferred per document rather than hard-coded, the same pipeline handles states whose documents format hierarchy differently. On annotated excerpts from several states the detector recalled every element, and the depth map cost a fraction of a run. The paper is a deployment report for [[curriculum-design]] infrastructure, useful to anyone who needs standards, frameworks, or scope-and-sequence documents as data, and it documents failures a benchmark [[ai-ed-evaluation|evaluation]] would have missed.

## Key Findings

1. **Classifying by nesting position beat classifying by label.** With a per-document depth map inferred first, the detector recovered every annotated element at every level, across states with different formatting.
2. **Removing the depth map broke exactly the middle levels.** Domain and indicator recall stayed perfect, while strand and sub-strand recall fell, because those levels are identified only by what they sit between.
3. **The audit found one [[hallucination-risk|hallucinated]] element.** Auditors found a single fabricated element among the detections, and on the one state with an exhaustive manual annotation the precision figure is a true hallucination rate.
4. **A single whole-document [[prompt-engineering|prompt]] failed where the pipeline held.** It lost recall in one state and code accuracy in another, and failed outright on California when the response hit a token cap.
5. **A deterministic rule-based extractor collapsed below the domain level.** It matched the model at the top and then omitted most golden elements in Kentucky, missing structure rather than mislabelling it.
6. **A complete document costs a few dollars and about ten minutes.** Long documents ran in detection chunks across batches, with [[ocr-handwriting-recognition|OCR]] adding a small amount, which makes the pipeline cheap enough to run in production.

## The hierarchy is the problem, not the text

Read as a page, a standards document looks like a list; read as data, it is a tree, and a standard's meaning depends on its ancestry and age band. The pipeline therefore runs in passes. The first makes one small-model call over sampled regions to infer how many levels the document nests and what each level looks like, which is why the approach needs no state-specific code. Detection then marks candidate elements, and parsing assigns each one its level, code, page, and age band. The ablation isolates the contribution: the levels that survive without a depth map are the ones with distinctive surface forms, a document's top division and its numbered leaves, while the levels that degrade are those identifiable only by their position. That is a general lesson for anyone extracting [[curriculum-design]] artifacts, competency frameworks, or accreditation standards with a [[llm]].

## Where a single prompt and a rules engine each fail

Two baselines make the deployment result legible. A whole-document prompt with the same model and grader matched the pipeline on Arizona and Nevada, then lost code accuracy on two states because it missed a primary key, lost recall on Colorado, and died on California when its JSON output exceeded the token cap. Chunking confines that failure to one chunk, which is why the production path batches. The rule-based extractor, built on numbering patterns, capitalization, indentation, and line shape, never misplaces an element on Kentucky but omits 31 of 44, and its recall on the development states ranged from 0.57 to 0.80. Neither baseline is a straw man: each handles part of the problem, and the paper's argument is that neither handles the hierarchy without a document-specific map.

## Deployment costs land in the places evaluation hides

Stability runs show where a deployed [[educational-nlp]] pipeline differs from a benchmark. Across five repeats per state, 5 of 304 detected elements and 9 of 201 parsed indicators differed, all in four places, and one Nevada indicator alternated between domain codes S and Science. Splitting runs across two days mattered: the Nevada detector was identical in three runs one evening and dropped an indicator in both runs the next day. At full-document scale a new defect appeared that the subset never showed, because Kentucky prints a banner naming age bands, and the detector attached it to 164 elements, producing banded and unbanded duplicates that collided in parsing and generated 10 to 11 fabricated primary keys per run. The author's own summary of the lesson is that a single-correct-output step, such as deriving a code that feeds a database key, belongs in code rather than in a temperature-zero model, which resampled 11 of 44 codes on one frozen extraction.

## What this means for practice

- **Educational technology developers.** Infer a document's structure explicitly before classifying its contents, and keep any step with one correct output, especially a database key, out of the model.
- **Curriculum designers.** Ask vendors how a standards import is validated; coverage by hand after every run was the only thing that caught fabricated keys in this deployment.
- **Policymakers.** Publishing standards as structured data alongside the PDF removes the cost that this pipeline charges, roughly four dollars and ten minutes per document.
- **Researchers.** Report stability across repeated runs and across days, not a single run's recall, since the failures here were intermittent and would have passed a one-shot evaluation.

## Limitations

- Six states were annotated only in excerpts, and the two production-scale documents came from Kentucky and Colorado, so the reported recall is a lower bound on variety rather than a survey of all states.
- The evaluation and production paths used different code, and the paper documents at least one defect, two distinct Kentucky indicators stored under one key, that arose from that difference.
- The author is the founder of an education technology company and reports a deployed system, so the evaluation was not independently conducted.
- One state's complete document produced fabricated primary keys in every run while another with no banner produced none, so the scale result depends on layout features that the subset could not reveal.
- The approach was tested on English-language preschool standards only, and the paper does not report cost or accuracy for longer or multi-column documents.

## Citation

Cheyne, E. (2026). [Classify by Position, Not by Label: Deploying an LLM Pipeline to Make US Early Learning Standards Machine-Readable](https://arxiv.org/abs/2612.13280). arXiv preprint.
