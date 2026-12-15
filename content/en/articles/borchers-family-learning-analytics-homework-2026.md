---
title: "Family-Facing Learning Analytics in AI-Supported Math Homework: Between Visibility and Agency"
created: "2026-12-10T09:10:07-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Borchers et al. (2027) take [[learning-analytics|learning analytics]] into a setting it has rarely studied: the family, where a [[parents-and-families|caregiver]] and a student look at the same homework data at home. The design study built two [[intelligent-tutoring|intelligent tutoring]] prototypes for [[math-education|middle school algebra]] — a shared [[self-regulated-learning|goal-setting]] display with configurable caregiver notifications, and an instructional conversation view that turned [[problem-solving|problem-solving]] traces into suggested messages a caregiver could send. Across two workshops and six remote [[qualitative-research|interviews]] with students and caregivers, both groups wanted progress information tied to what the student was actually working on, but they read the same data differently. Caregivers wanted enough context to decide when and how to help; students wanted [[agency|control]] over when help was activated and often rejected system-generated [[motivation|motivational]] language presented as a parent's voice. The authors treat this as a design problem for family-facing analytics rather than an outcome finding, since the prototypes were tested for preference, not for learning.

## Key Findings

1. **Caregivers wanted curriculum-anchored progress.** They preferred a [[curriculum-design|curricular reference]] — whether a student had an eighth-grade level of understanding — over raw mastery bars they could not interpret.
2. **Students and caregivers read the same data differently.** Students valued flexibility to revise goals as their performance changed; caregivers often treated the same progress data as information for monitoring and accountability.
3. **Caregivers wanted guidance tied to the current error.** Most preferred recommendations anchored to what went wrong and what to try next; only a minority also wanted motivational messages.
4. **Students doubted system-written encouragement.** Many questioned whether suggested messages were AI-generated and described some wording as sounding like a computer or unlike what a parent would say.
5. **Students wanted control over when help reached a caregiver.** They wanted a say over when caregiver involvement was activated, and one described close parental monitoring as "helicoptery."
6. **Explanation prompts beat praise.** Both groups valued prompts that asked students to explain their reasoning, such as "walk me through it," more than praise for correct answers.
7. **Visibility and intervention are separate layers.** The authors' central design claim is that a caregiver can see progress without automatically gaining control over goals, notifications or help.

## Two prototypes, two family roles

The Shared Goal-Setting prototype was an interactive Figma mockup using simulated tutoring logs. It displayed problems completed, unassisted accuracy, and estimated skill mastery as line and ring graphs, and it let students and caregivers configure when notifications were sent. The Instructional Conversation Support prototype was functional inside Lynnette, a linear-equation tutor built with the Cognitive Tutor Authoring Tools. It showed caregivers the student's current steps, hint use, accuracy, and up to three viable next steps, alongside AI-generated message suggestions that updated at most once every 30 seconds. Students could request caregiver support with a button. The prototypes therefore tested two different family moments: asynchronous progress monitoring and in-the-moment homework help.

## What caregivers and students wanted

Caregivers wanted to know whether help was needed and what the help should address without having to diagnose the mathematics themselves. A mastery percentage was less useful than a statement of which questions went wrong and where the student needed support. One caregiver asked for a reference that could indicate whether a student had an eighth-grade level understanding of a skill. Students were more interested in revising goals as they progressed, and they valued clear, curriculum-aligned evidence of growth. The same dashboard could therefore support two different decisions: caregivers read it as a monitoring and accountability tool, while students read it as a basis for adjusting their own goals. That divergence is the design problem the paper names.

## Messages that sounded like a computer

The instructional prototype exposed a sharper tension. Caregivers, especially those unsure of [[secondary-education|middle school]] mathematics, valued content-level suggestions because they reduced the risk of saying the wrong thing. But when system-generated motivational language was presented as wording a caregiver could send, students pushed back. Nine of 16 questioned whether the messages were AI-generated, and three of seven caregivers who commented on tone described them as scripted or inauthentic. The authors distinguish translating a trace into an explanation of difficulty from translating it into social language attributed to another person. The first can be helpful; the second can damage the relationship the message is meant to support. Making system authorship visible and letting caregivers adapt suggested language are the design responses the study recommends.

## From visibility to intervention

The paper's contribution is to treat actionability as role-specific. A signal's value depends on who interprets it, what decision it supports, and who has authority to act. For learning analytics, that means family coordination becomes a design concern alongside prediction and [[visualization|visualization]]. The authors also flag [[equity-in-ai-education|equity]]: caregiver-facing systems assume time, attention, device access, and language access, and frequent monitoring or synchronous participation can add burden rather than remove it. They call for studies that test whether particular representations improve support decisions, not just whether families prefer them, and that measure caregiver burden alongside [[student-support-and-success|student persistence]], [[help-seeking|help-seeking]], goal revision, and learning. The prototypes are design probes, not outcome evidence, and the paper says so.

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
- The tutor covered structured linear equations, so the findings may not transfer to less structured domains such as [[writing-education|writing]] or reading.

## Citation

Borchers, C., Yan, Z., Peng, C., Lawrence, L., & Aleven, V. (2027). [*Family-Facing Learning Analytics in AI-Supported Math Homework: Between Visibility and Agency*](https://arxiv.org/abs/2612.14109). In *Proceedings of the 17th International Conference on Learning Analytics and Knowledge (LAK 2027)*. arXiv:2612.14109.
