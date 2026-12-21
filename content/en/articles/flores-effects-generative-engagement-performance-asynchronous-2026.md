---
title: "Effects of Generative AI on Engagement and Performance Within Asynchronous Online Courses"
created: "2026-12-21T06:49:03-05:00"
updated: "2026-12-21T06:49:03-05:00"
published: "2026"
type: article
authors: ["Frans Flores", "Kenna Norman", "George Hanshaw"]
venue: "Open Praxis"
doi: "10.55982/openpraxis.18.2.980"
source_url: "https://doi.org/10.55982/openpraxis.18.2.980"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, survey]
methods: [mixed-methods-research, quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate, graduate]
audience: [instructors, instructional designers, administrators, researchers]
pedagogy: [student-engagement, online-teaching-and-learning]
technology: [generative-ai, conversational-ai]
assessment: [self-assessment]
sources: ["raw/papers/flores-effects-generative-engagement-performance-asynchronous-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [active-learning, conversational-ai, feedback, generative-ai, help-seeking, mixed-methods-research, motivation, online-teaching-and-learning, self-assessment, self-regulated-learning, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Flores et al. (2026) examined whether an optional [[conversational-ai|AI course assistant]] built on [[generative-ai|generative AI]] is associated with higher [[student-engagement|student engagement]] and course achievement in [[online-teaching-and-learning|asynchronous online courses]] at Los Angeles Pacific [[higher-ed|University]]. The study uses a [[mixed-methods-research|mixed-methods]] quasi-experimental observational design without a randomized control group, combining end-of-course survey items, sentiment scores, grade records, and usage logs for over 2,000 student course instances. Students who chose to use the assistant, called Spark, earned modestly higher course GPAs than non-users, wrote slightly more positive comments, and reported higher engagement scores in later terms. Expected and actual grades stayed equally well aligned in both groups, so [[self-assessment|self-assessment]] accuracy did not change. The gaps were small, several survey comparisons were null, and heavier use brought no reliable additional gain. Because use was voluntary and the analyses are correlational, the authors present Spark as a complementary support rather than a primary driver of outcomes.

## Key Findings

1. Whether students used the assistant at all mattered more than how intensively they used it.
2. Students who used Spark earned modestly higher course grades than students who never used it.
3. Predicted grades aligned with actual grades equally well for users and non-users, leaving grade calibration unchanged.
4. Ratings of advisement, course organization, relevance, and clarity were high in both groups and did not differ significantly.
5. Open-ended comments from users carried slightly more positive sentiment, a very small absolute difference.
6. One engagement item drew lower ratings from users than from non-users, and most usage-engagement associations were weak.
7. Users pulled ahead on engagement ratings only in later terms, after the assistant became embedded in course design.

## Design and setting

Los Angeles Pacific University (LAPU) is a fully online, asynchronous Christian university serving graduate and [[undergraduate-education|undergraduate]] students. Spark is a Nectir AI course assistant trained on each course's syllabus, assignments, discussion forums, and textbook content; it sits on the course homepage, answers questions, gives [[feedback|feedback]] on student work, and serves as a Socratic study partner. LAPU launched it in every course in 2024, and no policy required its use.

The data cover 1335 unique students and 2088 unique student-course combinations. Engagement was read across cognitive (expected versus actual grade), affective (sentiment of open-ended responses), and behavioral (Likert items on [[motivation|motivation]] and engagement) dimensions. Usage is measured twice: self-report for the longitudinal comparison, logged message counts for the usage tiers. Students self-selected into use, so the authors treat associations as correlational.

## What the comparisons showed

Course GPA was the clearest difference. Spark users averaged 3.32 (SD = 1.05, n = 341) against 3.04 (SD = 1.23, n = 1,743) for non-users, t = 4.39, p < .001, a small effect (Cohen's d = 0.23). Amount of use did not extend it: message count and conversation count correlated with GPA at r = .03 and r = .01, and an ANOVA across low, medium, and high usage tiers found no significant difference, F(2,409) = 1.41, p = .24, η2 = .01. Expected and actual GPA correlated at r(341) = .77 for users and r(1743) = .78 for non-users.

Survey items on advisement, organization, relevance, and clarity did not differ significantly (Q9: t = –1.47, p = .141; Q11: t = –0.14, p = .892). Sentiment showed a significant but tiny difference: users averaged M = 0.038 against M = 0.019, t(432.6) = 2.88, p = .004. Of the three engagement items, only Q3 differed significantly (t(396.2) = –2.09, p = .037), with users lower. Across seven academic terms, the groups looked similar through Spring and Summer 2024, after which users reported consistently higher scores.

## Why the pattern is smaller and later than the hypothesis

Self-selection comes first: students who opt in may already carry stronger [[self-regulated-learning|self-regulation]] or motivation. Need-driven [[help-seeking|help-seeking]] is a second reading: students who felt confused about expectations may have turned to Spark more often, so usage could track struggle as much as advantage. A third is measurement mismatch: brief check-ins during assignments leave little trace in self-reported items, and uneven instructor promotion diluted adoption.

The longitudinal pattern is notable: the authors describe a delayed efficacy curve, where gains appeared as instructors refined use, students learned the tool, and LAPU aligned Spark with course design. They also tie the results to [[active-learning|active learning]], arguing that a trained assistant makes asynchronous courses more interactive, while conceding that correlation cannot establish mechanism.

## What this means for practice

- **Instructors.** Make the assistant part of assignments, not an extra: prompt students to use it for clarification and draft feedback consistently; uneven messaging diluted adoption here.
- **Instructional designers.** Plan for a delayed efficacy curve: embed assistant checkpoints in weekly modules and revisit the integration each term; a first-term rollout gave no user advantage.
- **Administrators.** Position course-embedded assistants as complementary support; a small GPA gap and null dosage effects do not justify predictions of learning gains.
- **Learning analytics designers.** Pair logged message counts with self-report, since the two measures disagree, and track specific behaviors such as checking instructions.
- **Researchers.** Treat voluntary adoption as a selection threat, and prefer randomized access or matched comparisons with validated engagement measures.

## Limitations

- **Voluntary use blocks causal claims.** Students chose whether and how much to use Spark, so motivation, self-regulation, or technology openness may explain both use and outcomes; there is no randomized control group.
- **Single asynchronous institution.** Data come from one fully online, Christian university, so results may not travel to synchronous, in-person, or secular settings.
- **Self-report engagement was near ceiling.** Engagement averaged high regardless of use (an average response of 4.55 out of 5 on one item), leaving little room for change.
- **Sentiment analysis is approximate.** Lexicon-based scoring is insensitive to context, sarcasm, and domain language, so polarity differences signal direction, not fine-grained affect.
- **Exposure varied across courses.** Some courses required the assistant, some instructors promoted it more, and the usage tiers are sample-specific tertiles, so integration differences remain unmeasured.

## Citation

Flores, F., Norman, K., & Hanshaw, G. (2026). [Effects of Generative AI on Engagement and Performance Within Asynchronous Online Courses](https://doi.org/10.55982/openpraxis.18.2.980). Open Praxis, 18(2), 233-253.
