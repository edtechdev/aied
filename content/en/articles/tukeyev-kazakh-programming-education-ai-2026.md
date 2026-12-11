---
title: "Transformation of Programming Education Methodology in the Context of Artificial Intelligence: A Literature Review, Conceptual Model, Kazakh-Language Pilot Study and Morphology-Aware Answer Selection"
created: "2026-12-11T09:13:00-05:00"
updated: "2026-12-11T09:13:00-05:00"
type: article
authors: ["Tukeyev, U.", "Rysbek, B.", "Mansurova, M."]
published: "2026-12-08"
venue: "Education Sciences, 16(12), 2107"
source_url: "https://doi.org/10.3390/educsci16122107"
doi: "10.3390/educsci16122107"
foundations: [ai-literacy, critical-thinking]
pedagogy: [scaffolding, transfer-of-learning]
technology: [generative-ai, llm]
assessment: [assessment]
methods: [quantitative-research]
discipline: [vocational education, cs education]
audience: [instructors, curriculum designers, administrators, researchers]
research_method: [quasi-experiment]
page_kind: [implementation]
sources: ['raw/papers/tukeyev-kazakh-programming-education-ai-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Tukeyev, Rysbek, and Mansurova (2026) propose a staged model for AI-supported [[cs-education|programming instruction]] and pilot it in a Kazakh-language college course. The sequence is deliberate: students attempt the problem unaided, then verify AI-generated code critically, then apply the concept independently to a new task, so that generated code supports rather than replaces initial reasoning. In 22 matched students, officially recorded final scores averaged 84.73 in the traditional period and 87.23 in the AI-supported period, a 2.50-point gain that a paired test found statistically significant. The authors are unusually direct that the design cannot attribute that gain to the method: the two periods covered different modules, the AI period came later in the academic year, and no concurrent control group existed. A separate experiment on morphological analysis for Kazakh-language answer selection improved representation-similarity metrics but not answer quality consistently.

## Key Findings

1. **The protocol forces unaided reasoning before assistance.** Students first solve the task independently, then critically verify an [[llm|LLM]]'s version, then apply the idea to a new problem, a staged design meant to prevent [[cognitive-offloading|offloading]] the first step.
2. **Official scores rose by 2.50 points.** Recorded final scores averaged 84.73 in the traditional period and 87.23 in the AI-supported period, a gain whose confidence interval excluded zero.
3. **Most students improved.** 14 of 22 students gained, 6 were unchanged, and 2 declined, and a paired rank test agreed with the mean comparison.
4. **The effect size depends on its denominator.** Standardizing the 2.50-point gain by the spread of paired changes yields a large effect size, while standardizing it by the average spread of scores yields a small-to-moderate one, a difference the authors flag.
5. **The comparison is confounded by design.** The traditional period ran 13 October to 1 November 2025 and the AI-supported period 16 March to 11 April 2026, on different modules, with the same instructor grading both and no blinding.
6. **The technical component did not deliver consistent answer-quality gains.** Morphology-aware post-processing and segmentation changed question-representation similarity most reliably, while TokenF1 improvements were small and based on unadjusted tests.
7. **The technical system was never used in the classroom pilot.** FEMSeg_kaz, MAPP, Qwen2.5, and KazLLM were evaluated separately, so the classroom result tests the pedagogical sequence, not the tooling.

## What the protocol asks students to do

The pedagogic proposal is a response to a specific failure mode: when [[generative-ai|generative AI]] can write a working program, a student who starts with the generator never forms an initial model of the problem. The authors' staged sequence withholds assistance at the first step, requires [[critical-thinking|critical verification]] at the second, and tests [[transfer-of-learning|transfer]] at the third. That structure parallels the fading and [[scaffolding|scaffold-withdrawal]] logic used elsewhere in AI-assisted learning, and it makes [[assessment|assessment]] a design problem: the final grade has to reflect the unaided and transferred attempts, not the assisted middle. The paper's conceptual model is drawn from a [[meta-analysis-systematic-review|literature review]] that documents shifts in learning goals, lesson structure, the student's role, the teacher's role, task types, and assessment, so the sequence is presented as a synthesis of existing practice rather than a novel technique.

## What the pilot can and cannot show

The pilot ran in a technical and vocational college in Almaty with one group of 22 students, 108 scheduled hours per period, using the college's own final grades. Scores improved for most students, and three tests agree on that direction, but the design cannot isolate the method. The later period may carry maturation and accumulated course experience, the two modules differed in content and assessment weighting, the second period lost about a week to public holidays, and the gains sit at the top of a 100-point scale where compression is likely. The authors also report a weak negative relation between baseline score and gain, consistent with ceiling effects. The paired t-test gave t(21) = 3.27, p = 0.0036, 95% CI [0.91, 4.09], and a Wilcoxon signed-rank test gave W = 15.0, p = 0.0059, so the direction of the change is not in doubt. Read plainly, the pilot shows the protocol can be run inside a real course with real grades, which is what a feasibility study should show; it does not show that the protocol caused the learning.

## Why the language-processing work is a separate claim

The second half of the paper addresses a capability the staged model would need in Kazakh-language classrooms: selecting a programming-related answer from a model's output when the language is morphologically rich. The component experiment compares raw and morphology-aware representations with segmentation and post-processing across two model backbones, and the honest reading is that technical metrics moved in some configurations while answer-quality metrics did not improve consistently. Most statistically significant changes concerned similarity between the question and its representation, which is not correctness, and the few TokenF1 gains were small and untested against multiplicity. The authors state that this component was not deployed in the pilot and does not validate learning or school-level implementation, which keeps the paper's two contributions from inflating each other.

## What this means for practice

- **Programming instructors.** Put the unaided attempt before the AI step and add an independent transfer task afterwards; the sequence, not the chatbot, is the transferable part of this design.
- **Curriculum designers.** Build the verification stage into the assessed work, because a final grade drawn only from the assisted stage measures the tool rather than the student.
- **Administrators.** Treat the 2.50-point gain as feasibility evidence, not effect evidence, and fund a parallel-group comparison before scaling the protocol across a program.
- **Developers.** For morphologically rich languages, do not use question-representation similarity as a proxy for answer correctness; the two diverged in this experiment.

## Limitations

- The two periods covered different course modules with no common standardized examination, so equivalent difficulty cannot be demonstrated.
- The AI-supported period came later in the academic year, allowing maturation, accumulated experience, and pacing differences to explain part of the gain.
- The second period's calendar span included an approximately one-week public-holiday interruption despite the same 108 scheduled hours.
- There was no concurrent control group, the same instructor graded both periods, and grading was not independent or blinded.
- The sample is 22 matched students in one vocational college, with scores concentrated in the upper range of the 100-point scale.
- The technical experiment was not deployed in the pilot and its answer-quality metrics did not improve consistently.

## Citation

Tukeyev, U., Rysbek, B., & Mansurova, M. (2026). [Transformation of Programming Education Methodology in the Context of Artificial Intelligence: A Literature Review, Conceptual Model, Kazakh-Language Pilot Study and Morphology-Aware Answer Selection](https://doi.org/10.3390/educsci16122107). Education Sciences, 16(12), 2107.
