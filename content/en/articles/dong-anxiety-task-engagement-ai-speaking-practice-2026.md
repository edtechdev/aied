---
title: "Momentary foreign language anxiety and task engagement in AI-mediated mobile speaking practice: an experience sampling study"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-23"
type: article
authors: ["Dong, F."]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.2064794"
source_url: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.2064794/pdf"
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers]
foundations: []
pedagogy: []
technology: [conversational-ai]
assessment: [automated-assessment]
ethics: []
sources: ["raw/papers/dong-anxiety-task-engagement-ai-speaking-practice-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Dong (2026) followed 171 English majors at a Chinese normal college for 14 days as they practiced speaking in an app that scores each attempt. After every practice episode, learners rated momentary foreign language anxiety and task engagement, producing 2,303 usable episodes. Within learners, episodes of higher anxiety were episodes of lower engagement. Anxiety carried into the next episode's engagement, and engagement carried into the next episode's anxiety, both weakly. The scripted AI dialogue format produced the highest engagement and the highest anxiety at once, while the anxiety–engagement link did not differ by format. About half the variance sat between learners, and the association was stronger for students high in trait anxiety, an exploratory result. This is an observational study; episodes were self-selected and the app's scores were not logged.

## Key Findings

1. **Anxious episodes were less engaged episodes.** Within the same learner, times when anxiety was above that learner's own average were times when engagement fell below it.
2. **Anxiety and engagement carried over between sessions.** Prior-episode anxiety was associated with lower current engagement, and prior engagement with lower next-episode anxiety, with both states showing inertia.
3. **The dialogue format was both the most engaging and the most anxious.** Relative to reading aloud and monologue, scripted dialogue with the AI partner sat highest on both measures at once.
4. **Format did not change the within-episode link.** The negative anxiety–engagement association held across all three task formats, so the dialogue partner neither buffered nor amplified it.
5. **Trait anxiety amplified the link.** Learners higher in trait language anxiety showed a stronger negative within-person coupling, though the author labels this test exploratory.
6. **Most of the variation was between learners.** A substantial stable component sat alongside the episode-to-episode fluctuation, so anxiety behaved as both disposition and state.
7. **Carry-over was small.** The lagged associations were modest, a fraction of the concurrent coupling, and the author reports them as reciprocal associations rather than as evidence of a feedback loop.

## The app and the sampling design

Participants were students majoring in English at a public normal college in Jiaozuo, Henan Province, recruited through course announcements. Of 175 enrolled, 2,303 episodes from 171 learners entered the analysis, a mean of 13.47 episodes each; the sample was 76.6% female and aged 18 to 22. Participants used FiF Oral Training (version 6.7.4), an app built on iFlytek speech recognition. It is not a generative model: the [[conversational-ai|dialogue partner]]'s turns were fixed scripts, played as synthesized speech and advanced when the speech engine detected a reply. Three formats were available: reading aloud, scripted dialogue, and unscripted monologue. After every episode the app showed a pronunciation score on a 0 to 100 scale, a completion flag, and elapsed speaking time. No per-phoneme breakdown or corrective [[feedback|feedback]] was given.

Sampling was event-contingent. A short questionnaire opened when a learner finished an episode, with at most two signaled episodes per day over 14 consecutive days. Anxiety was rated with four items and [[student-engagement|task engagement]] with six, both answered on a five-point scale immediately after the scoring screen; a baseline questionnaire measured trait language anxiety once with eight items from the Foreign Language Classroom Anxiety Scale. Because a questionnaire followed the last task of a session, consecutive records reflect distinct practice occasions. The pronunciation scores were displayed but not written to the research log, a gap the author treats as a missing covariate rather than a minor omission.

## What the multilevel models showed

Models used person-mean centering to separate within-person from between-person variation. The concurrent coupling was negative: when anxiety was above a learner's own mean, engagement was below it (b = −0.309, 95% CI [−0.366, −0.253]; standardized −0.275). In lagged models covering 2,132 episodes, prior anxiety was associated with lower current engagement (b = −0.074, p = 0.003) and prior engagement with lower next-episode anxiety (b = −0.055, p = 0.007). All five focal within-person tests survived Holm correction.

The intraclass correlation was 0.484, meaning about half the variance in anxiety lay between learners, and trait anxiety correlated 0.864 with person-mean state anxiety. Episode-level anxiety averaged 3.03 and engagement 2.60 on the response scales. Relative to other formats, dialogue raised engagement (b = 0.107) and anxiety (b = 0.210); the interaction between format and the concurrent coupling was not significant. The trait-anxiety moderation reached significance (b = −0.100, p = 0.005) but sits outside the corrected family and is presented as exploratory.

## Why the automated partner changes the setting, not the link

The author's reading is that an app that partners a dialogue and then grades the attempt replaces one evaluator with another. A machine listener may lower the fear of being judged by classmates, which fits the higher engagement in dialogue, and at the same time introduce the machine's own score, which fits the higher anxiety. If that account held, the anxiety–engagement coupling should have been weaker in dialogue; it was not. The finding is consistent with a transactional view in which the same coupling operates regardless of who is evaluating, and with the fact that every format in this app carried a machine score.

The trait moderation also fits a vulnerability reading: learners who generally fear language classrooms are more sensitive to momentary rises in anxiety. Because the interaction is exploratory and trait and person-mean state anxiety are highly correlated, the author does not treat it as settled. [[language-learning|Language learning]] research often measures anxiety as a trait and engagement as an end-of-course outcome. The contribution here is a within-learner view at the timescale of a single practice episode, which is the timescale at which apps deliver [[automated-assessment|automated scoring]] and reminders.

## What this means for practice

- **Instructors.** Treat a student's speaking anxiety as fluctuating as well as dispositional; a low-anxiety week and a high-anxiety week are different practice conditions.
- **Instructional designers.** Assume that an AI partner which scores every turn adds evaluation; pair dialogue formats with ways to reduce the sting of the score, and test them against the coupling reported here.
- **Administrators.** Note that brief, self-chosen mobile practice did not remove anxiety's association with engagement, so scheduling practice time is not by itself a remedy.
- **Researchers.** Log the system's own scores and measure learners' perceptions of the partner; without them, the mechanism behind the coupling cannot be separated from the feedback it delivers.

## Limitations

- Episodes were self-selected and the design observational, so lagged paths are not tests of manipulation or causal order.
- The app's pronunciation score and completion flag were shown before each questionnaire but never logged, so the machine's judgment is absent from the models and may bias the coupling.
- Scores summarized pronunciation only, leaving fluency and content feedback untested; learners' trust, perceived accuracy, and sense of social presence were not measured.
- The dialogue partner was scripted rather than generative, so results may not transfer to large-language-model partners that adapt to content.
- The sample came from one college, was mostly female, had no standardized proficiency measure, and the trait moderation needs replication.

## Citation

Dong, F. (2026). [*Momentary foreign language anxiety and task engagement in AI-mediated mobile speaking practice: an experience sampling study*](https://doi.org/10.3389/fpsyg.2026.2064794). *Frontiers in Psychology*, 17, 2064794.
