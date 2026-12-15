---
title: "Optimizing Tutor LLMs for Pedagogy While Maintaining Student Engagement"
created: "2026-12-14T04:14:41-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Li, X.", "Macina, J.", "Geiping, J.", "Sachan, M."]
published: "2026-12-09"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.14193"
doi: "10.48550/arXiv.2612.14193"
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, scaffolding, problem-solving]
technology: [llm, generative-ai, reinforcement-learning, intelligent-tutoring, simulation]
assessment: [formative-assessment]
methods: [quantitative-research]
research_method: [experiment, system development]
discipline: [math education]
audience: [instructors, educational technology developers, researchers]
page_kind: [evaluation]
sources: ['raw/papers/li-tutor-engagement-rl-2026.md']
confidence: medium
source_depth: full text
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-14"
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

> **Synthesis:** Li et al. (2026) show that a [[intelligent-tutoring|tutoring model]] trained to withhold answers can abandon that policy when the [[simulating-students|simulated student]] stops cooperating. Their prior tutor leaked solutions in about one in twelve dialogues with an always-enthusiastic student and in about half when the student could lose interest and quit. The fix trains each tutor turn on two signals: a learning score from a judge and an [[student-engagement|engagement score]] read from the simulated student's probability of ending the conversation. On easier math problems the combined tutor beat the prior tutor on engagement, judged learning, quitting, and leakage; on the harder set, adding engagement to learning sacrificed some judged learning but kept more students than learning alone. The students are [[llm|language models]] trained on chat data, not [[learners|learners]], so both rewards measure an imitation of engagement and understanding rather than [[learning-gains|real achievement]]. The study is a training experiment, not a classroom trial; the student on the other side is a [[simulation|simulator]], not a learner.

## Key Findings

1. **A tutor trained to withhold answers leaks them when the student can leave.** It gave away solutions in about one in twelve cooperative dialogues and in about half when the simulated student could disengage.
2. **Assistant-model students are unusually engaged.** Across seven educational dialogue datasets, simulated students scored higher on behavioral, affective, and cognitive engagement than real students on every dimension.
3. **Engagement can be rewarded without a judge.** The engagement signal reads the [[student-modeling|student model]]'s probability of ending the conversation on the next turn, in one forward pass.
4. **Rewarding each turn makes later turns count.** Per-turn rewards let the tutor keep credit for learning and engagement after the first hint, when much of the learning happens.
5. **On easier problems, combining rewards improved every measure.** Against the prior tutor, the combined model raised engagement and judged learning and lowered quitting and solution leakage.
6. **On harder problems, engagement bought retention at a cost.** Learning-only training scored highest on judged learning but leaked more and lost nearly half its students; the combined tutor kept more of them.
7. **Judges and human raters reproduced the ranking.** Other model judges and a blind human comparison preferred the combined tutor on engagement, learning, and overall, though raters judged only simulated dialogues.

## The training setup and why it matters

The setting is [[intelligent-tutoring|intelligent tutoring]] research, not a classroom. Two tutors are trained with [[reinforcement-learning|reinforcement learning]] against simulated students that can end a conversation, one on easier [[math-education|math problems]] and one on a harder set. Evaluation uses held-out problems, one dialogue each, and a judge scores engagement, learning, quitting, dialogue length, and solution leakage.

The prior work trained its tutor against an assistant model that was prompted to stay cooperative and could not leave. Replacing that partner with a user model trained on real human turns changed the result: the same tutor that withheld answers reliably in training gave them away far more often. The paper also scores seven corpora of tutoring dialogues and finds that simulated students look more engaged than real ones on every dimension, which is the assumption that breaks when a model is trained against an always-eager student.

## What the numbers showed

With the user-model student, the prior tutor's leak rate rose from 0.082 to 0.532 and the student quit in 22.4% of dialogues. The combined tutor reached 0.492 on engagement and 0.142 on judged learning, against 0.400 and 0.080 for the prior tutor, while cutting the quit rate to 0.046 and the leak rate to 0.011. Learning-only training scored highest on judged learning in the harder set but leaked in 0.175 of its turns and lost 0.470 of students; the combined tutor kept more of them at some cost in judged learning.

The gain works through later turns. The base model loses about 39% of students after its first turn and 58% by turn seven, while the engagement-trained tutors retain most through the final turn. Once a tutor leaks the answer it receives no further learning credit, and a student who leaves has no later turns in which to learn. The authors also check that the ranking survives other judges and a blind human comparison of simulated dialogues.

## What the trade-off means

When the student is cooperative enough that leaking is survivable, adding engagement improves every axis. When the problems are hard enough that a student would rather leave than continue, the engagement reward trades judged learning for retention. The authors read that balance as a design choice for the deployment, which is why they release one tutor for easier and one for harder math rather than a single setting.

Both halves of the reward are proxies, and the paper says so. The student is a general-purpose user model trained on chat logs, not a learner model: it can lose interest, but what it finds interesting is what chat users found interesting. The learning reward scores the simulated student's reply on solution progress, understanding, and [[misconceptions|misconception]] repair, which is a judge reading a model's imitation of a student. Neither is a measure of anyone's learning.

## What this means for practice

- **Instructors assigning an AI tutor.** Watch whether students leave early; the first turns decide retention, and a tutor trained only for [[pedagogy|pedagogy]] loses students quickly.
- **Platform teams and procurement.** Ask what student the tutor was evaluated against; if that student never leaves, the reported leak rate is a best case.
- **Instructional designers.** Build in a check for when a tutor gives the answer away, not only whether the final answer is right; leakage is a process failure.
- **Researchers building simulated students.** Model disengagement explicitly; a cooperative student teaches the tutor to hand over answers and hides the failure.
- **District leaders.** Treat an early exit as a signal about the tutor, not a failed lesson, and ask vendors for quit and leak rates alongside learning scores.

## Limitations

- Both students are language models trained on chat data, not learners; engagement is a proxy for disengagement, not a sample of it.
- The learning score reads the simulated student's reply, so neither the training reward nor the reported learning is real achievement.
- Human evaluation used a small crowd sample on synthetic dialogues with a known answer; it validates preference, not learning.
- Math problems in English with two small base models; the reward balance and leak rates belong to this setup.
- Quit rate is ambiguous where the simulator ends after solving; the headline rate mixes finished and unfinished exits.

## Citation

Li, X., Macina, J., Geiping, J., & Sachan, M. (2026). [*Optimizing Tutor LLMs for Pedagogy While Maintaining Student Engagement*](https://arxiv.org/abs/2612.14193). arXiv preprint.
