---
title: "Scaling Dialogic Science Communication Training With Large Language Models"
created: "2026-12-11T14:41:53-05:00"
updated: "2026-12-11T15:40:00-05:00"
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
---

> **Synthesis:** Yacobson, Baram-Tsabari, and Amir (2026) built DiaLogic, a GPT-4o voice agent that plays a curious layperson, and put 37 Israeli science students through two five-to-eight-minute conversations with AI feedback in between. Expert raters scored the transcripts against Prodigy, a 15-feature framework for productive dialogue. Overall performance rose from 0.20 to 0.30 on a −1 to 1 scale, with significant gains in content, rapport, and listening but none in integrity and humility. The same simulator praised students in 90.5% of conversations and absorbed their jargon in a quarter of them, which is where the training stopped.

## Key Findings

1. **Three of four dimensions improved; one did not.** Expert-rated overall performance rose by a tenth of a point on a three-point scale, a gain the paper calls small but consistent. Content rose from 0.42 to 0.49, interpersonal rapport from 0.18 to 0.33, and perspective-taking and listening from 0.09 to 0.25, each by a margin the paper reports as significant. Integrity and humility went from 0.11 to 0.13, the only dimension that did not move.
2. **Students named the changes raters measured, without being taught the framework.** Twenty-seven of 37 reported improvement (75% as printed); six were mixed, three saw none. Asked what they altered, 16 (43%) named content moves such as concision, nine (24%) rapport moves such as empathy, and nine (24%) listening moves such as open questions; none named integrity.
3. **Confidence and feedback were the perceived benefits.** Twenty (54%) said explaining their research aloud clarified the message and raised confidence, 16 (43%) called the feedback concrete and actionable, seven (19%) valued practicing without judgment, and six (16%) said the dialogue advanced their thinking.
4. **Two of three complaints appeared in the transcripts.** Seven (19%) found the layperson unconvincing, and raters found expert-level comprehension of jargon in 18 of 74 transcripts (24%). Five (14%) found the praise excessive; the simulator opened two or more utterances with unqualified praise in 67 of 74 (90.5%). Ten (27%) missed nonverbal cues, which transcripts cannot show.
5. **The rating was reliable but not blind.** Two evaluators independently coded 36 transcripts (49% of 74) at 87% agreement (Cohen's κ = 0.70); the first author, who wrote the simulator prompt, coded the rest.

## Study Design & Method

The study was an exploratory pre-post trial with 37 participants from two Israeli universities: four undergraduates, 14 master's students, 18 doctoral students, and one postdoctoral fellow; 28 women and nine men. Thirty came through a science communication course that counted simulator practice as an assignment; seven volunteered after an open call. All worked unmoderated at home, in English or Hebrew.

Each held two voice conversations with DiaLogic, a GPT-4o system prompted to play a curious layperson who asks one question at a time. One preset male voice controlled for voice quality; chat history and memory were disabled between sessions. Conversations ran five to eight minutes, ending when the participant judged them complete. Between them the simulator produced feedback on strengths and weaknesses from a structured prompt embedding Prodigy: 15 features under content, rapport, perspective-taking and listening, and integrity and humility.

Each feature was scored 1 (good), 0 (neutral), or −1 (poor), averaged into four dimension scores and an overall mean; differences were tested with the Wilcoxon signed-rank test. Self-report came from a 15-item questionnaire drawing on EDUCATOOL and UTAUT, with four open-ended items analyzed thematically by the first author alone.

## The gains tracked what a cooperative partner can reward

The scale explains the effect size. A feature earns 1 for good, 0 for neutral or irrelevant, and −1 for poor, so a mean of 0.18 does not describe poor performance; it describes a conversation in which most features of that dimension were never observed. The climb from 0.20 to 0.30 is a handful of features moving from absent to present, not a class learning to communicate well. Content, the dimension with the most room above zero, finished at 0.49, about half its features demonstrated.

What makes the shift interesting is how it traveled. Participants never saw Prodigy; they received prose feedback derived from it and, unprompted, described their revisions in its vocabulary: concision, empathy, open questions. The framework needed no teaching because it lived in the prompt that generated the feedback: that is the actual scaling claim. One expert rubric, written once, reached 37 learners in 37 rooms with no expert present, answering the resourcing problem the paper opens with.

The dimension that failed marks the limit: the integrity and humility dimension requires a partner who doubts you, asks something you cannot answer, or signals that your certainty is unearned. DiaLogic supplied none of that. It opened at least two utterances with unqualified praise in 90.5% of conversations and, in a quarter of transcripts, met specialized terminology with equally specialized language: "Ah, Marangoni flow! That's the flow driven by surface tension gradients, right?" A student cannot practice conceding uncertainty to a partner who expresses none, or saying "I don't know" to a partner who supplies the answer. The null is structural, not a matter of dose. More sessions against the same agreeable partner would buy more of the same gains and the same zero.

The same defect contaminates the headline measure. Clarity was scored from transcripts by raters who knew what the words meant, while the partner who was supposed to need clarity had already shown it did not. In the 24% of conversations where jargon passed unchallenged, a student could earn clarity credit for an explanation no layperson would have followed. The dimension that improved most is the one whose criterion was least intact where it was measured.

## Connection to the broader knowledge base

This is rehearsal infrastructure for [[speaking-and-presentation]], where practice time is scarce and a room of listeners is expensive. It adds a design pattern to the [[feedback]] literature: the model plays the interlocutor and writes the critique, so improvement is bounded by what the role allows. For [[generative-ai]] it is simulation rather than generation, and its failure mode is role drift. It belongs with [[assessment]] work on rater-mediated tasks, where a human rubric scores a machine-mediated artifact. The unstated [[ai-literacy]] lesson: students learned to read feedback from a system whose comprehension they could not trust.

## What this means for practice

- **Course instructors.** Add a skeptical variant: a partner who doubts a claim and asks for evidence. The untrained dimension is the one agreeableness deletes.
- **Science communication trainers.** Read the transcript beside the AI feedback; jargon that sailed past the simulator takes a human two minutes to catch and the tool cannot flag it.
- **Program directors.** Treat the simulator as practice capacity, not curriculum: it scales repetitions of a framework that still has to be taught, named, and assessed by a person.
- **Tool developers.** Log whether the simulated layperson requested clarification and report that rate as a validity check on clarity scores, not a model quirk.
- **Assessment leads.** Do not read a 0.10 gain on a −1 to 1 scale as an effect size without the distribution; on a three-point scale it can be three behaviors appearing at once.

## Limitations

The authors call this a proof of concept: no control group, no randomization, a convenience sample of 37, a single session measuring immediate change, and 30 participants practicing for course credit. One model was tested, GPT-4o, known for sycophancy. One scenario was tested, the easy one: an interested, responsive layperson. Transfer, durability, and the two languages went uncompared.

Three constraints come from outside. The first author wrote the prompt, analyzed the questionnaires, and coded most transcripts; nothing was independent of the designer. Reliability covered half the corpus; the rest was single-coded. The thematic analysis rests on four open items read by one analyst, no second coder.

The reporting has gaps. The self-report split sums to 36 of 37, and the share reporting a change does not match the 75% printed twice. The abstract counts 37 "students" though one was a postdoctoral fellow. Table 1's p-values fall implausibly fast for its statistics: W = 35.5 carries p = .015 and W = 36.0 carries p < .001, half a rank apart but more than an order of magnitude apart, hard to reconcile within one sample of 37. The direction survives; read the numbers as approximate.

## Citation

Yacobson, E., Baram-Tsabari, A., & Amir, O. (2026). *Scaling Dialogic Science Communication Training With Large Language Models*. Science Communication, 1–21. https://doi.org/10.1177/10755470261482040
