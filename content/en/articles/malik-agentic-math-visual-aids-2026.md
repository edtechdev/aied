---
title: "Exploring Agentic Workflows for Generating High Quality Math Visual Aids"
created: "2026-12-16T16:00:00-05:00"
updated: "2026-12-16T16:00:00-05:00"
type: article
authors: ["Rizwaan Malik", "Ashna Khetan", "Isabel Sieh", "Samin Khan"]
venue: "arXiv preprint"
published: "2026-07-10"
doi: "10.48550/arXiv.2607.09839"
source_url: "https://arxiv.org/abs/2607.09839"
sources: ["raw/papers/malik-agentic-math-visual-aids-2026.md"]
confidence: low
evidence_context: educational
technology: [llm, multimodal, generative-ai]
pedagogy: [scaffolding]
methods: [quantitative-research]
discipline: [math education]
level: [k 12, middle school]
audience: [researchers, curriculum designers, educational technology developers]
page_kind: [evaluation, design case]
research_method: [system development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Malik et al. (2026) report an exploratory course project on whether [[llm|LLM]] agents can generate [[k-12|K–12]] [[math-education|mathematics]] diagrams and then improve them through a quality-assurance feedback loop. The workflow generates TikZ diagrams, asks four open-ended questions about accuracy and clarity, has an evaluator inspect the code and image, and regenerates diagrams from the unsatisfied feedback. In the authors' small evaluation, human agreement with the evaluator was higher when both code and diagram were available than with either alone, and human quality ratings rose modestly across regeneration rounds. The preprint is promising as a design sketch, but it is explicitly preliminary: sample counts and model configurations were not preserved, and the paper calls for stronger spatial reasoning and better coverage of diagram features before classroom use.

## Key Findings

1. **Automated diagrams need more than a plausible image.** The authors target the combined problem of generating a correct mathematical diagram and checking whether it meets pedagogical criteria.
2. **Open-ended QA beats yes/no questions in their pilot.** The initial yes/no QA design had slight human agreement (Cohen's kappa 0.11, 68% raw agreement); the final workflow uses four open-ended accuracy and clarity questions.
3. **Code and diagram together helped evaluators.** Human agreement with the QA evaluator was 68% with diagram only, 81% with TikZ code only, and 97% with both.
4. **Regeneration produced modest gains.** Thirty percent of diagrams were judged complete after initial generation; human-perceived quality improved from 3.4 initially to 3.7 after two regeneration rounds, though many diagrams still needed work.
5. **Spatial reasoning is a bottleneck.** The authors identify incomplete QA coverage and VLM difficulty with spatial relations, counts, and diagram properties as main error sources.
6. **The evidence is a preliminary exploratory project.** The paper is under review as a preprint, reports sample counts were not preserved, and says results are descriptive rather than a fully reproducible benchmark.

## What the workflow does

The pipeline starts with an enriched description of a mathematics diagram. A diagram generator produces TikZ code and renders it as an image. A QA generator creates four open-ended question–answer pairs: two about accuracy and two about clarity. An evaluator receives the diagram, the TikZ code, and the questions, answers the questions, and a verifier checks whether each answer satisfies the expected criteria. Questions marked unsatisfied are converted into feedback, and the generator regenerates the diagram. The loop continues until all questions are satisfied or a maximum number of cycles is reached.

The design reflects an important practical observation in the paper: a [[multimodal|vision-language model]] may miscount shapes, misread grid units, or miss spatial relationships in a rendered diagram, while the TikZ code makes some of those properties explicit. Combining the image with the code gives the evaluator more evidence than either representation alone. The evaluator uses chain-of-thought prompting, which the authors report improved QA accuracy. This is a workflow for [[scaffolding|scaffolding]] diagram construction and quality review, not a finished tutor or a validated classroom intervention.

## What the evaluation shows

The authors report an exploratory evaluation with human agreement checks and human quality ratings. They compared three evaluator conditions: diagram only, TikZ code only, and code plus diagram. Human agreement increased from 68% to 81% to 97% across those conditions, supporting the claim that multi-modal evidence helps verification. The regeneration analysis found that 30% of diagrams were judged complete initially, while the remaining diagrams continued into additional cycles; the percentage of questions marked unsatisfactory fell each round, and human quality scores increased from 3.4 to 3.7 after two rounds.

The paper's error analysis is more useful than the headline improvement. QA questions sometimes failed to cover all relevant diagram features, and the VLM evaluator sometimes failed to judge spatial relationships or object properties accurately. The authors show examples where the initial diagram had a wrong count or layout and the regenerated diagram still did not fully match the gold standard; in one case the code synthesis step itself was the failure, not only the evaluator. This is a reminder that a self-improvement loop can reinforce a weak evaluator. For [[assessment-validity|validity]], a rubric-based QA loop must be judged by whether the questions actually cover the construct and whether the evaluator can see what it claims to see.

## Scope and open questions

The paper is a preprint describing an exploratory course project, not a peer-reviewed benchmark or a classroom study. The authors state that exact model configurations, prompt settings, and evaluation sample counts were not preserved, so the reported results should be interpreted as preliminary descriptive findings rather than a reproducible benchmark. The human evaluation is small and uses a 1–5 quality rating; the sample of diagrams and annotators is not fully reported in the extracted text. The workflow is text-and-code based, focused on K–12 mathematics diagrams, and does not measure student learning or teacher usability. The authors themselves call for better QA generation, stronger spatial reasoning, and more reliable regeneration before broad deployment. For practitioners, the work is a useful prototype and set of failure modes, not evidence that agentic diagram generation is ready for unsupervised use.

## What this means for practice

- **Educational technology developers.** Pair diagram generation with code-aware checking and require human review of the QA questions before trusting the feedback loop.
- **Curriculum designers.** Ask whether generated diagrams cover the exact quantities, labels, and relationships in the task; the paper's errors are often about missing features rather than aesthetic quality.
- **Instructors.** Treat generated diagrams as drafts to inspect, especially when a diagram carries the problem's mathematical meaning.
- **Researchers.** Preserve model configurations, prompts, and sample counts, and test the workflow with real teachers and students rather than relying on small exploratory agreement checks.

## Limitations

- The paper is a preprint and an exploratory course project, not a peer-reviewed classroom study.
- Model configurations, prompt settings, and sample counts were not preserved, limiting reproducibility.
- QA coverage and VLM spatial reasoning were recurring failure sources.
- The study does not measure student learning, teacher usability, or deployment effects.

## Citation

Malik, R., Khetan, A., Sieh, I., & Khan, S. (2026). [*Exploring Agentic Workflows for Generating High Quality Math Visual Aids*](https://arxiv.org/abs/2607.09839). arXiv preprint. https://doi.org/10.48550/arXiv.2607.09839
