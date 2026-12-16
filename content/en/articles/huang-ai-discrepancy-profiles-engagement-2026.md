---
title: "Learner engagement across AI discrepancy profiles: the role of AI self-efficacy"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
authors: ["Huang, L.", "Guo, Y.", "Xiao, Y.", "Luo, Y.", "Long, L.", "Chen, M."]
published: "2026"
venue: "Frontiers in Psychology, 17, 2022953"
source_url: "https://doi.org/10.3389/fpsyg.2026.2022953"
doi: "10.3389/fpsyg.2026.2022953"
technology: [generative-ai, llm]
pedagogy: [student-engagement, self-efficacy, metacognition]
ethics: [hallucination-risk, trust-calibration]
methods: [quantitative-research]
level: [undergraduate, higher ed]
discipline: [stem education]
audience: [researchers, instructors, educational technology developers]
research_method: [experiment]
page_kind: [evaluation]
sources: ['raw/papers/huang-ai-discrepancy-profiles-engagement-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Huang et al. (2026) ask whether students engage differently with a [[generative-ai|generative AI]] tutor that is wrong in different ways. Two hundred forty [[undergraduate-education|undergraduates]] each completed three short tasks about Nikola Tesla, Marie Curie, and Alan Turing against a [[llm|DeepSeek model]], in three conditions: an accurate response, a subtle factual [[hallucination-risk|hallucination]], and an obvious factual hallucination accompanied by an adjacent correct statement. Transcript coding and a post-task questionnaire measured behavioral, cognitive, agentic and emotional [[student-engagement|engagement]]. The obvious condition drew the most activity and the most correction while producing the least enjoyment; the subtle condition produced the most elaboration. Pre-task [[self-efficacy|AI interaction self-efficacy]] moderated several outcomes, but only a few survived sensitivity analysis, so efficacy reads as a boundary condition rather than a general enhancer. All three conditions shared the same platform, topic and factual rule, so the comparison turns on how the error appeared. The design cannot separate noticeability from implausibility, and the study measured engagement rather than learning.

## Key Findings

1. **Obvious errors produced the longest and most active interactions.** Task duration, searching, follow-up turns, monitoring, reformulation and explicit challenge all rose as the error became more visible; none rose as much for the subtle error.
2. **Monitoring, reformulation, and challenge all climbed with error visibility.** [[metacognition|Metacognitive monitoring]], prompt reformulation and explicit challenge of the target claim each increased from the accurate to the subtle to the obvious condition.
3. **The subtle error produced the most elaboration.** Elaborative strategy use was highest when the hallucination was plausible and unmarked, above both the accurate and the obvious conditions.
4. **Emotional engagement fell only when the error was glaring.** Enjoyment held steady when the response was accurate or subtly wrong, then fell when the error was obvious.
5. **The three conditions produced non-parallel engagement profiles.** A joint model found a significant condition by indicator interaction, so the dimensions moved in different directions rather than rising or falling together.
6. **Self-efficacy moderated most outcome-level tests.** Task duration, follow-up turns, monitoring, reformulation, constructive directives, emotional engagement and explicit challenge survived correction; external window switching and both elaboration outcomes did not.
7. **Only a few moderation effects survived the strictest sensitivity analysis.** Restricting to good-quality recordings retained task duration, prompt reformulation and emotional engagement, and the authors call those the most robust.

## What the three conditions actually varied

The design is cleaner than a simple accuracy contrast and messier than a pure salience manipulation: all three conditions shared the dialogue platform, target topic, and factual rule. The subtle condition supplied a plausible but incorrect fact with no nearby contradiction. The obvious condition supplied the same incorrect fact and added a correct statement next to it.

Pilot testing with 60 [[undergraduate-education|undergraduates]] established that the two error conditions differed on more than one dimension. Correct classification was 83.3 percent in the obvious condition against 48.3 percent in the subtle condition, odds ratio 5.46. Perceived noticeability averaged 5.77 against 3.60, and response plausibility 4.42 against 5.45. Because noticeability and plausibility moved together, the authors describe the conditions as [[trust-calibration|discrepancy profiles]] rather than as an isolated salience effect, and they say the independent contribution of salience cannot be determined.

That concession limits how the findings travel. A reader cannot conclude that a noticeable error produces verification while an unnoticeable one produces elaboration, because the noticeable error was also the implausible one. What the study does show is that two kinds of wrong answer, both fluent and both about the same fact, elicited different engagement profiles. Participants wrote their own prompts, so the [[student-ai-interaction|interaction]] was theirs to steer.

## Activity is not the same as learning

The obvious condition looked like the most engaged: longer, more turns, more searching, more monitoring, more challenges. It was also the least enjoyable, and the joint analysis explains the combination: the dimensions moved in different directions.

The framework is four-dimensional, adding agentic engagement to the behavioral, cognitive, and emotional triad. Agentic engagement covers the moves that matter in [[human-ai-collaboration|human-AI collaboration]]: rewriting a prompt, telling the model to narrow its scope or supply evidence, and rejecting a claim outright. Those moves rose sharply in both error conditions, the pattern a designer would want if the goal is a student who treats the model as a fallible partner rather than an oracle.

What the study did not measure is whether any of that activity improved learning. There was no retention test, no [[transfer-of-learning|transfer]] task, and no final-product accuracy check, and the authors say so. Within the subtle condition, the 118 participants who challenged the claim showed descriptively higher elaboration and monitoring than the 122 who did not, and slightly higher emotional engagement, though these comparisons do not establish an effect of noticing an error. Correction is also not erasure: the authors cite the continued-influence literature to note that correcting a false claim does not guarantee its influence disappears.

## Self-efficacy as a boundary condition

Pre-task AI interaction self-efficacy was measured once, before the three tasks, with eight items adapted from the Motivated Strategies for Learning Questionnaire and collected on a separate survey platform as a [[self-report-measures|self-report measure]]. Entered as a standardized moderator, it produced a significant three-way interaction, and seven of the ten outcome-level tests survived correction.

The pattern is not uniform. Higher efficacy was associated with longer task duration in all three conditions, most strongly in the subtle condition. It was associated with more follow-up turns in the subtle and obvious conditions but not in the accurate one, and with more monitoring and reformulation in both error conditions. Emotional engagement rose with efficacy everywhere, again most steeply in the subtle condition. External search-window switching showed no moderation at all, which the authors read as evidence that visible cues drive checking more directly than confidence does.

The sensitivity analysis is the qualifier: adjusting for age, gender, year level, and major retained all seven interactions, but restricting to good-quality recordings left only three. The authors therefore describe efficacy as a boundary condition that matters most under uncertainty, not as a general lever that raises engagement.

## Why the within-subject design carries weight and where it stops

Each participant completed one task in each condition, and the six possible orders were counterbalanced with 40 participants per sequence, balancing topic and position across the sample. The authors tested first-order carryover by adding the previous condition and its interaction with indicator to the joint model; it was non-significant. A Task 1-only analysis also reproduced the condition by indicator interaction, which means the profile differences appeared before any prior-task exposure.

The residual weakness: condition and topic were fully confounded in Task 1, and each participant met each condition only once.

## What this means for practice

- **Instructors.** Teach verification and [[critical-thinking|critical evaluation]] as a routine rather than a rescue, because students checked and challenged far more when an error was glaring than when it was plausible.
- **Educational technology developers.** Instrument engagement with several signals, since duration, switching, monitoring, and enjoyment diverged and no single trace identified productive interaction.
- **Administrators.** Treat a rise in correction behavior as ambiguous evidence of quality, and pair it with [[student-support-and-success|support]] that asks whether students understood the correction.
- **Researchers.** Separate noticeability from plausibility in the next manipulation, and add retention or transfer measures before claiming that verification improves learning.

## Limitations

- Participants came from one university and completed short factual tasks about scientists, so generalization to other disciplines or to complex work such as programming or [[writing-education|academic writing]] is untested.
- The obvious profile combined a within-response contradiction with lower plausibility, preventing separate estimates of their effects, and the study did not measure perceived salience or error recognition during the formal tasks.
- Each participant completed only one task per condition, Task 1 confounded topic with condition, and higher-order carryover remains possible.
- The study did not measure retention, transfer, or final-product accuracy, and the analysis describes task-level profiles.
- Pre-task self-efficacy was measured once and was not manipulated, so its associations are not causal, and some interactions were sensitive to recording quality.

## Citation

Huang, L., Guo, Y., Xiao, Y., Luo, Y., Long, L., & Chen, M. (2026). [Learner engagement across AI discrepancy profiles: the role of AI self-efficacy](https://doi.org/10.3389/fpsyg.2026.2022953). Frontiers in Psychology, 17, 2022953.
