---
title: "MetaPlan: GenAI Scaffolding as Metacognitive Support in Task Management for University Students with ADHD"
created: "2026-12-22T09:06:58-05:00"
updated: "2026-12-22T09:12:30-05:00"
type: article
authors: ["Zhu, Z.", "Zhang, X.", "Xu, Y.", "Luo, Y."]
published: "2026-12-20"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.33599"
doi: "10.48550/arXiv.2612.33599"
sources: ['raw/papers/zhu-metaplan-genai-metacognitive-adhd-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [learning sciences]
level: [higher ed, undergraduate, graduate]
audience: [instructors, administrators, educational technology developers, researchers]
foundations: [cognitive-offloading]
pedagogy: [metacognition, self-regulated-learning, scaffolding, student-ai-interaction, executive-function]
technology: [generative-ai, llm, conversational-ai]
assessment: [self-report-measures]
ethics: [neurodiversity, accessibility]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
---

> **Synthesis:** Zhu et al. (2026) developed MetaPlan, a task-management tool that embeds [[generative-ai|GenAI]] [[scaffolding|scaffolding]] across task initiation, execution, and reflection for university students with ADHD, and deployed it for two weeks with 22 students. Self-reported [[metacognition|metacognitive]] knowledge and regulation both rose significantly, as did four of five task-management ratings, though the study had no control group and task completion was unrelated to those gains. Logs and interviews show students treated the AI's suggestions selectively: they chose a suggested first step in most initiation events, used stuck-point conversations to name what was actually blocking them, and saw previously unrecognized work patterns in their activity data. The authors argue that GenAI support should let students choose when and how to reflect, and should ground reflection in the student's own behavioral traces.

## Key Findings

1. **Self-reported metacognition rose over two weeks.** Knowledge of cognition and regulation of cognition both increased significantly on the 19-item Metacognitive Awareness Inventory, with the larger gain in knowledge of cognition.
2. **Four of five task-management ratings improved.** Next-step clarity, distraction awareness, task re-engagement, and reflection and adjustment rose across the three check-ins; task prioritization did not change.
3. **Task completion was unrelated to those gains.** Participants completed 72% of the tasks they logged, and completion rates showed no significant association with metacognitive scores or task-management ratings.
4. **Students treated first steps as suggestions.** They accepted the suggested first step in 58% of 599 initiation events, sometimes skipping it as too small and sometimes extending it into a plan for the next actions.
5. **Stuck points became a conversation.** Students logged 145 stuck points and opened a support conversation in 77% of them, using it to name the real barrier, express emotion, and adjust strategy.
6. **Activity data sometimes revised students' beliefs.** Viewing their computer-use traces with AI highlights, students discovered when and where they actually worked best, contrary to what they had assumed.
7. **Students rarely revisited their mood records.** All 22 logged mood daily, but few went back to the entries, and one participant found the scale could not separate low mood from anxiety.

## What MetaPlan does

MetaPlan is a Windows task-management tool with three linked phases. In task initiation, it offers a first concrete step, drawn from an AI-generated suggestion or from the student's own earlier entries, which the student can accept, edit, or skip. In execution, a "Feeling Stuck" button opens a short conversation with a [[conversational-ai|conversational AI]] agent that asks about the obstacle and suggests a next step; it also records active computer use, app usage, and task time. In reflection, a daily or weekly view plots task completion, task time, computer activity, and mood, highlights noteworthy patterns, and invites a conversation about them. The design goal was to keep the student evaluating and deciding rather than following a generated plan, and to make reflection optional and grounded in behavioral traces.

## What the two-week deployment changed

Twenty-two students with a formal ADHD diagnosis (13 [[undergraduate-education|undergraduates]], 7 master's, 2 PhD; aged 19–28) used MetaPlan for 14 days, required to use it on at least four days a week. On the adapted [[metacognition|Metacognitive Awareness]] Inventory, knowledge of cognition rose from 3.17 to 3.70 and regulation of cognition from 3.46 to 3.80, with a large within-person effect for knowledge (dz = 0.92) and a moderate one for regulation (dz = 0.63). Next-step clarity and task re-engagement rose by Day 8 and stayed higher at Day 15, while distraction awareness rose only by Day 15; task prioritization did not change significantly.

The behavioral record is less uniform. Participants logged 1,024 tasks and completed 691 (72%), averaging 2.24 tasks a day and about 132 minutes of task time. Logged stuck points fell sharply from week one to week two (110 to 35), which the authors note could mean fewer difficulties, a lower tendency to log them, or both. Associations between completion rates and the self-reported measures were weak and none was significant.

## How students actually used it

In initiation events, students accepted the suggested first step 58% of the time; 11 of the 22 did so in more than two-thirds of their events, and the likelihood of accepting a suggestion did not change over the two weeks. Students who skipped suggestions said the step was too small to build momentum or came after they had already started, and some used the suggestion as a cue to think through the following steps.

Of the 145 logged stuck points, 112 opened a conversation with the agent, and 76 of those were followed by at least a minute of task activity. Interviews distinguished three uses: clarifying a vague obstacle into a specific one, for instance from "the task is too complex" to "I know what I want to write but not how to elaborate it"; expressing emotion and stepping back from it; and finding a workaround, like standing to finish a task rather than sitting down and losing momentum. Students also adapted suggestions to their own habits, for instance photographing a sticky-note reminder instead of sticking it to a phone case. In reflection, students averaged nearly 10 daily conversations with the agent, and several discovered work patterns that contradicted their assumptions.

## What this means for practice

- **Instructors and advisers.** Offer a prompt that asks a stuck student to describe the obstacle in their own words before offering a plan; naming the real barrier helped students separate a task that felt impossible from one they could start.
- **Student-support and accessibility staff.** Give neurodivergent students tools that let them accept, edit, or skip a suggested step, since students systematically judged and adapted suggestions rather than following them.
- **Educational technology developers.** Ground reflection in the student's own activity traces and keep it optional, and let students choose when to reflect instead of interrupting them for a survey after every task.
- **Researchers.** Measure strategy use at the level of the task and over follow-up, not only pre-post self-report, since this study cannot show whether adjustments persisted.

## Limitations

- There was no control group, so changes in self-reported metacognition and task-management ratings cannot be attributed to MetaPlan.
- The measures are [[self-report-measures|self-report]] and retrospective interviews, and the study did not directly assess whether students carried strategies into later tasks.
- Task-completion and support records depend on students entering tasks and marking completion, leaving their experiences when not using support invisible.
- Eligibility required weekly task-management tool use and at least four hours a day on a Windows computer, so the findings may not extend to less frequent users.
- Participants differed in ADHD medication and co-occurring conditions, and the analysis did not examine whether experiences differed across them.

## Citation

Zhu, Z., Zhang, X., Xu, Y., & Luo, Y. (2026). [*MetaPlan: GenAI Scaffolding as Metacognitive Support in Task Management for University Students with ADHD*](https://arxiv.org/abs/2612.33599). arXiv preprint arXiv:2612.33599.
