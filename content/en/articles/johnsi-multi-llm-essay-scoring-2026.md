---
title: "A collaborative multi-LLM framework with self-reflection iterative prompting for automated essay scoring"
created: "2026-12-20T10:47:06-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["R. Johnsi", "G. Bharadwaja Kumar"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1930428"
source_url: "https://doi.org/10.3389/frai.2026.1930428"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [assessment designers, researchers, instructors]
technology: [generative-ai]
assessment: [automated-essay-scoring]
sources: ["raw/papers/johnsi-multi-llm-essay-scoring-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment, automated-essay-scoring, feedback, higher-ed, llm, prompt-engineering, reflection, rubrics, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Johnsi and Kumar (2026) propose a Multi-[[llm|LLM]] [[reflection|Self-Reflection]] Iterative Prompt Methodology (MSIPM) for [[automated-essay-scoring|automated essay scoring]]. The framework combines cooperative multi-LLM assessment with iterative [[rubrics|rubric]] optimization and role-oriented [[prompt-engineering|prompting]]. It is evaluated on the publicly accessible Automated Student Assessment Prize (ASAP) dataset using Quadratic Weighted Kappa (QWK), a measure of agreement with human scores. Across the eight ASAP essay sets, the method reaches an average QWK of 0.71 and a peak of 0.86 in sets 1 and 3. The authors report that the scores correlate with human-assigned scores but vary across essay prompts. The contribution is a systematic framework for combining collaborative reasoning, rubric refinement and structured prompting in automated essay evaluation. The authors also discuss how prompt roles and iterative self-reflection can make the scoring rationale more transparent, which is important if a [[teacher-role|teacher]] is expected to interpret the result. The paper does not test whether the framework improves [[feedback|feedback]] or classroom learning.

## Key Findings
1. MSIPM combines multiple LLMs, self-reflection, iterative rubric optimization and role-oriented prompts for essay scoring.
2. The framework is evaluated on the eight ASAP essay sets using agreement with human scores.
3. It reaches an average QWK of 0.71 and a peak of 0.86 on two essay sets.
4. Performance varies across essay prompts, showing that scoring consistency is not uniform.
5. Collaborative rubric refinement is presented as a way to improve adaptability to different topics and writing styles.
6. The study reports a technical scoring framework, not evidence about classroom use or student learning.

## How the framework works
The paper starts from a familiar limitation of automated essay scoring: a single model with a fixed rubric may produce inconsistent scores across topics, and a static rubric may not capture the qualities a particular prompt rewards. MSIPM addresses this by making the rubric an object of iteration. Multiple LLMs assess the essay and the rubric, exchange self-reflections and refine the scoring criteria before final scoring. Role-oriented personas are used to encourage different perspectives on the essay. The idea is not simply "more models equals better"; it is that the models should challenge one another's criteria and make the scoring rationale more explicit.

For [[automated-essay-scoring]], the approach is worth examining because it treats rubric construction as part of the scoring process. In a classroom, rubrics are often negotiated and revised after teachers see student work; a model that can revise its own criteria is trying to approximate that cycle. The QWK results suggest that the approach can achieve moderate to strong agreement on some prompts, but the variation across essay sets is the important caution. A system that performs well on one prompt may not perform as well on another, and agreement with human scores is not the same as validity for a particular educational decision.

## What the results mean for assessment practice
For [[assessment]], the paper raises a design question: should an automated scorer be optimized for agreement with human raters, or for the specific construct and consequences of an assessment? QWK measures agreement; it does not show whether the model rewards the same features a teacher values, whether it penalizes multilingual writers unfairly or whether students can learn from its feedback. The authors present their framework as a technical advance in scoring; a school or university considering it would need a separate validation study on its own prompts, populations and grading criteria. For [[higher-ed]], that means automated scoring should be treated as a component of a documented assessment system, not as a substitute for teacher judgment.

The study's technical design also has limits. The evaluation uses the ASAP dataset, which has a particular set of prompts and human scores; the eight essay sets are not a representative sample of all writing tasks. The paper does not report a fairness analysis across student subgroups or a comparison with a simpler single-model baseline in enough detail for a reader to judge the source of the gain. The role of self-reflection and rubric iteration is plausible, but the study does not isolate which component produces the improvement. Future work could ablate the components and test whether the framework transfers to classroom writing.

## What this means for practice
- **Assessment designers.** Validate an automated scorer on local prompts and student populations before using it for a grade or feedback decision.
- **Instructors.** Treat QWK agreement as a technical signal, not proof that the scoring rubric matches the course's learning aims.
- **Researchers.** Compare multi-LLM rubric iteration with simpler baselines and test fairness across language and student subgroups.
- **Administrators.** Ask vendors for validation evidence, error analysis and a description of how the model handles unfamiliar prompts.

## Limitations
- The evaluation uses the public ASAP dataset and may not generalize to other prompts, genres or student populations.
- The study does not report a full fairness analysis across student subgroups or language backgrounds.
- QWK measures agreement with human scores, not the validity of the score for a specific educational decision.
- The paper does not isolate the contribution of multi-LLM collaboration, self-reflection, rubric iteration and role prompts.

## Citation

Johnsi, R., & Kumar, G. B. (2026). [A collaborative multi-LLM framework with self-reflection iterative prompting for automated essay scoring](https://doi.org/10.3389/frai.2026.1930428). Frontiers in Artificial Intelligence, 9, 1930428.
