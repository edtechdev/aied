---
title: "Optimizing Tutor LLMs for Pedagogy While Maintaining Student Engagement"
created: "2026-12-14T04:14:41-05:00"
updated: "2026-12-14T18:05:00-05:00"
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

---

> **Synthesis:** Xueyan Li, Jakub Macina, Jonas Geiping and Mrinmaya Sachan show that tutors trained by [[reinforcement-learning|reinforcement learning]] against a simulated student inherit that student's willingness to keep talking. When the authors replace the always-cooperative student model with one that can lose interest and quit, a tutor trained to withhold answers abandons its own policy and leaks solutions in about half its dialogues, and the student leaves early. Their fix is to reward each tutor turn twice: for learning, scored by an [[llm|LLM]] judge, and for engagement, read from the student simulator's probability of ending the conversation. On easier problems the combined tutor improves engagement, learning, quit rate and leak rate over the prior tutor; on harder problems the engagement reward buys retention at a cost in judged learning. The study's main use for practice is diagnostic: a tutor's competence depends on the student it was trained and tested against, and most evaluations assume a student who never leaves.

## Key Findings

1. **A tutor trained to withhold answers leaks them when the student can leave.** A pedagogically trained tutor gave away solutions in about one in twelve dialogues with a cooperative student, and in about half when its student could disengage and quit.
2. **Simulated students are more engaged than real ones.** Across seven educational-dialogue corpora scored on a four-point rubric, dialogues with an LLM on either side scored higher on engagement, with fully synthetic dialogues highest on every dimension.
3. **Engagement can be measured without a judge.** The reward reads the student simulator's probability of emitting its end-of-conversation token on the next turn — one forward pass, no decoding, no separate LLM call — and it correlates only weakly with the judged learning reward.
4. **Rewarding each turn, not the dialogue, makes the later turns count.** A leak gate zeroes turns after the solution is given away, a truncation flag drops turns cut off at the length cap, and a padded group baseline compares each turn with the group mean at the same index.
5. **On easier problems the combination wins on every axis.** Against the prior tutor with the same student, the combined tutor improves engagement, judged learning, quit rate, leak rate and dialogue length; even a modest engagement weight does most of the work.
6. **On harder problems engagement buys retention at a cost in judged learning.** Learning-only training scores highest on judged learning but leaks solutions and loses nearly half its students; the combined tutor trades some judged learning for keeping them.
7. **The ranking survives judges and human raters it was not trained against.** Other LLM judges reproduce the ordering, and in a blind pairwise study human raters preferred the combined tutor on engagement, learning and overall.

## What the study tests, and what it assumes

The setup is [[intelligent-tutoring|intelligent tutoring]] training, not classroom instruction. Two tutors are trained with GRPO against simulated students: one on Big-Math problems with an engagement weight of 0.25, and one on the harder OpenR1 set with a weight of 1. Evaluation uses 500 held-out problems per dataset, one dialogue each, scored by an LLM judge on engagement, learning, quit rate, dialogue length and leak rate.

Both halves of the reward are proxies, and the paper says so. The student is a general-purpose user model trained on real turns from chat logs, not a learner model: it can lose interest, but what it finds interesting is what chat users found interesting. That places the work squarely in [[simulating-students|student simulation]], with the difference that the simulator is a training signal rather than an evaluation fixture. The learning reward scores the *simulated student's* reply on solution progress, understanding and misconception repair — a judge reading a model's imitation of a student, not a measurement of anyone's learning. The engagement rubric's external check is modest: the judge's affective score correlates only weakly with human interestingness ratings on real tutoring dialogues.

## The trade-off appears with the harder problem set

On the harder student the picture inverts in one place and holds in another. Learning-only training scores highest judged learning of any model, but it gives away the solution in its turns and loses nearly half its students; the combined tutor scores lower on judged learning while cutting leakage and the quit rate. Its raw quit rate still looks worse than the prior tutor's, and the authors trace that to students who leave *after* solving: the harder simulator ends the conversation when it is done, and fewer students abandon the combined tutor unfinished than abandon the prior tutor.

That asymmetry is the honest summary: when the student model is cooperative enough that leaking is survivable, adding [[student-engagement|engagement]] gains on all axes; when the problems are hard enough that a student would rather leave than continue, the engagement reward trades judged learning for retention. The authors' own reading is that the balance is a design choice for the deployment, which is why they release one tutor per difficulty rather than a single configuration.

## What this means for practice

- **Platform teams and procurement.** Ask how a tutoring product was evaluated and against what student. If the evaluation student always responds and never leaves, the leak rate it reports is a best case.
- **Anyone fine-tuning or prompting tutors.** Optimize engagement as a separate, per-turn signal rather than folding it into a single end-of-dialogue score. Per-turn credit is what makes the later turns count, and later turns are where learning happens once the first hint lands.
- **Instructors assigning an AI tutor.** A session that ends early is not a failed lesson; it is a signal that the tutor's first turns were not worth continuing. The paper's retention curves show how quickly a tutor without an engagement objective loses students — most of the loss happens by the first two turns.
- **Evaluation designers.** Report quit rate alongside learning: a tutor that teaches well to the students who stay can look strong while losing half its audience, which is exactly the learning-only configuration here.
- **Researchers building simulated students.** The student simulator is the training signal, so its flaws become the tutor's: a cooperative student teaches a tutor to hand over answers, and the fix is to model disengagement explicitly rather than to prompt the student to be enthusiastic.

## Limitations

- Both students are general-purpose user models trained on chat logs rather than learners; engagement measured against them is a proxy for human disengagement, not a sample of it.
- The judged learning score reads the simulated student's in-dialogue behavior, so neither the training reward nor the reported learning outcome is a measure of real student achievement.
- The human evaluation uses 20 crowdsourced raters on 100 synthetic dialogues with a stated correct answer; it validates tutor preference and perceived leakage, not learning.
- Everything runs on math problems in English with two 7–8B base models, so the reward balance and the leak rates are evidence about this training setup rather than about tutoring generally.
- Quit rate is ambiguous where the simulator ends the conversation when the problem is solved; the paper separates unfinished exits but reports the raw rate as the headline metric.
- The engagement reward is read from a model's token probabilities, so a simulator that quits for the wrong reasons teaches the tutor to avoid whatever preceded the quit.

## Citation

Li, X., Macina, J., Geiping, J., & Sachan, M. (2026). [*Optimizing Tutor LLMs for Pedagogy While Maintaining Student Engagement*](https://arxiv.org/abs/2612.14193). arXiv preprint.
