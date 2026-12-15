---
title: "A Benchmark for LLM's Understanding of Middle School and High School Science Topics"
created: "2026-09-29T09:15:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/llm-benchmark-secondary-science-topics-2026.md']
confidence: high
published: "2026"
page_kind: [evaluation]
research_method: [instrument development]
discipline: [science education]
level: [middle school, secondary]
audience: [instructors, researchers, educational technology developers]
foundations: [ai-education]
technology: [llm, machine-learning]
assessment: [assessment-validity, educational-measurement]
methods: [benchmark, quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Schroeder et al. (2026) report that educators choosing a [[llm|large language model]] for [[science-education|science]] teaching have had no [[benchmark|benchmark]] built on the content their [[k-12|K-12]] students study. This paper supplies two: an NGSS-aligned middle school set and a high school set, generated with Sonnet 4.6 Thinking, quality-gated, and validated by a three-judge [[llm|LLM]] panel. Nine open-weight models answered every item three times; OSS 120b led both benchmarks at 0.98 one-shot accuracy, but smaller OSS and Nemotron models matched models several times larger, and model size did not predict accuracy. Most models scored above 90%, leaving [[item-response-theory|item difficulty]] high and discrimination low — a saturation pattern that makes the authors ask whether the test is too easy. A human reviewer, an experienced science [[teacher-role|teacher]], judged almost all sampled items aligned while flagging missing diagrams, data interpretation, and mathematical representation.

## Key Findings
1. **Nine open-weight LLMs from six labs answered every item three times** under one zero-shot prompt; OSS 120b ranked first on both benchmarks at 0.98 one-shot accuracy.
2. **Model size did not predict performance:** a 20b OSS model reached above 0.94 one-shot, and a small Nemotron model reached 0.97 on both benchmarks.
3. **Most models scored above 90% on both benchmarks**, and majority-vote ensembles lifted accuracy only slightly, with no model degrading.
4. **Building the two item sets required rejecting and regenerating thousands of candidate questions** that failed the quality gates.
5. **Item-level quality was weak:** difficulty was high, discrimination low, and trivial items, nearly always answered correctly, dominated some standard-and-question-type cells.
6. **Human review of a sample of items judged almost all aligned** with their assigned NGSS standards, with only a handful misaligned and no incorrect reference answers found.

## Building a standards-aligned benchmark
The ground-truth sets cover the middle school and high school science areas defined by the NGSS, generated with Sonnet 4.6 Thinking as question–answer pairs balanced across recall, conceptual understanding, and applied reasoning. Every candidate item passed a four-tier gate: near-duplicate removal at a token-set similarity threshold, a Flesch–Kincaid readability band, an item-level appropriateness check, and validation by a three-judge panel of strong models. Items drawing disagreement or unanimous rejection were dropped, and disagreements occurred on a few dozen items at each level. The authors treat this as [[educational-measurement|educational measurement]], a question of [[assessment-validity|validity]]: a [[benchmark|benchmark]] supports inferences only as far as its tasks represent the intended domain. Synthetic generation carries a reliability caveat, since candidate items and judgments both came from models.

## What the leaderboard shows
Nine open-weight models from six labs answered every question three times under one standardized zero-shot prompt, scored by a single [[llm|LLM]] judge. Most exceeded 90% on both benchmarks. The authors instead stress that small, locally deployable models held their own: a 20b OSS model and a small Nemotron model scored in the high 0.90s while using fewer average tokens than larger rivals. Nemotron was significantly better than the rest at the middle school level under McNemar tests with Holm-Bonferroni corrections; at the high school level those differences were not significant. Models scoring well overall scored well across every NGSS area and all three item types, so model selection has to be deliberate rather than size-driven.

## Item quality and the saturation problem
Classical [[educational-measurement|test theory]] expects items that separate respondents; these largely did not. Mean item difficulty was high, mean item discrimination was low, and trivial items, nearly always answered correctly, dominated some standard-and-question-type cells, such as HS-PS4 recall and HS-ETS1 recall. Only one question was broken, with few models answering it correctly. The authors state plainly that their [[benchmark|benchmark]] may be too easy, leaving open whether the items need improvement or secondary science has become tractable for this class of models. Because the datasets are fully synthetic, with no [[human-in-the-loop-ai|human oversight]] during item generation, they call for human-curated item comparisons, noting that text-only questions cannot exercise every NGSS [[curriculum-design|performance expectation]].

## Human review of the items
A former science teacher with a decade of classroom experience, an author who had no role in generating the items, reviewed a sample of middle school and high school question–answer pairs for standard alignment and reference-answer correctness. Nearly all aligned, with only a handful misaligned, and no incorrect reference answers were found. The rejected items sat close to their standard's content but omitted the primary relationship, practice, or representation the performance expectation is built around. The sample also contained no diagrams, figures, or graphs, no data interpretation tasks, and mathematical relationships expressed only in prose.

## What this means for practice
- **Instructors.** Treat model choice as a decision, not a default: OSS-20b and Nemotron 3 Nano 30b a3 matched larger models, so pilot a candidate on the science unit you teach.
- **Administrators and institutions.** Favor open-weight models sized for local hosting; the best accuracy-per-token performers run under 100b parameters and keep student data local.
- **Developers.** Use these NGSS-aligned sets as a fixed baseline when [[llm-training-and-fine-tuning|fine-tuning]] or building item-generation pipelines; above 90% is the floor.
- **Researchers.** Move beyond single-turn recall and conceptual items toward multi-turn, evidence-based feedback, which the authors call the missing standard.

## Limitations
- Human review covered only 120 middle school and 120 high school items out of 1,078 and 1,150; the authors say that sample is not evidence about the full dataset.
- Item metrics were poor — high difficulty, low discrimination, trivial shares above 90% in some cells — and the authors cannot separate weak items from model competence.

## Citation
Schroeder, N. L., Ambarwati, Y. E., Zhang, Y., & Zhai, C. (2026). [*A Benchmark for LLM's Understanding of Middle School and High School Science Topics*](https://arxiv.org/abs/2609.32020). arXiv.