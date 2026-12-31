---
title: "When answers end inquiry: epistemic emotions and the epistemic delegation boundary in generative AI-supported learning"
created: "2026-12-03T09:16:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
authors: ["Cao, Y."]
published: "2026"
venue: "Frontiers in Psychology, 17, 1961265"
source_url: "https://doi.org/10.3389/fpsyg.2026.1961265"
doi: "10.3389/fpsyg.2026.1961265"
technology: [generative-ai, llm]
foundations: [cognitive-offloading, cognitive-surrender, agency]
level: [secondary, higher ed, adult learning]
audience: [researchers, instructors, educational technology developers]
research_method: [theoretical analysis]
page_kind: [framework]
sources: ['raw/papers/cao-epistemic-delegation-boundary-genai-2026.md']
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

> **Synthesis:** Cao (2026) argues that the educationally decisive question about [[generative-ai|generative AI]] is not whether a student used it but which functions of inquiry the student handed over. The article proposes the Epistemic Delegation Boundary model, a conceptual account in which learners hold separate, slowly updating thresholds for delegating four functions — question framing, evidence selection, warrant evaluation, and epistemic closure. The critical crossing is the joint transfer of warrant evaluation and closure, because only then does the AI output become the locally authorized reason to stop. Epistemic emotions enter twice: as current value signals that shape the choice, and as outcomes — especially relief — that update later thresholds. Cao sets out nine propositions, a measurement architecture that separates choice-process indicators from downstream justification and transfer, and a four-study empirical program with three nested models to compare. No data are reported; the contribution is a falsifiable specification of where [[cognitive-offloading|cognitive offloading]] shades into a surrendered stopping rule.

## Key Findings

1. **Delegation is function-specific, not a single act.** The model separates four functions — question framing, evidence selection, warrant evaluation, and closure — each with its own threshold, and a learner can delegate one while retaining the others.
2. **The critical crossing is joint, not partial.** Delegating warrant evaluation while keeping closure still leaves the learner owning the stopping rule, and delegating closure while checking warrants still leaves a check in place; only their joint transfer replaces the learner's own rule.
3. **Premature closure is a separate, normative judgment.** Whether a crossing is premature depends on a learning objective and evidence standard specified in advance, not on whether the final answer happens to be wrong, so a correct AI answer can coincide with a critical crossing.
4. **Relief is the reinforcement candidate.** A fluent answer can end discomfort without repairing the learner's warrant, and the model predicts that relief after crossing lowers the threshold for the same function in the next matched episode, producing a hypothesized delegation spiral.
5. **Confusion bifurcates on perceived control.** Under high control, confusion should predict continued inquiry and hint seeking; under low control, it should predict joint warrant-and-closure delegation, while boredom is assigned to disengagement rather than crossing.
6. **The construct has to beat simpler explanations out of sample.** Support requires a dynamic threshold model that recovers its parameters and predicts held-out choices better than a utility-only model and a stable-trait model including [[trust-calibration|trust]] and effort avoidance.
7. **Guardrails are specified by mechanism.** Prediction prompts, progressive hints, and claim-evidence-warrant requests are predicted to improve delayed transfer more than generic warnings or time-matched friction, and the advantage must run through observed [[self-explanation|self-explanation]] or verification rather than reduced AI use alone.

## Where the boundary sits relative to offloading and help-seeking

The model's work is definitional: Cao devotes a table to keeping the new construct apart from its neighbors. Cognitive offloading concerns whether internal processing demand was reduced by external action; a learner can offload arithmetic while still checking the intended question. Strategic [[help-seeking|help seeking]] concerns diagnosing an impasse and requesting appropriate assistance, which can happen with all standards for warrant and closure retained. Neither of these locates control of the stopping rule, which is why the author argues that [[cognitive-surrender|cognitive surrender]] of the stopping rule is the educationally consequential event rather than use frequency or accuracy, and why [[agency|epistemic agency]] is defined as the capacity to state, contest, and revise the standards that authorize closure rather than as solitary cognition.

The joint-transfer criterion is the sharpest part of the argument: delegating either function alone leaves an internal check. If the learner keeps closure, a delegated warrant still feeds a decision the learner owns, and if the learner keeps warrant evaluation, an inadequate warrant can still block termination. Only when both move does the AI output become the locally authorized basis for stopping. The author concedes that delegating closure while retaining warrant evaluation is a partial case left for separate investigation.

