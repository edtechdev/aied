---
title: "Encouragement as Pedagogy: Using AI-Mediated Mathematical Participation to Address Math Anxiety in Education and Outreach"
created: "2026-12-16T15:07:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Soumya Banerjee"]
venue: "NeurIPS 2026 Workshop on Mathematical Reasoning and AI (MATH-AI)"
published: "2026-10-03"
source_url: "https://openreview.net/forum?id=ecDlsSzSAu"
sources: ["raw/papers/banerjee-encouragement-pedagogy-math-anxiety-2026.md"]
confidence: medium
evidence_context: educational
foundations: [human-ai-collaboration, teacher-role]
pedagogy: [anxiety-and-stress, motivation, student-ai-interaction]
technology: [intelligent-tutoring, conversational-ai, generative-ai, llm]
discipline: [math education]
audience: [instructors, instructional designers, researchers]
page_kind: [framework]
research_method: [position paper]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Banerjee (2026) proposes treating encouragement as a deliberate pedagogical role rather than a soft extra for [[anxiety-and-stress|math anxiety]] and avoidance. The argument borrows from AI-assisted mathematics research, where a non-mathematician contributed framing and encouragement while an AI system carried the technical work. Banerjee maps that division onto [[intelligent-tutoring|tutoring]]: an anxious learner first engages by asking questions, expressing uncertainty or requesting another attempt; an AI tutor absorbs technical load; a human teacher, parent or facilitator retains pacing, tone and accuracy. The case rests on two literatures—math anxiety as avoidance and randomized evidence that supervised [[generative-ai|generative AI]] tutoring can match or exceed one-to-one human tutoring—not on new classroom data. The paper also sets safeguards: persistent Socratic prompting can frustrate, confident errors can go unchallenged, and comfort must not be mistaken for durable learning, so the learner's role and human oversight have to be designed and evaluated together.

*This page summarizes a conceptual paper. It reports no new data: there is no methods section, sample, instrument or result; its claims are argued from published research and one public account of AI-assisted mathematical research.*

## Key Findings

1. **Math anxiety is an avoidance problem.** It consumes working-memory resources and drives learners away from [[math-education|mathematics]] coursework and careers; timed and graded settings can reinforce that avoidance.
2. **Encouragement can be a designed role.** In AI-assisted mathematics research, a non-mathematician sustained a collaboration through framing and encouragement while the AI carried the technical execution.
3. **Lower the entry cost first.** Anxious learners can ask questions, say they are stuck or request another attempt before having to produce a correct answer.
4. **AI carries technical load; humans keep pacing, tone and accuracy.** The cited supervised tutoring trial found AI-supported sessions at least as effective as human tutoring, with human tutors intervening on pacing and social-emotional nuance.
5. **Outreach can preserve mathematical depth.** Instead of simplifying content until the mathematics disappears, public-facing activities can invite questions, curiosity and encouragement.
6. **Comfort is not competence.** Factual errors, persistent Socratic questioning and short-lived reassurance all require human review and evaluation of durable learning transfer.

## Why math anxiety leads to avoidance

Banerjee starts from a view of math anxiety as more than disliking mathematics. Drawing on Ashcraft and Kirk's account, the paper describes anxiety as a measurable apprehension that competes for working memory and degrades performance, creating a loop in which poor performance increases anxiety and anxiety drives avoidance. Hembree's meta-analytic work is cited for the stability of anxiety and its reciprocal link with achievement, while the paper emphasizes a practical consequence: the settings that build competence—timed practice, cold calling and graded problem sets—are often the settings anxious learners most want to avoid.

That framing turns the instructional problem into a participation problem. A learner who already expects to perform badly has little reason to begin an open mathematical activity, and conventional outreach can make the barrier worse by asking visitors to solve or answer. Banerjee's proposal is therefore aimed at the first move rather than at explaining a technical step better: make it possible for an anxious learner to enter the activity without first demonstrating knowledge.

## From AI-assisted research to a tutoring design

