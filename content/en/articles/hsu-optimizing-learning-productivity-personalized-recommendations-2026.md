---
title: "Optimizing learning productivity: Personalized recommendations for habit-building through learning analytics"
created: "2026-12-21T22:53:24-05:00"
updated: "2026-12-21T22:53:24-05:00"
published: "2026-03-03"
type: article
authors: ["Chia-Yu Hsu", "Izumi Horikoshi", "Huiyong Li", "Rwitajit Majumdar", "Hiroaki Ogata"]
venue: "Research and Practice in Technology Enhanced Learning"
doi: "10.58459/rptel.2026.21045"
source_url: "https://doi.org/10.58459/rptel.2026.21045"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, survey]
methods: [quantitative-research]
discipline: [learning sciences, language learning]
level: [k 12, middle school]
audience: [instructors, learning analytics designers, researchers, educational technology developers]
pedagogy: [metacognition, self-regulated-learning]
technology: [learning-analytics, personalized-learning, recommender-systems-and-learning-paths]
assessment: [self-report-measures]
sources: ["raw/papers/hsu-optimizing-learning-productivity-personalized-recommendations-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, feedback, k-12, learning-analytics, metacognition, personalized-learning, quantitative-research, reading-education, recommender-systems-and-learning-paths, self-regulated-learning, self-report-measures]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Hsu and colleagues (2026) designed a [[learning-analytics]] algorithm that recommends the time of day when a [[secondary-education|junior high]] school student reads most productively, and they tested whether the recommendation shifts study habits. The team analyzed e-book reading logs from 96 ninth-graders in a Japanese school, built a productivity score from pages read, minutes spent, and words read per minute, and compared the log-detected productive slot with students' [[self-report-measures|self-reported]] choice. They then ran a short initial evaluation with seventh-graders whose dashboard showed the messages. Most learners named a slot their logs did not identify, and most also misjudged which reading activity they performed best. Learners who opened the recommendations were slightly more productive afterward, but no comparison reached statistical significance. The study connects [[self-regulated-learning]] to [[recommender-systems-and-learning-paths|recommender systems]] and [[personalized-learning]], and it treats [[metacognition|metacognitive]] monitoring of time use as the mechanism such a message can move. Its contribution to [[quantitative-research|quantitative]] learning analytics research is the operational definition plus a documented awareness gap, with an explicitly provisional evaluation.

## Key Findings
1. Most learners named a productive reading slot that differed from the slot their learning logs identified.
2. Even learners whose chosen slot matched the logs usually misidentified which reading activity they performed best in.
3. Recommendation messages made visible a gap between perceived and logged productivity that learners could reflect on.
4. Nearly half of the learners who opened the recommendations added a reading plan in the suggested slot.
5. Learners who opened the recommendations showed a small productivity rise, while those who did not showed a slight decline.
6. No productivity change in the initial evaluation reached statistical significance.
7. The recommended time slots showed only a small, non-significant productivity advantage over the learners' other time slots.

## Turning reading logs into a productivity score

The setting is a Japanese junior high school ([[k-12]]) running [[language-learning|English]] extensive reading ([[reading-education]]) on the LEAF platform, where Moodle connects the BookRoll e-book reader (over 500 English picture books) to a Learning Record Store and the GOAL [[adaptive-learning]] dashboard. GOAL already frames goal setting, planning, and self-reflection, so the recommendation sits beside the learner profile: never reads, reads randomly, or reads regularly. Productivity borrows three time management factors: effectiveness (pages read), efficiency (minutes spent), and effortlessness (words per minute). A formula averages their product across books; a correlation check on the ninth-grade logs returned weak associations (-0.22, 0.20, -0.04), read as support for combining them. The algorithm sorts the four slots by productivity and returns the top slot plus the indicator that beats the learner's other times. One learner's logs gave 1886 in the evening against 1260 in the morning; the message named the evening and cited 23 pages.

## Learners misjudge their most productive time

The awareness question drew on the first cohort: 96 ninth-graders, average age 15, with 32 months of logs. Log detection placed 29 learners in the morning, 33 in the afternoon, 33 in the evening, and 1 at night. On the questionnaire, 35 named the detected slot (7 morning, 5 afternoon, 23 evening), while 64 (67%) intended to read in the evening even though logs placed 22 and 18 learners higher in the morning and afternoon. Agreement was 36% overall, highest in the evening at 70% and lowest in the morning at 24%. The same pattern held for activity: 29 of 35 (83%) learners whose slot matched the logs and 52 of 61 (85%) whose slot differed still misidentified their best reading indicator. The authors read this as [[self-report-measures|self-report]] describing an idealized self, which is where a [[feedback]] message can intervene.

## The five-week evaluation and its null results

The evaluation used the second cohort: 94 seventh-graders, aged 13 on average, during summer vacation, when schedules were flexible enough to act on advice. Learners read at preferred times in week 1-2, then received recommendations built from those two weeks in week 3-5. Of the 94, 22 learners opened the messages (check group) and 72 did not. The check group's mean productivity rose from 5.61 to 6.06; the not-check group fell from 4.84 to 4.21. Neither paired-samples t-test was significant (p = 0.477 and p = 0.337) with small effect sizes, and an ANCOVA found no group effect (F = 0.32, p = 0.574, η² = 0.002). Among the check group, 10 learners (45%) added a reading plan at the recommended time. Their productivity in the recommended slot (M = 6.66) was slightly above their other slots (M = 6.39), but a Wilcoxon signed-rank test gave p = 0.557. The authors read a consistent direction of effect without statistical support and tie checking to self-monitoring. The contribution moves the productivity formula from mathematics to English reading and focuses on process rather than summative performance.

## What this means for practice

- **Instructors.** Show learners their time-slot productivity before they commit to a schedule; most misjudge their best slot.
- **Learning analytics designers.** Attach the recommendation to the goal-setting, planning, or reflection phase of an existing dashboard and log whether messages are opened.
- **Educational technology developers.** Reuse trace data already collected (pages, minutes, words per minute) and keep the no-log response inviting a first reading, a design choice [[educational-technology-developers|teams building educational tools]] can instrument.
- **Curriculum designers.** Build time-of-day habit support into K-12 reading programs, but allow a longer run than a summer vacation before expecting change.
- **Researchers.** Report check-group analyses as observational, increase sample size, and add comprehension or quiz outcomes to the productivity formula.

## Limitations

- Productivity measured only quantity (pages, minutes, speed); comprehension and retention were not assessed.
- Subgroups were small: 10 learners adjusted their schedules and 22 opened the recommendations, limiting statistical power.
- The evaluation was brief; the authors describe the intervention as three weeks, too short for learners to internalize a habit.
- SRL involves interrelated components; the design isolated one and collected no motivational or qualitative data.
- Data came from one Japanese junior high school's English reading program, so generalization is limited.

## Citation

Hsu, C., Horikoshi, I., Li, H., Majumdar, R., & Ogata, H. (2026). [Optimizing learning productivity: Personalized recommendations for habit-building through learning analytics](https://doi.org/10.58459/rptel.2026.21045). Research and Practice in Technology Enhanced Learning, 21, 045.
