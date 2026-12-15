---
title: "Transformation of Programming Education Methodology in the Context of Artificial Intelligence: A Literature Review, Conceptual Model, Kazakh-Language Pilot Study and Morphology-Aware Answer Selection"
created: "2026-12-09T09:06:54-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Tukeyev, U.", "Rysbek, B.", "Mansurova, M."]
published: "2026-12-08"
venue: "Education Sciences, 16(12), 2107"
source_url: "https://doi.org/10.3390/educsci16122107"
doi: "10.3390/educsci16122107"
pedagogy: [scaffolding, transfer-of-learning]
foundations: [critical-thinking]
technology: [generative-ai, llm, educational-nlp]
assessment: [summative-assessment, assessment]
methods: [quantitative-research]
discipline: [cs education, vocational education]
level: [higher ed]
audience: [instructors, curriculum designers, administrators, researchers]
research_method: [quasi-experiment]
page_kind: [design case]
sources: ['raw/papers/kazakh-programming-education-genai-2026.md', 'raw/papers/tukeyev-kazakh-programming-education-ai-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Tukeyev, Rysbek, and Mansurova (2026) combine a [[meta-analysis-systematic-review|literature review]], a conceptual model for AI-supported [[cs-education|programming instruction]], a small Kazakh-language pilot, and a technical experiment on answer selection. The model keeps three steps in order: the student reasons independently first, then verifies AI-supported responses critically, then applies the result unaided to a new task. In a Kazakh-language [[vocational-education|vocational college]] pilot with 22 matched students, recorded scores averaged 84.73 in the traditional period and 87.23 in the AI-supported period, a 2.50-point gain that both a paired t-test and a Wilcoxon signed-rank test put beyond chance, with a confidence interval that excluded zero. The authors are unusually explicit that the design cannot attribute the gain to the method, because the periods covered different modules and the AI-supported period came later in the year. The paper is best read as a worked example of designing [[scaffolding]] around [[generative-ai]] rather than as evidence that the design raises [[learning-gains|achievement]].

## Key Findings

1. **The protocol withholds assistance until after an unaided attempt.** Students solve the task independently, then critically verify an [[llm|LLM]]'s version, then apply the idea to a new problem, a staged design meant to prevent [[cognitive-offloading|offloading]] the first step.
2. **Recorded scores rose by 2.50 points.** The paired mean difference was 2.50 points on a 100-point scale (84.73 to 87.23), and its confidence interval excluded zero.
3. **Most students improved rather than a few outliers.** Fourteen of 22 students gained, six were unchanged, and two declined; an exact sign test agreed with the paired tests.
4. **The effect size depends on how it is standardized.** The paired standardized difference was 0.70 against the spread of individual changes, but about 0.33 when standardized by between-student score dispersion, and the authors state that quoting 0.70 alone would overstate the practical magnitude.
5. **No causal attribution is possible from this design.** The two periods ran different course modules, the AI-supported period came later in the academic year, and there was no concurrent control group, so maturation and accumulated experience cannot be separated from the method.
6. **The technical component never reached the classroom and never worked well.** Exact match at rank one was below one percent on 572 held-out test instances; morphology-aware preprocessing moved token overlap from 0.357553 to 0.369002 after fine-tuning, a small gain the authors call exploratory. The answer-selection system was evaluated separately and was not deployed in the pilot.
7. **Scores clustered near the top of the scale.** Nine of 22 students scored 90 or higher in the traditional period and 13 of 22 in the AI-supported period, so compressed headroom cannot be excluded as a contributor.

## A model that puts independence before assistance

The conceptual model is the part with [[transfer-of-learning|transfer]] value. Its sequence, independent attempt, critical verification of AI output, then independent application to a new task, is a direct answer to the concern that [[generative-ai]] in programming courses replaces the struggle that produces skill. Each stage carries a role shift the review documents: the learning goal moves from writing code to understanding and evaluating it, the lesson from reproducing examples to a staged process, the student from task performer to critical evaluator, and the teacher from information provider to organizer of [[critical-thinking|critical verification]]. The authors also argue that [[assessment]] should record the learning process as well as the final program, and that AI support should be adjusted to the student's level and reduced over time, which places the design in the [[scaffolding]] tradition rather than treating AI as an always-available oracle.

## The pilot, read honestly

The pilot took place in a technical and vocational [[higher-ed|college]] in Almaty because its programming modules had 108 scheduled hours and a formal, document-verified assessment system, conditions a general school could not easily reproduce. The traditional period ran 13 October to 1 November 2025 and the AI-supported period 16 March to 11 April 2026, on different modules, with the same [[teacher-role|instructor]] grading both and no blinding. The authors report the descriptive difference on period-specific samples (84.52 versus 87.22) separately from the paired difference (2.50 points) and warn that the two should not be confused.

Their own [[limitations-in-aied-research|limitation]] section is unusually complete for a paper of this kind: different modules, a later period that lost about a week to public holidays, no blinded re-grading, grades from non-identical assessments, unsupervised AI use not logged, and no [[educational-measurement|measurement]] of performance at each stage of the model, so the difference cannot be attributed to the method as a whole or to any single step. Scores also sat high in both periods, and the authors report a weak negative relation between baseline score and gain, consistent with ceiling compression among the highest scorers. Read plainly, the pilot shows the protocol can be run inside a real course with real grades, which is what a feasibility study should show; it does not show that the protocol caused the learning.

## Why the language-processing work is a separate claim

The second half of the paper asks a narrower technical question: does Kazakh-specific morphological preprocessing improve an LLM's ability to select the right answer to a programming question. The controlled four-condition design compares raw and morphology-aware representations with segmentation and post-processing across two model backbones. Token overlap improved from 0.357553 to 0.369002 after [[llm-training-and-fine-tuning|fine-tuning]] with morphology-aware segmentation, and exact-match accuracy at rank one stayed under one percent in every condition.

Most statistically significant changes concerned similarity between the question and its representation, which is not correctness, and the few TokenF1 gains were small and untested against multiplicity. That is a useful negative result for anyone building Kazakh-language educational tools: [[educational-nlp|preprocessing]] helps a little on graded similarity metrics, but the selection task itself remains unsolved at this scale. The authors state that this component was not deployed in the pilot and does not validate learning or [[k-12|school-level]] implementation, which keeps the paper's two contributions from inflating each other.

## What this means for practice

- **Programming instructors.** Put the unaided attempt before the AI step and add an independent transfer task afterwards; the sequence, not the [[conversational-ai|chatbot]], is the transferable part of this design.
- **Curriculum designers.** Build the verification stage into the assessed work, because a final grade drawn only from the assisted stage measures the tool rather than the student.
- **Researchers.** Report paired and between-student effect sizes with their denominators, as these authors do, since the same data can yield 0.70 or 0.33 depending on the standardizer.
- **Administrators.** Treat the 2.50-point gain as feasibility evidence, not effect evidence, and fund a parallel-group comparison before scaling the protocol across a program.

## Limitations

- A single group of 22 matched students in one Kazakh-language technical and vocational college, with 23 students in the first period and scores concentrated at the upper end of the scale, so the sample is small, specific, and vulnerable to ceiling compression.
- The two periods covered different course modules with no common standardized [[summative-assessment|examination]], and the AI-supported period came later in the academic year, so maturation, accumulated experience, and a holiday interruption are confounded with the method.
- There was no concurrent control group, the same instructor graded both periods, and grading was not independent or blinded; final grades came from different assessments without identical component weights.
- Performance at each stage of the model was not measured, so the gain cannot be attributed to the model as a whole or to any step within it.
- The answer-selection experiment was not deployed in the pilot and reached exact-match accuracy below one percent at rank one, so that component is not yet usable.
- The college setting differs from the general school context the paper proposes to adapt the model to, and the authors say further testing is required before that transfer.

## Citation

Tukeyev, U., Rysbek, B., & Mansurova, M. (2026). [Transformation of Programming Education Methodology in the Context of Artificial Intelligence: A Literature Review, Conceptual Model, Kazakh-Language Pilot Study and Morphology-Aware Answer Selection](https://doi.org/10.3390/educsci16122107). Education Sciences, 16(12), 2107.
