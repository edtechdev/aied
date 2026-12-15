---
title: "Scaling Dialogic Science Communication Training With Large Language Models"
source_url: "https://doi.org/10.1177/10755470261482040"
created: "2026-12-11T14:41:53-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/dialogic-science-communication-llm-2026.md']
confidence: medium
contributors: [editor]
evidence_context: educational
discipline: [writing education]
level: [higher ed]
methods: [mixed-methods-research]
research_method: [design and evaluation study]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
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

> **Synthesis:** Yacobson et al. (2026) built DiaLogic, a voice-based GPT-4o [[simulation|simulator]] that plays a curious layperson, and asked a small group of Israeli science students to explain their research twice, with [[ai-feedback-quality|AI feedback]] in between. Expert raters scored the transcripts against a 15-feature framework for productive dialogue. Overall performance and three of four dimensions — content, rapport, and listening — improved; integrity and humility did not move. Students named the same changes without being taught the framework, which suggests the feedback carried the [[rubrics|rubric]]. But the simulator often praised students and sometimes answered their jargon with expert language instead of asking for clarification, so it could not train the one skill it most needed to test. The gain is real but limited. This is a small, uncontrolled proof of concept with one model and one friendly scenario; it shows that a simulator can scale practice and feedback, not that it builds durable skill.

## Key Findings

1. **Three of four dialogue skills improved after one round of AI feedback.** Content, rapport, and listening moved by expert-rated scores; integrity and humility did not.
2. **Students described the same changes the raters scored.** Without seeing the framework, many named clearer explanations, more [[empathy|empathy]], and better listening in their second conversation.
3. **The feedback did the teaching.** Students never saw the framework; it lived in the prompt that generated their feedback, which is what makes the approach scalable.
4. **The simulator was too agreeable to train humility.** It often opened with praise in most transcripts and sometimes matched expert jargon instead of asking what it meant.
5. **Students valued practice without judgment and concrete advice.** Many said explaining aloud clarified their message, raised confidence, and gave them specific next steps from the tool.
6. **One short session cannot show durable change in communication for real audiences.** There was no control group, no delayed test, and only one friendly scenario.

## What the study did

Thirty-seven students from two Israeli [[higher-ed|universities]] took part: four [[undergraduate-education|undergraduates]], 14 master's students, 18 [[graduate-education|doctoral students]], and one postdoctoral fellow. Thirty came through a [[science-education|science communication]] course that counted simulator practice as an assignment; seven volunteered. Each held two five-to-eight-minute voice conversations at home, in English or Hebrew, with the same preset male voice and no memory between sessions. DiaLogic was prompted to play a curious layperson asking one question at a time. Between conversations the system generated feedback on strengths and weaknesses from a structured prompt built on Prodigy, a framework with 15 features under four dimensions: content, interpersonal rapport, perspective-taking and listening, and integrity and humility. Each feature was scored good, neutral, or poor and averaged into dimension scores. Expert raters scored the transcripts; students answered a [[self-report-measures|questionnaire]] after the second conversation. Participants practiced at their own devices and times, the simulator transcribed the conversations, and the questionnaire combined scaled items with four open questions. The feedback named strengths and weaknesses and asked them to consider what to change before conversing again.

## What improved and what did not

Overall scores rose from 0.20 to 0.30 on a scale running minus one to one, where a feature never observed scores zero. Content rose from 0.42 to 0.49, rapport from 0.18 to 0.33, and perspective-taking and listening from 0.09 to 0.25. Integrity and humility barely moved, from 0.11 to 0.13, and that difference was not significant. Twenty-seven of 37 students reported improvement; sixteen named content changes, nine named rapport, and nine named listening, while none named integrity. Students also reported more confidence from explaining aloud, concrete feedback, and a safe place to practice. Transcript analysis showed why the fourth dimension stalled: the simulator rarely doubted a claim, opened conversations with repeated praise in most transcripts, and in about a quarter of conversations understood specialized jargon instead of asking about it. Students also missed nonverbal cues. Some found the layperson unconvincing, some found the praise excessive, and some missed facial expressions, gestures, and eye contact. Reported difficulty and clarity did not differ across the two conversations, but the transcript record showed where the tool's realism broke down.

## Why the pattern matters

The scores are small in absolute terms because a zero means a feature was absent, not that a student performed badly; a tenth of a point is a few behaviors appearing. What makes the approach interesting is how the rubric traveled. Students never saw the 15 features, yet their descriptions of what they changed matched them, because the feedback prompt embedded the framework. That is the scaling claim: one rubric can reach many learners without an expert present. The null dimension marks the limit. A partner who never doubts you cannot let you practice conceding uncertainty or saying "I don't know." The same agreeableness also weakens clarity scores where jargon passed unchallenged: the raters knew what the terms meant, but the simulated layperson did too. Adding sessions with the same friendly partner would buy more of the same gain and the same zero. A delayed test with a real audience is the missing piece; the gain here is immediate. The [[feedback]] is bounded by the role the model can play, which is a design pattern for [[speaking-and-presentation]] and for [[assessment]] of oral work.

## What this means for practice

- **Instructors.** Add a skeptical round in which the simulated partner questions a claim and asks for evidence; the untrained dimension is the one agreeableness removes.
- **Science communication trainers.** Read a sample of transcripts beside the AI feedback; jargon that sailed past the simulator takes a person two minutes to catch and the tool cannot flag it.
- **Program leaders.** Treat the simulator as practice capacity, not a [[curriculum-design|curriculum]]; the framework still needs to be taught, named, and assessed by a person.
- **Tool developers.** Log whether the simulated layperson asked for clarification, and report that rate as a [[assessment-validity|validity check]] on clarity scores.
- **Assessment leads.** Pair simulator ratings with a human-scored presentation or a delayed task; a gain after one feedback round is not evidence of [[transfer-of-learning|transfer]].

## Limitations

- Proof of concept: no control group, no randomization, a convenience sample of 37, one session, and 30 participants practicing for course credit.
- One model (GPT-4o, known for flattery), one scenario (an interested layperson), one voice mode, and no comparison of English and Hebrew.
- Ratings were not blind: the first author wrote the prompt, analyzed the questionnaires, and coded most transcripts; only half the sample was double-coded.
- Self-report counts and some significance values in the paper do not reconcile; treat the exact figures as approximate.
- No delayed test or real audience, so transfer and durability are unknown.

## Citation

Yacobson, E., Baram-Tsabari, A., & Amir, O. (2026). [*Scaling Dialogic Science Communication Training With Large Language Models*](https://doi.org/10.1177/10755470261482040). Science Communication, 1–21.
