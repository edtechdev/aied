---
title: "Appropriate Reliance on AI Advice: Conceptualization and the Effect of Explanations"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-11T12:51:54-05:00"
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
---

> **Synthesis:** Schemmer, Kuehl, Benz, Bartos and Satzger ran a between-subjects online experiment with 200 participants to establish what [[explainable-ai|explanations]] of AI advice actually change. Participants classified 16 hotel reviews as deceptive or genuine, first alone and then again after seeing the advisor's recommendation, which let the authors separate following advice that was right from ignoring advice that was wrong. They define appropriateness of reliance as a two-dimensional measure, relative AI reliance against relative self-reliance. Feature-importance explanations raised AI reliance from 29.59% to 38.87% without significantly lowering self-reliance. By the authors' own test, the teams never reached [[human-ai-collaboration|complementary team performance]].

## Key Findings

1. **Explanations raised correct reliance, not reliance in general.** Relative AI reliance, the share of cases where the participant had been wrong, the AI was right, and the participant switched, rose from 29.59% to 38.87%. Relative self-reliance, keeping a correct answer against wrong advice, moved from 71.87% to 69.45%, which the authors report as not significant.
2. **The failure in the room was under-reliance, not credulity.** In the control condition participants overrode wrong advice 71.87% of the time but accepted advice that corrected them only 29.59% of the time.
3. **Explanations worked through confidence, not trust.** Trust measured 4.45 in the control condition and 4.4 with explanations on a seven-point scale, and no path connected explanations to trust. Explanations did increase the change in self-confidence, and that change predicted AI reliance.
4. **Trust pulls the two dimensions apart.** Higher trust raised AI reliance and lowered self-reliance in the same model, so a measure that watches acceptance alone records a gain where discrimination has partly stopped.
5. **The team never beat its better member.** AI-assisted accuracy reached 56.30% with explanations and 53.94% without, and complementary team performance, the authors' definition of achieved appropriate reliance, was reached in neither condition.
6. **Over- and under-reliance are instance-level errors, not dispositions.** The construct is defined on single decisions where human and AI disagreed, so a person can be over-reliant on one review and under-reliant on the next.

## Study Design & Method

A design can only speak about reliance if it contains both correct and wrong advice, so the reviews were sampled rather than drawn at random. The task was deceptive hotel review classification, from a published set of 400 deceptive and 400 genuine reviews. The advisor was a support vector machine with an accuracy of 86%, and each participant saw 16 reviews: four from each confusion-matrix cell, two positive and two negative in sentiment, out of a test set of 32. That sampling is why the AI performed at 50% inside the experiment.

The design is between-subjects: a control condition received a bare recommendation, and a feature-importance condition received the same recommendation plus LIME word highlights with direction and magnitude labels. Both opened with an attention check, two training reviews with feedback, then 16 main reviews without feedback, paid 12 cents per correct answer over a base of 5.83 Euro.

The measurement depends on the two-step procedure. Participants classified each review with no advice and rated confidence on a seven-point scale, then saw the advice, revised the decision, and rated confidence again. Without it, a wrong final answer cannot be separated from one the person would have given anyway. Trust was measured after the task on four seven-point items, Cronbach's alpha 0.89. One of 200 participants recruited on Prolific was excluded for a failed check, leaving 100 in the control condition and 99 in the feature-importance condition, with a mean age of 27.5.

## Why an explanation can raise reliance without raising credulity

An explanation does two things at once, and only one is informational. As information it supplies a reason the decision-maker lacked: the highlighted words claim what made this review deceptive, and a reader can check that claim against the text, learn the pattern, and carry it forward. As a signal it certifies that the advisor shows its work, and that certification travels with the advice whether it is right or wrong.

The channels differ in consequence. The informational one pays off only where the advice is correct, since only there is a valid reason to find, so it lifts AI reliance and leaves self-reliance alone. The signaling one lifts reliance wherever it is applied, raising AI reliance and lowering self-reliance together. Whether explanations help therefore turns on whether their content is discriminable in the task, not on explanations as such.

The results match. Explanations produced a significant gain on AI reliance and no significant change on self-reliance. In the structural model the standardized path from explanations to AI reliance was 0.08, to the change in confidence 0.13, and from that change to AI reliance 0.11, with the direct path shrinking when confidence entered, which the authors read as partial mediation. Trust behaved as the signaling side predicts: explanations did not move it, at -0.04, but trust moved both outcomes in opposite directions, 0.06 on AI reliance and -0.05 on self-reliance, each at p < 0.01. Fit was strong (comparative fit index 1, Tucker-Lewis index 1.02, standardized root mean squared residual 0.02).

The paper's arithmetic binds the two: involvement adds the self-reliance rate times the instances where the human was right and the AI wrong, and subtracts one minus the AI-reliance rate times the instances where the human was wrong and the AI right. The team wins only when the first exceeds the second, which here it did not.

## Connection to the broader knowledge base

The paper makes [[trust-calibration|calibrated trust]] measurable at the level of the individual decision rather than the attitude. Most surrounding work, including research on [[automation-bias|automation bias]], treats acceptance as the behavior of interest. Here it is decomposed: the same rise in the rate at which people follow the machine can mean discrimination improved, collapsed, or both at once and canceled.

It also reconciles contradictory findings about [[explainable-ai|explanations]]: studies elsewhere report that explanations increase over-reliance, which this account predicts wherever the explanation cannot be checked against the case. An earlier pretest by the same team showed reduced self-reliance, a sign that did not survive the larger sample.

Read against [[cognitive-offloading|cognitive offloading]] and [[cognitive-surrender|cognitive surrender]], the dimensions supply the diagnostic that separates them: whether the handover tracked correctness. A learner who checks the reasoning and adopts the answer registers as correct AI reliance; one who adopts it because a rationale arrived registers as over-reliance, and a usage log reports the two identically.

## What this means for practice

- **Evaluation teams.** Report both dimensions when assessing an advisor, never an acceptance rate as evidence that it works: acceptance rose from 29.59% to 38.87% while the team still failed to beat its better member.
- **Designers of decision support.** Capture the unaided decision before showing the recommendation; without it no later analysis can attribute a wrong final answer to the advice.
- **Instructors and trainers.** Treat under-reliance as an expensive error, not a safe default: participants were far better at rejecting bad advice than at accepting good advice.
- **Instructional designers.** Make explanations checkable against the case: the benefit came from content a reader could test, not from a rationale that only certifies competence.
- **Clinical and administrative leads.** Expect trust to cut both ways: whatever raises confidence in the system raises following and lowers independent judgment at once.

## Limitations

- Humans perform only slightly better than chance on this hotel review set, and appropriate reliance depends on domain knowledge the task may not let participants build.
- The sequential procedure changes the task: an unaided first decision may itself reduce over-reliance and anchor the person, which the authors say may have contributed to the low AI reliance, and it is not always possible in deployment.
- The concept covers classification only, with regression settings left to future work.
- Generalizability is bounded by one explanation type, LIME feature importance on text, chosen as the most common technique for the modality.
- Participants were crowd-workers with a mean age of 27.5, which the authors say limits generalizability and leaves professional deception screening untested.
- Trust and confidence are self-reported, and the structural paths are small, between 0.03 and 0.13 standardized, in a sample of 199.

## Citation

Schemmer, M., Kuehl, N., Benz, C., Bartos, A., & Satzger, G. (2023). [*Appropriate Reliance on AI Advice: Conceptualization and the Effect of Explanations*](https://doi.org/10.1145/3581641.3584066). *Proceedings of the 28th International Conference on Intelligent User Interfaces*, 410-422.
