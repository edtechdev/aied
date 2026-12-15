---
title: "Psychological barriers and learner-centered design of AI-supported online learning"
created: "2026-12-08T03:13:53-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
pedagogy: [online-teaching-and-learning, self-regulated-learning]
technology: [generative-ai, adaptive-learning]
assessment: [formative-assessment, ai-feedback-quality]
audience: [instructional designers, instructors, administrators]
level: [higher ed, adult learning]
research_method: [theoretical analysis]
page_kind: [framework]
evidence_context: educational
sources: ['raw/papers/shen-psychological-barriers-ai-online-learning-2026.md']
source_url: "https://doi.org/10.17148/IMRJR.2026.031101"
doi: "10.17148/IMRJR.2026.031101"
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Shen and colleagues propose a learner-centered framework for [[online-teaching-and-learning|online learning]] that starts from five psychological difficulties — [[self-regulated-learning|regulating study]], sustaining [[cognitive-psychology|attention]], maintaining relationships, using [[feedback|feedback]], and fitting study into daily life — and maps each to a possible AI-supported design response. The framework is a conceptual synthesis, not a tested intervention: it offers a structured way to ask what a tool is supposed to help a learner do, and which risks its support creates.

## Key Findings

1. **Online learning transfers structure to the learner.** Without a timetable, a physically present [[teacher-role|teacher]], and informal peer contact, [[learners|learners]] must organize pacing, recover attention after interruptions, and interpret feedback with less immediate support.
2. **The paper groups the difficulties into five areas.** They are motivation and self-regulation, cognition and attention, social relationships, feedback and [[self-efficacy]], and contextual demands and perceived value.
3. **Each barrier is paired with a design direction.** The proposals are adaptive guidance, support for resuming interrupted work, social-presence and [[collaborative-learning|collaboration]] support, intelligent formative feedback, and context-sensitive [[recommender-systems-and-learning-paths|learning pathways]].
4. **Resumption support is the least developed idea in most online courses.** A short recap of the last point, the unresolved question, and the next step could reduce the cost of returning after an interruption, especially for adults studying around work and family.
5. **The same support can become a burden.** Frequent prompts, opaque recommendations, automated replies that displace human contact, and data collection beyond what a task needs can undermine the autonomy the design is meant to support.
6. **The framework has no outcome evidence.** It is a synthesis of existing theory and research, not a [[meta-analysis-systematic-review|systematic review]] or an empirical test, and the authors present its relationships as proposals for later study.

## Five barriers in online study

The first barrier is [[motivation|motivational]] and self-regulatory. Online learners decide when to return to a recorded lesson, how to allocate time, and whether their progress is adequate. Learners with established study strategies may use that freedom well, while others can fall behind through small postponements that accumulate. The authors connect this to [[self-regulated-learning|self-regulated learning]]: goal setting, time management, monitoring, effort regulation, and strategy adjustment.

The second is cognitive and attentional. Working memory is limited, interfaces can add unnecessary [[cognitive-load-theory|load]], and study interrupted by messages, household tasks, or work obligations requires the learner to reconstruct where they were. Replaying a video may reflect an attempt to recover a lost train of thought rather than unfamiliarity with the material.

The third is social and relational. Discussion boards and video meetings make communication possible, but learners may still feel detached from teachers and peers. A learner may hesitate to ask a basic question when unsure whether anyone will reply, and unstructured discussion can leave participation shallow.

The fourth concerns feedback and self-efficacy. A score or a mark that an answer is wrong confirms a problem without explaining its cause. When learners cannot identify what went wrong, they may interpret difficulty as evidence of low ability. Feedback that names the error, explains what needs attention, and suggests a feasible next step gives them a different basis for continuing.

The fifth concerns context and perceived value. Work schedules, caregiving, financial pressure, and limited study space affect how much time and attention a course receives. Learners also judge whether the course is worth the demand. A pathway that ignores those conditions can make flexibility feel like abandonment.

## Five design directions

