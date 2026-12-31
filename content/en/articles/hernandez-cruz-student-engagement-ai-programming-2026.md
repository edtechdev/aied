---
title: "Reconstructing student engagement in AI-dominated programming education through human-centred action research"
created: "2026-12-23T09:15:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
authors: ["Hernandez-Cruz, N.", "Wang, Y.", "Wu, Y."]
published: "2026-12-22"
venue: "Discover Education"
source_url: "https://doi.org/10.1007/s44217-026-02502-w"
doi: "10.1007/s44217-026-02502-w"
sources: ['raw/papers/hernandez-cruz-student-engagement-ai-programming-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [action design research]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, researchers]
foundations: [cognitive-offloading]
pedagogy: [student-engagement, active-learning, productive-failure, desirable-difficulties]
technology: [generative-ai]
assessment: [self-report-measures, feedback]
methods: [mixed-methods-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-23"
    agent: hermes-agent
---

> **Synthesis:** Hernandez-Cruz, Wang, and Wu (2026) report a 12-week action research cycle in a second-year C++ laboratory module, where two human-centered routines were introduced to counter passive use of [[generative-ai|generative AI]]: a paper control-sheet check-in with every student each session, and whiteboard-first live coding that required logic to be designed by hand before any code was typed. Across 98 [[undergraduate-education|undergraduates]] in a Sino-British joint-venture [[higher-ed|university]] in China, the instructor's field notes recorded that the whiteboard made [[cognitive-offloading|AI dependency]] visible — some students who said they had no questions could not write a loop by hand — and that private check-ins gave struggling students a way to ask for help without public embarrassment. In the end-of-semester survey, 44 students gave strong endorsement to both routines, and cluster analysis grouped behavioral participation with applied learning rather than with compliance. Self-reliant debugging was the exception: it formed its own cluster and was the weakest reported outcome, and the authors treat engagement gains as [[self-report-measures|self-reported]] rather than demonstrated by grades.

## Key Findings
1. **[[ai-dependence|AI dependency]] became visible off-screen.** Asked to reproduce whiteboard logic by hand, some students who reported having no questions could not write a loop.
2. **Private check-ins turned accountability into a help channel.** Students described one-to-one check-ins as care rather than monitoring, and said asking questions was easier away from the group.
3. **Whiteboard-first live coding raised interaction.** Replacing slides with handwritten [[problem-solving|problem solving]] produced more volunteered next steps, error spotting and alternative approaches, especially later in the semester.
4. **Engagement did not split into textbook dimensions.** Participation and applied learning clustered together in the survey, while the check-in item grouped with understanding, confidence and motivation.
5. **Self-reliant debugging stayed the hard part.** Independent error diagnosis formed a separate single-item cluster and was the lowest-scoring item with the widest spread of answers.
6. **Profiles were mostly selective.** About two-thirds of respondents engaged well but unevenly, one quarter consistently strongly, and a small minority were neutral or critical, citing workload rather than the routines.

## The intervention: whiteboard first, then a private check-in

The strand was a first-year-semester C++ module taught by the lead researcher, with the cohort split into laboratory groups of 63 and 35 for capacity reasons. Pre-study observation and interviews had diagnosed the failure mode: students copied AI-generated code and could not explain it, and weaker students avoided public participation and used AI as a face-saving alternative to asking. The response had two parts. From week 2, a paper control-sheet recorded a brief one-to-one conversation with every student each session; students who had missed a session got a short personalized recap, and a student who claimed no questions but could not write code by hand triggered guided manual problem solving. From week 3, slide-based instruction was replaced by [[active-learning|live coding]] on a whiteboard, with students asked to predict next steps and spot logical errors. The design borrows the logic of [[desirable-difficulties|productive difficulty]]: slowing instruction so that the learner has to supply the reasoning that a generated answer would otherwise skip.

## What changed in the room

Three themes ran through the field notes. The check-ins were reframed by students as personalized care, and the instructor recorded students reminding him to tick their boxes; attendance and task engagement firmed up, though engagement still dropped around coursework deadlines and the notes were used to send targeted reminders. The whiteboard did diagnostic work the slide deck could not: several students who appeared engaged were unable to reproduce a loop by hand, which revealed that copying had substituted for comprehension, and the private check-in allowed that to be addressed without public exposure. By the middle of the semester, two students who had shown heavy reliance were attempting problems on paper before coding. The third theme was interaction: whiteboard sessions generated more spontaneous suggestions and error spotting, and students asked to keep the [[formative-assessment|formative assessment]] sheets for revision.

## Survey: engagement profiles that mix compliance and learning

Forty-four of the 98 students answered the anonymous end-of-semester questionnaire, adapted from the Student Course Engagement Questionnaire. Mean responses ranged from 1.20 to 2.00 on a five-point agreement scale, with agreement above 86% on every item except self-reliant debugging, which scored lowest and varied most. A hierarchical cluster analysis of the nine items did not reproduce the behavioral, emotional and cognitive dimensions the instrument was built around. Instead, participation, sustained focus and applying whiteboard concepts to one's own code formed one cluster, while the check-in item grouped with understanding the live coding, connection with the instructor, confidence and motivation. The authors read that grouping as evidence that structured accountability operated as a scaffold for cognitive and emotional engagement rather than as compliance. At the respondent level, 63.6% were selective, 25.0% uniformly high and 11.4% critical. These are self-reports from a single cohort with no baseline survey, and the authors present them as hypotheses about [[student-engagement|engagement]] under AI, not as measured learning gains.

## Why one site cannot settle the question

The study is candid that its evidence is a single module, a single instructor and a self-report instrument whose items name the interventions they evaluate, which invites acquiescence. The response rate was 44.9%, the survey was anonymous so responses could not be linked to grades, and the two laboratory groups differed in size but not in treatment. The lead researcher taught the module, so social desirability and interpretive bias are live risks even with anonymous, post-grading data collection. No comparison cohort and no pre-test mean that novelty, instructor effects or the individual attention built into any check-in cannot be ruled out. The one outcome that did not improve — independent debugging — is the one most closely tied to the reasoning the intervention was meant to restore, and the authors flag it as the frontier for a next study rather than a footnote.

## What this means for practice
- **Instructors.** Ask students to write logic on paper or a whiteboard before they touch a keyboard, and check a sample by hand: the gap between "no questions" and "cannot write a loop" is where copying hides.
- **Instructors.** Hold a short private check-in with every student every session; it costs minutes and converts asking for help from a public admission into a routine.
- **Curriculum designers.** Do not assume a generic engagement survey measures what it did before AI; items that name a classroom routine need neutral wording and a comparison group.
- **Program leaders.** Fund a follow-up with independent debugging tasks or grades, because self-reported engagement improved where the hardest skill did not.

## Limitations
- Single site and single cohort (98 students in one C++ module), with no control group and no pre-intervention baseline, so change over time rests on field notes and retrospective report.
- Response rate was 44.9% (44 of 98), and anonymity prevented linking responses to session membership or grades.
- The lead researcher was also the instructor; the adapted instrument named the interventions in its items, and subscale alphas cannot be recovered from the published text.
- No objective learning outcome was collected, and the two laboratory groups (63 and 35 students) could not be compared.

## Citation
Hernandez-Cruz, N., Wang, Y., & Wu, Y. (2026). [*Reconstructing student engagement in AI-dominated programming education through human-centred action research*](https://doi.org/10.1007/s44217-026-02502-w). *Discover Education*, 5, Article 1516.
