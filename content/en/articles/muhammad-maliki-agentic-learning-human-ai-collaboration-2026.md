---
title: "From Intelligent Tutoring to Agentic Learning: Reconstructing Human–AI Collaboration in Next-Generation Educational Systems"
created: "2026-11-30T06:24:33-05:00"
updated: "2026-11-30T06:24:33-05:00"
type: article
authors: ["Muhammad, Y.", "Maliki"]
published: "2026"
venue: "EduNexus Journal of Intelligent Learning Systems, 1(1)"
sources: ['raw/papers/muhammad-maliki-agentic-learning-human-ai-collaboration-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [theoretical analysis]
page_kind: [framework]
level: [k 12, higher ed]
audience: [instructors, instructional designers, administrators, researchers]
technology: [generative-ai, llm, intelligent-tutoring, adaptive-learning]
assessment: [process-oriented-assessment, feedback-literacy, assessment]
methods: [research-methods-aied]
foundations: [agency, agentic-ai, human-ai-collaboration, cognitive-offloading, teacher-role, theory-development-aied]
pedagogy: [self-regulated-learning, scaffolding, metacognition, distributed-cognition]
institutions: [governance]
ethics: [hallucination-risk, equity-in-ai-education, guardrails]
connected_concepts: [agency, agentic-ai, human-ai-collaboration, intelligent-tutoring, self-regulated-learning, cognitive-offloading, teacher-role, governance]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Muhammad and Maliki argue that the design question in AI education has shifted from whether a system can deliver accurate feedback to how learners and teachers should distribute cognition, control and responsibility across a human–AI system. Their answer is a five-dimension framework for [[agentic-ai|agentic learning]]: learner-owned goals, dialogic cognitive [[scaffolding|scaffolding]], adaptive orchestration, [[metacognition|metacognitive]] regulation and accountable human [[governance|governance]], assembled from a structured integrative review of literature published between 2022 and 2025. [[generative-ai|Generative AI]] is cast as a [[human-ai-collaboration|bounded cognitive collaborator]] that may propose, question and adapt but may not define educational ends. Teachers keep curriculum, [[assessment|assessment]] and safeguarding; students keep goals, verification and final judgment. Nothing here is measured — the contribution is a design argument and a set of propositions awaiting test.

An [[intelligent-tutoring|intelligent tutoring system]] decides most of the consequential things in advance: which step comes next, how much help to offer, when to move on. Generative AI moves those decisions into dialogue, where they can be negotiated turn by turn. Frameworks for teachers and developers have mostly described what AI can do; fewer say who is answerable for what it does.

*(Conceptual paper: no primary data. No participants were recruited and no analysis was run; every empirical claim below is attributed to the study that reported it.)*

## Key Findings

- **The five dimensions allocate control; they are not a feature list.** Learner-owned goals, dialogic cognitive scaffolding, adaptive orchestration, metacognitive regulation and accountable human governance each answer a different question about who decides what.
- **Goal ownership is what keeps personalization visible.** Conventional tutors infer a learner state and select actions inside a designer-defined sequence; here the system may recommend objectives, diagnose gaps and suggest milestones, but students articulate, confirm and periodically reconsider the goals that steer the interaction.
- **Dialogue is specified as a sequence, not a channel.** The AI elicits the learner's current understanding, offers hints or contrasting perspectives, requests justification, then supports synthesis — an order the authors say protects productive struggle and exposes misconceptions.
- **Assistance is calibrated, then withdrawn.** Under the paper's principle of productive assistance, an early request for a complete solution is redirected toward hints, decomposition or self-explanation, while a genuinely blocked learner can receive stronger support. Metacognitive prompts are then reduced as competence grows.
- **Verification is a task requirement rather than a warning.** Systems flag claims that need checking, students classify their confidence and cite evidence before an AI-assisted conclusion is accepted, so that fluent prose cannot stand in for warranted knowledge.
- **Accountability is written as a boundary list.** Teachers and institutions retain curriculum, assessment conditions, safeguarding, data governance and high-stakes decisions; AI may recommend an intervention but may not autonomously set grades, progression, disciplinary action or sensitive learner classifications without meaningful human review.

## Where the control actually sits

The framework separates two kinds of agency and gives them different scope. AI agency is functional and bounded: the system may ask a question unprompted, suggest a resource or notice an inconsistency, but it cannot unilaterally define educational ends. Human [[agency|agency]] is substantive: learners and educators keep authority over goals, interpretations, values and consequential decisions. That asymmetry, not model capability, is what the authors say moves intelligent education toward collaboration.

The ordering is not arbitrary. Goals come first because everything downstream inherits them: an orchestration rule or an assessment artifact is only as defensible as the purpose it serves. Governance carries the most institutional weight because it decides which of the other four can be automated at all. The cycle runs from confirmed goals through elicited understanding, scaffolded dialogue, the learner's own evaluation and choice, adapted support, reflection, and teacher or institutional intervention. Read as a loop, it makes [[scaffolding|scaffolds]] agentic only when the learner's next move is genuinely theirs.

## Why assistance has to be negotiated rather than maximized

The mechanism claim is that educational value depends on what assistance preserves, not on how much it supplies. Responsiveness is what vendors advertise, and it can also remove the effort from which learning comes: a system that clears an obstacle efficiently may be removing the work that produced the understanding and inviting the [[cognitive-offloading|offloading]] the authors warn against. They cite Deng et al.'s (2024) meta-analysis as evidence that ChatGPT support can improve performance, affective-motivational outcomes and higher-order thinking under some conditions, but read its methodological limitations and its call for authentic, long-term measures as cause for caution, not as a warrant.

Two commitments follow. Fading makes [[transfer-of-learning|transfer]] the success criterion: what matters is what a learner can do when assistance is reduced. Feedback becomes interrogable — learners challenge a comment, test a revision and compare strategies, then decide which feedback to accept, reject or modify — so the target is feedback literacy rather than compliance. The assessment corollary is process evidence (goal statements, selected prompts, verification records, revision rationales) layered onto the graduated levels of permitted AI involvement that Perkins et al. (2024) propose.

The same logic bounds adaptation. Personalization becomes pedagogical only when it is tied to explicit purposes — prior knowledge, task complexity, confidence, pacing, scaffolding load — and constrained by teacher-defined outcomes and transparent rules, so that varying an example does not silently redefine curricular priorities. Coordination across tools, peers and teachers matters too: a learner alone in a personalized loop loses perspectives the model did not choose to offer. Equity is named rather than designed, with configurable modes and non-AI alternatives listed as requirements.

## Where the argument carries, and what it assumes

The contribution is real but narrower than the paper's framing. Each dimension has a lineage: learner-owned goals belong to [[self-regulated-learning|self-regulated learning]], dialogic support to the scaffolding literature, fading to transfer, and accountable [[governance|governance]] to the ethics work of Holmes et al. (2022). What is new is the joint allocation — AI initiative and human authority separated by scope inside one architecture — and the anti-autonomy reading of "agentic" at a moment when the word usually means the opposite. That is a definitional argument, not a finding.

The empirical base is borrowed from studies designed for other questions. Ng et al. (2024) report a chatbot built around self-regulated learning supporting science learning in a secondary pilot; Guan et al. (2025) synthesize evidence that chatbots can scaffold several phases of self-regulated learning, with support varying by phase and design. Both show a component can work. Neither tests whether learner-owned goals, faded scaffolding and non-delegable accountability combine into something better than a well-designed tutor.

What the framework assumes is mostly institutional: dashboards that summarize patterns without reducing students to risk scores, controls for configuring AI behavior, review mechanisms and professional development. [[teacher-role|Teacher]] capacity is a design input rather than a cost, in an argument whose central safeguard is teacher time. It also assumes learners can own goals, though the diversity evidence it cites suggests readiness and access are unevenly distributed.

## What this means for practice

- **Instructors.** Put the goal statement in the learner's hands before the tool is opened, and require students to record which AI suggestions they rejected, modified or accepted, with reasons. Grade the justification and the revision, not the polish of the product.
- **Instructional designers.** Script the dialogue order into the task — elicit, hint, justify, synthesize — and design for withdrawal: fade prompts across a unit and keep an unaided version of the performance so you can see whether capability moved.
- **Educational technology developers.** Treat "adaptive" as bounded by teacher-set outcomes and visible rules. Show what the system changed and why, and give teachers configuration and review controls rather than a composite risk score.
- **Administrators.** Write the accountability boundary into procurement and policy: no autonomous grading, progression, disciplinary or safeguarding decisions, with documented model limits, data flows and escalation paths. Fund the oversight time the framework assigns to teachers.

## Limitations

- No primary data: no participants, instrument or analysis. The five dimensions and design propositions are the authors' synthesis, and they describe the work as interpretive rather than causal.
- The review cannot be reproduced as reported. Databases appear only as "major scholarly databases," with no search strings, counts of records screened or included, and no quality-appraisal instrument, so the selection behind the dimensions cannot be audited.
- The supporting evidence is adjacent rather than probative. The chatbot studies cited (Ng et al., 2024; Guan et al., 2025) test self-regulated learning support and the meta-analysis (Deng et al., 2024) tests achievement outcomes; none tests the allocation of authority proposed here.
- The dimensions are named rather than operationalized. There is no indicator of when AI agency counts as bounded, no threshold for completed regulation transfer, and no measure that would show accountable governance working.
- The equity layer is asserted rather than designed: the paper calls for configurable modes and alternatives but offers no mechanism for learners without premium model access, adequate devices or connectivity beyond the injunction that institutions must address it.
- Teacher capacity is assumed rather than costed. Dashboards, configuration controls and interaction review are added to existing workloads with no estimate of the time, training or staffing they require, which weakens the accountability layer that depends on them.

## Citation

Muhammad, Y., & Maliki. (2026). *From Intelligent Tutoring to Agentic Learning: Reconstructing Human–AI Collaboration in Next-Generation Educational Systems*. *EduNexus Journal of Intelligent Learning Systems*, 1(1).
