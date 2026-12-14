---
title: "Family-Facing Learning Analytics in AI-Supported Math Homework: Between Visibility and Agency"
created: "2026-12-10T09:10:07-05:00"
updated: "2026-12-14T04:40:00-05:00"
type: article
authors: ["Borchers, C.", "Yan, Z.", "Peng, C.", "Lawrence, L.", "Aleven, V."]
published: "2027"
venue: "LAK27: 17th International Learning Analytics and Knowledge Conference"
source_url: "https://arxiv.org/abs/2612.14109"
sources: ['raw/papers/borchers-family-learning-analytics-homework-2026.md']
confidence: medium
page_kind: [design case]
research_method: [user study]
discipline: [math education]
level: [middle school]
audience: [researchers, educational technology developers, parents and families]
pedagogy: [self-regulated-learning]
technology: [learning-analytics, intelligent-tutoring]
foundations: [agency]
methods: [qualitative-research]
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** [[learning-analytics|Learning analytics]] has studied students and teachers, but rarely the family, where a [[parents-and-families|caregiver]] and a student look at the same homework data at home. This design study built two [[intelligent-tutoring|intelligent tutoring]] prototypes for [[math-education|middle school algebra]]: a shared goal-setting display with configurable caregiver notifications, and an instructional conversation view that turned problem-solving traces into suggested messages for a caregiver. Across two workshops and six remote interviews with 16 students and 10 caregivers, both groups wanted progress information tied to what the student was actually working on, but they read the same data differently. Caregivers wanted enough context to decide when and how to help; students wanted control over when help was activated and often rejected system-generated motivational language presented as a parent's voice.

## Key Findings

1. Caregivers preferred progress displays anchored to a curricular reference, such as whether a student had an eighth-grade level of understanding, over raw mastery bars they could not interpret.
2. Students valued flexibility to revise goals as their performance changed, while caregivers often read the same progress data as information for monitoring and accountability.
3. Six of 10 caregivers preferred content-focused recommendations tied to current errors and next steps; two wanted both content and motivational support and one preferred to supply motivation independently.
4. Nine of 16 students questioned whether recommended messages were AI-generated, describing some wording as sounding like a computer or unlike what a parent would say.
5. Students consistently wanted control over when caregiver involvement was activated; one described close monitoring as "helicoptery."
6. Both groups valued prompts that asked students to explain reasoning, such as "walk me through it," more than praise for correct answers.
7. The authors' central design claim is that family-facing analytics must separate visibility from intervention: a caregiver can see progress without automatically gaining control over goals or notifications.

## Two prototypes, two family roles

The Shared Goal-Setting prototype was an interactive Figma mockup using simulated tutoring logs. It displayed problems completed, unassisted accuracy, and estimated skill mastery as line and ring graphs, and it let students and caregivers configure when notifications were sent. The Instructional Conversation Support prototype was functional inside Lynnette, a linear-equation tutor built with the Cognitive Tutor Authoring Tools. It showed caregivers the student's current steps, hint use, accuracy, and up to three viable next steps, alongside AI-generated message suggestions that updated at most once every 30 seconds. Students could request caregiver support with a button. The prototypes therefore tested two different family moments: asynchronous progress monitoring and in-the-moment homework help.

## What caregivers and students wanted

Caregivers wanted to know whether help was needed and what the help should address without having to diagnose the mathematics themselves. A mastery percentage was less useful than a statement of which questions went wrong and where the student needed support. One caregiver asked for a reference that could indicate whether a student had an eighth-grade level understanding of a skill. Students were more interested in revising goals as they progressed, and they valued clear, curriculum-aligned evidence of growth. The same dashboard could therefore support two different decisions: caregivers read it as a monitoring and accountability tool, while students read it as a basis for adjusting their own goals. That divergence is the design problem the paper names.

## Messages that sounded like a computer

The instructional prototype exposed a sharper tension. Caregivers, especially those unsure of middle school mathematics, valued content-level suggestions because they reduced the risk of saying the wrong thing. But when system-generated motivational language was presented as wording a caregiver could send, students pushed back. Nine of 16 questioned whether the messages were AI-generated, and three of seven caregivers who commented on tone described them as scripted or inauthentic. The authors distinguish translating a trace into an explanation of difficulty from translating it into social language attributed to another person. The first can be helpful; the second can damage the relationship the message is meant to support. Making system authorship visible and letting caregivers adapt suggested language are the design responses the study recommends.

## From visibility to intervention

The paper's contribution is to treat actionability as role-specific. A signal's value depends on who interprets it, what decision it supports, and who has authority to act. For learning analytics, that means family coordination becomes a design concern alongside prediction and visualization. The authors also flag equity: caregiver-facing systems assume time, attention, device access, and language access, and frequent monitoring or synchronous participation can add burden rather than remove it. They call for studies that test whether particular representations improve support decisions, not just whether families prefer them, and that measure caregiver burden alongside student persistence, help-seeking, goal revision, and learning. The prototypes are design probes, not outcome evidence, and the paper says so.

## What this means for practice

- **Instructors.** When sharing tutoring data with families, pair progress indicators with a concrete learning target and a specific next step, rather than sending a bare mastery percentage.
- **Educational technology developers.** Make notification authority configurable and visible to both student and caregiver, and show clearly when a message was generated by the system.
- **Learning analytics designers.** Separate the visibility layer from the intervention layer: a caregiver who can see progress should not automatically control goal changes or help activation.
- **Parents and families.** Ask students which information they are comfortable sharing and when they want help activated; the study's students valued that control more than more monitoring.

## Limitations

- The sample was 10 caregivers and 16 students who volunteered through a university outreach center, social media, and email lists, so self-selection is likely.
- Most caregivers were women, and participants identified primarily as White or Asian; the study did not collect household income, caregiver education, or work schedules.
- Some workshop activities were conducted jointly, which may have shaped what students said in front of caregivers.
- The two prototypes differed in fidelity: one used simulated data in a Figma mockup and the other was functional inside a tutor.
- The tutor covered structured linear equations, so the findings may not transfer to less structured domains such as writing or reading.

## Citation

Borchers, C., Yan, Z., Peng, C., Lawrence, L., & Aleven, V. (2027). [*Family-Facing Learning Analytics in AI-Supported Math Homework: Between Visibility and Agency*](https://arxiv.org/abs/2612.14109). In *Proceedings of the 17th International Conference on Learning Analytics and Knowledge (LAK 2027)*. arXiv:2612.14109.
