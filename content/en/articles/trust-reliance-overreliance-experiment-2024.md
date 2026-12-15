---
title: "Trust and reliance on AI — An experimental study on the extent and costs of overreliance on AI"
created: "2026-12-11T13:13:29-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
doi: "10.1016/j.chb.2024.108352"
published: "2024"
sources: ['raw/papers/trust-reliance-overreliance-experiment-2024.md']
confidence: high
contributors: [editor]
foundations: [cognitive-offloading, human-ai-collaboration]
ethics: [trust-calibration, automation-bias]
technology: [human-in-the-loop-ai]
methods: [quantitative-research]
research_method: [experiment]
audience: [researchers]
page_kind: [evaluation]
evidence_context: non_educational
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

> **Synthesis:** Klingbeil et al. (2024) ran an incentivized [[trust|trust]] game to test whether people follow AI advice even when it contradicts what they can see for themselves. Participants played repeated rounds with a partner whose record showed whether they had cooperated; in one round they could receive advice on whether to trust, worded identically in every case but attributed either to an AI or to an expert. AI-labeled advice moved choices in the direction it recommended; expert-labeled advice did not. People also followed AI advice that contradicted their own stated expectation of what the partner would do, and they earned less for doing so. The design isolates the label of the advice from its content. The advice carried no track record, yet the label alone shifted choices. It is an online lab game with small stakes, so it shows a mechanism—deference to an [[automation-bias|AI label]]—rather than the size of the problem in real decisions.

## Key Findings

1. **The AI label changed decisions; the expert label did not.** Identical advice moved cooperation when attributed to AI, while the same words from a human expert produced no significant change against taking no advice.
2. **People acted against their own read of the evidence.** When participants already expected their partner to defect, AI advice encouraging trust still led many of them to cooperate.
3. **Overreliance cost the decision-maker money.** Participants who received AI advice earned less than those who got no advice, and the gap appeared only in the AI conditions.
4. **Third parties paid as well.** AI advice that discouraged trust also hurt trustworthy partners; advice that encouraged trust rewarded partners who had been defecting.
5. **The label changed action, not belief.** Participants' forecasts of what their partner would do did not differ across conditions; the advice changed whether they acted on that forecast.
6. **A plausible rationale did not protect against deference.** The advice referred to the partner's history, but participants followed it even when it pointed the wrong way.

## The game and the advice

The study adapts a trust game. Each period, two players start with an endowment; the first can send it to the second, where it is multiplied, and the second then decides whether to return half. Sending can double the first player's credits or lose them all. Participants played six periods in fixed roles with rematched partners, then swapped roles for another six.

The analysis focuses on the fourth period, the first in which the sender sees the partner's three prior decisions. The design crosses advice direction, encouraging or discouraging trust, with the advice source, an AI or an expert, and adds a no-advice comparison. The advice text was generated with [[generative-ai|ChatGPT]] and held constant; only the attribution changed. Both advisers were described as knowing the game and the partner's history. They learned the outcome only after choosing, so they could not learn from the advice's accuracy.

Participants were 319 adults recruited online in the United Kingdom through Prolific, aged 18 to 40 and mostly working full time. The outcome was the share who chose to send the endowment and the share whose choice matched the advice.

## What the experiment found

Across all histories, AI advice moved cooperation in the direction it recommended, with a small effect when it encouraged trust and a larger one when it discouraged trust. Identical advice attributed to an expert produced no significant effect. The difference held where advice contradicted the partner's record: among participants who already judged their partner very likely to defect, cooperation was low with no advice and far higher under AI advice urging trust.

The label did not change what people believed would happen. Their assessments of the partner's likely move did not differ by condition. It changed whether they acted on that assessment, which is [[automation-bias|automation bias]] as a weight on the decision rather than a change of mind. The cost showed in payoffs: advisees who got AI advice earned on average less than the control group, and third parties were affected too. Trustworthy partners earned less when AI advice discouraged cooperation, and untrustworthy partners earned more when it encouraged cooperation.

Advice here was assigned by condition and history rather than predicted, so much of it was wrong. That isolates the label as the only influence, but the accuracy participants met is not that of a deployed system.

## Why the label carries so much weight

The authors read the result through the split between tasks people think machines do well and tasks they reserve for people. Reading a history of past moves is rule-like and can be delegated; deciding whether to extend trust is social. The AI label may supply a competence prior even without an accuracy claim or track record. Because the advice arrived with a rationale phrased in terms of the partner's history, the study is also a warning for [[explainable-ai|explainable AI]]: a plausible rationale did not make people check it against the history it claimed to summarize.

The work connects to [[trust-calibration|trust calibration]] and to [[cognitive-offloading|cognitive offloading]]. Reliance is a behavioral choice, and here it survived the participant's own contrary judgment. The loss fell on a third party in both directions, which makes overreliance partly a question of who bears the cost. The authors also note limits: the [[metacognition|metacognitive]] check that should have caught the conflict did not happen in most cases, and their aggregate data cannot say which individuals were most susceptible.

## What this means for practice

- **Instructors.** Teach the check, not just the warning. Have students compare a recommendation against the evidence it claims to use, because participants here followed advice that contradicted their own reading.
- **Instructional designers.** Do not display a recommendation without the evidence behind it; where the system knows less than the user, say so in the interface.
- **Administrators.** When a tool recommends a decision about a student, require a visible basis and a second check; the loss here fell on the advisee and on a third party.
- **Researchers.** Measure reliance against each participant's own judgment, and score effects on others as well as on the decision-maker.

## Limitations

- The study is an online lab game with anonymous United Kingdom adults, small stakes, and short sessions, not a classroom or workplace.
- Advice was assigned at random and was often wrong, not produced by a real system; the experience of accuracy is artificial.
- Trust was measured once after the task, so the design says nothing about how trust forms, persists, or recovers.
- The analysis is aggregate; it cannot identify which individuals over-relied or why.
- The AI and expert conditions differed only in the label; a real adviser brings rapport and cues that a message cannot reproduce.

## Citation

Klingbeil, A., Grützner, C., & Schreck, P. (2024). [*Trust and reliance on AI — An experimental study on the extent and costs of overreliance on AI*](https://doi.org/10.1016/j.chb.2024.108352). *Computers in Human Behavior, 160*, 108352.
