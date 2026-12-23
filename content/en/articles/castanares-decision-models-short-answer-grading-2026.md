---
title: "Decision Model for Automatic Short Answer Grading"
created: "2026-12-23T09:15:00-05:00"
updated: "2026-12-23T09:15:00-05:00"
type: article
authors: ["Castanares, M. L.", "Ventures, P. A.", "Tan, A."]
published: "2026-12-22"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.36396"
doi: "10.48550/arXiv.2612.36396"
sources: ['raw/papers/asag-decision-models-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
discipline: [learning sciences]
level: [higher ed]
audience: [assessment designers, educational technology developers, researchers]
technology: [llm, generative-ai, educational-nlp]
assessment: [automated-assessment, rubrics, evaluative-judgment, oral-assessment]
methods: [benchmark, quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-23"
    agent: hermes-agent
---

> **Synthesis:** Castanares, Ventures, and Tan (2026) compare small non-generative decision models with frontier [[llm|large language models]] on [[automated-assessment|automated short-answer grading]], using the ASAG2024 [[benchmark]] and a new set of 248 oral-assessment responses from a tutoring platform. The decision model Jev matched top LLMs on grading error at roughly a tenth of their latency and held its accuracy when moved between datasets, while one open-weight decision-model family performed poorly out of the box. A second experiment asked whether [[rubrics|rubric]] wording changes agreement with a human rater: rewriting criteria to be atomic and explicit raised Jev's Cohen's kappa from 0.45 to 0.54. The authors conclude that fast decision models paired with carefully written rubrics can grade inside real-time tutoring dialogue, while noting that one human rater and a narrow topic domain limit the agreement findings.

## Key Findings
1. **Fast models can grade as accurately as LLMs.** A decision model matched frontier LLMs on grading error across both datasets while running at roughly one-tenth the latency.
2. **Naive baselines set the bar.** Predicting a fixed 0.5 for every answer gave a mean absolute error of 0.288, and only three models beat that baseline on the oral-assessment data.
3. **Dataset shift separated the models.** Jev's error stayed steady across datasets, while one LLM and one open decision-model family varied widely.
4. **Bias was asymmetric.** One LLM under-graded by 0.23 on average, another over-graded by about 0.10, and a third was centered at zero.
5. **Rubric wording changed agreement.** Rewriting criteria to check one concept with explicit verbs raised a decision model's kappa from 0.45 to 0.54 and overall agreement from 0.74 to 0.81.
6. **Rubrics also moved the labels.** The revised criteria produced 73% unmet ratings where the originals had 67% met, a different set of judgments rather than a better version of the same one.
7. **One rater caps the evidence.** Human labels came from a single author, so there is no human-to-human agreement ceiling and the kappa values are provisional.

## Two datasets and a latency question

The authors evaluate two kinds of grader. Decision models are non-auto-regressive: they take text plus a closed question and return a calibrated choice, which removes generation and with it most of the latency. The LLM judges were run through an open rubric framework with an explicit scoring scale from 0 to 1. The evaluation covers the ASAG2024 benchmark, a compilation of about 19,000 question-answer-grade triples spanning [[physics-education|physics]], machine learning, statistics and [[science-education|science education]], and BetterEd2026, 248 multi-turn oral-assessment answers on [[rag|retrieval-augmented generation]] and token optimization, each with checking criteria annotated by one of the authors. Latency was measured per entry. The practical motivation is [[oral-assessment|conversational assessment]]: in a tutoring dialogue a grade arriving a second later breaks the exchange, and manual marking does not scale to volume. The authors frame their comparison as a Pareto question — accuracy against latency, plus robustness when a model trained elsewhere meets new data.

## Error, bias, and what the grading comparison showed

On the oral-assessment set, Jev and two frontier LLMs produced comparable error while a second decision-model family was far off the naive baseline; on the benchmark set, most models landed between 0.15 and 0.35 mean absolute error, with Jev the fastest at 0.035 seconds per entry against 0.15 for the fastest LLM and 0.75 for the slowest. Appending rubric criteria added about 0.4 seconds to LLM latency, an input-length effect the authors note could interrupt a learner's momentum. Error distributions showed systematic bias as well as noise: GPT-4.1 under-graded by 0.23 units, another LLM was centered at zero, and the faster models over-graded slightly. The authors also flag dataset shift as a maintenance problem — pre-trained graders need continuous monitoring on new production data, and domain adaptation, few-shot prompting or [[llm-training-and-fine-tuning|fine-tuning]] are the remedies. Because the open-weight decision models were run on local laptop hardware while the others ran in the cloud, their latency is overstated, which the paper says explicitly.

## Rubric structure as a design decision

The second study is the more usable for teachers. Each rubric criterion was rewritten to be atomic (checks one concept only) and explicit (asks whether the student said a specific idea, using a trigger verb such as state, name or compare). The same answers were re-rated against the revised criteria by a different author than the one who built them. Agreement with the human rater rose from kappa 0.45 to 0.54 for the decision model and from 0.44 to 0.49 for the LLM judge, and macro F1 rose as well. But the revision also changed the answer key: found criteria fell from two-thirds of pairs to about a quarter, and the model agreed more readily on unmet than met criteria. The authors read this through the rubric-design literature — decomposing a criterion into uni-dimensional checks reduces criterion conflation, but a stricter criterion measures a narrower achievement. The pair of findings together make the point that a [[rubrics|rubric]] is an assessment instrument, not a neutral prompt: rewriting it changes both the labels and the agreement statistics.

## Where fast grading fits

For dialogue-based tutors the useful conclusion is architectural. A tutor that wants learners to explain ideas in their own words needs a grader fast enough to keep the conversation moving and cheap enough to run on every turn, and a decision model paired with explicit criteria meets that constraint at LLM-level error in this study. Three caveats bound the claim. The graders were tested on one narrow topic domain and on a benchmark collection whose sub-datasets differ widely in length and score distribution; the human labels came from one annotator with no inter-rater baseline; and the fine-tuned open-weight decision models that could run locally were not adapted to this task. The authors close by calling for collaboration between assessment designers and model developers, so that a grader optimized for latency is tested against criteria that a teacher would recognize as fair.

## What this means for practice
- **Assessment designers.** Write criteria that check one idea at a time and use an explicit verb about what the student says; atomic wording was the single change that lifted agreement.
- **Educational technology developers.** Consider a non-generative decision model for high-volume short-answer grading where latency matters; the benchmark here ran at a fraction of LLM time.
- **Assessment designers.** Re-check your answer key whenever you rewrite a rubric; the stricter criteria here shifted the proportion of satisfied criteria from two-thirds to about a quarter.
- **Researchers.** Report a human-to-human agreement baseline before reporting machine-human kappa, or the ceiling is unknown.

## Limitations
- The BetterEd2026 oral-assessment set covers one narrow topic domain (retrieval-augmented generation and token optimization) with 248 responses.
- Human labels came from a single author, so no human-human agreement ceiling exists and the kappa values could be optimistic or pessimistic.
- Revising the rubric changed the distribution of the labels (from 67% met to 73% unmet), which affects agreement comparisons between batches.
- One LLM failed to process 15 entries because of rate limits, and local-hardware latency for the open-weight decision models is overstated.

## Citation
Castanares, M. L., Ventures, P. A., & Tan, A. (2026). [*Decision Model for Automatic Short Answer Grading*](https://arxiv.org/abs/2612.36396). arXiv preprint arXiv:2612.36396.
