---
title: "A gamified AI movement assessment and feedback approach for university students in physical education: Effects on movement skills, learning engagement, and behavioral patterns"
created: "2026-12-21T17:16:16-05:00"
updated: "2026-12-21T17:16:16-05:00"
published: "2026-02-24"
type: article
authors: ["Yu-Hsien Huang", "Lu-Ho Hsia", "Gwo-Jen Hwang"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13911-7"
source_url: "https://doi.org/10.1007/s10639-026-13911-7"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [educational technology developers, instructors, researchers]
pedagogy: [game-based-learning, student-engagement, motivation]
technology: [learning-analytics, visualization]
assessment: [feedback, automated-assessment]
sources: ["raw/papers/huang-gamified-movement-assessment-feedback-university-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [automated-assessment, feedback, game-based-learning, group-work, higher-ed, learning-analytics, motivation, personalized-learning, quantitative-research, rubrics, student-engagement, visualization]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Huang et al. (2026) test whether layering [[game-based-learning|game elements]] onto an AI movement-assessment system sustains [[student-engagement|engagement]] and improves movement skills in a university physical education course. Their G-AI-MAF approach followed the ARCS [[motivation|motivational]] model and added levels, points, leaderboards, badges, and profiles to a pose-estimation [[automated-assessment|assessment]] system that returns visual [[feedback]]. It compared 80 students in two intact yogism classes at a Taiwanese university: one class used the gamified system, the other the same AI assessment without game elements. In a [[quantitative-research|quantitative]] quasi-experiment, the gamified class scored higher on a judged movement-skills posttest, showed higher measured engagement, and took tests and checked results more often. The sample is small and assigned by class, so the skill gain is firmer than the modest engagement difference. No motivation measure was used, so the ARCS mechanism is inferred from behavior. The contribution is a design that pairs [[learning-analytics|learning analytics]] and [[visualization|visualized]] feedback with game mechanics from an explicit motivational model.

## Key Findings
1. After the intervention, the gamified group scored higher than the conventional AI feedback group on a judged posttest of yogism movement skills.
2. The two classes began with comparable skill levels on the pretest, which the authors used to check for selection bias.
3. The gamified group showed higher learning engagement, computed from login frequency and practice photos uploaded.
4. The gamified group took weekly and individual tests and viewed results more often than the conventional group.
5. Both groups followed a core sequence of logging in, taking a test, and viewing results; the difference lay in how often students repeated it.
6. The gamified group's strongest sequence ran from the weekly unit test to viewing its results, which the authors read as attention to immediate feedback.
7. The pose-analysis model agreed closely with expert ratings and classified postures accurately, which the authors treat as evidence that its scores are dependable.

## How the gamified movement assessment works

The system, built in C + +, had two modules. One used OpenPose to trace key points of yogism postures and draw skeleton diagrams; a deep learning model then scored accuracy against a knowledge model of key joint angles. Agreement with expert ratings was a Kendall's ω of 0.708 to 0.818, accuracy 0.97, and recall, precision, and F1-score 0.96. Students saw radar charts, bar graphs, and indicator scores, chosen because some students could not interpret raw AI analysis.

The game layer followed Keller's (1987) ARCS model. Attention came from a clear interface, competition, avatars, and badges; relevance from choosing movements and sending practice photos for instant advice; confidence from self-paced review and a record of earlier assessments; satisfaction from level upgrades and a class leaderboard that turned individual scores into group standing. The leaderboard brings [[group-work]] into an individual skills course, and the design treats [[personalized-learning|personalization]] as making analysis readable enough to act on.

## Effects on movement skills and engagement

Both conditions ran in the same [[higher-ed|university]] yogism course of 100 min per week under one teacher with more than 10 years of experience. Two certified instructors graded recorded videos on a four-level [[rubrics|rubric]] scored from 1 to 4 (Spearman's rank correlation 0.79 between raters); their mean was the outcome. After checking that pretest slopes did not differ (F = 3.09, p = .08), an ANCOVA put the gamified group's adjusted mean at 2.47 against 2.18 (F = 19.93, p < .001, η² = 0.21), a large effect. Because both groups received AI movement assessment, the contrast isolates the game layer.

Engagement was computed rather than surveyed: logins and uploads each divided by the class's highest count, then averaged from 0 to 1. The system recorded 785 logins and 824 uploads over the five weeks. The gamified group scored 0.51 against 0.42 (t = 3.33, p = .001), but the authors describe d = 0.13 as small. The skill result is better supported than the engagement result, which is the outcome gamification was designed to move.

## Behavioral traces of a gamified loop

The system logged 4,160 behaviors under seven codes: login, weekly and individual tests, latest and previous results, teaching content, and dashboard. Lag sequential analysis in GSEQ used adjusted residuals, with a Z-score above 1.96 marking a transition beyond chance. Both groups ran the core cycle of login, test, and results; the gamified group alone showed two-way transitions between tests and results and between previous results and dashboard. Its largest Z-score, 32.82, belonged to taking the weekly unit test and then viewing the results.

Points and rankings gave students a reason to retest and recheck results. More clicks are only a behavioral trace, though; the patterns show system use, not learning.

## What this means for practice
- **Instructors.** If an AI movement system is already in use, add a light game layer before switching tools; the gain here came from the wrapper.
- **Instructional designers.** Build rewards around repeated attempts and result review, the behaviors that differed, and let group standing carry the competition.
- **Educational technology developers.** Translate pose analysis into charts and indicator scores; the design assumes students will not read raw model output, so [[educational-technology-developers|teams building educational tools]] should report model error next to any score.
- **Assessment designers.** Keep a human-graded rubric beside the automated score and report model accuracy separately from the learning outcome.
- **Researchers.** Log process behavior alongside outcomes; the sequence analysis showed differences the engagement score compressed into a small effect.

## Limitations
- Assignment was by intact class, 40 students each, with a pretest to check equivalence rather than randomization.
- Participants came from one university in central Taiwan, were aged 19 to 20, studied non-sport fields, and were mostly beginners, which the authors note limits generalizability.
- The intervention covered yogism only, over five weeks, with one teacher and no delayed posttest; transfer to other skills and course formats is untested.
- The gamified condition bundled several mechanics, so the study cannot say which element produced the effects.
- Engagement was a frequency ratio normalized to class maxima, so it captures volume of activity, not its quality.

## Citation

Huang, Y., Hsia, L., & Hwang, G. (2026). [A gamified AI movement assessment and feedback approach for university students in physical education: Effects on movement skills, learning engagement, and behavioral patterns](https://doi.org/10.1007/s10639-026-13911-7). Education and Information Technologies, 31(9), 2657-2677.
