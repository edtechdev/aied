---
title: "Evaluating large language models for AI-assisted grading: a framework and case study in higher education"
created: "2026-12-21T11:46:10-05:00"
updated: "2026-12-21T11:46:10-05:00"
published: "2026-04-18"
type: article
authors: ["Yago Saez", "Luis Mario Garcia", "Asuncion Mochon", "Pedro Isasi"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-48656-3"
source_url: "https://doi.org/10.1038/s41598-026-48656-3"
evidence_context: educational
page_kind: [evaluation, framework]
research_method: [experiment, case study]
methods: [quantitative-research, mixed-methods-research]
discipline: [statistics and data science education]
level: [higher ed]
audience: [instructors, assessment designers, administrators, researchers]
foundations: [human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [automated-assessment, feedback]
ethics: [privacy]
institutions: [governance]
sources: ["raw/papers/saez-evaluating-large-language-assisted-grading-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [automated-assessment, benchmark, feedback, formative-assessment, generative-ai, governance, human-ai-collaboration, human-in-the-loop-ai, llm, mixed-methods-research, open-source, privacy, prompt-engineering, quantitative-research, rubrics, summative-assessment]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Saez, Garcia, Mochon, and Isasi (2026) evaluate whether six [[llm|large language models]] can grade open-ended Python notebook assignments in a [[higher-ed|university]] course on data analytics and machine learning, and how closely their [[feedback|feedback]] matches instructor feedback. The study combines [[quantitative-research|quantitative benchmarking]] of grades and textual similarity with a post-hoc instructor review in a [[mixed-methods-research|mixed-methods]] design, and packages model selection, prompt design, cost accounting, and [[privacy|privacy]] safeguards into a reusable framework for [[automated-assessment|AI-assisted grading]]. Across 110 deliverables the models tended to award higher grades than the instructors, and DeepSeek-R1 came closest on both score deviation and textual similarity. The authors qualify that result: even the strongest model missed minor but consequential errors, its [[generative-ai|generative AI]] comments were typically more verbose and generic than instructor comments, and greater similarity did not guarantee pedagogical quality. They argue for [[human-in-the-loop-ai|human-in-the-loop]] [[human-ai-collaboration|human-AI collaboration]] and for [[governance|institutional governance]] of data protection, model choice, and oversight, treating model output as a draft that instructors review.

## Key Findings
1. Every model awarded higher grades than the instructors on average, and the overgrading was widest on the open-ended data analytics assignment.
2. DeepSeek-R1 was the only model whose grades did not differ significantly from the instructor reference on both assignments.
3. DeepSeek-R1 also produced feedback closest to instructor comments on lexical, embedding, and semantic similarity measures.
4. Feedback quality lagged grade agreement: even the best model missed small errors that instructors treated as decisive.
5. All models expanded their feedback far beyond instructor length, and DeepSeek-R1 was the most verbose of the six.
6. Instructor adjudication found the comments constructive and well structured but often informative without contextual depth.
7. Cost per graded submission varied widely across models, leaving open-source options as the cheaper route for institutional use.

## How the study was designed

The framework has seven components: model selection, prompt design and parameters, grade measures, feedback measures, handling of variability, cost estimation, and reporting. The case drew on 110 deliverables from the Big Data and Business Analytics course at the University Carlos III of Madrid: two Python notebook assignments (data analytics, P1; machine learning, P2) graded manually out of 100, anonymized, then sent to six models, GPT-4o, GPT-4o-mini, Llama 3.1-70B, Llama 3.3-70B, DeepSeek-V3, and DeepSeek-R1. One structured [[prompt-engineering|prompt]] per practice was fixed after iterative experimentation, with temperature at 0. Notebooks averaged 50,139.51 tokens, so the design required a context window of at least 128 K tokens to judge each one whole. Grades were compared with MAE, paired t-tests, and Wilcoxon signed-rank tests; feedback with lexical overlap, embeddings, ROUGE recall, and rescaled BERTScore, summarized as a z-score. Two instructors reviewed 243 of the 660 scorable comparisons (36.81%), with initial agreement of 81.48%.

## What the grades showed

Models tended to overgrade, sometimes by wide margins. On P1 the manual mean was 54.53; DeepSeek-R1 averaged 57.47 (+5.4%) while Llama 3.3-70B averaged 75.58 (+38.6%). On P2 the manual mean was 67.16 and DeepSeek-R1 68.50 (+2.0%). DeepSeek-R1 kept its MAE near 19 points on both practices, 19.17 and 19.01. Only DeepSeek-R1 showed no significant difference from manual grades on both P1 (p = 0.2884) and P2 (p = 0.7621). On P2 four of the six models did not differ significantly, the two Llama models being the exceptions. Wilcoxon tests reached the same conclusions. The authors read the systematic overgrading as a reliability problem for [[summative-assessment|summative assessment]].

## What the feedback showed

DeepSeek-R1 led the aggregate similarity score on both practices, 1.32 for P1 and 0.85 for P2, with the highest ROUGE-1 recall (0.578 and 0.488) and a BERTScore F1 of 0.369 on P1. Similarity and pedagogy diverged. Instructor adjudication of the 243 cases found the feedback constructive, well structured, and free of harmful bias or inappropriate tone, yet 194 cases (79.8%) were informative without contextual depth. Minor but important mistakes were missed in 148/243 cases, subtle methodological arguments in 189/243, and subjective divergences appeared in 156/243. Models wrote more than four times the instructor token count, with DeepSeek-R1 near six times. Cost per practice ran from \$0.0079 for GPT-4o-mini to \$0.1316 for GPT-4o and \$0.1582 for DeepSeek-R1.

## What the framework adds

The durable contribution is the procedure rather than a model ranking: comparisons age quickly, while the seven components and the mix of agreement statistics, multilevel similarity, adjudicated edge cases, and cost reporting can be rerun on new models. The authors present it as a reusable [[benchmark|benchmark]] that separates textual similarity from pedagogical adequacy. Two tensions remain: similarity metrics reward verbosity, and identical grades can hide different evaluative reasoning. They treat model output as a [[formative-assessment|formative]] draft that instructors check against [[rubrics|rubrics]], with self-hosted [[open-source|open-source]] models as the likely route to sustainable cost.

## What this means for practice

- **Instructors.** Treat model grades and comments as a first pass to verify: even the strongest model missed small errors that changed the deserved mark.
- **Assessment designers.** Judge grade agreement and feedback quality separately, with several similarity measures plus an adjudicated review of edge cases.
- **Administrators.** Budget for the model you can sustain: the best performer on agreement and feedback cost the most per practice.
- **Institutions.** Require anonymization and no-training API terms before student work reaches a vendor, as this study did under GDPR.
- **Researchers.** Reuse the seven-component framework on new models, and report prompts, parameters, and context needs.

## Limitations

- One course, two assignments, and 110 deliverables from a single Spanish university; the authors call the framework a first version, designed for transfer across disciplines but tested only here.
- Instructor grades are the only reference standard, and the qualitative adjudication covers a stratified subsample of 243 cases, which the authors describe as descriptive and hypothesis-generating.
- Prompt formulation was settled through basic empirical experimentation with temperature fixed for deterministic outputs, making the results a prompt-specific snapshot.
- The study measures agreement with grades and feedback similarity, not student learning or trust, and its cost figures rely on published API prices.

## Citation

Saez, Y., Garcia, L. M., Mochon, A., & Isasi, P. (2026). [Evaluating large language models for AI-assisted grading: a framework and case study in higher education](https://doi.org/10.1038/s41598-026-48656-3). Scientific Reports, 16(1), 18035.
