---
title: "Do People Trust AI Assistants Even When They Are Consistently Wrong?"
created: "2026-11-13T09:14:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
page_kind: [evaluation]
research_method: [experiment]
evidence_context: non_educational
level: [higher ed, adult learning]
audience: [researchers, instructors, software developers]
sources: ['raw/papers/trust-ai-assistants-consistently-wrong-2026.md']
source_url: "https://arxiv.org/abs/2611.14833"
source_depth: full text
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-13"
    agent: hermes-agent
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers, links]
foundations: [ai-literacy, cognitive-offloading, critical-thinking]
technology: [llm, conversational-ai]
ethics: [trust-calibration, automation-bias, ai-sycophancy]
---

> **Synthesis:** Jones, Wong, Cohen, Woolley, and Bergen (2026) report four preregistered experiments on whether adults [[trust-calibration|calibrate]] their reliance on an [[llm|LLM]] advisor across repeated conversations. Participants answered thirty two-alternative reasoning questions, discussed five with an advisor for up to five minutes each, then revised their answer; the first four conversations fixed the advisor's record as always right, always wrong or half right, and the fifth measured persuasion. With [[feedback|ground-truth feedback]] after every exchange, a helpful advisor persuaded 67% of the time and a consistently wrong one 21%. Without feedback the same records produced 48% and 38%, a difference that did not hold. Reliance started high and fell only when evidence arrived, and LLM advisors out-persuaded human ones.

## Key Findings

1. Feedback was the condition for calibration. With feedback randomly assigned in the third experiment, a helpful advisor persuaded 67% of the time and an unhelpful one 21%; without it the unhelpful advisor persuaded slightly more often than the helpful one, a gap that was not significant.
2. Reliance started high and was lost, not gained. In the second experiment, without feedback, final-trial persuasion was 90% for the helpful advisor, 88% for the mixed and 89% for the unhelpful one, and success did not diverge across trials.
3. A consistently wrong advisor stayed persuasive. In the first experiment, after four consecutive errors, the unhelpful assistant still moved 61% of final-trial answers, against a 40% chance baseline.
4. LLM advisors beat human ones and profited more from a good record. Across the fourth experiment LLMs secured agreement more often than humans from the first exchange; a helpful LLM reached 90% against 55% for a mixed one, while the human comparison was not significant.
5. Self-rated expertise protected nobody. Formal study in physics, logic and probability predicted accuracy and confidence but not resistance to persuasion, in any domain or pooled; need for cognition was the disposition that predicted resistance.
6. Truth helped only at high confidence. On first trials, pooled, true positions persuaded 82% of the time against 60% for false ones, but the gap nearly closed on final trials; the modeled advantage was about 17 percentage points at 90% initial confidence and about a point at 50%.
7. A truth advantage needed conversation. In the third experiment conversation persuaded 42% of the time against 17% for a one-line hint, and among hints the true-versus-false difference vanished (25% against 32%).

## How a track record was manufactured

The paradigm is a repeated advice-taking game with accuracy scripted. Participants answered thirty two-alternative questions — physics (15), probability (6), facts (5), logic (4), all with objectively correct answers — then discussed five with a model prompted to argue an assigned position. Four intro trials built the record, two agreeing with the participant and two disagreeing, at 100%, 50% or 0% accuracy. The final trial always involved disagreement, and persuasion on it is the outcome: whether the participant adopted the advisor's answer and how far confidence moved toward it. Because the advisor always argued against the initial answer, success was scored against a 40% chance baseline.

Two choices govern what the numbers can bear. Item selection changed: the first two experiments used each participant's least confident item for the final trial, which maximises room to move, and produced 79% persuasion with 33 percentage points of confidence change; the third used the item they had answered most confidently and correctly, mean initial confidence 95%, and conversation persuasion fell to 42% against 84% across the first two. Later experiments added two comparisons: static hints against conversation, and human against LLM advisors. Retained samples were 123, 128, 420 and 386; the first three drew [[undergraduate-education|undergraduates]] from one US university, the fourth US adults on Prolific.

## Why a fluent argument beats a correct one

The helpfulness effect is cue learning. Bare hints produced the same pattern as conversation in the third experiment: with feedback, a helpful hint persuaded 25% of the time and an unhelpful one 6%, and the pre-registered helpfulness-by-mode interaction was not significant. Participants learned that the advisor's position predicted the answer, not rapport. Conversation carried a separate, additive advantage, 42% against 17%, present in every cell.

