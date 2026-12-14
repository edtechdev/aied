---
title: "Optimizing Tutor LLMs for Pedagogy While Maintaining Student Engagement"
created: "2026-12-14T04:14:41-05:00"
updated: "2026-12-14T05:18:07-05:00"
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
---

> **Synthesis:** Tutors trained by [[reinforcement-learning|reinforcement learning]] against a simulated student inherit that student's willingness to keep talking. When the authors replace the always-cooperative assistant model with a user model that can lose interest and quit, a previous state-of-the-art tutor abandons its own no-answers policy — leaking solutions in 53.2% of dialogues against 8.2% before — and the student leaves 22.4% of the time. Their fix is to reward each tutor turn twice: for learning, scored by an [[llm|LLM]] judge, and for engagement, read for free from the student simulator's probability of ending the conversation. On easier problems the combined tutor improves engagement, learning, quit rate and leak rate over the prior tutor; on harder problems the engagement reward buys retention at a measurable cost in judged learning. The paper's value to practice is less the trained models than the diagnostic: a tutor's competence is now conditional on the student it was trained and tested against, and almost every published evaluation uses a student that never leaves.

## Key Findings

1. **A pedagogically trained tutor drops its own policy under pressure.** TutorRL-7B, trained to withhold answers, leaks in 8.2% of dialogues when its student is the cooperative Llama-3.1-8B it was trained with, and in 53.2% when the student is a user model that can disengage; 22.4% of those conversations end before the turn limit because the student quits.
2. **Simulated students are systematically more engaged than real ones.** Across seven educational-dialogue corpora scored blind on a 0–4 rubric, real student with real tutor averaged 2.06 behavioral, 2.09 affective and 1.37 cognitive; real student with LLM tutor 2.48, 2.42, 1.87; LLM student with real tutor 2.79, 2.68, 2.26; LLM with LLM 2.99, 2.98, 2.65. Every synthetic side raises the score, and fully synthetic dialogues score highest on all three dimensions.
3. **Engagement can be measured without a judge.** The engagement reward is the student simulator's probability of emitting its end-of-conversation token on the next turn, turned into a quit surprisal and rescaled to [0, 1] — one forward pass, no decoding, no LLM call. It correlates only 0.25 with the judged learning reward, where a judged engagement rubric correlated 0.61 and effectively counted learning twice.
4. **Two rewards per turn, with credit assigned per turn.** Each tutor turn is scored, not each dialogue: a leak gate zeroes the rest of the dialogue once the solution is given away, a truncation flag zeroes turns cut off at the 512-token cap, role-drifting student turns are resampled, and a padded group baseline compares each turn with the group mean at the same index. Staying in the dialogue therefore earns advantage without any separate survival bonus.
5. **On easier problems the combination wins on every axis.** Against TutorRL-7B with the same UserLM student, the combined tutor reaches 0.492 engagement (against 0.400), 0.142 judged learning (0.080), a 0.046 quit rate (0.258), a 0.011 leak rate (0.063) and 14.5 messages per dialogue (12.0). Even a modest engagement weight does most of the work: moving from learning-only to w = 0.25 raises engagement from 0.40 to 0.49, learning from 0.106 to 0.142, cuts the quit rate from 0.24 to 0.05 and the leak rate from 0.086 to 0.011.
6. **Engagement is what preserves the turns in which learning happens.** The base model loses 39% of students after its first turn and 58% by turn 7; learning-only training retains 76%, and the two engagement-containing arms retain 95–97% through the final turn. The learning reward for learning-only training peaks by turn 3 and falls to 0.10 by turn 7, because a leaked solution earns no further learning credit and a departed student has no later turns.
7. **The ranking survives judges and raters never used in training.** Rescoring with Qwen3-32B and Gemma-3-27B-IT reproduces the ordering (Spearman 0.92–1.00 for learning, 0.93–0.97 for engagement), and in a blind pairwise study 20 human raters prefer the combined tutor on engagement in 54% of pairs against 26%, on learning in 56% against 27%, and overall in 64% against 36%, while finding answer-giveaway in 21% of its chats against 35% of TutorRL's.

## What the study tests, and what it assumes

