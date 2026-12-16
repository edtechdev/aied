---
title: "Towards Pedagogically Aligned LLM Tutors for Math Mistake Remediation"
created: "2026-12-16T15:50:00-05:00"
updated: "2026-12-16T15:50:00-05:00"
type: article
authors: ["Kseniia Petukhova", "Tien Dat Nguyen", "Ekaterina Kochmar"]
venue: "Proceedings of the 21st Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2026)"
published: "2026-07"
doi: "10.18653/v1/2026.bea-1.10"
source_url: "https://aclanthology.org/2026.bea-1.10/"
sources: ["raw/papers/petukhova-pedagogically-aligned-math-tutoring-remediation-2026.md"]
confidence: medium
evidence_context: educational
technology: [llm, generative-ai]
pedagogy: [scaffolding]
foundations: [misconceptions]
assessment: [feedback]
methods: [quantitative-research]
discipline: [math education]
audience: [researchers, educational technology developers, instructors]
page_kind: [evaluation, framework]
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

> **Synthesis:** Petukhova et al. (2026) address a common tutoring failure: a model can solve a mathematics problem while still explaining it in a way that reveals the answer or ignores the student's mistake. They build a math-mistake remediation dataset by combining existing tutoring corpora with synthetic examples, then apply a two-stage alignment pipeline: supervised fine-tuning on tutoring dialogues followed by Direct Preference Optimization on synthetic preference pairs. The preference pairs vary pedagogical dimensions such as [[scaffolding|scaffolding]] and factuality. Experiments show gains in factual accuracy and pedagogical quality over base and existing tutoring models, and human evaluators preferred the best 8B model over a strong proprietary baseline. The work is important for [[math-education|math education]] and [[intelligent-tutoring|intelligent tutoring]], but it evaluates tutor responses rather than student learning outcomes.

## Key Findings

1. **Pedagogical alignment can be trained explicitly.** A two-stage pipeline of supervised fine-tuning and Direct Preference Optimization improves tutoring responses over base models.
2. **Preference data need pedagogical dimensions.** Synthetic preference pairs were generated along dimensions such as scaffolding and factuality rather than only answer correctness.
3. **Extra context improves factual accuracy.** Providing the gold solution and a flag for whether the student's answer is correct substantially improves factual correctness.
4. **A smaller open model can be competitive.** Human evaluation found the best 8B model preferred over a strong proprietary baseline, while also noting gains for a proprietary model variant.
5. **Automatic evaluation remains difficult.** The paper reports significant limitations in existing automatic evaluators for tutor-response quality.
6. **Learning outcomes are not measured.** The evaluation focuses on the quality of tutor responses, not on whether students learn more or revise better.

## What the pipeline and data contain

The authors construct a dataset for math mistake remediation from two sources. Existing tutoring corpora supply real teacher–student exchanges around mathematical errors. Synthetic data are created by treating LLM-generated math solutions as student responses and generating tutor replies with GPT-5. From those replies, degraded variants are produced along pedagogical dimensions such as scaffolding, factuality, and explanation quality. The resulting preference pairs train a model to prefer pedagogically better responses over worse ones.

The alignment pipeline starts with supervised fine-tuning on the tutoring dialogues, then applies Direct Preference Optimization to the preference pairs. The authors also test input configurations that differ in what the tutor model sees: the student's solution, a correctness indicator, the gold answer, or combinations of these. Providing the gold solution and solution-correctness flag is not just a technical input choice; it mirrors a human tutor's access to the correct answer when diagnosing a student's mistake. The model is then evaluated with factual-accuracy measures, pedagogical-dimension ratings, and human preference judgments comparing SFT and DPO variants with a proprietary baseline. This design treats [[feedback|feedback]] generation as a multi-component problem: solve or verify the problem, diagnose the specific [[misconceptions|misconception]], and then respond in a way that supports the learner without simply giving away the answer.

## What the evaluation shows

The main finding is that the two-stage alignment improves both factual accuracy and pedagogical quality relative to base models and existing tutoring models. Human evaluation further indicates that the best 8B model is competitive with a strong proprietary baseline, while offering openness and reproducibility benefits. The paper also reports that a proprietary model, GPT-4.1-nano, improved on pedagogical dimensions after DPO even though its factual accuracy decreased relative to its SFT variant according to one evaluator. That mismatch is itself informative: different evaluators and dimensions can rank the same model differently, which complicates claims that one pipeline is uniformly better.

The input-configuration results give a practical lesson for [[scaffolding|scaffolding]]: a model that knows the correct solution is better at identifying the mistake, but it still needs alignment to avoid revealing the answer. The authors also emphasize the difficulty of evaluating tutor quality automatically. Their results show that automatic evaluators have significant limitations, and human evaluation remains necessary for judgments about pedagogical quality. The study is therefore a methodological step toward aligning tutors on pedagogical criteria, not a demonstration that aligned tutors improve student achievement. The tasks are math-specific and the synthetic preference generation depends on a strong proprietary model, which affects reproducibility and transfer.

## Scope and open questions

The authors state that their evaluation focuses on the quality of tutor responses rather than direct learning outcomes. The dataset combines existing corpora with synthetic examples, and the synthetic responses depend on GPT-5 generation. The study tests multiple input variants but does not establish which component is necessary in every tutoring context. Human evaluation is limited, and automatic evaluators show significant limitations, so the ranking of models should be read with caution. The best model is competitive with a proprietary baseline, not proven superior on learning. The work does not test integration into a live tutoring system, long-term dialogue, or student transfer. For practitioners, the study suggests that gold-answer access and pedagogical preference training are promising design choices that still need classroom trials.

## What this means for practice

- **Educational technology developers.** Give the tutor a verified solution and a correctness flag, then train or prompt it to remediate the specific mistake without disclosing the answer.
- **Instructors.** Review whether a math tutor's feedback names the error and preserves the next step for the student rather than replacing it with a full solution.
- **Researchers.** Develop evaluation methods that combine factual accuracy, pedagogical quality, and human judgment; do not rely on a single automatic scorer.
- **Curriculum designers.** Use mistake-remediation data to define what good feedback looks like on the local mathematics curriculum, then test it with students.

## Limitations

- Evaluation measures tutor-response quality, not student learning or transfer.
- Synthetic preference data depend on GPT-5 and existing corpora, limiting reproducibility and coverage.
- Automatic evaluators have significant limitations, and human evaluation is limited in scale.
- The study does not test live deployment or long-term tutoring interactions.

## Citation

Petukhova, K., Nguyen, T. D., & Kochmar, E. (2026). [*Towards Pedagogically Aligned LLM Tutors for Math Mistake Remediation*](https://aclanthology.org/2026.bea-1.10/). In *Proceedings of the 21st Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2026)*, 118–140. Association for Computational Linguistics.
