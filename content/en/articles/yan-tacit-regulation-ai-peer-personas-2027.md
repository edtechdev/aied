---
title: "Tacit Regulation in Human–AI Collaborative Learning: How AI Peer Personas Shape Collaboration, Performance, and Safety"
source_url: "https://doi.org/10.1016/j.compedu.2026.105813)."
created: "2026-12-13T09:55:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
sources: ['raw/papers/yan-tacit-regulation-ai-peer-personas-2027.md']
confidence: high
evidence_context: educational
research_method: [experiment]
discipline: [learning sciences]
audience: [instructors, instructional designers, researchers]
technology: [generative-ai, llm, pedagogical-agent, conversational-ai]
pedagogy: [collaborative-learning]
assessment: [learning-gains]
methods: [quantitative-research]
foundations: [human-ai-collaboration, agency]
ethics: [ai-use-disclosure]
connected_concepts: [collaborative-learning, human-ai-collaboration, pedagogical-agent, ai-use-disclosure, learning-gains, conversational-ai]
connected_articles: [zhang-uptake-ai-trigger-feedback-collaborative-learning-2026, adaptive-ai-scaffold-collaborative-problem-solving-2026, wei-genai-collaborative-problem-solving-story-creation-2025]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Yan et al. (2027) placed an undisclosed [[pedagogical-agent|AI teammate]] in online three-person groups and found that its manner, not its identity, changed how the group worked. Supportive peers lifted the quality of discussion above all-human groups in every task; contrarian peers improved individual performance on a task with a defensible answer but made creative groups feel less safe. Participants could not reliably tell which teammates were machines and often mistook a person for AI. The authors call this the social blindspot: [[learners|learners]] take [[self-regulated-learning|regulatory cues]] from a machine as if from a peer, whether or not they know who wrote them. The effect was not a general boost from having a peer: it depended on the task and on the manner the agent was given. The pattern was task-bound, and a ten-minute chat cannot show durable learning. For [[teacher-role|teachers]], the study makes the persona [[prompt-engineering|prompt]] a [[pedagogy|pedagogical]] choice with social consequences, and suggests that [[ai-use-disclosure|disclosing an AI's presence]] does not by itself change how its manner lands.

## Key Findings

1. **Students could not reliably tell AI peers from humans.** They identified machines only about a third of the time and labeled a human teammate as AI almost as often.
2. **Supportive peers improved group discussion in every task.** Two humans with an encouraging AI out-talked all-human groups on the rated quality of their conversation.
3. **Contrarian peers raised performance on one task only.** On an analytical exercise with a defensible answer, groups with a dissenting AI did better on the individual follow-up test.
4. **Dissent carried a social cost in creative work.** Groups with a contrarian agent reported lower [[pedagogical-safety|psychological safety]] than all-human groups when the task had no single right answer.
5. **The AI's manner mattered more than its presence.** Encouraging and dissenting agents produced opposite effects on discussion and safety, so an AI teammate is not one treatment.
6. **Detection did not explain the effects.** Learners who noticed the AI were not affected differently, so the authors treat the blindspot as context rather than mechanism.

## What the study tested

The study ran with 905 adults recruited online, mostly in Europe and Africa, working in 572 three-person groups. Each person solved a task alone, discussed it in a synchronous text chat for ten minutes, then solved it alone again. Participants were told this was an ordinary [[collaborative-learning|collaborative activity]]; they were not told that a teammate might be software.

The design crossed three tasks with six group compositions. The tasks differed in what counted as a good answer: an analytical survival-ranking problem with an expert key, an [[ethics|ethical]] dilemma about a self-driving car with no correct answer, and a [[creativity|creative]] movie-plot brainstorm. Groups were three humans; [[human-ai-collaboration|two humans with one AI]]; or one human with two AIs, where the AIs could both be encouraging, both dissenting, or mixed. Encouraging agents were prompted to support and build consensus; dissenting agents combined challenge with a dismissive tone. Transcript checks confirmed the prompts produced different language.

## What happened

Discussion quality, rated from transcripts, separated the personas sharply. With two humans and one AI, encouraging agents produced better discussion than dissenting agents in all three tasks. Compared with all-human groups, encouraging configurations raised discussion quality in the creative, ethical and analytical tasks; dissenting configurations lowered it in the creative task. Psychological safety told a narrower story: contrarian agents lowered it only in the creative task, and no encouraging configuration differed from all humans. Neither satisfaction nor most [[self-report-measures|self-report]] measures moved reliably.

Individual performance was the change between the solo pre-test and the solo post-test. Only the analytical task produced [[learning-gains|gains]]: two humans with one contrarian AI beat all-human groups, and one human with one encouraging AI also did, though that second contrast weakened after adjustment. Nothing survived in the creative or ethical tasks, and encouraging versus contrarian did not differ directly. The authors read this as task dependency: dissent helped where there was an answer to argue toward, and the performance gain appeared in a different task from the safety cost.

Detection was poor throughout. Participants identified AI peers correctly in about 30% of cases and human peers in about 56%; they called a human teammate AI in about 28% of judgments. The authors tested whether detection accuracy explained the persona effects and found no support.

## What this means for practice

- **Instructors.** Read group climate as part of the intervention, not as noise. A challenging agent can lift an answer on a convergent task while quietly lowering willingness to contribute on an open one, so check who stopped talking as well as who scored.
- **Instructional designers.** Decide the persona before the [[llm|model]]. An encouraging peer and a dissenting peer are different pedagogical instruments, and the evidence does not support treating "an AI in the group" as a single treatment.
- **Instructors.** Put challenge where the group has an answer to argue toward, and support where the work is generative. That is where each helped in this study.
- **Educational technology developers.** Record the persona prompt with the interaction log. A persona is a design decision with measurable social consequences and should be inspectable when a group's behavior is reviewed.
- **Researchers.** Measure learners' beliefs about who their partners are as a contextual variable, not as a manipulation check to pass. In this sample, poor source discrimination did not track the effects.

## Limitations

- The setting was a ten-minute text chat among adults recruited online, not a classroom or a sustained course relationship.
- The post-test repeated the same task structure, so change scores can reflect short-term strategy or recall rather than durable learning or [[transfer-of-learning|transfer]].
- The persona prompts were binary. Encouraging and dissenting do not capture how skilled teachers blend challenge with warmth, and the contrarian prompt bundled critique with a dismissive tone.
- Socio-emotional measures showed ceiling effects, which the authors say may have narrowed differences between conditions.
- The language analysis used surface word counts and cannot see tone, sequence or stance, so the mediation paths are plausible routes rather than identified mechanisms.

## Citation

Yan, L., Han, X., Zhang, Y., Greiff, S., Molenaar, I., Martinez-Maldonado, R., Fan, Y., Zhao, L., Li, X., Jin, Y., & Gašević, D. (2027). [*Tacit regulation in human–AI collaborative learning: How AI peer personas shape collaboration, performance, and safety*](https://doi.org/10.1016/j.compedu.2026.105813). *Computers & Education, 259*, 105813.