## How the emotion loop is supposed to work, and where it could fail

Epistemic emotions are not treated as a valence dimension. Curiosity marks a valued information gap and raises the value of continued inquiry; surprise registers a violated expectation and produces verification only when evidence and accountability are available; confusion is productive when the learner has control and unproductive when it does not; boredom signals low value and predicts abandonment; relief marks the drop in an aversive state once an answer is accepted. The model's distinctive move is to make relief both an outcome of the current episode and an input to the next threshold, so that a history of feeling better after accepting answers can make accepting answers easier.

Cao is explicit that this is a hypothesis rather than an established effect of GenAI, and the article names the alternatives it must exclude: uncertainty reduction, lower cognitive load, saved effort, and simple exposure to a correct explanation. The proposed test is an event-level sequence — discomfort, crossing, rapid affect reduction, earlier crossing in a later matched episode — with answer accuracy, effort, time saved, and prior performance controlled. The mirror-image agency spiral, in which a preserved discrepancy plus learner effort and diagnostic feedback raises the threshold, is stated as a competing pathway rather than a demonstrated one, and it draws on the same logic as [[productive-failure|productive failure]]: a discrepancy that is diagnosable and repairable can prepare a learner to benefit from the explanation that follows.

## The empirical burden the model takes on

The formal apparatus is a value equation for the subjective advantage of delegating a function, a logit choice rule, and a threshold equation with persistence and lagged history terms. Its weak point is identification: only the difference between value and threshold is observed from a single choice, so the design requires randomized current attributes, episodes matched on content and difficulty, and exclusion rules that keep post-choice consequences out of the value equation. If a stable-trait account predicts held-out choices as well, the threshold family should be dropped.

Measurement follows the same logic. Choice-process indicators such as explicit function assignment, requesting a full answer rather than a hint, and observable termination decisions are coded independently of answer correctness, post hoc justification quality, and [[transfer-of-learning|transfer]] performance, so that later failure cannot be used to define the crossing after the fact. The four-study program spreads the nine propositions across a laboratory fluency experiment, an interaction-design experiment, a six- to eight-week micro-randomized trial, and a construct-validation study, and the author treats the whole apparatus as a claim about [[metacognition|metacognitive]] control rather than as a measure of general attitudes toward AI.

## What this means for practice

- **Instructors.** Read a student's confusion as information about control rather than as a request for the answer, and require a prediction or a claim-evidence-warrant statement before supplying a full solution.
- **Educational technology developers.** Build progressive disclosure into the interface — goal clarification, a diagnostic cue, a hint, then a complete solution — so the transition from help to delegation is visible and reversible, and treat [[guardrails|guardrails]] as choice-architecture changes rather than blocks.
- **Administrators.** Assess unassisted transfer and explanation, because outcome-only grading makes premature closure rational for the student and invisible to the institution.
- **Researchers.** Treat function-specific thresholds as a hypothesis that must improve held-out prediction over trust and effort-avoidance models, and preregister the target function before observing outcomes.

## Limitations

- This is a conceptual Hypothesis and Theory article with no primary data; its nine propositions and four planned studies describe a program rather than results.
- The author acknowledges the risk of reifying a distributed, gradual process: learners transfer functions at different times, closure can be provisional, and role allocations can be reversed.
- Value and threshold are not separately identified from a single binary choice, so the matched-choice and exclusion-rule assumptions may fail and the model could reduce to a simpler sequential policy.
- Emotion measurement is unresolved: brief self-reports can interrupt the process, while behavioral and physiological proxies are ambiguous, and the model does not justify covert affect detection.
- The framework's scope is adolescent and [[adult-learning|adult learners]] in consequential reasoning tasks; the author states it does not address early-childhood or pre-literate settings and should not be extended to clinical populations without validation.
- Cultural assumptions about autonomy, authority, and public error may shape what counts as epistemic ownership, so the measures and normative claims require cross-cultural testing.

## Citation

Cao, Y. (2026). [When answers end inquiry: epistemic emotions and the epistemic delegation boundary in generative AI-supported learning](https://doi.org/10.3389/fpsyg.2026.1961265). Frontiers in Psychology, 17, 1961265.