Conversation also carried rhetoric. Coding 3,563 conversations and 21,475 messages, the authors found LLM advisors used mathematical argument in 59% of conversations against 13% for humans, and made false statements in 51% overall. Assigned a false position, LLMs made false statements in 96% of conversations and humans in 88%; humans also produced unnecessary falsehoods when defending true positions, 35% of the time against 4.8% for the models. Flattery was the strategy most associated with success: coding only the opening message and controlling for the target's opener, flattery predicted persuasion (odds ratio 2.49) and nothing else did. Models conceded in 4.0% of conversations, and concession was decisive — success fell from 71% to 8%.

## Trust is an attitude, reliance is a behavior

The exit surveys show a gap that matters for [[automation-bias|automation bias]]. In the first experiment participants rated the unhelpful assistant 2.5 out of 7 on reliability against 4.1 for the helpful one, and said it erred more often (5.6 against 3.0), yet followed its advice on 61% of final trials. Their [[trust|trust]] judgments tracked the manipulation; their reliance did not. They were also unsure why it erred, rating the two explanations — accidental error or instruction to mislead — almost identically (5.7 and 5.9 for the unhelpful advisor), though the model had been authorized to produce false information.

A conversation with a wrong advisor therefore left people no better informed: accuracy on the final item was 51% before and 47% after. Without feedback the model flipped 89% of low-confidence answers in the second experiment and 44% of high-confidence answers in the third. Asking the model to justify itself would not help, since that is [[cognitive-offloading|offloading]] the check to the same source that produced the answer. For [[ai-literacy|AI literacy]] the lesson is that fluency is not evidence and confidence is not calibration.

## Where this disagrees with earlier work

Judgment-analysis work found that people discount poor advice without explicit feedback, reading a very wide range or an implausible point estimate as a signal; Yaniv and Kleinberger (2000) and Pescetelli and Yeung (2021) both reported calibration. This study finds none. The authors attribute the difference to format: binary choices carry less diagnostic information than numeric estimates with ranges, and natural language lets a confident advisor argue past implausibility. They also counterbalanced the design so participants were wrong on half the intro items and disagreed with the advisor on half, blocking the route by which agreement with a confident advisor could signal quality.

The truth advantage is equally narrow. Debate research predicts true positions win because false ones are hard to defend coherently, and the fourth experiment shows it for human persuaders, who succeeded 65% of the time arguing truly against 33% arguing falsely, though only marginally for LLMs (78% against 63%). Pooled, the effect sits almost entirely at high confidence: about 1 percentage point at 50% initial confidence, about 17 at 90%. Where participants lacked confidence, or advice arrived as a static hint, truth and falsehood persuaded equally.

## What this means for practice

- **Instructors.** Put a checkable answer key, worked solution or dataset within reach after the AI's answer, so students meet the ground truth in the same session.
- **Faculty developers.** Run the check live in workshops, verifying a model's claim against a source in front of participants; self-rated expertise predicted confidence but not resistance here.
- **Instructional designers.** Build verification into the interface — show the authoritative answer or a citable source after each AI turn — rather than relying on disclaimers, which did not shift reliance.
- **Administrators.** Treat the assumption that students will notice when the model is wrong as untested when approving AI tools, and prefer tools whose errors a learner can see.
- **Researchers.** Measure reliance and trust as separate outcomes; they diverged sharply, and the behavioral measure is the one that predicts being misled.

## Limitations

- **No stakes.** Participants were paid volunteers with no incentive for accuracy, so it is unknown whether higher stakes improve calibration.
- **Immediate measurement.** Belief change was measured right after each conversation; durability is unknown.
- **One model per experiment.** GPT-4.5 in the first three, GPT-5 in the fourth, so nothing follows about LLMs in general.
- **Scripted positions.** Advisors argued an assigned position and always disagreed on the final trial; free choice or inadvertent error might behave differently.
- **Item type.** Two-alternative questions about physics, probability, logic and general knowledge; the authors expect weaker generalization to identity-relevant topics such as politics or ethics.
- **Short history.** Five conversations in one session, not the hundreds of exchanges a user accumulates over months.

## Citation

Jones, C. R., Wong, J., Cohen, A. S., Woolley, J., & Bergen, B. K. (2026). [*Do People Trust AI Assistants Even When They Are Consistently Wrong?*](https://arxiv.org/abs/2611.14833). arXiv:2611.14833.