The paper's central analogy comes from a public account of AI-assisted mathematical research in which a non-mathematician contributed to a result mainly through encouragement while an AI system supplied the technical work. Banerjee argues that this is not a curiosity limited to elite problems. In a tutoring version, the learner supplies questions, uncertainty, persistence or a request for another attempt; a [[conversational-ai|conversational AI]] tutor supplies patient technical scaffolding; and a human—teacher, parent or facilitator—keeps responsibility for pacing, tone and factual accuracy.

The proposal sits inside [[human-ai-collaboration|human–AI collaboration]] and shifts the [[teacher-role|teacher role]] from explaining every step to moderating the learner's experience and the tutor's behavior. Banerjee connects the argument to a randomized trial of supervised AI tutoring in UK secondary mathematics, where AI-supported sessions were reported to match human tutoring on learning outcomes and slightly exceed it on transfer. That trial tested a supervised human–AI arrangement, not Banerjee's encouragement-only design, so it supplies plausibility rather than direct evidence for the proposed pattern. The same warning applies to the research analogy: an existence proof for one collaboration is not a classroom effect estimate.

## Outreach, safeguards, and the evidence boundary

For public outreach, Banerjee proposes preserving the technical depth of the mathematics while changing what the audience is asked to do. A museum exhibit, science festival or public-facing tool could invite a visitor to ask a question, express curiosity or encourage an AI agent working through a real problem, rather than answer a simplified quiz. The paper links this to Tao's idea of citizen mathematics, where non-experts contribute low-stakes pieces to larger collaborative projects.

The safeguards are as important as the design proposal. Banerjee notes that the cited tutoring trial's supervising teachers most often intervened to stop persistent Socratic questioning from exasperating a student who already understood the material. For an anxious learner, that failure mode is especially costly because frustration reproduces the very experience the intervention is meant to avoid. Factual errors do not disappear because the register is encouraging, and an anxious learner may be less likely to challenge a confident wrong explanation. Most fundamentally, comfort can mask a lack of [[motivation|motivation]] or understanding: if a session reduces anxiety without building durable competence, it risks postponing avoidance instead of resolving it. Banerjee therefore calls for human review, editing and moderation, and for evaluation that measures transfer rather than session satisfaction.

## What this means for practice

- **Instructors.** Offer a low-stakes way to begin—questions, requests for another attempt, or simply saying "I am stuck"—before requiring a graded answer. Pair the AI tutor with human attention to pacing and tone, and watch for the point where Socratic encouragement turns into frustration.
- **Instructional designers.** Build encouragement-first participation paths with a clear human escalation route. Do not treat session comfort or engagement as evidence of learning; include transfer tasks and opportunities for the learner to challenge an AI explanation.
- **Administrators.** Adopt encouragement-oriented AI tutoring only with human oversight, edit and moderation responsibility, and evidence about durable learning rather than satisfaction alone.
- **Researchers.** Test directly whether an encouragement-first tutor reduces avoidance and improves learning, whether learners detect and challenge AI errors, and how effects vary across ages, settings and anxiety levels.
- **Outreach designers.** Preserve the mathematical depth of the activity while inviting curiosity and questions instead of requiring performance; use a human facilitator to moderate tone and correctness.

## Limitations

- The paper is conceptual and reports no new data. Its argument rests on cited research on math anxiety and a randomized trial of supervised AI tutoring, plus one public account of AI-assisted mathematical research.
- The cited tutoring trial evaluated a supervised human–AI arrangement, not an encouragement-only mode; it cannot establish that encouragement itself causes learning gains.
- The risks Banerjee names—factual errors, over-persistent Socratic questioning, and mistaking comfort for competence—are argued rather than measured. The human oversight model is proposed, not tested here.
- Generalization across ages, subject areas, settings and levels of math anxiety remains untested; the paper offers a design hypothesis and a research agenda, not evidence that the pattern works at scale.

## Citation

Banerjee, S. (2026). [*Encouragement as Pedagogy: Using AI-Mediated Mathematical Participation to Address Math Anxiety in Education and Outreach*](https://openreview.net/forum?id=ecDlsSzSAu). NeurIPS 2026 Workshop on Mathematical Reasoning and AI (MATH-AI).
