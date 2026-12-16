---
title: "KASER: Knowledge-Aligned Student Error Simulator for Open-Ended Coding Tasks"
created: "2026-12-16T15:39:00-05:00"
updated: "2026-12-16T15:39:00-05:00"
type: article
authors: ["Zhangqi Duan", "Nigel Fernandez", "Andrew Lan"]
venue: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)"
published: "2026-07"
doi: "10.18653/v1/2026.acl-long.1858"
source_url: "https://aclanthology.org/2026.acl-long.1858/"
sources: ["raw/papers/duan-kaser-knowledge-aligned-student-error-simulator-2026.md"]
confidence: high
evidence_context: educational
technology: [llm, student-modeling]
methods: [benchmark, quantitative-research]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [researchers, instructors, educational technology developers]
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

> **Synthesis:** Duan et al. (2026) tackle a problem in [[cs-education|computer science education]]: if we want to simulate how students make mistakes in open-ended coding tasks, [[llm|language models]] tend to generate correct code or collapse into repetitive patterns. KASER aligns simulated errors with a student's knowledge profile and trains the model with reinforcement learning aimed at three goals at once: matching the reference code, matching the student's errors, and preserving diversity in syntax and approach. On two real student-code datasets, it improves both per-student error prediction and per-problem error coverage relative to strong student-code simulators. The result is a [[benchmark|benchmark]] and method for [[student-modeling|student modeling]] and practice-test generation, not evidence that simulated students substitute for real learners.

## Key Findings

1. **Student-code simulation needs error and diversity rewards.** Training only for similarity to correct code leaves models overly optimistic and repetitive.
2. **KASER improves pair-level prediction.** On two real datasets, it beats prompting and fine-tuning baselines on code similarity and error matching at the student–problem pair level.
3. **It also improves problem-level coverage.** Aggregated predictions cover more distinct errors and show greater code diversity than baselines at the problem level.
4. **Errors differ by type.** Gains appear across logical, runtime, and syntax error categories, with room remaining in every category.
5. **The method uses two coding datasets.** Evaluation uses CodeWorkout in Java and FalconCode in Python, each with real undergraduate submissions.
6. **Evaluation depends on automatic error labeling.** The pipeline uses an LLM to annotate errors and an LLM judge for overlap, with human checks showing moderate agreement.

## What the method does

The authors start from a practical limitation of [[llm|LLMs]] trained to predict student code: a model trained to imitate correct answers can learn an "overly optimistic" prior and produce the same correct or generic response for many students. A simulation without variety is a poor test bed for instructors who want to anticipate misconceptions. KASER instead combines a student's knowledge profile with a larger model trained by reinforcement learning. The reward has three parts: a code-similarity reward comparing generated code with the student's actual submission, an error-match reward comparing the generated code's error pattern with the student's annotated error, and a diversity reward encouraging different valid coding styles across simulated students.

The two datasets are CodeWorkout, containing 246 students, 50 problems, and 10,834 submissions in Java, and FalconCode, containing 447 students, 84 problems, and 11,194 submissions in Python. The authors use only each student's first submission to a problem so that the target reflects incoming programming knowledge rather than debugging skill. Errors are identified through an LLM annotation pipeline and checked against human annotations; the paper reports moderate agreement. This reliance on model-generated labels is one boundary on how the results should be read. The method also requires a knowledge profile for each simulated student, which connects the work to the broader literature on learner modeling.

## What the evaluation shows

KASER is compared with prompting with a student persona, in-context learning from prior submissions, fine-tuning on student data, and a student-SFT baseline. At the per-student-problem pair level, the authors report statistically significant gains on code and error prediction across the two datasets. At the per-problem level, they aggregate predicted submissions and measure how well the predicted error set overlaps with the ground-truth set, plus how diverse the simulated codes are. KASER again leads. The results suggest that a model can be trained to reproduce the shape and distribution of student errors rather than merely generating correct code. That matters for [[misconceptions|misconceptions]] in programming: an instructor can use simulated error patterns to design distractors, anticipate bugs, or create practice cases.

The human evaluation and error-type analysis add nuance. Performance differs by error category, and the authors note that some errors are easier to predict than others. They also report that the automatic judge's agreement with human judgments is moderate, so the exact effect sizes depend on an LLM-based measurement pipeline. Their ethical discussion notes that simulated students may underrepresent minority groups and could become mis-calibrated, which limits use in high-stakes decisions. The paper positions the tool as support for assessment design and instructional analysis, not as a replacement for real student data.

## Scope and open questions

The datasets come from two US university programming courses and cover Java and Python, so transfer to other languages, course designs, and levels is untested. Error labels come from an LLM and are not fully verified by people; an LLM judge is also used in evaluation. The method predicts a student's first submission only, so it does not model debugging sequences or learning over time. The authors identify several extensions—simulating debugging, adding syntax errors, and applying the method to math or dialogue—but do not test them. Practitioners should also be alert to the ethical risk: synthetic error profiles can reveal or amplify disparities if they are used for grouping or personalized tracking rather than for generating varied practice examples.

## What this means for practice

- **Instructors.** Use simulated student code to anticipate common errors and build practice cases rather than to infer what an individual student will do.
- **Educational technology developers.** Train error simulators with diversity and error-matching objectives, not only code correctness; avoid deploying synthetic learner profiles for high-stakes grouping.
- **Researchers.** Compare simulated error distributions with real submissions and validate error labels with humans before using them to study learning.
- **Assessment designers.** Combine simulated error patterns with real student data when designing distractors and diagnostic tasks.

## Limitations

- Evaluation covers two university datasets in Java and Python; transfer to other languages, levels, and course structures is unknown.
- Error annotations and evaluation use LLM-based pipelines with moderate human agreement.
- The model predicts only first submissions and does not capture debugging sequences or knowledge growth.
- Simulated student profiles may underrepresent minority groups and create calibration or equity risks if used outside low-stakes design.

## Citation

Duan, Z., Fernandez, N., & Lan, A. (2026). [*KASER: Knowledge-Aligned Student Error Simulator for Open-Ended Coding Tasks*](https://aclanthology.org/2026.acl-long.1858/). In *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 39988–40006. Association for Computational Linguistics.
