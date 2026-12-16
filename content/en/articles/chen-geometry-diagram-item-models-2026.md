---
title: "Machine-Verifiable Item Models for Geometry Diagram Generation"
created: "2026-12-16T14:57:00-05:00"
updated: "2026-12-16T14:57:00-05:00"
type: article
authors: ["Mei Chen", "Gordon Stein"]
venue: "Proceedings of the Artificial Intelligence in Measurement and Education Conference (AIME-Con): Full Papers"
published: "2026-10"
source_url: "https://aclanthology.org/2026.aimecon-main.75/"
sources: ["raw/papers/chen-geometry-diagram-item-models-2026.md"]
confidence: high
evidence_context: educational
technology: [llm, generative-ai]
assessment: [automated-question-generation, assessment-validity, automated-assessment, educational-measurement]
methods: [benchmark, quantitative-research]
discipline: [math education]
level: [k 12]
audience: [researchers, assessment designers, assessment professionals, educational technology developers]
page_kind: [framework, evaluation]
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

> **Synthesis:** Chen and Stein (2026) ask whether a language model can generate geometry test items in [[math-education|mathematics education]] whose diagrams are not just plausible but checkable. Instead of asking the [[llm|LLM]] to draw coordinates, their item model has it describe a construction in a typed intermediate representation; a symbolic geometry engine computes each point and renders the figure, so exact relationships such as a right angle are computed rather than guessed. The same item model emits the prompt and a checklist of geometric requirements, which supports [[automated-assessment|automated scoring]] without showing the checklist to the model. Across 600 [[benchmark|benchmark]] prompts, structured construction raised automatic pass rates for every model that could run it. But a pre-registered human validation failed its agreement target: the checker was lenient in one direction, passing 36 of 200 diagrams graders rejected, and never failing a diagram graders passed. The paper therefore separates a firmer generation claim from a scoring claim that still depends on human validation, making the work a case study in [[assessment-validity|assessment validity]] for AI-generated [[educational-measurement|measurement]] materials.

## Key Findings

1. **Describe the construction, let the engine compute.** The model fills a typed representation of points and relationships rather than guessing coordinates; a geometry engine solves and renders the exact figure.
2. **One item model emits prompt and key.** Each generated item carries a machine-checkable checklist built from the same construction, which reduces drift between the question and its answer key.
3. **Structured generation improved every model tested.** Models that could use the structured workflow produced more geometry-correct diagrams than when they wrote drawing code by hand.
4. **Automatic pass rates are optimistic.** In a 200-diagram validation sample, the checker passed 36 diagrams human graders failed and missed none that the graders passed.
5. **The main gap was the checklist, not the geometry engine.** False positives clustered in items where the key checked an added construction but omitted the prompt's stated angles.
6. **Checks verify geometry, not visual clarity.** A figure can satisfy every computed requirement yet use misleading labels or a layout that still needs human visual review.
7. **Generation and scoring carry different confidence.** Answer-key generation is stronger; standalone high-stakes scoring awaits added checks and a new validation round.

## A typed construction instead of a drawing guess

The workflow starts with [[automated-question-generation|automated item generation]]: an author writes one item model that can produce many prompts and answer keys. With [[generative-ai|generative AI]], Chen and Stein's design has the model fill a typed intermediate representation with 31 kinds of building block, including points, lines, circles, and intersections. Each block names a relationship—“the midpoint of A and B” or “the foot of the perpendicular from C”—rather than a coordinate. A symbolic geometry engine then solves for every point in dependency order and passes exact coordinates to a renderer.

This division of labor matters because a language model writing drawing code directly can produce a figure that looks plausible while silently violating the prompt. The structured workflow lets the model retry when a declared geometric check fails before rendering, though the item model's held-out scoring checklist is never shown to the model during generation. The same construction logic also produces shortcuts through a small vocabulary of 15 checks, such as right angle, midpoint, and point on segment, so the answer key is computed with the item rather than written afterward.

## What the benchmark showed

The authors tested 600 prompts from 30 item models across six models from three companies, comparing the structured workflow against a by-hand mode in which the model writes TikZ drawing code. Pass rates rose for every model that could run the structured mode; the gains ranged from 2 to 25 percentage points, and the strongest models converged near 93–94% despite a sevenfold difference in cost per item. Gemini 2.5 Flash could not run the structured workflow because the vendor's constrained-decoding service rejected the large output schema.