[[adaptive-learning|Adaptive guidance]] would use stated goals, completed work, and evidence of understanding to suggest a manageable next step. The authors emphasize presenting several reasonable options with a brief explanation rather than a single opaque recommendation. Completion rates, logins, and clicks describe activity but say little about comprehension, so guidance based only on those signals can mislead.

Resumption support would preserve the point reached in a task, identify the unresolved question, and offer a short recap or preparatory activity on return. The assistance should be brief, optional, and quiet during sustained work. The authors argue that this function deserves more attention than it usually receives because interruptions are a normal condition of adult online study, not an exception.

Social-presence support would help learners find collaborators, prompt a stalled discussion, organize contributions for newcomers, or alert an instructor to an unanswered question. The framework keeps the relationship central: if most visible replies come from an automated system, students may get quick information while feeling more detached from the group.

Intelligent [[formative-assessment|formative feedback]] would identify recurring errors, offer graduated hints, and connect an activity to earlier work. Routine errors may be suitable for immediate automated explanation, while ambiguous reasoning or persistent frustration may require teacher involvement. The level of assistance should be adjustable so that detailed hints do not arrive before the learner has had a chance to think.

Context-sensitive pathways would adjust task length and emphasis to the time and goals a learner has available, while keeping the required objectives clear. A ten-minute block might support a short review; a longer block might support [[problem-solving|problem solving]]. Progress records could connect completed work with the skills or goals the learner is pursuing.

## Conditions that decide whether support helps

The framework's proposals depend on [[agency|learner control]], teacher judgment, and responsible data use. Learners need to be able to question a recommendation, choose another strategy, or turn an assistance feature off. Teachers need enough information to interpret a signal: a missed assignment may reflect misunderstanding, competing responsibilities, or difficulty navigating the course, and the appropriate response differs.

The data question is part of the design, not a compliance add-on. Personalized guidance may draw on schedules, performance, preferences, and study behavior. The authors argue for collecting only what an intervention needs, explaining how recommendations are generated, and giving learners a way to understand and influence the use of their records. They also warn that activity metrics can be mistaken for learning, and that evaluation should include confidence, autonomy, [[trust|trust]], and regulation rather than only completion.

## What the framework does not show

This is a conceptual paper. The authors describe it as a synthesis of theory and research rather than a systematic review, and they did not collect learner data or test any of the design proposals. The five barrier categories and five design directions are analytical distinctions; real difficulties overlap, and a single intervention may affect several at once.

The framework also concentrates on [[higher-ed|higher education]], [[adult-learning|adult learning]], and [[professional-training|vocational training]]. Younger learners, different disciplines, and different cultural settings may need different forms of support. The next step is empirical: compare returning to an interrupted lesson with and without a resumption prompt, examine how learners use adaptive recommendations, and test whether feedback changes subsequent performance and confidence.

## What this means for practice

- **Instructional designers.** Start with the learner's difficulty rather than the tool's feature list. A progress dashboard, a reminder, and a discussion prompt are different interventions and need different evidence.
- **Instructors.** Build resumption into asynchronous courses: a short "where you left off" note, the unresolved question, and one manageable next step. Keep it optional and quiet during sustained work.
- **Administrators.** Treat data collection and automated recommendation as [[governance|governance]] decisions. Learners should know what is collected, why, and how to challenge a recommendation that misrepresents their situation.
- **Researchers.** Test one design claim at a time. A resumption prompt should be judged by whether it makes returning easier; a feedback intervention by whether learners understand the error and can act on it.

## Limitations

- The paper is a conceptual synthesis with no new data, no formal systematic-review protocol, and no test of the proposed design relationships.
- The five barrier categories and five design directions are analytical groupings; the paper does not establish that they are exhaustive or independent.
- The discussion is centered on higher education, adult learning, and vocational training, with limited attention to younger learners and cross-cultural variation.

## Citation

Shen, L., Yamaguchi, K., Pang, T. Y., Theh, S.-T., Teng, B. T., & Miyashita, Y. (2026). [*Psychological barriers and learner-centered design of AI-supported online learning*](https://doi.org/10.17148/IMRJR.2026.031101). International Multidisciplinary Research Journal Reviews, 3(11).
