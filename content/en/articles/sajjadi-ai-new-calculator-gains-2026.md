---
title: "Is AI the new calculator? Gains with the tool and learning without it"
created: "2026-12-29T04:06:00-05:00"
updated: "2026-12-29T04:06:00-05:00"
published: "2026-12-28"
type: article
authors: ["Sajjadi Mohammadabadi, S. M."]
venue: "arXiv preprint cs.CY"
doi: "10.48550/arXiv.2612.45142"
source_url: "https://arxiv.org/abs/2612.45142"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review, secondary analysis]
methods: [meta-analysis-systematic-review, quantitative-research]
discipline: [math education, learning sciences]
level: [secondary, higher ed]
audience: [instructors, assessment designers, administrators, researchers]
foundations: [cognitive-offloading]
pedagogy: [help-seeking, metacognition, self-regulated-learning]
technology: [generative-ai, llm, intelligent-tutoring]
assessment: [assessment, assessment-validity]
ethics: [guardrails]
sources: ["raw/papers/sajjadi-ai-new-calculator-gains-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-29"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Sajjadi Mohammadabadi (2026) tests [[generative-ai|generative AI]] against what he calls the calculator test: a tool passes when it raises performance while available and leaves what learners can do without it at least intact. A synthesis of 39 randomized and quasi-experimental studies found a large gain on tests that allowed the tool and a small, uncertain effect on tests that removed it; in the nine studies that tested the same learners both ways, the assisted advantage was 0.75 standard deviations larger with the tool than without. A reanalysis of a field experiment with 839 [[secondary-education|high school]] [[math-education|mathematics]] students found that unrestricted AI and a guardrailed tutor both raised practice scores, but neither improved the closed-book exam. The paper frames the risk as target-skill overlap, a form of [[cognitive-offloading|cognitive offloading]] in which the tool performs the assessed skill and removes the practice that builds it. Because scores earned with AI do not show what learners can do alone, [[assessment|assessment]] should include a component completed without the tool, and [[guardrails|guardrail]] evaluations should report what learners can do after the guardrail is removed.

## Key Findings

1. **Tool access inflates scores without lifting unaided performance.** Pooled across 39 studies, AI raised scores when the tool was permitted, but its effect on tests that removed the tool was small and uncertain.
2. **The same learners scored far higher with the tool than without it.** In nine within-study comparisons the assisted advantage was about three-quarters of a standard deviation, and every gap interval excluded zero.
3. **The calculator comparison is descriptive, not decisive.** AI's unaided effect resembled the calculator benchmark, but its paired gap was numerically larger than every calculator gap and no benchmark comparison was precise enough to separate them.
4. **Guardrails changed how students asked for help.** Students with unrestricted access requested answers far more often than students with the hint-giving tutor, yet how often a student requested answers was not reliably associated with exam scores.
5. **Neither AI condition improved the closed-book exam.** Unrestricted AI and the guardrailed tutor both raised assisted practice, but their exam estimates were negative or near zero in the Turkish high school field experiment.
6. **Most studies omit the assessment condition the test depends on.** More than half of the primary studies did not state whether students had the tool during testing, and few measured the same learners both ways.
7. **The field-experiment model erred mainly in reasoning.** Given the problem text, the 2023 system answered practice problems incorrectly about half the time, and logical errors far outnumbered arithmetic slips.

## The calculator test and target-skill overlap

The paper separates two outcomes that evaluations often merge: performance measured while the tool is available and performance measured after it is removed. Research on [[cognitive-offloading|cognitive offloading]], [[metacognition|metacognitive]] monitoring, and [[help-seeking|help-seeking]] supplies the mechanism. When the tool performs operations that the assessment targets (high target-skill overlap), the learner delegates the very practice the assessment is meant to measure. The author distinguishes executive help-seeking, which obtains the answer, from instrumental help-seeking, which obtains an explanation, and argues that fluent, complete answers can inflate learners' confidence and reduce further practice. A calculator executes an expression the learner has already formulated; a general-purpose language model can also formulate the problem, so it overlaps with the target skill across far more of the curriculum. The framework stays interpretive: nearly every outcome in the literature was coded as full overlap, so the overlap prediction could not be tested.

## What the meta-analysis found

Study 1 synthesized 39 randomized and quasi-experimental studies contributing 88 effect sizes. With the tool permitted, the pooled effect was g = 0.56; with the tool removed it was g = 0.08, with a confidence interval that crossed zero. Twenty-two studies did not report whether students had tool access at assessment. In the nine studies that tested the same learners both ways, performance rose by g = 0.78 with the tool and stayed near zero after removal; the separately modeled gap was g = −0.75, 95% CI [−1.24, −0.25]. Against the calculator benchmark for computational skills (0.64 with the tool, 0.124 without, paired gap −0.51), the AI estimates were numerically similar and the paired AI gap was larger, but no prespecified difference reached significance. A post hoc expansion to 130 studies put the tool-removed effect at g = 0.20, falling to about 0.15 when studies at high risk of bias and quasi-experiments were excluded; the author rates the certainty of the unaided estimate as very low. Thirty-one of 34 tool-removed outcomes were coded as full overlap, leaving the overlap hypothesis untested.

## What the field reanalysis shows

Study 2 reanalyzed a field experiment in one Turkish high school, with 839 mathematics students in 44 classes across four 90-minute sessions. Each session ended with a closed-book exam. Assistants raised practice scores relative to control (g = 0.50 for unrestricted AI, g = 1.21 for the guardrailed tutor), yet the exam estimates were g = −0.21 for unrestricted AI and g = −0.02 for the tutor. With 44 classes the smallest exam effect the experiment could detect reliably was g = 0.37, so it could not rule out a moderate harm from unrestricted access. Students with unrestricted AI requested answers much more often than tutor users (46% versus 15% of hand-coded messages), but the share of answer requests was not reliably associated with exam scores, and calibration showed no association either. The 2023 model answered 49.1% of practice attempts incorrectly, mostly through logical errors (41.6 percentage points) rather than arithmetic slips (7.5).

## Designing assessment around the unaided score

The paper's practical claim is procedural: a score earned with the tool cannot stand in for learning, and a tool that raises assisted performance can still substitute for the skill. That is consistent with the broader evidence on [[intelligent-tutoring|intelligent tutoring]] and with [[assessment-validity|assessment validity]] concerns whenever the assessment matches what the tool can do. Design choices that withhold answers change [[help-seeking|help-seeking]] but, in this field experiment, did not improve the unaided exam; the author argues that guardrails must be evaluated on tool-removed outcomes. For [[self-regulated-learning|self-regulated learning]], the implication is that students need practice judging their own competence without the fluent output of an [[llm|LLM]] in front of them. The [[generative-ai|generative AI]] comparison with calculators is best read as a caution about exposure: the overlap that calculators produced only in early arithmetic arises in almost any task a language model can formulate.

## What this means for practice

- **Instructors.** Include an unaided check after any AI-supported activity, and grade it, so students practice the skill the activity was meant to teach.
- **Assessment designers.** Record whether the tool was permitted for every score you keep, and pair tool-permitted tasks with closed-book transfer items whenever the target skill overlaps with what the AI can do.
- **Administrators.** Judge a tutoring guardrail by unaided outcomes, not by practice gains; a large assisted gain can sit beside no exam improvement.
- **Researchers.** Report the assessment condition explicitly and measure the same learners with and without the tool; the field's most common reporting gap hides the outcome that matters.

## Limitations

- The field reanalysis covers one Turkish high school, one subject, four 90-minute sessions, and an immediate exam; it measures no delayed retention or [[transfer-of-learning|transfer]], and 44 classes left it underpowered for modest exam effects (smallest detectable effect g = 0.37).
- The field experiment used a 2023 model that answered about half of practice problems incorrectly, so its error profile does not describe current models, and the tutor condition confounds guardrails with access to solutions.
- Study 1's coding relied on AI-based coders, with a human check of 40 of 88 outcomes by the author alone, and initial agreement on test condition was low (κ = 0.42).
- Twenty-two of 39 primary studies did not state whether learners had the tool during assessment; target-skill overlap varied too little to test; the expanded 130-study analysis screened studies after primary results were known, and 715 of 879 later candidates were not yet assessed.
- Calculator benchmarks come from older literatures with different estimators, curricula, and populations and are compared descriptively.

## Citation

Sajjadi Mohammadabadi, S. M. (2026). [*Is AI the new calculator? Gains with the tool and learning without it*](https://doi.org/10.48550/arXiv.2612.45142). arXiv:2612.45142 [cs.CY].
