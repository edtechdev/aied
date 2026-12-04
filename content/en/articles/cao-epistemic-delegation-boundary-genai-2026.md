---
title: "When answers end inquiry: epistemic emotions and the epistemic delegation boundary in generative AI-supported learning"
created: "2026-12-03T09:16:00-05:00"
updated: "2026-12-03T09:16:00-05:00"
type: article
published: "2026-12-01"
sources: ['raw/papers/cao-epistemic-delegation-boundary-genai-2026.md']
confidence: medium
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: []
level: []
audience: [instructors, researchers]
pedagogy: [metacognition, self-regulated-learning, desirable-difficulties]
technology: [generative-ai]
assessment: []
methods: []
institutions: []
ethics: [trust]
foundations: [cognitive-offloading, agency]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Cao proposes the Epistemic Delegation Boundary (EDB) model to explain the moment a learner lets [[generative-ai|generative AI]] decide that an answer is good enough and that inquiry can stop. Delegation is treated as the transfer of inquiry functions, and the boundary is a family of dynamic thresholds covering question framing, evidence selection, warrant evaluation and epistemic closure. The critical crossing is the joint transfer of warrant evaluation and closure, while premature closure is classified separately against the task's learning objective. [[trust|Trust]] and epistemic emotions enter as value signals that can update later thresholds, and the paper specifies nine propositions plus a measurement architecture for testing them. It is a theory paper, not an empirical study, and it reframes responsible use as calibrated epistemic co-agency rather than as effort or [[cognitive-offloading|offloading]] alone.

## Key Findings
1. **Delegation is function-specific, not all-or-nothing.** The model separates question framing, evidence selection, warrant evaluation and epistemic closure, each with its own threshold.
2. **The dangerous crossing is joint.** Inquiry is compromised when warrant evaluation and closure pass to the system together, because the learner then cannot judge whether an answer was justified.
3. **Premature closure is a separate judgment.** Stopping early is classified against the learning objective, so the same behavior can be appropriate in one task and harmful in another.
4. **Relief can lower later thresholds.** A fluent answer brings relief without repairing the learner's warrant, and the model treats that relief as a signal that may make future closure easier.
5. **Emotions are both signals and outcomes.** Curiosity, surprise, confusion, [[anxiety-and-stress|anxiety]], boredom and relief track appraised knowledge gaps, control and value, and they feed back into the thresholds.
6. **The theory is testable by design.** A behavioral threshold task and a [[longitudinal-research|longitudinal]] micro-randomized design are specified, with preregistered comparisons among utility-only, stable-trait and dynamic-threshold models.

## What the model claims

The EDB starts from a familiar problem. A student can produce a better answer with AI while doing less of the epistemic work that produces durable learning, and existing accounts — [[cognitive-offloading|offloading]], [[trust|trust]], [[self-regulated-learning|self-regulation]], shared epistemic agency — describe the tension without specifying when the transfer becomes harmful. Cao's response is to make the moment estimable: a threshold per inquiry function, crossed when the system, rather than the learner, decides that justification is sufficient.

The distinction between warrant evaluation and closure does the theoretical work. A learner can delegate evidence selection and still evaluate the warrant; that is co-agency. A learner who delegates both has handed over the judgment of whether the answer is justified and the decision that inquiry may stop, which is the point at which the activity stops being inquiry.

## Why emotions carry the mechanism

Most accounts treat motivation or affect as background. Cao gives epistemic emotions a functional role: they are current value signals that track appraised gaps, control and value, and they are outcomes that can update later thresholds. Confusion under low control can prompt deeper processing; relief after a fluent answer can short-circuit it.

That move explains a pattern the offloading literature struggles with. Students often report learning less while feeling more confident, and a relief-contingent account predicts exactly that: the feeling of resolution is real, but it is attached to the system's answer rather than to the learner's warrant. The model's [[guardrails|guardrails]] are therefore mechanism-specific — they target closure and warrant evaluation, not effort in general.

## How it would be tested

The paper is explicit that it offers no data. Its contribution is a measurement architecture that separates choice-process indicators from downstream justification, calibration and transfer, and a set of preregistered comparisons that would distinguish a utility-only model from a stable-trait model and from dynamic thresholds.

That is the right shape for a theory in this area, and it is also the reason to read the paper as a research agenda. Until those tests run, the practical value is diagnostic: it gives instructors and designers a vocabulary for asking which inquiry function a tool is taking over, and whether the learner is still judging the answer or only receiving it.

## What this means for practice

- **Instructors.** Ask which inquiry function an AI use replaces: framing, evidence selection, warrant evaluation or closure. Protect the last two.
- **Learning designers.** Design tasks where the system may supply evidence but the learner must justify and decide when to stop.
- **Instructors watching for over-reliance.** Treat relief after a fluent answer as a warning sign, not evidence that understanding occurred.
- **Researchers.** Use the proposed threshold task and micro-randomized design to test whether delegation is stable or dynamic.

## Limitations

- A theoretical paper with no empirical data; the nine propositions are untested.
- The threshold model is not yet operationalized, so its parameters cannot be estimated from existing datasets.
- The account is general and does not specify age- or domain-dependent boundary values.
- The measurement architecture is proposed rather than validated in a study.

## Citation

Cao, Y. (2026). [*When answers end inquiry: epistemic emotions and the epistemic delegation boundary in generative AI-supported learning*](https://doi.org/10.3389/fpsyg.2026.1961265). *Frontiers in Psychology, 17*.
