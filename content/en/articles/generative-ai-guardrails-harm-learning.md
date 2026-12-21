---
title: "Generative AI without guardrails can harm learning: Evidence from high school mathematics"
doi: "10.1073/pnas.2422633122"
created: "2026-07-19T04:33:04-04:00"
updated: "2026-12-21T01:39:46-05:00"
type: article
foundations: [cognitive-offloading]
pedagogy: [scaffolding, prerequisite-skills]
technology: [generative-ai, intelligent-tutoring, learning-analytics]
assessment: [learning-gains]
discipline: [stem education]
audience: [learners]
level: [k 12, secondary]
sources: ['raw/papers/pnas-2025-guardrails-harm-learning.md']
confidence: high
page_kind: [evaluation]
methods: [rct]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
---

> **Synthesis:** Bastani et al. (2025) tested two versions of a [[generative-ai|generative AI]] tutor with nearly a thousand high school mathematics students in Turkey. The researchers randomly assigned classes to standard materials, a general GPT-4 chat interface or a tutor with teacher-designed [[guardrails|guardrails]]. Both tools improved assisted practice scores. On a later exam without AI, students who used the general tool did worse than the comparison group. The hint-based tutor largely avoided that drop.

## Key Findings

- Both versions of the [[intelligent-tutoring|AI tutor]] raised scores while students could consult them during practice.
- On the unassisted [[summative-assessment|exam]], students assigned to GPT Base scored lower than classmates who had used standard materials.
- The group with [[teacher-role|teacher]]-designed hints showed no clear exam advantage or disadvantage compared with the group using standard materials.
- Students who used GPT Base often asked for the answer. The researchers found little evidence that errors in the tool's responses explained the later drop in scores.
- Students' own estimates of how much they learned missed the exam differences.

## Comparing practice and exam scores

### Performance vs. Learning Tradeoff (intention-to-treat)
Relative to control (practice mean 0.284; exam mean 0.321, normalized grades):

| Arm | Assisted practice (perf) | Unassisted exam (learning) |
| --- | --- | --- |
| **GPT Base** | **+48%** (β = 0.137\*\*) | **−17%** (β = −0.054\*) |
| **GPT Tutor** | **+127%** (β = 0.361\*\*) | ≈ 0 (β = −0.004, n.s.) |

- GPT Base significantly **improves** practice performance but **significantly worsens** later unassisted exam performance — students who never had AI access actually outperformed them.
- GPT Tutor's guardrails **largely eliminate the [[ai-misuse-learning-harm|learning harm]]** (point estimate near zero), though they do not produce a positive learning effect either.

### Mechanism: Students Use GPT Base as a Crutch
Two candidate explanations for the harm were tested — (1) GPT Base's errors mislead students, and (2) students offload thinking by copying answers. The evidence strongly favors the second:
- **Error analysis:** When GPT Base's logical-error rate on a practice problem is higher, it hurts *practice* performance but shows **no spillover** to the corresponding unassisted exam problem — so students aren't being systematically misled into exam errors.
- **[[student-engagement|Engagement]] analysis:** Students in the GPT Base arm send far fewer messages and overwhelmingly just "ask for the answer" or restate the question (superficial conversations dominate). In the GPT Tutor arm, a growing share of conversations are *substantive* (asking for help, attempting answers independently), and this improves within the very first session.
- GPT Base answered correctly only **51% of the time** on the 57 practice problems (42% logical errors, 8% arithmetic errors) — yet students still copy its outputs.

### Students Don't Perceive the Harm
Students in the GPT Base arm performed *worse* on the exam but did **not** report learning or performing less; GPT Tutor users *perceived* they performed better than control even though exam scores were statistically indistinguishable. This perceived-vs-actual-learning mismatch parallels the "feeling of learning" literature and means self-report is an unreliable gauge of AI's learning impact.

### Secondary Results
- **Skill-gap narrowing is temporary:** Both AI arms reduced grade dispersion (HHI) during practice (biggest help to weakest students), but the effect **does not persist** on the unassisted exam.
- **Limited heterogeneity:** Little evidence of [[differential-effects-across-learner-groups|differential effects]] by student ability, resources, or effort on exam performance.
- **Robustness:** Intention-to-treat (including noncompliers), alternative specifications, and absenteeism checks all confirm the pattern.

## Design Lesson: What the Guardrails Did
GPT Tutor differed from GPT Base in two ways: (1) the prompt instructed it to **give hints, not answers**, and (2) it was seeded with **teacher-authored problem-specific information** (correct solution, common mistakes, feedback guidance) — making its hints accurate and checkable. This labor-intensive [[prompt-engineering|prompt design]] is what neutralized the crutch effect. The authors note GPT Tutor remains *passive* (it doesn't proactively probe [[misconceptions|misconceptions]]) and call for combining [[pedagogy|pedagogical]] software tutors with generative AI, plus "[[human-ai-collaboration|co-pilot]]" models that assist human tutors rather than replace them.

## What this means for practice

- **Learners.** Ask for a hint that lets you decide what to try next. A complete solution makes [[cognitive-offloading|handing off the reasoning]] easy, even when you want to learn.
- **Learners.** Do not read your sense of learning as evidence of it: GPT Base users scored worse on the exam yet did not report learning less, and GPT Tutor users believed they outperformed the control arm when exam scores were statistically indistinguishable.
- **Learners.** Compare AI suggestions against a worked solution from your instructor. The tutor in this experiment had access to teacher-prepared solutions and examples of common mistakes.
- **Learners.** If a step is a [[prerequisite-skills|prerequisite for the next lesson]], try it on a new problem without a hint. Both tools raised practice scores, but those gains did not carry over to the exam.

## Limitations

- One topic, one site, one snapshot: the field experiment ran on mathematics in a single high school in Turkey across Fall 2023-2024, in the early GPT-4 era, so replication with newer models and other contexts is required.
- Outcomes are short-term only: the unassisted closed-book exam came after each 90-minute session, and the authors note that writing and other subjects lack the objective grading used here.
- Study arms were assigned at the classroom level rather than individually, so treatment is clustered by class even though intention-to-treat, alternative specifications and absenteeism checks support the pattern.
- Perceptions of learning were miscalibrated against measured exam performance in both AI arms, so [[self-report-measures|self-reported]] learning or performance cannot serve as a gauge of the intervention's effect.

## Citation

Bastani, H., Bastani, O., Sungu, A., Ge, H., Kurucu, Ö., & Mushi, R. (2025). [*Generative AI without guardrails can harm learning: Evidence from high school mathematics*](https://doi.org/10.1073/pnas.2422633122). *Proceedings of the National Academy of Sciences*, 122(26).
