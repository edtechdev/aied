---
title: "What a difference two years make: AI-assisted scoring of a handwritten physics exam"
created: "2026-11-30T09:15:00-05:00"
updated: "2026-12-18T15:17:04-05:00"
type: article
published: "2026"
sources: ['raw/papers/kortemeyer-ai-scoring-handwritten-physics-exam-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study]
discipline: [physics education]
level: [higher ed]
audience: [instructors, assessment professionals]
pedagogy: []
technology: [llm, multimodal, ocr-handwriting-recognition]
assessment: [automated-assessment, assessment-validity, rubrics]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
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
verified: [citation, numbers]
---

> **Synthesis:** Kortemeyer re-scores one [[ocr-handwriting-recognition|handwritten]] thermodynamics [[summative-assessment|examination]] from ETH Zurich three times, using the strongest workflow he could assemble across successive years, and reports how closely each system agrees with the teaching assistants who graded it by hand. The latest workflow feeds the complete student PDF and a reference PDF into a [[critical-thinking|reasoning]] model with no separate transcription stage, so [[multimodal|equations and diagrams]] reach the scorer in the form students wrote them. On the same examinations, agreement rose most for the graphical task and least for the numerical part. The object of study is therefore a complete [[automated-assessment|automated scoring]] system, not a model in isolation: [[rubrics|rubric]] wording, available context, and review policy all changed alongside the model. Part-level review flags left most rubric judgments with the AI, and Kortemeyer argues that deciding what incomplete work deserves remains an [[evaluative-judgment|instructor's judgment]] rather than a technical one.

## Key Findings
1. **Graphical work improved most.** On the T–s diagram part, R2 rose sharply across the successive workflows, while the slope moved from near zero to close to one.
2. **Analytical derivations reached near-unit scaling.** For the logarithmic-mean part, the slope and R2 both rose toward one, though the offset remained positive.
3. **Numerical calculation improved least in scale.** R2 climbed, but the slope barely moved and the offset flipped from negative to positive.
4. **Whole-exam agreement approached the identity line.** The unfiltered latest fit had a slope near one, a high R2, and a positive offset across 252 examinations, against a much lower R2 for the first workflow.
5. **Abstention tightened the fit without buying coverage.** Excluding flagged parts kept about three-fifths of judgments and raised R2 to 0.980 with slope 1.011.
6. **Earlier confidence filters traded coverage for agreement.** The positive-only policy reached a high R2 at low coverage, against a lower R2 at much higher coverage under a looser rule.
7. **A zero is not evidence that nothing was written.** The earlier study reported that many parts the AI scored zero on every item nevertheless received some TA credit.

## Why the three years are studies, not model frontiers

The labels "2024", "2025" and "2026" refer to publication years of successive studies, and the paper is explicit that they do not mark three calendar-year model frontiers. The first study combined Mathpix transcription, GPT-4V descriptions of diagrams and GPT-4-32k scoring, and predates GPT-4o. The second replaced transcription with GPT-4o and scored one problem part at a time with GPT-4-Turbo, submitting in October 2024. The third uses GPT-6 Astra through the Azure Responses API with reasoning effort set high, a 60 000 token output budget and no transcription stage at all. For legal and data-security reasons the author was restricted to OpenAI models via Azure AI Foundry, so the comparison is not a ranking of available models. What is being compared is the practical [[llm|LLM]] scoring system a physics department could actually have run in each year.

## What changed inside the pipeline

Two changes carry most of the mechanical weight. First, handwritten diagrams stopped being converted into prose: a T–s diagram depends on which states are connected and the direction and shape of the paths, and a textual description that dropped a branch could not be recovered by re-scoring the same transcript. Second, the whole examination and the whole 25-page reference, with questions, figures, worked solutions and rubric, arrived in one request, so work continued across pages could be read together. The current catalogue holds 95 atomic criteria across 18 parts with a maximum of 69.5 points; each criterion earns zero or its full value, and partial credit arises from summing fulfilled criteria. Software checks that every criterion is returned exactly once and computes totals in exact rational arithmetic, which prevents bookkeeping failures but does not verify the physics.

## How to read offset, slope and R2 together

The three regression numbers answer different questions, and the paper is careful about the difference. The slope describes how many AI points follow one additional TA point, so a slope of 0.5 compresses the range even when R2 is 1. The offset is the fitted AI score when the TA score is zero, not the mean bias. Agreement needs a line close to the identity line and little scatter around it. Aggregation also hides disagreement: if the assistants credit the first two of four one-point criteria and the model credits the last two, both totals match while every item differs. Coverage is counted in rubric judgments, using the final historical rubric of 85 items per examination (23, 20, 19 and 23 for Problems 1 to 4), so 62.8% is a share of scoring decisions and explicitly not 62.8% of staff time saved.

## Where human judgment still decides the score

The residual disagreements are not random noise. They cluster on familiar instructional questions: whether an abandoned attempt counts as intermediate work, whether an unusual but valid method earns the same credit, and how an earlier error propagates through later awards. The 2026 prompt accepts equivalent derivations and consistent follow-through, but its review flags are generated by the model itself, so the criteria it applies to flag illegible work or conflicting final answers are opaque. The paper's conclusion is institutional rather than technical: instructors determine which steps must be shown and how alternative methods earn credit, and making those decisions explicit, then revisiting them when a disputed response exposes an ambiguity, is what aligns scoring with the intended learning goals.

## What this means for practice

- **Instructors.** Write the partial-credit policy into the prompt and the rubric before scoring: which steps must appear, how equivalent methods count, and how a propagated error is treated. The residual disagreements in this study sit on exactly those choices.
- **Assessment designers.** Use part-level review flags to route work to a human rather than a numeric confidence cutoff. The 2026 system offers one operating point at 62.8% coverage, not a calibrated scale that can be swept.
- **Physics departments.** Keep rich written tasks with diagrams and derivations. The gain documented here appeared on graphical and analytical work, not on responses that exact matching could already check.
- **Researchers.** Report offset, slope and R2 together with coverage. A fit with R2 0.9375 and a 1.8533-point offset is not an interchangeable scorer, and R2 alone cannot show that it is.

## Limitations

- **One examination, one institution.** The data are a single thermodynamics exam with 18 parts written by 252 of 434 examinees who consented, not a sample of physics examinations.
- **Three illustrative parts.** The selected parts are worth 2.5, 8 and 5.5 points and differ in length and physical content as well as representation, so they do not estimate average performance for analytical, graphical or numerical work.
- **Models and workflows moved together.** Transcription, rubric wording, context, repeated scoring and review policy all changed, so the observed gains cannot be attributed to model capability alone.
- **No independent human adjudication.** TA scores are the reference, and seven detailed-sheet totals in the full source workbook differ from its summary totals.
- **Descriptive regressions only.** The 2026 analysis retains one scoring response per exam and reports no uncertainty intervals, hypothesis tests or confidence intervals.
- **Historical fits are less tightly controlled.** The 2024 and 2025 grand totals were not all recalculated against the current TA reference, and the 2025 acceptance denominator is not fully documented.

## Citation

Kortemeyer, G. (2026). [*What a difference two years make: AI-assisted scoring of a handwritten physics exam*](https://arxiv.org/abs/2611.35894). arXiv:2611.35894.