Those rates come from an automatic checker, not from human judgment. In the validation sample, graders confirmed 75% of automatic passes from the by-hand mode and 87% from the structured mode. Applying those confirmation rates as a sensitivity check still leaves the structured mode ahead, but the authors present the pass rates as possibly overestimating correctness. The human study also illustrates why [[automated-assessment|automated scoring]] cannot be treated as a single verdict: graders agreed with the checker on 98% of 864 individual requirement ratings, while the overall pass/fail disagreement came mainly from requirements the checklist omitted.

## Validation exposes the limits of the checklist

Chen and Stein pre-registered an agreement target of Cohen's kappa of at least 0.70 for the automatic verdict against two graduate-level graders. The study did not clear it: agreement reached 0.46. In 36 of 200 sampled diagrams the checker passed a figure the graders failed, and no automatic failure received a passing human verdict. Inspecting those disagreements, the authors traced them to item models whose checklist confirmed an added construction, such as an altitude, but failed to re-check the angles stated in the prompt.

A second limit cannot be fixed by adding checks. The engine reads coordinates, not presentation: a right-angle mark can sit outside the corner, an angle label can appear on the wrong side, or a figure can satisfy every requirement yet be difficult to read. A model-based judge that inspects the image and a geometry engine that checks the construction are therefore complementary, not interchangeable. The paper also keeps its scope modest: this version covers plane geometry, and a system for scoring students' own drawings would need an input format the engine can read that has not yet been built.

## What this changes for measurement

The contribution is less a claim that machines can replace geometry graders than a shift in where quality control lives. Instead of vetting every generated item by hand, an assessment team can review the construction logic that produces a family of items and their keys together. Because each requirement is checked separately, the same machinery could support partial-credit rubrics, although weights and score categories remain design decisions.

For [[educational-measurement|educational measurement]], the paper separates two claims that are easy to merge. Generating a correct diagram is already a useful, inspectable result; certifying that a student's diagram is correct at high stakes is a different evidentiary problem. Parallel construction also does not guarantee equal difficulty: a 30-degree angle may make a problem harder than a 50-degree angle, and only field testing with students can establish whether variants are truly parallel. The structured workflow is a strong case for keeping construction, scoring, and validation as separate steps in any [[assessment-validity|assessment validity]] argument.

## What this means for practice

- **Assessment designers.** Check that every stated condition in a prompt has a matching item-model check; added constructions are the first place to look for missing angle or length checks. Review the construction logic once, then spot-check generated figures for visual presentation.
- **Assessment professionals.** Treat an automatic pass as an optimistic estimate until the item-model checks and the human validation sample support the intended use. Keep the generation claim and the high-stakes scoring claim separate, and report false positives rather than only overall agreement.
- **Edtech developers.** Let the model describe geometric relationships and let an engine compute coordinates; emit the prompt and the held-out check list from the same item model. Budget for retries and handle vendor schema limits, which can block a valid workflow before generation begins.
- **Researchers.** Test whether variants generated from one item model have comparable difficulty with students, and report automatic rates alongside human-confirmed sensitivity. Small per-model validation samples and a one-directional error pattern should be treated as design findings, not nuisance noise.

## Limitations

- The human validation sample contained 200 diagrams, and per-model cells held 7 to 23 diagrams, so model-level correction was not possible. The checker failed the pre-registered agreement target and produced only false positives.
- The automatic pass rates in the benchmark may overestimate correctness. The sensitivity calculation assumes the grader-confirmation proportions carry over to the full run; it is not a re-scored validation of every generated diagram.
- The checklist can omit requirements: the illustrative altitude item model checked the altitude but not the stated angles. Visual conventions such as label placement and diagram clarity are not checked at all.
- The results cover plane geometry and generated item-model prompts; the 201 [[k-12|K–12]] curriculum prompts in the benchmark were not part of the main 600-prompt comparison. Scoring students' own diagrams and establishing difficulty equivalence remain future work.

## Citation

Chen, M., & Stein, G. (2026). [*Machine-Verifiable Item Models for Geometry Diagram Generation*](https://aclanthology.org/2026.aimecon-main.75/). *Proceedings of the Artificial Intelligence in Measurement and Education Conference (AIME-Con): Full Papers*, 666–672.
