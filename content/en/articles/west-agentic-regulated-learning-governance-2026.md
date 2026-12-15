---
title: "Agentic Regulated Learning: A Bounded, Deterministic Governance Architecture for Process-Level Explainability in Adaptive Learning Systems"
created: "2026-12-05T10:48:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
evidence_context: educational
foundations: [agentic-ai]
page_kind: [framework]
research_method: [system development]
level: [higher ed]
audience: [educational technology developers, researchers, administrators]
technology: [adaptive-learning, learning-analytics]
pedagogy: [self-regulated-learning, metacognition]
institutions: [governance]
confidence: medium
sources: ['raw/papers/west-agentic-regulated-learning-governance-2026.md']
source_url: "https://doi.org/10.3390/computers15120885"
doi: "10.3390/computers15120885"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** West, Yang, and Liu (2026) argue that [[explainable-ai|explainable AI]] in education has answered the wrong question: systems explain their predictions, while a learner needs to know why an intervention happened, what comes next, and what would change the system's mind. Their Agentic Regulated Learning architecture splits the job, with [[machine-learning|machine-learning]] models proposing actions and a bounded, deterministic controller deciding among them using teacher-authored, versioned routines, and recording every decision in a trace a learner can replay. They prove the controller cannot oscillate or intervene without limit, and a simulation supports it: 6.7 stance changes per hour against 18.6 for a direct machine-learning policy, and next-stance predictability rising from 0.01 to 0.42 at about 28 microseconds per decision. The reference implementation produced 349 replayable traces in a three-arm feasibility study, and the authors state plainly that effects on [[learners|learners]] remain untested.

## Key Findings

1. **The explainability target is the decision, not the model.** Learners need to know why an intervention occurred and what would change it, which a feature-attribution explanation of a prediction does not supply.
2. **A deterministic controller sits between the models and the learner.** Models propose; a controller applying versioned, teacher-authored routines selects an intervention or a deliberate non-intervention.
3. **Stability is proved, not observed.** The authors show the controller is deterministic, bounds how often it intervenes, avoids rapid mode switching, and returns to a resting mode once inputs settle.
4. **The simulation separates stability from responsiveness.** A direct machine-learning policy changed stance 18.6 times an hour; ARL changed it 6.7, while next-stance predictability rose from 0.01 to 0.42.
5. **Every decision is replayable at negligible cost.** Each choice is recorded in a trace the learner sees through an Open Learner Model, at roughly 28 microseconds per decision.
6. **The feasibility deployment produced 349 traces.** The X-ELRA implementation ran in a three-arm study in a [[higher-ed|university]] programming course, and every trace reproduced exactly on replay.
7. **No learning effect has been tested.** The paper is explicit that learner outcomes remain for planned human-subject studies, so the contribution is architectural and evidential about the system's behavior, not about learning.

## What the architecture does

ARL separates three things that adaptive systems usually fuse: the model that estimates a learner state, the policy that proposes what to do, and the authority to act. Machine-learning components propose candidate actions. A controller executes a bounded routine written and versioned by a teacher, choosing an intervention or choosing not to intervene, and then writes the decision and its inputs to a trace.

The design responds to a specific failure of [[adaptive-learning|adaptive systems]]. When regulation is opaque, a learner cannot tell whether a nudge reflects their own need, a transient state or a design constraint, and that ambiguity undermines the [[self-regulated-learning|self-regulation]] the system claims to support. Exposing the decision rather than the model's internals is what makes the system contestable: a learner who sees the rule and the evidence can disagree with it.

The formal properties are the part that distinguishes this from a design manifesto. Bounded intervention, no rapid switching and a return to rest are proved for the controller and checked by model checking and automated testing, which means the guarantees do not depend on the learned policy behaving well.

## What the evidence covers

The evaluation has two layers. In simulation, ARL and a direct machine-learning policy were compared on stance stability, predictability and cost, which is where the 6.7 against 18.6 and the 0.01 to 0.42 figures come from. A smoothed baseline was more stable than ARL but offered neither the intervention bound nor the decision record, which the authors present as the trade they chose.

The second layer is a deployment: X-ELRA ran in a three-arm feasibility study in a university programming course and produced 349 decision traces, each of which replayed exactly. That is evidence about determinism and logging in a real course, not about learning.

## What it leaves open

The gap is the one that matters most to a teacher: whether seeing a decision trace helps a learner regulate, and whether bounded intervention produces better outcomes than an unbounded policy that happens to be more responsive. The authors say human-subject studies are planned, and until they exist the paper's claims should be read as a specification with a working implementation. There is also a governance assumption worth naming: teacher-authored routines shift authority to the instructor, which is a good answer to opaque vendor policy and a poor one if the instructor is absent, overloaded or inconsistent across a course.

## What this means for practice

- **Educational technology developers.** Log decisions rather than predictions: a replayable trace of why the system acted is what a learner and an auditor can both use.
- **Administrators.** Ask vendors for the intervention policy and its version history, not a model card; the policy is what governs student experience.
- **Researchers.** Test the trace against regulation outcomes, since the architecture's premise that visibility improves self-regulation is currently an argument, not a finding.
- **Instructors.** Treat authored routines as teaching artifacts that need review and versioning like any other course material.

## Limitations

- No learner outcome was measured; the deployment establishes determinism and logging, not learning.
- The feasibility study is one course and three arms, and the authors describe it as feasibility rather than evaluation.
- The guarantees hold for the controller, not for the quality of the teacher-authored routines it executes.
- A smoothed baseline was more stable in simulation, so the stability claim is relative to a specific comparator.
- Teacher-authored policy concentrates authority in the instructor, which the paper does not evaluate.

## Citation

West, S., Yang, L., & Liu, X. (2026). [Agentic Regulated Learning: A Bounded, Deterministic Governance Architecture for Process-Level Explainability in Adaptive Learning Systems](https://doi.org/10.3390/computers15120885). *Computers, 15*, 885. https://doi.org/10.3390/computers15120885
