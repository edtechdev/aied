---
title: "Artificial intelligence-powered evaluation model for English translation education in university: combining quantitative and qualitative methods"
created: "2026-12-21T13:33:52-05:00"
updated: "2026-12-21T13:33:52-05:00"
published: "2026-04-03"
type: article
authors: ["Xunlian Quan", "Yinan Sun"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-46314-2"
source_url: "https://doi.org/10.1038/s41598-026-46314-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [mixed-methods-research]
discipline: [english education, language learning]
level: [higher ed, undergraduate, graduate]
audience: [instructors, assessment designers, faculty developers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [student-engagement]
technology: [generative-ai]
assessment: [automated-assessment, ai-feedback-quality]
ethics: [trust]
sources: ["raw/papers/quan-powered-evaluation-english-translation-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, assessment-validity, automated-assessment, creativity, generative-ai, human-ai-collaboration, mixed-methods-research, rubrics, student-engagement, teacher-role, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Quan and Sun (2026) test a hybrid evaluation model for [[higher-ed|university]] [[language-learning|English]] translation courses that pairs [[generative-ai]] scoring with teacher judgment, using a convergent [[mixed-methods-research]] design across a survey of 796 English majors and focus group discussions. Students' translations were graded and commented on by a large language model through a structured prompt, a form of [[automated-assessment]], and students reported acceptance, [[trust]] and perceived learning effects on a questionnaire. The authors report that students accepted AI scoring for grammar, vocabulary and fluency, and that prior acceptance of the technology predicted trust most strongly, with perceived [[ai-feedback-quality]] also positive. [[student-engagement]] and feedback frequency also mattered, while advanced students were the least convinced. Across groups, participants rejected replacement and converged on [[human-ai-collaboration]]: machines for fast, consistent correction of basic errors, teachers for cultural nuance, creative judgment and emotional support. The main qualification is scope: one Chinese normal university, a heavily female sample, and a single grading pass per translation limit how far the trust estimates generalize.

## Key Findings
1. Students trusted AI scoring most for grammar, vocabulary and fluency, where they judged its feedback consistent and objective.
2. Prior acceptance of AI carried the largest coefficient in the trust model, with translation experience and feedback quality following.
3. Engagement and feedback frequency showed smaller positive associations with trust.
4. Advanced students trusted the system less as translation tasks demanded more cultural and creative judgment.
5. Focus groups across all ten groups favored a hybrid arrangement in which AI handles routine correction and teachers handle nuance.
6. A combined AI and teacher score matched expert consensus more closely than AI scoring or a single teacher alone.
7. In the longitudinal component, grammar and vocabulary errors fell faster than sentence structure and cultural errors.

## How the evaluation model was built

The AI side was a structured prompt sent to GPT-4 through the official API between February and March 2023, temperature 0.1, with one call per submission and no repeated runs or averaging. The prompt set a rubric of accuracy at 40%, fluency at 30% and style at 30%, and required JSON output with a holistic score, an error analysis and short constructive feedback.

The student side was a questionnaire with three constructs (acceptance, trust and perceived learning effects) of four five-point items each. Of 832 eligible students, 796 provided usable responses, an effective rate of 92.99%, and 6.4% were male against 93.6% female. Confirmatory factor analysis supported the three-factor structure (CFI = 0.94, TLI = 0.93, RMSEA = 0.056, SRMR = 0.049), with loadings from 0.74 to 0.86. Ten focus groups with 72 students supplied the qualitative strand, coded thematically by two researchers with a Cohen's Kappa = 0.85.

## What predicts trust, and why senior students doubt

Trust, not acceptance, was the dependent variable, and the model was significant (F (11, 784) = 25.6, p < 0.001) while explaining 25% of the variance (Adjusted R2 = 0.25). The largest coefficient belonged to student acceptance of AI (β = 0.32, p<0.001), followed by translation experience (β = 0.28, p<0.001) and AI feedback quality (β = 0.25, p<0.001); engagement (β = 0.20, p=0.001) and feedback frequency (β = 0.13, p=0.002) contributed less. Grade level was the one negative term (β = −0.15, p=0.032), which the qualitative data explain: senior students face harder tasks, hold stricter standards and read the model's cultural blind spots as failures. Written Translation course students showed higher trust (β = 0.18, p=0.015); gender was not significant (p=0.084).

The split matters for [[assessment-validity]]: acceptance asks whether AI evaluation is welcome, trust asks whether a score reflects real ability, and a score students doubt cannot guide revision.

## Where machine judgment runs out

Across every focus group, trust stopped at the boundary of [[creativity]] and culture. Students called feedback on metaphor, poetry and culture-specific expressions mechanical; an automated scorer can penalize a creative rendering for deviating from a literal one. Error analysis adapted from the Multidimensional Quality Metrics framework (Cohen's Kappa = 0.88 on a 20% subset) matches that pattern: grammar and vocabulary errors declined over 12 months while sentence structure and cultural errors barely moved.

Against a gold standard built from three senior translation professors, standalone AI scoring produced the lowest accuracy and the combined method the highest at every time point. A within-subjects comparison reported grammar errors falling from 100 to 40, cultural errors from 60 to 25 and spelling errors from 50 to 15 after AI feedback. The simulations and repeated-measures analyses add little to that story.

## What this means for practice

- **Instructors.** Let AI scoring carry grammar, vocabulary and fluency, and spend feedback time on cultural adaptation and creative choices, where students already doubt the machine's judgment.
- **Assessment designers.** Route final grades through a combined AI plus teacher score, which tracked expert consensus best, and check that [[rubrics]] do not reward literal renderings.
- **Faculty developers.** Train staff in prompt design, rubric construction and feedback interpretation so AI comments extend the [[teacher-role]], and discuss the model's limits openly with students.
- **Institutions.** Fund the infrastructure, guidance and professional development the authors call for, and treat AI evaluation as one assessment component.

## Limitations

- The sample comes from one normal university in China, and the authors call for multi-institutional, cross-cultural replication.
- The gender imbalance is severe (6.4% male), and gender was not significant in the model (p=0.084), so gender claims rest on focus group comments.
- Each translation was graded in one API call at fixed temperature, with no repeated runs or averaging, so score stability across calls is untested.
- Trust and perceived learning were self-reported on a self-developed questionnaire, with no independent achievement measure beyond error counts.
- The paper reports no attrition in the longitudinal component yet later acknowledges sample attrition over 12 months, leaving those results hard to audit.

## Citation

Quan, X., & Sun, Y. (2026). [Artificial intelligence-powered evaluation model for English translation education in university: combining quantitative and qualitative methods](https://doi.org/10.1038/s41598-026-46314-2). Scientific Reports, 16(1), 15896.
