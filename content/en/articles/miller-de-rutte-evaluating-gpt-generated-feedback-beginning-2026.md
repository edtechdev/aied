---
title: "Evaluating GPT-generated feedback for beginning-level Spanish writing: An exploratory study"
created: "2026-12-21T16:52:04-05:00"
updated: "2026-12-21T16:52:04-05:00"
published: "2026-03-02"
type: article
authors: ["Alyssia Miller De Rutté", "Maite Correa"]
venue: "ReCALL"
doi: "10.1017/s0958344026100469"
source_url: "https://doi.org/10.1017/s0958344026100469"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [mixed-methods-research]
discipline: [language learning]
level: [higher ed]
audience: [instructors, assessment designers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [scaffolding]
technology: [generative-ai, llm]
assessment: [ai-feedback-quality, automated-essay-scoring, rubrics]
ethics: [trust]
sources: ["raw/papers/miller-de-rutte-evaluating-gpt-generated-feedback-beginning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, assessment-validity, automated-essay-scoring, generative-ai, human-ai-collaboration, llm, mixed-methods-research, peer-assessment, rubrics, scaffolding, student-ai-interaction, teacher-role, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Miller De Rutté and Correa (2026) test whether a task-customized [[generative-ai|GPT]] model, Belinda, built on a base [[llm]], can score and critique beginning-level Spanish writing on a supplied [[rubrics|rubric]]. They built seven versions, compared its scores on in-class mural descriptions with two human raters, and coded the feedback for classroom usability. This exploratory [[mixed-methods-research|mixed-methods]] study connects [[automated-essay-scoring]] with research on [[ai-feedback-quality]], and asks whether [[human-ai-collaboration]] remains necessary when generative tools enter writing instruction. Alignment with human raters was moderate, and even identical versions of the model diverged across days; feedback was often vague, incomplete, or incorrect, and rarely offered the encouragement novice learners need, so the authors argue such output needs [[scaffolding]] before it reaches students. The qualification is consequential: the study used an older ChatGPT base model, a small dataset, and no student learning outcome, so it documents the limits of one custom model under conditions that raise [[trust]] concerns. The authors conclude that Belinda is not a viable standalone substitute for human scoring or feedback at this proficiency level.

## Key Findings
1. Belinda's scores correlated only moderately with the average of the two human raters, and no version matched the agreement the humans reached with each other.
2. Identical versions of the model, run on different days with the same instructions and knowledge, produced different scores and different feedback.
3. Every version graded more harshly than the human raters and none awarded the top rubric score that the humans did.
4. Corrective feedback concentrated on the first problematic sentence, while later sentences received generic advice to review verb forms or agreement.
5. Feedback was frequently incomplete, overlooking spelling, number agreement, and word choice errors while naming others.
6. The model produced false negatives, flagging correct sentences and correct agreement as errors and giving unfounded advice.
7. The authors judged the output unsuitable for students and dropped their plan to study how students would revise with it.

## What the reliability analyses showed

The two human raters independently scored the same 25 writings, then held a calibration session. Their uncalibrated agreement was already strong, r(23) = .739, p < .001, and calibration raised it to r(23) = .96, p < .001. Belinda's versions correlated with the human average between r = .457 (p = .022) and r = .615 (p = .001), below the .79 the authors had set as their benchmark, and one version did not reach significance (p = .081). The clearest warning came from the replications. Belinda 1.5, 1.6, and 1.7 shared identical instructions and knowledge files but were run on different days, and their pairwise correlations were .739, .842, and .729, far short of the near-perfect agreement (r ≈ 1) identical models should produce. Mean scores drifted across those versions, from 2.96 to 3.08 to 3.12. They stopped at Version 1.7, attributing the instability to how ChatGPT processed the task. For an [[assessment-validity|assessment]] premised on consistency, the tool does not reproduce itself.

## Why beginning-level writers are a hard case

The design follows from a gap the authors identify: prior ChatGPT feedback research has concentrated on intermediate and advanced [[language-learning|English]] learners writing essays, and on higher-order concerns such as organization and argument. Their participants were 32 students in first- and second-semester Spanish courses at a large public [[higher-ed|university]], writing a 10-sentence mural description in 25 minutes. At this level, errors cluster in lower-order concerns: spelling, agreement, verb forms, and basic sentence construction. The authors reason that a predictive model reads such nonstandard text as noise, which would explain generic and inaccurate comments. The average human rating was 3.12, Belinda 1.0 averaged 2.24, and every version graded below the humans on a rubric that explicitly allowed minor errors at this stage. No version awarded a 5, the score human raters did give. The harshness suggests rigid precision where human raters accommodated beginners.

## Feedback quality and the ethics of classroom use

Qualitative coding of Belinda 1.7's comments produced four categories: appropriate feedback, false negatives, incomplete feedback, and a combination of the last two. In the examples, the model corrected an error in the first sentence and then advised the student to review verb forms and agreement, or told a student to check noun-adjective agreement using a sentence that was correct. The authors had first planned to compare student perceptions of instructor and ChatGPT feedback. After reading the raw output, they judged it ethically inappropriate to hand to students, since novice writers lack the metalinguistic resources to question it, and they pivoted once custom GPTs became available in November 2023. That sequence matters for [[teacher-role]] and [[student-ai-interaction]]: text that looks like feedback to an expert reads as authoritative correction to a beginner. The authors recommend framing AI comments as diagnostic and filtering them like [[peer-assessment|peer feedback]], with instructor judgment rather than substitution.

## What this means for practice
- **Instructors.** Treat AI-generated comments as a first pass to be screened, not a grade to release.
- **Assessment designers.** Check agreement against a human-calibrated criterion and test same-model stability across days before automating a rubric.
- **Faculty developers.** Set expectations that custom GPTs require large datasets, monitoring, and technical expertise most instructors lack.
- **Researchers.** Report model version, access dates, and replication runs; drift between identical versions is a reliability finding, not noise.

## Limitations
- The training data were small, with 32 students at one institution and 25 writings rated, well below what automated scoring research recommends.
- Only ChatGPT 3.5 was tested, and the authors note newer versions may differ; the work dates to a model accessed in November 2023.
- The study reports no learning outcome: without a pre- and post-test design, effects on student writing could not be assessed, and ethical concerns stopped that arm.
- Feedback categories were described but not formally quantified, so the frequency of each problem type is unknown.
- Reliability estimates rest on 25 writings rated by two humans, limiting precision and generalization to other tasks, levels, and languages.

## Citation

Miller De Rutté, A., & Correa, M. (2026). [Evaluating GPT-generated feedback for beginning-level Spanish writing: An exploratory study](https://doi.org/10.1017/s0958344026100469). ReCALL, 38(2), 274-290.
