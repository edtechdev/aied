---
title: "Appropriate Reliance on AI Advice: Conceptualization and the Effect of Explanations"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
doi: "10.1145/3581641.3584066"
published: "2023"
sources: ['raw/papers/appropriate-reliance-ai-advice-2023.md']
confidence: high
contributors: [editor]
foundations: [cognitive-offloading, human-ai-collaboration]
ethics: [explainable-ai, automation-bias]
technology: [human-in-the-loop-ai]
methods: [quantitative-research]
research_method: [experiment]
audience: [researchers, educational technology developers]
page_kind: [evaluation]
discipline: []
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
> **Synthesis:** Schemmer et al. (2023) ran an online experiment with 200 adults to separate two things usually lumped together as reliance: following AI advice that is right and overriding advice that is wrong. Participants judged hotel reviews as deceptive or genuine on their own, then saw an AI recommendation and decided again. Feature-importance [[explainable-ai|explanations]] raised the share of cases where a participant had been wrong, the AI right, and the participant switched — from about three in ten to about four in ten — without significantly changing how often people kept a correct answer against bad advice. [[trust|Trust]] did the opposite: more trust in the AI raised following and lowered independent judgment together. No condition produced a team that beat its better member, which the authors treat as the test of appropriate reliance. The task was narrow, the participants were crowd-workers, and only one kind of explanation was tested.

## Key Findings

1. **Explanations helped people accept good advice without making them more credulous.** Correct following rose from about three in ten to about four in ten, while keeping a correct answer against wrong advice did not change.
2. **The bigger problem was under-reliance.** In the control group, participants overrode wrong AI advice about seven times in ten but accepted correcting advice only about three times in ten.
3. **Explanations worked through confidence, not trust.** Trust in the AI barely moved when explanations arrived; the change in participants' confidence in their own revised answer did move, and predicted following advice.
4. **Trust pulled the two behaviours apart.** Higher trust raised following correct advice and lowered independent judgment at the same time, so a rising acceptance rate can hide a loss of discrimination.
5. **The team never beat its better member.** AI-assisted accuracy improved slightly with explanations, but neither condition produced a team that significantly outperformed its better member, so the authors' test was not met.
6. **Over- and under-reliance are single-decision errors.** The measure is defined on individual cases where person and AI disagreed, so the same person can be over-reliant on one review and under-reliant on the next.

## What the experiment tested

The design had to contain both right and wrong advice for reliance to be measurable. Participants saw 16 hotel reviews, chosen so that four fell into each combination of person-right-or-wrong and AI-right-or-wrong, and each review was paired with an advisor recommendation. Half the participants got the recommendation alone; the other half got the recommendation plus highlighted words with labels showing which features pushed the model toward “deceptive” or “genuine.” Both groups first gave an unaided answer and confidence rating, then saw the advice, then decided and rated confidence again. That two-step procedure is the study's methodological contribution: without an unaided answer on record, a final wrong answer cannot be attributed to the advice.

The advisor was built to be imperfect, performing around 50 percent inside the experiment after sampling, so that accepting every recommendation would fail. Participants were paid per correct answer, and one who failed an attention check was dropped, leaving 199.

## What they found

On the main measure, explanations raised correct following from 29.59 to 38.87 percent, and the authors report no significant change in self-reliance, which moved slightly down from 71.87 to 69.45. Read together, that means participants got better at using advice that was right without getting more willing to swallow advice that was wrong. In the structural model explanations did not move trust, but they did move the change in self-confidence, and that change predicted following; the authors call confidence a partial mediator. Trust itself worked against appropriate reliance: higher trust raised following and lowered self-reliance in the same model.

The team-level test still failed. AI-assisted accuracy averaged 53.94 percent without explanations and 56.30 with them, against a down-sampled AI accuracy of 50 percent; with the same task and the same scoring, the combined team did not significantly outperform its better member. On the authors' definition, [[human-ai-collaboration|complementary team performance]] is the test of appropriate reliance, and it was not achieved even in the explanation condition. They also note an earlier, smaller pretest had suggested explanations reduced self-reliance; the larger sample did not reproduce it.

## Why an explanation is not just information

Explanations do two jobs. It can supply a reason the decision-maker lacked — highlighted words say what made this review look deceptive, and the reader can check that claim against the text. It also signals that the advisor shows its work, and that signal travels with the advice whether the advice is right or wrong. Only the first job helps when the advice is correct: there is a valid reason to find. The second raises acceptance wherever it is applied, which is why trust pushed following up and independent judgment down together.

That is why [[trust-calibration|calibrating trust]] and calibrating confidence are different tasks. It also gives practitioners a test for whether explanations are worth using. The relevant question is whether the explanation can be checked against the case at hand. If it names evidence the reader can verify, it may improve discrimination; if it only certifies that the system has a reason, it may simply move the acceptance rate without improving the team. Trust is the slower lever: it is a general attitude toward the system, so it moves both behaviors at once rather than tuning one of them. The two outcomes are not substitutes. The study tested one explanation type on one classification task, and its participants were not domain experts, so the finding does not settle explanations in general.

## What this means for practice

- **Instructors.** When you ask students to use an AI suggestion, have them record their own answer first and then explain why they changed it; the two-step habit teaches the difference between following and discriminating.
- **Assessment designers.** Do not read an acceptance rate as evidence an AI tool works. Report separately whether students accepted correcting advice and whether they kept a correct answer against wrong advice.
- **Instructional designers.** Make explanations checkable: ask the system to point to specific evidence in the task that the student can test, rather than a general rationale.
- **Team leaders.** Expect trust and confidence to move different levers. Trust in the tool raised compliance and lowered independent judgment; confidence after seeing the advice was the part that improved use of good advice.
- **Researchers.** Treat under-reliance as an error worth measuring, not a safe baseline: in this task participants were much better at rejecting bad advice than at accepting good advice.

## Limitations

- Participants were crowd-workers screening hotel reviews, not teachers or domain experts, so the result is about a general judgment task, not classroom use.
- The sequential procedure (decide before seeing advice) may itself reduce [[cognitive-offloading|over-reliance]] and anchor the person; it is also not always possible in live settings.
- AI performance was deliberately set near chance inside the experiment, so the task is harder than most classroom use, and no participant was a professional deception screener.
- The concept is defined for classification tasks; regression and other advice settings were not tested.
- One explanation type (word highlights) on text was used, and trust, confidence and reliance were [[self-report-measures|self-reported]] or single-session.
- A pretest had suggested explanations reduced over-reliance, but the larger sample did not confirm it.

## Citation

Schemmer, M., Kuehl, N., Benz, C., Bartos, A., & Satzger, G. (2023). [*Appropriate Reliance on AI Advice: Conceptualization and the Effect of Explanations*](https://doi.org/10.1145/3581641.3584066). *Proceedings of the 28th International Conference on Intelligent User Interfaces*, 410-422.
