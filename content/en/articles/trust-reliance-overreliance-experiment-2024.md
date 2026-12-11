---
title: "Trust and reliance on AI — An experimental study on the extent and costs of overreliance on AI"
created: "2026-12-11T13:13:29-05:00"
updated: "2026-12-11T13:20:00-05:00"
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
---

> **Synthesis:** Klingbeil, Grützner and Schreck put a price on overreliance. In an incentivized trust game, 319 UK participants recruited through Prolific played six rounds; in the fourth, the player holding the endowment received advice on whether to cooperate with a stranger. The advice text was generated with ChatGPT and held constant; only its attribution varied, to an AI or an expert. AI advice shifted cooperation and lowered earnings, expert advice did neither, and participants followed the AI even after judging their partner likely to defect. Reliance is a behavioral choice with a [[trust-calibration|calibration]] failure and an invoice attached.

## Key Findings

1. **Only the AI label moved the decision.** AI-attributed advice changed cooperation in the intended direction in both arms; identical sentences attributed to an expert produced no significant change against a no-advice control. Facing a partner with a defecting history, AI advice encouraging cooperation raised cooperation to 65% against 9% in the control group.
2. **Participants acted against their own stated judgment.** Of those who judged their partner very likely to defect, 6% of the control group cooperated anyway; under AI advice encouraging cooperation, 44% did.
3. **Advice was followed in both directions against the evidence.** Where partners had cooperative records, AI advice to withhold trust cut cooperation with a medium effect; where they had defecting records, AI advice to trust raised it with a large one.
4. **Overreliance cost the decision-maker money.** Recommendations were assigned by condition rather than derived from a prediction; AI payoffs ran 22% below control and only those arms reached significance.
5. **Third parties paid as well.** When AI advice discouraged cooperation, partners earned 20% less than in the control group; when it encouraged cooperation, partners who defected earned 41% more.
6. **The effect ran through the choice, not through belief.** Assessments of what the partner would do did not differ significantly across conditions; the label changed the willingness to act on a judgment already formed, which is [[automation-bias|automation bias]] as a decision weight.

## Study Design & Method

The design holds the advice text constant, varying only its label. The instrument is a modified trust game. The proposer chooses whether to send an endowment; if it is sent the sum is quadrupled and the responder decides whether to return half, so sending can double the proposer's credits or lose all of them. Periods began with 10 ECU per player, 20 available on mutual cooperation and 40 to a defecting responder. Participants played six periods in fixed roles with rematched partners, then swapped roles for another six, and the analysis concentrates on period four in each stage, the first in which the proposer sees the partner's three prior decisions.

The design is 2 × 2 + 1 between subjects. In period four the proposer in four treatment arms received a recommendation encouraging or discouraging cooperation, attributed to an AI or an expert: 69, 66, 58 and 61 participants, against 65 with no advice. Wording did not vary by attribution, and the advisor was said to know the game and the partner's history in both cases, closing off the explanation that the AI knew more. All 16 texts, eight histories in two directions, were written in advance so everyone facing a given history saw the same words. Participants learned the outcome only after choosing, so no learning about accuracy was possible.

Cooperation is the share of proposers choosing to send; advice conformity is the share matching the advice. Trust was measured after the task on three seven-point items, reliability 0.89. The final sample of 319 came from 402 recruited and 329 who finished; ages ran 18 to 40 (mean 30), 56% were male, and 59% worked full time.

## Why a label that changes no belief still changes the choice

The advice carried no information, only a label. Recommendations were assigned by condition and history, not computed from the partner's behavior, so the advice was frequently wrong and not based on a probability calculation. A proposer holding a three-round history should have weighted it at zero, so every shift in cooperation comes from attribution alone. What the label supplies is a competence prior, not evidence: it arrives with no accuracy claim and no track record, yet it moves behavior more than identically worded human advice. The authors read this through the split between tasks machines do well and tasks reserved for humans: reading a history is rule-like, extending trust is social.

The data locate the effect. Across all histories, encouraging AI advice shifted cooperation with a small effect, χ²(1) = 4.6625, p = 0.031, φ = 0.19, discouraging advice with a medium effect, χ²(1) = 12.8252, p = 0.000, φ = 0.31, and the expert arms produced nothing significant. Where advice contradicted a defecting record, the AI effect reached φ = 0.58.

The regression separates the label from the attitude. In a logit model of advice conformity over 254 observations, AI attribution carried a coefficient of 0.770 and encouraging direction 0.794, pseudo R² 0.0510. Adding situational trust, propensity to trust and risk attitude raised pseudo R² to 0.5209 and trust predicted at 0.534, yet the AI coefficient rose to 1.119. Trust and reliance travel together, and the label still moves the decision; the failure sits between judgment and action, where [[metacognition|metacognitive]] monitoring should intervene.

## Connection to the broader knowledge base

The study supplies the behavioral half of the algorithm aversion debate, which usually measures what people say about algorithms or what they do; here stated trust predicted reliance and the attribution effect survived its inclusion.

It also prices what [[cognitive-offloading|cognitive offloading]] costs when the offloaded judgment is the one the person was positioned to make. Proposers had a verifiable history and advice contradicting it, which is where checking is cheap; the 22% payoff gap measures what people will pay to skip it. Because the loss fell on third parties, [[cognitive-surrender|cognitive surrender]] becomes distributive: the partner who behaved well was penalized when advice said to withhold trust, and the one who behaved badly rewarded when it said to extend it.

For [[explainable-ai|explainability]] the design is a warning. The advice arrived with a rationale phrased in terms of the partner's history and still moved people against that history; a plausible rationale is not one that survives checking.

## What this means for practice

- **Instructors and AI-literacy leads.** Teach the check, not the attitude: participants here followed advice that contradicted their own reading of the evidence, so awareness of bias without rehearsing the decision itself will not help.
- **Designers of decision support.** Do not display a recommendation without the evidence it claims to summarize; where the system's basis is weaker than the user's, say so in the interface.
- **Managers deploying recommender systems.** Budget for deference, not only error: the loss ran through the advisee's payoff and a third party's, which is how an internal tool becomes an equity problem in hiring, lending or casework.
- **Evaluation teams.** Score both parties; a system that raises the decision-maker's confidence while lowering a counterpart's outcome looks successful on an advisee-only metric.

## Limitations

- The AI and expert conditions differed only in the in-text description of the advisor; a real advisor brings rapport a message cannot reproduce, so attribution is isolated at the cost of realism.
- Advice was assigned by condition rather than generated from a prediction, and some was deliberately counter-intuitive; the authors defend this to test rejection of implausible advice, but the accuracy participants met is not that of a deployed system.
- Trust was measured as situational trust on three items at one point; cognitive and affective dimensions went unmeasured, and a one-shot interaction says nothing about how trust forms or is repaired.
- The analysis is aggregate: the authors compare distributions across conditions and cannot identify which individuals overrelied.
- Online laboratory conditions apply: anonymity, stakes of roughly £3, sessions of 15 to 20 minutes, self-selection through Prolific, and a pool of UK residents aged 18 to 40.
- The advice referenced an objective history, which may read as rule-based reasoning of the kind machines are assumed to handle better, so the AI's advantage may be an artifact of framing.

## Citation

Klingbeil, A., Grützner, C., & Schreck, P. (2024). [*Trust and reliance on AI — An experimental study on the extent and costs of overreliance on AI*](https://doi.org/10.1016/j.chb.2024.108352). *Computers in Human Behavior, 160*, 108352.
