
---
title: "Is it “the student” or “the misconception”? Scaling feedback with large language models and examining when it helps"
created: "2026-12-15T09:33:29-05:00"
updated: "2026-12-15T15:22:00-05:00"
type: article
published: "2026-12-13"
authors: ["Worden, E.", "Zhang, J.", "Sonkar, S.", "Pei, Y.", "Miller, S.", "Lim, W.-C. I.", "Lee, M.", "Sales, A.", "Heffernan, N."]
venue: "arXiv preprint (cs.CY)"
source_url: "https://arxiv.org/abs/2612.21169"
sources: ['raw/papers/worden-llm-hints-math-feedback-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
audience: [instructors, educational technology developers, researchers]
level: [middle school, k 12]
discipline: [math education]
technology: [generative-ai, llm, intelligent-tutoring]
pedagogy: [scaffolding, self-regulated-learning]
assessment: [feedback, formative-assessment, automated-assessment, learning-gains]
methods: [rct, quantitative-research]
foundations: [human-ai-collaboration]
ethics: [differential-effects-across-learner-groups]
institutions: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Worden et al. (2026) tested whether [[llm|large language models]] can supply the error-specific [[feedback|feedback]] that digital mathematics platforms rarely have time to write. With two experienced teachers they built and vetted a prompt that generated hints for 3,861 common wrong answers to seventh-grade [[math-education|mathematics]] problems, then ran two concurrent randomized trials in ASSISTments involving more than twenty thousand students. Compared with correctness feedback alone, the hints modestly increased the chance that a student corrected an answer and solved the next problem unaided, with the clearest benefit for students who had answered none of their previous five problems correctly. Hints matched the depth of existing teacher-written messages where both existed, and a fresh hint was available for almost every wrong answer because teachers had covered only a small fraction. A post hoc analysis suggests the wrong answer itself matters: hints helped most when it showed partial understanding, and less when it showed a slip or a large gap in prerequisites. The trials show short-term effects in routine classwork and homework, not durable [[self-regulated-learning|self-regulated learning]] or retention.

## Key Findings

1. **Brief hints helped students who had been struggling.** Among students who missed all five previous problems, hints raised the odds of correcting an answer and of solving the next problem unaided compared with correctness feedback alone.
2. **The benefit faded for students already succeeding.** At the strongest recent performance, predicted next-problem success was essentially the same with and without a hint.
3. **Hints matched teacher-written messages, not surpassed them.** Where both existed, no reliable difference appeared on immediate correction or on the next problem.
4. **Teachers had covered only a small fraction of wrong answers.** Only 7.3 percent of the common wrong answers with a hint already had a teacher-written message, so the model expanded availability rather than replacing existing content.
5. **Wrong answers carry information about who needs what.** Post hoc, hints helped more when the wrong answer suggested partial understanding than when it suggested a slip, and a brief hint appeared too blunt for large prerequisite gaps.
6. **Quality depended on teacher-designed prompts, not autonomy.** The messages followed 20 teacher-written examples and educator review, so the result shows educators can scale their judgment through a model, not that a model invents good feedback alone.

## What the trials did

Both trials ran from August 2025 through February 2026 inside ASSISTments, a digital learning platform used for [[k-12]] mathematics practice in the United States. Across the two studies, 21,692 students worked on [[secondary-education|seventh-grade]] problems from the Illustrative Mathematics curriculum; Study 1 alone drew 88,762 observations from 20,833 students in 1,617 classes. The platform randomized the condition for each student–problem pair, so a student could receive different conditions on different problems in the same assignment.

The feedback covered common wrong answers (CWAs): incorrect responses submitted at least 100 times on the same problem between 2019 and 2024. The authors restricted the pool to fill-in items without images, yielding 3,862 CWAs across 653 problems, with a mean of 307 historical submissions each. Two former teachers with three and seven years of experience shaped a chain-of-thought prompt over five rounds; the final prompt contained 20 teacher-written examples and asked the model to infer the source of the error before writing a message of at most three sentences that acknowledged correct steps without revealing the answer. Qwen3-235B-A22B generated the messages, a GPT-4.1-mini judge screened them for mathematical errors and grade-level fit, and 40 flagged messages were regenerated. Two educators each reviewed 100 sampled messages, both found the same error, and that message was removed. The deployed total was 3,861 messages: 3,578 with no prior teacher-written message (Study 1) and 283 with one (Study 2).

In Study 1, students in the treatment condition saw the model message in addition to the correctness indicator; control students saw the indicator alone. The preregistered outcomes were whether the student's next action was a correct answer without requesting a hint or explanation, and whether the student solved the next problem correctly on a first attempt unaided. Mixed-effects logistic regressions included prior correctness, the proportion of the previous five problems answered correctly, and its interaction with treatment, with random intercepts for student, problem, and class. Study 2 compared the model message with the existing teacher-written message on the same outcomes. Study 3 was a post hoc analysis that classified CWAs as beyond the zone of proximal development (ZPD), within the ZPD, or within the zone of actual development (ZAD), first through educator coding of 200 CWAs and then with a validated model classifier that labeled 3,379.

## What the trials showed

Among students who had answered none of their previous five problems correctly, the odds of immediate correction were higher with LLM [[feedback|feedback]] than with correctness feedback alone (OR 1.15, 95% CI [1.10, 1.21]); the model predicted 55.6% versus 52.1%. For unassisted success on the next problem, the odds ratio was 1.07 (95% CI [1.02, 1.12]), or 42.5% versus 40.8%. The interaction with prior correctness was negative but only marginal (OR 0.941, 95% CI [0.875, 1.01], p = .099): for a student who answered all five preceding problems correctly, predicted success was 58.7% in treatment and 58.6% in control. Estimates for the second and third subsequent problems were 1.05 and 1.04, with intervals that included 1, so any carry-over was small and not established.

Study 2 found no reliable difference between LLM-generated and teacher-written messages. At zero prior correctness, the immediate-correction odds ratio was 1.05 (95% CI [0.949, 1.16], p = .340) and the next-problem odds ratio was 1.00 (95% CI [0.906, 1.11], p = .936); the confidence interval was compatible with either source being better. The authors note that only 283 of the 3,861 CWAs (7.3%) had teacher-written messages at all, so this comparison rests on a small, select subset. They also caution that the near-tie is not evidence of statistical equivalence, and that the messages were built from teacher examples, so the result shows a model can carry educator expertise to scale rather than replace it.

In Study 3, among students with zero prior correctness, a within-ZPD wrong answer was followed by a larger next-problem benefit than a within-ZAD slip: the treatment odds ratio for within-ZAD responses was 0.81 times the within-ZPD odds ratio (95% CI [0.69, 0.94], p = .007). The within-ZPD benefit itself was OR 1.14 (95% CI [1.06, 1.23]), or 45.1% versus 41.9%. Beyond-ZPD responses showed a smaller ratio, 0.91 (95% CI [0.82, 1.01], p = .080), significant only at the 0.1 threshold. Feedback also appeared more useful for higher-performing students whose answers were slips (three-way interaction OR 1.28, 95% CI [1.02, 1.61], p = .030).

## Why a wrong answer matters

The authors frame this as a close–medium–far hypothesis: a short hint should do most when the response shows the learner has the prerequisites and is one step from the solution, less when the answer is a slip the learner could catch alone, and least when the gap is too large for a two-sentence message to bridge. Worked examples or prerequisite remediation would suit the far case, metacognitive prompts the near case. Two students with identical recent scores can sit on opposite sides of that distinction, so prior correctness alone is a coarse signal. The pattern is consistent with [[cognitive-load-theory|cognitive load]] and expertise reversal: support that helps a novice can be redundant or irritating for someone who already knows the step. The paper also flags an equity worry: uniform hints may benefit students who already have enough knowledge to use them, while those with the largest gaps get too little.

The mechanism is not pinned down. Gains could reflect repaired misconceptions, or reduced frustration and greater persistence after a wrong answer that explains rather than simply rejects. In an ordinary year students attempt hundreds of problems, so small per-message shifts could accumulate, but the study did not test that. Cost is not the obstacle: the authors estimate roughly \$0.10 per message at frontier-model prices, and because messages were generated in advance and cached, each could be served to hundreds of students at no extra generation cost. What scales is educator-authored, teacher-reviewed judgment, delivered by a model.

## What this means for practice

- **Instructors.** When a platform can attach a one- or two-sentence hint to a common wrong answer, keep it tied to the specific error and end with a next step rather than the answer. Do not expect a short hint to rescue students who are missing the prerequisites; plan a [[worked-examples|worked example]] for them.
- **Educational technology developers.** Generate and cache messages offline for common wrong answers, build human review and an automated screen into the pipeline, and log which wrong answer preceded each response so the hint can depend on it.
- **Researchers.** Test whether the hint's benefit holds on delayed retention and on transfer to new problem types, and examine the ZPD boundary cases where educator and model labels disagree.
- **Administrators.** Budget teacher time for prompt design and sample review rather than message writing; that is where the pedagogical judgment enters, and it is the part that makes scaled hints usable.

## Limitations

- ASSISTments does not collect student demographics such as race, socioeconomic status or English learner status, so [[differential-effects-across-learner-groups|differential benefit across groups]] cannot be examined.
- The trials covered only seventh-grade fill-in mathematics items without images from one curriculum, and only wrong answers submitted at least 100 times historically; open-ended work, multimodal items and rare errors are untested.
- Both feedback arms carried a notice that the guidance may have been written by AI, which may have led some students to discount it and makes message quality inseparable from the warning.
- The outcome was correctness on the immediately following problem (or the second and third after it), not retention or [[transfer-of-learning|transfer]] over days or weeks.
- Study 3 was post hoc, and the ZPD categories came from a classifier that agreed only moderately with educator labels (kappa = .633), with many answers near category boundaries.
- Delivery was a static pop-up on the screen rather than a conversation, so results may not transfer to chatbot-style tutoring.

## Citation

Worden, E., Zhang, J., Sonkar, S., Pei, Y., Miller, S., Lim, W.-C. I., et al. (2026). [*Is it “the student” or “the misconception”? Scaling feedback with large language models and examining when it helps*](https://arxiv.org/abs/2612.21169). arXiv preprint (cs.CY).
