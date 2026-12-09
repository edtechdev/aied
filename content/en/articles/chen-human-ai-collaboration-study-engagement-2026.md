---
title: "From human–AI collaboration quality to GenAI-supported study engagement: a four-wave examination of the responsibility–feedback pathway"
created: "2026-12-04T09:13:00-05:00"
updated: "2026-12-09T12:20:00-05:00"
type: article
authors: ["Chen, Y."]
published: "2026"
venue: "Frontiers in Psychology, 17, 1999386"
source_url: "https://doi.org/10.3389/fpsyg.2026.1999386"
doi: "10.3389/fpsyg.2026.1999386"
technology: [generative-ai, llm]
foundations: [human-ai-collaboration, agency]
pedagogy: [student-engagement, self-regulated-learning]
assessment: [feedback]
methods: [quantitative-research, longitudinal-research]
level: [undergraduate]
audience: [researchers, instructors]
research_method: [longitudinal study]
page_kind: [evaluation]
sources: ['raw/papers/chen-human-ai-collaboration-study-engagement-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Chen (2026) tests a mediation pathway between how students work with [[generative-ai|generative AI]] and how engaged they report being by the fourth wave. Four online surveys ran at two-week intervals with 492 undergraduates at an engineering-focused university in Northeast China: collaboration quality at Time 1, cognitive responsibility at Time 2, [[feedback|feedback]] uptake quality at Time 3, and GenAI-supported study engagement at Time 4, with baseline levels of both mediators and the outcome controlled. The total association between collaboration quality and later engagement was positive (0.286, interval [0.169, 0.402]), but the remaining direct path was not significant (0.098). The sequential indirect association through cognitive responsibility and feedback uptake was significant (0.049, interval [0.015, 0.083]), as was the feedback-only path (0.070, interval [0.020, 0.120]); the responsibility-only path was not (0.059, interval [−0.002, 0.121]). For [[human-ai-collaboration|human–AI collaboration]] and [[feedback-literacy]], the result locates the action in what students do with AI-generated feedback rather than in their sense of responsibility alone.

## Key Findings

1. **The overall association ran through the two mediators.** The total effect of Time 1 collaboration quality on Time 4 engagement was 0.286, with an interval excluding zero, while the remaining direct path was 0.098 and nonsignificant once the mediators, their baselines, and covariates were included.
2. **Better collaboration predicted more cognitive responsibility two weeks later.** Collaboration quality was associated with Time 2 cognitive responsibility at a standardized 0.371 after controlling for baseline responsibility, and the model explained 43.1 percent of the variance in that outcome.
3. **Responsibility predicted later feedback uptake.** Time 2 cognitive responsibility was associated with Time 3 feedback uptake at 0.419, with Time 1 collaboration quality at 0.220 and baseline uptake at 0.176; the model explained 50.5 percent of the variance.
4. **Feedback uptake predicted engagement, and responsibility retained a small direct path.** Feedback uptake at Time 3 was associated with Time 4 engagement at 0.291, cognitive responsibility at 0.147 (significant at 0.043), and baseline engagement at 0.343, with 46.2 percent of the variance explained.
5. **The sequential pathway held while the responsibility-only pathway did not.** The indirect association through responsibility and then feedback uptake was 0.049 and the feedback-only association 0.070, both with intervals excluding zero, whereas the responsibility-only association was 0.059 with an interval of [−0.002, 0.121].
6. **The pathway survived adjustment for how students used AI.** Adding Time 1 use duration, task type, and interaction rounds separately and then together left the sequential indirect effect between 0.049 and 0.055, every interval excluding zero.
7. **Attrition did not obviously select on the focal measures.** Of 577 eligible Time 1 respondents, 492 (85.3 percent) formed the analytic sample, and comparisons between completers and dropouts on the four focal constructs were nonsignificant.

## Four waves with baseline controls, and what that buys

The design addresses the weakest feature of the usual GenAI-and-engagement survey, in which everything is measured in one sitting. Here each construct is measured on its own occasion, and the earlier level of every mediator and of the outcome is included as a predictor, so the Time 4 equation estimates whether Time 3 feedback uptake predicts engagement beyond whatever engagement the student already reported.

What it does not do is establish causal ordering. The author is explicit that temporal separation and baseline controls strengthen the assessment of [[longitudinal-research|longitudinal]] indirect associations but do not establish causality. Students could differ in stable motivation or general [[self-regulated-learning|self-regulatory]] ability that the baseline adjustment does not fully absorb, participants could report on different academic tasks at each wave, and task difficulty, assessment demands, and teacher guidance were not tracked. Measurement comparability across the waves was tested and described as adequate.

## Where the association concentrates: feedback rather than responsibility

The most useful result is the asymmetry among the indirect paths. Cognitive responsibility alone did not carry a detectable indirect association with engagement, and the author resists the obvious misreading: this does not mean responsibility beliefs were unrelated to engagement, since responsibility retained a small direct association (0.147) and a strong association with later feedback uptake (0.419). What the model does not support is the simpler claim that believing you are accountable is itself enough to sustain engagement.

Uptake carries the weight. That is consistent with the [[feedback]] literature the paper draws on, in which receiving a response is not the same as using it, and with the practical observation that a fluent AI answer invites mechanical incorporation. The measured construct is students' reported understanding, evaluation, selection, and application of [[ai-feedback-quality|AI feedback]], so it sits closer to observable study behavior than a responsibility belief does; the paper's own caution is that uptake was self-reported and that neither actual use nor improvement in the work was independently assessed.

Collaboration quality is also worth separating from use frequency, which is the paper's explicit argument. Its ten items cover task planning, prompt formulation, iterative interaction, monitoring responses, and reflecting on how to improve the interaction, and the model controls for Time 1 use frequency, which itself predicted both responsibility (0.286) and engagement (0.137). So collaboration quality does work that frequency does not.

## Why retention of responsibility still matters

The framing leans on knowledge-building theory and self-regulated learning to argue that a student who treats AI output as data to be judged, rather than as an answer to be accepted, will engage more with the material. The data support the first half of that chain more convincingly than the second: responsibility predicted feedback uptake strongly, and feedback uptake predicted engagement, but the direct responsibility-to-engagement link was small.

There is a practical reading of that pattern. If the goal is [[student-engagement|engagement]], the leverage point is the feedback interaction, and a sense of [[agency|ownership over one's own understanding]] is a precondition for it rather than a substitute. The author's proposed interventions follow the same logic: students clarify task objectives, compare alternative responses, evaluate relevance and reliability, and explain how a suggestion informed their work, while courses make feedback use visible through brief statements or revision rationales. None of these were tested here.

A second caution is conceptual. The paper distinguishes cognitive responsibility from broader self-regulation but did not measure general self-regulated learning, feedback literacy, or learner agency alongside it, so it cannot show whether the construct explains variance beyond those established constructs. That matters for anyone tempted to treat the responsibility scale as a diagnostic of [[cognitive-offloading|offloading]] risk, which this study did not measure.

## What this means for practice

- **Instructors.** Design the feedback moment rather than the access moment: ask students to state which AI suggestions they accepted, rejected, or modified and why, since the pathway in this model runs through uptake rather than through use or belief.
- **Educational technology developers.** Instrument the feedback interaction, not just the chat: log which suggestions were selected, revised, or ignored, because a system that can only report use frequency cannot distinguish the process this study found associated with later engagement.
- **Administrators.** Treat AI-use frequency as an inadequate indicator of learning quality when reviewing course designs or writing policy, and look instead at whether assignments require students to evaluate and apply AI feedback.
- **Researchers.** Replicate the sequence with independently observed uptake, interaction logs, and objective performance measures before treating the ordering as a mechanism rather than one cohort's description.

## Limitations

- The design is observational despite its four waves; temporal separation and baseline controls strengthen the indirect associations but cannot establish causal effects, and the author proposes experimental or intervention work to test whether changing collaboration quality changes the downstream constructs.
- All measures are [[self-report-measures|self-reported]], so common-method bias, social desirability, and recall error remain possible, and neither actual feedback use nor revision quality was independently verified.
- Not every construct was measured at every wave, which limits assessment of reciprocal associations; fully repeated designs would test whether engagement also predicts later collaboration.
- Participants reported on different academic tasks across waves, and task difficulty, assessment demands, teacher guidance, and access to useful feedback were not tracked.
- The sample is 492 undergraduates from a single engineering-focused university, 391 of them male (79.5 percent), and eligibility required continued GenAI use and relevant feedback experience at both feedback measurement points, so students who disengaged from AI are underrepresented.

## Citation

Chen, Y. (2026). [From human–AI collaboration quality to GenAI-supported study engagement: a four-wave examination of the responsibility–feedback pathway](https://doi.org/10.3389/fpsyg.2026.1999386). Frontiers in Psychology, 17, 1999386.
