---
title: "Comparing Zero-Shot Large Language Model Prompting with Human Coding of Theory Concepts in Student Essays"
created: "2026-11-05T20:00:00-05:00"
updated: "2026-12-15T17:21:00-05:00"
type: article
sources: ['raw/papers/keith-llm-prompting-human-coding-theory-concepts-essays-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [secondary analysis]
audience: [researchers, instructors, assessment designers]
level: [undergraduate]
technology: [llm, prompt-engineering]
methods: [qualitative-research, ai-assisted-educational-research]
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

> **Synthesis:** Keith, Pavlik, Stives, and Kerr compare human coding of theory concepts in college student essays with [[llm|large language model]] coding across four models, five zero-shot prompt variants, and three coding dimensions. In a secondary analysis of 67 pre-AI essays from two undergraduate criminological theory courses, the choice of model mattered far more than the wording of the prompt: Claude Sonnet 4 came closest to human coding while GPT-4.1 Mini lagged on correlation, error, and bias. [[prompt-engineering|Prompt variations]] had little overall effect, and every model agreed with humans best on the simplest judgment — whether a concept was listed — while error and positive bias climbed sharply when judging whether definitions were correct.

## Key Findings

1. **Model choice dominated agreement.** Claude Sonnet 4 and GPT-4.1 Full agreed with human raters about equally well, while GPT-4.1 Mini lagged behind every other model; across the correlation model, which model did the coding was the largest single factor.
2. **Prompt type barely mattered.** All five prompt styles produced indistinguishable agreement with human raters, and prompt type was the one factor in the correlation model that made no reliable difference at all — how the coding question was phrased did not change the result.
3. **Judgment complexity drove accuracy.** Agreement with human ratings was strongest when the task was judging whether a concept appeared at all, weaker for defining it, and weakest for deciding whether the definition was correct, with estimated per-concept error more than doubling from the simplest task to the hardest.
4. **The models over-identified, and the expensive one underperformed.** Models saw concepts that were not there more often than they missed ones that were, with GPT-4.1 Mini the worst offender, while Gemini 2.5 Pro cost \$178.13 for 43.5 million tokens — over three times GPT-4.1 Full's \$56.77 — yet showed more error and bias than the cheaper full model.
5. **Concise theories coded better.** Social control theory, with 6 concisely defined concepts, produced the fewest coding errors of the four theory conditions, while self-control theory's 13 overlapping concepts produced the most.

## The corpus and the design

The essays came from two Criminological Theory courses at a large southeastern public university, completed before AI tools existed. The analytic sample holds 39 students who wrote 67 papers across two assignments, one pairing social control theory with self-control theory and the other pairing deterrence theory with rational choice theory. A four-person team built the codebook from the course readings, and each paper was coded on three dimensions per concept: whether the student listed the concept, attempted a definition, or defined it correctly.

Four closed-source models were prompted — ChatGPT-4.1 Mini, ChatGPT-4.1 Full, Gemini 2.5 Pro, and Claude Sonnet 4 — with five zero-shot prompts per model: a bare zero-shot prompt plus variants adding a persona, the theory authors' names, a concept definition, or detailed coding instructions. Each prompt ended by demanding a binary answer, and temperature was set to zero. This produced tens of thousands of prompts, collapsed into thousands of data rows across the full model-by-prompt-by-dimension-by-theory design. Rather than a single agreement statistic, the authors report Pearson correlations (Fisher-Z transformed), absolute error modeled with binomial regression, and normalized signed bias, since the three metrics separate rank-order agreement, disagreement magnitude, and systematic over- or under-identification. The prompting code was released publicly (imrryr/LLM-queries).

## Model choice outweighs prompt design

The correlation regression accounted for substantial variance. Coding dimension and theory were the strongest factors, with the LLM next and prompt type nonsignificant; the prompt-by-dimension interaction was significant but small. Correlations ordered the models into tiers: Claude Sonnet 4 and GPT-4.1 Full sat together, Gemini 2.5 Pro trailed GPT-4.1 Full, and GPT-4.1 Mini stood alone at the bottom.

The error model told the same story with sharpened stakes. Model, dimension and theory each explained deviance, with fixed-effect and fixed-plus-random models accounting for modest variance. Estimated per-concept error probabilities rose from Claude Sonnet 4 through GPT-4.1 Full and Gemini 2.5 Pro to GPT-4.1 Mini. In the bias model, Claude Sonnet 4 sat essentially unbiased while GPT-4.1 Mini was the most biased, and the LLM factor again dominated.

Cost did not track quality. Gemini 2.5 Pro, the priciest run, finished behind GPT-4.1 Full, while Claude Sonnet 4 cost slightly less than Gemini and performed best overall. GPT-4.1 Mini was cheapest and worst on every metric.

## Where prompts help and where they hurt

Prompt effects were subtle but patterned. Every model was strongest at listing judgments and weakest when a definition had to be judged correct. Adding information rarely bought accuracy: the definition prompts could hurt performance precisely where a definition was required, and neither instruction nor definition prompts helped the listing task. In the error analysis, definition and instruction variants lowered errors for correct-definition judgments but impaired detection of listing relative to other prompt categories, echoing the interaction pattern in correlations.

The bias gradient made the failure mode concrete. Correctly defining carried the largest bias, followed by defining and by listing, all pairwise differences significant. Prompt condition also shifted bias: zero-shot instructions and plain zero-shot produced the most over-identification, while zero-shot with the authors' names and with a definition produced the least. The authors interpret this as models "seeing" concepts everywhere once given loose instructions, and as evidence that for well-defined binary tasks zero-shot prompts can reach high agreement — provided the model is chosen well.

## What this means for practice

- **Researchers coding qualitative data.** Select the model before optimizing the prompt: model identity accounted for far more variance (partial η² = .19 in correlations, F = 578.36 in bias) than any prompt manipulation, and Claude Sonnet 4 or GPT-4.1 Full matched each other while GPT-4.1 Mini was reliably worse.
- **Automated essay coding on campus.** LLM coding is defensible for checking whether students listed a concept (estimated error .11) but not for judging definitional accuracy (estimated error .27 with bias 0.254, where models over-credit); route the harder judgment to human coders, matching the authors' call for human review of LLM decisions given variable bias and hallucination risk.
- **Writing centers and feedback tools.** Tutors and students can use prompts to check whether all assigned concepts appear in a paper, but the tools should be framed as coverage checks rather than correctness verdicts, and writing center staff will need prompt literacy training to use them responsibly.
- **Cost-conscious deployment.** Do not equate price with quality: the most expensive run (Gemini 2.5 Pro, \$178.13) underperformed a model a third of its cost (GPT-4.1 Full, \$56.77), while the cheapest (GPT-4.1 Mini, \$11.34) was the worst overall.

## Limitations

- Human reliability was unmeasured: the two coding teams reached consensus through social moderation, discrepancies were never tracked, and no inter-rater reliability statistic was calculated, so "human coding" is a single normed judgment rather than a measured standard.
- The corpus is small and single-institution — 39 students and 67 papers from one writing-intensive course sequence — and the essays predate AI, so the ecology differs from current student writing that may itself be AI-assisted.
- Only zero-shot prompting was tested; few-shot and chain-of-thought variants, which prior work suggests can improve agreement, were deliberately excluded to keep the comparison clean.
- Temperature-0 outputs are not perfectly deterministic across servers and GPU operations, and the proprietary models may have changed during or after data collection, so replications across time and providers are needed.
- The concept codebooks, and the definition-correctness judgments within them, reflect one four-person team's reading of one textbook's concepts, which limits generalization to other [[rubrics|rubrics]] and content domains.

## Citation

Keith, S., Pavlik, P. I., Stives, K. L., and Kerr, L. J. (2026). [Comparing Zero-Shot Large Language Model Prompting with Human Coding of Theory Concepts in Student Essays](https://doi.org/10.5281/zenodo.19443160). *Journal of Educational Data Mining*, 18(1), 286-317.
