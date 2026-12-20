---
title: "Artificial intelligence-supported flipped learning in information technology education: quasi-experimental evidence on programming performance, learning autonomy, reflective learning, and digital competence"
created: "2026-12-20T04:05:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-08-26"
type: article
authors: ["Bach, N. D.", "Le, H. T."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1907387"
source_url: "https://doi.org/10.3389/feduc.2026.1907387"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [information technology]
level: [higher ed]
audience: [instructors, researchers]
technology: [ai-technologies]
sources: ["raw/papers/bach-ai-flipped-learning-programming-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, active-learning, ai-literacy, cognitive-offloading, cs-education, feedback, generative-ai, higher-ed, information-technology, learning-gains, reflection, rubrics, scaffolding, self-regulated-learning, self-report-measures, teacher-role, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Bach and Le (2026) ask whether lecturer-guided, AI-supported flipped learning improves [[cs-education|programming]] outcomes and learning perceptions compared with a traditional flipped classroom. In a non-equivalent groups quasi-experiment, 120 third- and fourth-year [[information-technology]] [[undergraduate-education|undergraduates]] at a Vietnamese [[higher-ed|university]] took a Programming Techniques course in two intact classes: one used [[generative-ai]] tools across pre-class preparation, in-class practice, and post-class [[reflection|reflection]] under lecturer guidance, while the other followed the same flipped sequence without planned AI tasks. After 15 weeks, the AI-supported class scored higher on a [[rubrics|rubric]]-scored programming posttest and reported higher learning autonomy, reflective learning, and digital competence. Interviews with students and lecturers described AI as useful for preparation, debugging [[feedback|feedback]], and solution comparison while also raising over-reliance. The authors stress that intact classes and [[self-report-measures|self-report]] items referring to AI activities make these classroom-based group differences, not causal proof.

## Key Findings
1. **The AI-supported class scored higher on the programming posttest.** Both classes took the same rubric-scored assessment without AI access.
2. **The difference came from a gain in one class.** The classes did not differ significantly at pretest; only the AI-supported class improved, while the traditional class's mean was essentially unchanged.
3. **Learning autonomy showed the largest self-reported difference.** Reflective learning and digital competence were also higher in the AI-supported class.
4. **The self-reports were collected once, at the end, and described AI activities.** The authors read them as condition-linked perceptions, not as general competence or individual growth.
5. **Interviews placed AI in all three phases.** Students used it to summarize material and generate review questions before class, to get debugging and explanation help during practice, and to compare solutions and revise afterward.
6. **Lecturers described a shift in their work.** They said routine syntax questions took less time, leaving more for checking reasoning and discussion, and they required students to justify accepted AI suggestions.
7. **Learner satisfaction was not compared.** All four satisfaction items described the AI-supported experience, so satisfaction was reported descriptively only.

## The design: one flipped cycle, four tools, a lecturer layer

The study ran for 15 weeks at Dong A University in Vietnam, with third- and fourth-year Information Technology students in a Programming Techniques course during the first semester of 2025–2026. Both intact classes of 60 followed the same three-phase sequence — preparation before class, programming practice in class, review after — with the same content, objectives, duration and assessment. Class time for practice and discussion gave both groups the [[active-learning]] structure the authors call flipped learning; the comparison class used lecturer explanation, peer discussion and course materials rather than planned AI tasks.

The AI-supported class additionally used ChatGPT and Quizizz AI for summaries, concept clarification and formative self-assessment; GitHub Copilot only in lecturer-guided coding demonstrations, debugging discussion and comparison of suggestions; and Gemini and ChatGPT for post-class comparison and revision. Copilot was not to be used for pre-class tasks or final assignment solutions. Across the cycle, AI functioned as [[scaffolding]] for preparation, Feedback, comparison and revision rather than as an autonomous tutor, and the framework draws on [[self-regulated-learning]] and [[ai-literacy]]. The authors state that the unit of analysis is the instructional design, not any single tool.

## What the scores and self-reports showed

The classes started close: pretest means were 5.48 and 6.03 on the 10-point rubric, a gap the authors report as not statistically significant. After the intervention the AI-supported class averaged 7.68 against 5.98, a standardized difference of 0.93. The AI-supported class rose from 5.48 to 7.68; the traditional class moved from 6.03 to 5.98, a change the authors report as not significant. Observed gain scores averaged 2.20 points in the AI-supported class and −0.05 in the traditional one, a mean difference of 2.25 points and a standardized difference of 1.16; the gain comparison used Welch's test because variances were unequal. A planned ANCOVA was not interpreted because the regression-slopes assumption was violated. On the five-point questionnaire, the AI-supported class rated learning autonomy 3.97 against 3.15, reflective learning 3.90 against 3.28, and digital competence 3.82 against 3.27 — standardized differences of 0.97, 0.75 and 0.56. Learner satisfaction was 3.99 in the AI-supported class against 3.40, reported descriptively only. The [[learning-gains|learning gains]] on the test are the study's main performance evidence; the self-reports are secondary.

## What the interviews added

Fifteen students and six lecturers were interviewed for 35–45 minutes in Vietnamese, with structured notes and summarized responses rather than full transcripts; the authors used the interviews to contextualize the scores. Four themes emerged: active learning and personalized preparation, interaction and feedback, digital competence and reflective thinking, and challenges of reliability, integrity and dependence. Students reported that AI shortened waits for explanations; one used ChatGPT to summarize lecture videos and list unclear algorithms to raise in class, and another compared AI suggestions with their own code instead of copying. Lecturers said AI absorbed routine syntax questions and freed time for reasoning and discussion, but reported that some students accepted AI answers too readily and did not fully understand the process. The authors tie this to students' [[ai-literacy]], to Reflection and to [[academic-integrity]] requirements that students explain their code.

## What the authors do and do not claim

Bach and Le are explicit that higher posttest scores are not evidence of deeper learning: they list structured preparation, repeated practice, immediate feedback, lecturer-guided verification and reflective comparison as possible contributors, and call for delayed retention tests and transfer tasks. They also separate rubric-scored programming performance from self-reported digital competence, warning that higher digital competence should not be read as stronger programming competence, or the reverse. The design's answer to uncritical use is [[teacher-role|lecturer guidance]]: lecturers design the AI-supported tasks, monitor reasoning, and require students to explain and justify their code, which the authors treat as the organizing layer that keeps the reasoning with the student rather than inviting [[cognitive-offloading|offloading]].

## What this means for practice

- **Instructors.** Embed AI in tasks that require preparation, questioning, comparison, verification, and explanation, and make students justify any suggestion they accept; Copilot can be restricted to demonstrations and solution comparison rather than final code.
- **Faculty developers.** Prepare lecturers for a changed role — designing AI-supported tasks, checking reasoning, guiding verification, and reinforcing integrity. The authors stress that AI does not reduce the lecturer's role.
- **Administrators.** Do not procure AI tools as answer engines for programming courses; fund design time and assessments that require explanation and justification, and treat the effect sizes from this single course as context-specific.
- **Researchers.** Replace intact-class comparisons with randomized or block-randomized designs, use condition-neutral self-report items, add delayed retention and transfer tasks, and log students' AI use.

## Limitations

- One university, one Programming Techniques course, and one intact class per condition; condition is confounded with class membership, students within a class may not be independent observations, and cluster-adjusted analysis was not possible.
- No random assignment; pretest equivalence is not proven, and prior AI familiarity, digital literacy, motivation and out-of-class AI use were not controlled.
- The three self-report constructs were measured only after the intervention, and 13 of the 16 questionnaire items refer explicitly to AI tools, so differences may partly reflect exposure and item wording; the instrument was adapted, not validated, with no confirmatory factor analysis.
- No a priori power analysis; a sensitivity analysis put the detectable difference at about 0.52 standard deviations, close to the smallest reported difference, digital competence at 0.56.
- The planned ANCOVA assumption was violated, so that analysis was not interpreted; the rubric had no score-band descriptors, and assessment was not blinded or double-scored, so inter-rater agreement is unknown.
- Interviews relied on structured notes rather than verbatim transcripts, no intercoder agreement statistics were computed, and the authors describe the qualitative data as explanatory only.

## Citation

Bach, N. D., & Le, H. T. (2026). [Artificial intelligence-supported flipped learning in information technology education: quasi-experimental evidence on programming performance, learning autonomy, reflective learning, and digital competence](https://doi.org/10.3389/feduc.2026.1907387). *Frontiers in Education, 11*, 1907387.