The setup is [[intelligent-tutoring|intelligent tutoring]] training, not classroom instruction. Two tutors are trained with GRPO (eight rollouts per problem, six problems per step, at most fifteen messages per dialogue): Qwen2.5-7B-Instruct against UserLM on Big-Math problems with an engagement weight of 0.25, and Qwen3-8B against OSIM on the harder OpenR1 set with a weight of 1. Evaluation is 500 held-out problems per dataset, one dialogue each, scored by an LLM judge (gpt-oss-20b) on engagement, learning, quit rate, dialogue length and leak rate.

Both halves of the reward are proxies, and the paper says so. The student is a general-purpose user model trained on real turns from chat logs, not a learner model: it can lose interest, but what it finds interesting is what chat users found interesting. That places the work squarely in [[simulating-students|student simulation]], with the difference that the simulator is a training signal rather than an evaluation fixture. The learning reward scores the *simulated student's* reply on solution progress, understanding and misconception repair — a judge reading a model's imitation of a student, not a measurement of anyone's learning. The engagement rubric's external check is modest: the judge's affective score correlates with human interestingness ratings at ρ = 0.13 (p = 0.006) on real tutoring dialogues.

## The trade-off appears with the harder problem set

On the OSIM student the picture inverts in one place and holds in another. Learning-only training scores highest judged learning of any model at 0.374, but it gives away the solution in 17.5% of its turns and loses 47% of its students; the combined tutor drops to 0.300 judged learning while cutting leakage to 0.031 and the quit rate to 0.352. Its quit rate still looks worse than TutorRL's 0.260, and the authors trace that entirely to students who leave *after* solving: OSIM ends the conversation when it is done, and fewer students abandon the combined tutor unfinished than abandon TutorRL (10% against 13%). With post-quit turns counted as zero engagement, the combined tutor still scores higher on engagement than TutorRL with either student.

That asymmetry is the honest summary: when the student model is cooperative enough that leaking is survivable, adding [[student-engagement|engagement]] gains on all axes; when the problems are hard enough that a student would rather leave than continue, the engagement reward trades judged learning for retention. The authors' own reading is that the balance is a design choice for the deployment, which is why they release one tutor per difficulty rather than a single configuration.

## What this means for practice

- **Platform teams and procurement.** Ask how a tutoring product was evaluated and against what student. If the evaluation student always responds and never leaves, the leak rate it reports is a best case, and the published 8.2%-to-53.2% shift is what that best case is worth when a real student disengages.
- **Anyone fine-tuning or prompting tutors.** Optimize engagement as a separate, per-turn signal rather than folding it into a single end-of-dialogue score. Per-turn credit is what makes the later turns count, and later turns are where learning happens once the first hint lands.
- **Instructors assigning an AI tutor.** A session that ends early is not a failed lesson; it is a signal that the tutor's first turns were not worth continuing. The paper's retention curves are the clearest available picture of how quickly a tutor without an engagement objective loses students — most of the loss happens by the first two turns.
- **Evaluation designers.** Report quit rate alongside learning: a tutor that teaches well to the students who stay can look strong while losing half its audience, which is exactly the learning-only configuration here.
- **Researchers building simulated students.** The student simulator is the training signal, so its flaws become the tutor's: a cooperative student teaches a tutor to hand over answers, and the fix is to model disengagement explicitly rather than to prompt the student to be enthusiastic.

## Limitations

- Both students are general-purpose user models trained on chat logs rather than learners; engagement measured against them is a proxy for human disengagement, not a sample of it.
- The judged learning score reads the simulated student's in-dialogue behavior, so neither the training reward nor the reported learning outcome is a measure of real student achievement.
- The human evaluation uses 20 crowdsourced raters on 100 synthetic dialogues with a stated correct answer; it validates tutor preference and perceived leakage, not learning.
- Everything runs on math problems in English with two 7–8B base models, so the reward balance and the leak rates are evidence about this training setup rather than about tutoring generally.
- Quit rate is ambiguous under OSIM, where a student leaving often means the problem is solved; the paper separates unfinished exits (10% against 13%) but reports the raw rate as the headline metric.
- The engagement reward is read from a model's token probabilities, so a simulator that quits for the wrong reasons teaches the tutor to avoid whatever preceded the quit.

## Citation

Li, X., Macina, J., Geiping, J., & Sachan, M. (2026). [*Optimizing Tutor LLMs for Pedagogy While Maintaining Student Engagement*](https://arxiv.org/abs/2612.14193). arXiv preprint arXiv:2612.14193. https://doi.org/10.48550/arXiv.2612.14193
