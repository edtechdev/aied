---
title: "Transformation of Programming Education Methodology in the Context of Artificial Intelligence: A Literature Review, Conceptual Model, Kazakh-Language Pilot Study and Morphology-Aware Answer Selection"
created: "2026-12-09T09:06:54-05:00"
updated: "2026-12-09T10:05:23-05:00"
type: article
authors: ["Tukeyev, U.", "Rysbek, B.", "Мансурова, М."]
published: "2026-12-08"
venue: "Education Sciences, 16(12), 2107"
source_url: "https://doi.org/10.3390/educsci16122107"
doi: "10.3390/educsci16122107"
pedagogy: [scaffolding, problem-solving]
foundations: [critical-thinking]
technology: [generative-ai, llm, educational-nlp]
assessment: [summative-assessment, assessment]
methods: [quantitative-research]
discipline: [cs education, vocational education]
level: [secondary]
audience: [instructors, curriculum designers, researchers]
research_method: [quasi-experiment]
page_kind: [design case]
sources: ['raw/papers/kazakh-programming-education-genai-2026.md']
confidence: low
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Tukeyev, Rysbek, and Mansurova (2026) combine a [[meta-analysis-systematic-review|literature review]], a conceptual model for AI-supported [[cs-education|programming]] instruction, a small Kazakh-language pilot, and a technical experiment on answer selection. The model keeps three steps in order: the student reasons independently first, then verifies AI-supported responses critically, then applies the result unaided to a new task. In a Kazakh-language college pilot with 22 matched students, scores were 2.50 points higher, on a 100-point scale, in the AI-supported period than in the traditional period, and 14 of 22 students improved. The authors are unusually explicit that the design cannot attribute the gain to the method, because the periods covered different modules and the AI-supported period came later in the year. The paper is best read as a worked example of designing [[scaffolding]] around [[generative-ai]] rather than as evidence that the design raises achievement.

## Key Findings

1. **Scores rose in the AI-supported period, by a small margin.** The paired mean difference was 2.50 points on a 100-point scale (84.73 to 87.23), with 14 students improving, 6 unchanged, and 2 declining.
2. **Most students improved rather than a few outliers.** The exact sign test on 14 positive and 2 negative changes was significant, and the paired difference survived both a t-test and a Wilcoxon signed-rank test.
3. **The effect size depends on how it is standardized.** The paired standardized difference was 0.70 against the spread of individual changes, but about 0.33 when standardized by between-student score dispersion, and the authors state that quoting 0.70 alone would overstate the practical magnitude.
4. **No causal attribution is possible from this design.** The two periods ran different course modules, the AI-supported period came later in the academic year, and there was no concurrent control group, so maturation and accumulated experience cannot be separated from the method.
5. **The design keeps AI support bounded by independence.** Instruction required an unaided first attempt and a new independent task after assistance, with support adjusted to the student's level and gradually reduced, which is the paper's main pedagogical contribution.
6. **The answer-selection component barely worked.** Exact match at rank one was below one percent on 572 held-out test instances, and morphology-aware preprocessing moved token overlap from 0.357553 to 0.369002 after fine-tuning, a small gain that the authors call exploratory.
7. **Scores clustered near the top of the scale.** Nine of 22 students scored 90 or higher in the traditional period and 13 of 22 in the AI-supported period, so compressed headroom cannot be excluded as a contributor.

## A model that puts independence before assistance

The conceptual model is the part with [[transfer-of-learning|transfer]] value. Its sequence, independent attempt, critical verification of AI output, then independent application to a new task, is a direct answer to the concern that [[generative-ai]] in programming courses replaces the struggle that produces skill. Each stage carries a role shift the review documents: the learning goal moves from writing code to understanding and evaluating it, the lesson from reproducing examples to a staged process, the student from task performer to critical evaluator, and the teacher from information provider to organizer of verification. The authors also argue assessment should record the learning process as well as the final program, and that AI support should be adjusted to the student's level and reduced over time, which places the design in the [[scaffolding]] tradition rather than treating AI as an always-available oracle.

## The pilot, read honestly

The pilot took place in a technical and [[vocational-education|vocational]] college because its programming modules had 108 scheduled hours and a formal, document-verified assessment system, conditions a general school could not easily reproduce. The authors report the descriptive difference on period-specific samples (84.52 versus 87.22) separately from the paired difference (2.50 points) and warn that the two should not be confused. Their own limitation section is unusually complete for a paper of this kind: different modules, a later period including a holiday interruption, no blinded re-grading, grades from non-identical assessments, unsupervised AI use not logged, and no measurement of performance at each stage of the model, so the difference cannot be attributed to the method as a whole or to any single step. Scores also sat high in both periods, which leaves compression at the ceiling as an alternative explanation for the smaller gain among the highest scorers.

## What the morphology experiment adds

The second study component asks a narrower technical question: does Kazakh-specific morphological preprocessing improve an LLM's ability to select the right answer to a programming question. The controlled four-condition design across two model backbones found small effects, token overlap improving from 0.357553 to 0.369002 after [[llm-training-and-fine-tuning|fine-tuning]] with morphology-aware segmentation, and exact-match accuracy at rank one under one percent in every condition. That is a useful negative result for anyone building Kazakh-language educational tools: preprocessing helps a little on graded similarity metrics, but the retrieval or selection task itself remains unsolved at this scale, and the authors present the finding as exploratory rather than as a working component.

## What this means for practice

- **Instructors.** Keep an unaided attempt and a later independent transfer task around any AI-assisted programming work, so the tool supports verification rather than replacing the reasoning.
- **Curriculum designers.** Plan for the teacher's role to shift toward organizing verification, and assess the process, such as attempts, revisions, and explanations, alongside the final program.
- **Researchers.** Report paired and between-student effect sizes with their denominators, as these authors do, since the same data can yield 0.70 or 0.33 depending on the standardizer.
- **Administrators.** Do not treat a pre-post gain in one cohort as evidence a method works; this pilot's own authors say a matched-module design with a control group is required.

## Limitations

- A single group of 22 matched students in one Kazakh-language technical and vocational college, with 23 students in the first period, so the sample is small and specific.
- The two periods covered different course modules and the AI-supported period came later in the academic year, so maturation, accumulated learning, and a holiday interruption are confounded with the method.
- There was no concurrent control group and no blinded re-grading; final grades came from different assessments without identical component weights.
- Performance at each stage of the model was not measured, so the gain cannot be attributed to the model as a whole or to any step within it.
- Scores were concentrated at the upper end of the scale, so ceiling compression cannot be excluded, and the answer-selection experiment reached exact-match accuracy below one percent at rank one, so that component is not yet usable.
- The college setting differs from the general school context the paper proposes to adapt the model to, and the authors say further testing is required before that transfer.

## Citation

Tukeyev, U., Rysbek, B., & Mansurova, M. (2026). [Transformation of Programming Education Methodology in the Context of Artificial Intelligence: A Literature Review, Conceptual Model, Kazakh-Language Pilot Study and Morphology-Aware Answer Selection](https://doi.org/10.3390/educsci16122107). Education Sciences, 16(12), 2107.
