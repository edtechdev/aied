---
title: "Differentiated AI pedagogy as inclusive practice in an exploratory case of a Socratic tutor in Rwandan higher education"
created: "2026-12-23T09:15:00-05:00"
updated: "2026-12-23T09:15:00-05:00"
type: article
authors: ["Axel, M. H.", "Marie, K. A.", "Hanyurwimfura, D.", "Ndikumana, R.", "Musabe, R."]
published: "2026-12-22"
venue: "Discover Education"
source_url: "https://doi.org/10.1007/s44217-026-02601-8"
doi: "10.1007/s44217-026-02601-8"
sources: ['raw/papers/axel-differentiated-ai-pedagogy-socratic-tutor-rwanda-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [framework]
research_method: [case study]
discipline: [math education]
level: [higher ed, undergraduate]
audience: [instructors, administrators, researchers, policymakers]
foundations: [cognitive-offloading, teacher-role]
pedagogy: [scaffolding, socratic-method, sociocultural-learning, icap-framework]
technology: [intelligent-tutoring, llm, generative-ai]
ethics: [inclusive-learning, equity-in-ai-education, global-south, multilingual-learning]
methods: [qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-23"
    agent: hermes-agent
---

> **Synthesis:** Axel et al. (2026) describe Menya, a [[socratic-method|Socratic]] [[intelligent-tutoring|AI tutor]] built on a Llama model and used with 200 first-year ICT and engineering students in two [[math-education|mathematics]] courses at the University of Rwanda. The same model was configured two ways: an answer-giving version that supplied worked solutions for the first three weeks, and a [[scaffolding|scaffolded]] version that withheld final answers, offered three graded hint levels and redirected common misconceptions for the next three. Analysis of 400 logged sessions, classroom observation and lecturer reflections found that the scaffolded configuration elicited more student-authored reasoning, and that sessions which opened with low confidence or stalled on disciplinary English often progressed further under it. The pattern was not uniform: some students disengaged when answers were withheld, while confident students did well under either configuration. The authors read this as evidence that an undifferentiated tutor is unlikely to be neutral, and that whether it includes or excludes depends on classroom norms rather than on procurement.

## Key Findings
1. **Same model, two pedagogies.** Menya gave complete worked solutions for three weeks, then withheld final answers for three weeks, offering graded hints and misconception prompts instead.
2. **Scaffolding produced more student reasoning.** Logged dialogue showed students articulating steps and justifying moves under the hint-and-misconception configuration, where answer-giving sessions showed few student-authored steps.
3. **Confidence was the binding constraint.** Students who opened sessions saying they could not start often reconstructed a line of reasoning once the tutor broke the problem into smaller questions.
4. **Disciplinary English blocked access to reasoning.** Students often understood a concept once its formal vocabulary was paraphrased, so language work functioned as both barrier and gateway.
5. **Benefit was differentiated.** The clearest shifts toward self-generated reasoning appeared in sessions that opened with low confidence or stalled on terminology; confident students did well under either configuration.
6. **Withholding answers can exclude too.** Some students pressed repeatedly for answers or disengaged under scaffolding, especially where classroom norms equated help with being told the answer.
7. **No causal claim.** Configurations ran in fixed order without counterbalancing, and confidence and fluency were read from dialogue rather than measured.

## The case and the two configurations

The deployment took place at the University of Rwanda in a first-year cohort of 100 ICT and 100 engineering students, half of them women, taught in English for many students who use it as an additional language. Menya ran as a browser application calling Llama 3.3 70B through a commercial inference API, with two system prompts as the only difference between conditions. The answer-giving prompt produced a worked solution on request. The scaffolded prompt returned a diagnostic question or a partial cue, escalated through a concept reminder, a formula recall and a method nudge, and drew on guidance for nine common [[misconceptions]] in exponential, logarithmic and recursive reasoning. No retrieval system was attached and the tutor kept no memory between sessions, so its reading of a learner's [[sociocultural-learning|zone of proximal development]] was local to the conversation. Lecturers reviewed about 30% of tutor responses, corrected eight substantive errors, and saw no bias by language or gender.

## What the dialogue showed

The clearest contrast concerned who supplied the reasoning. In answer-giving sessions a correct solution appeared with few student-authored steps; in scaffolded sessions the tutor asked the learner to articulate a step before moving on, and students who had opened with a flat "I do not know how to do this" supplied the next step once the question was narrowed. Two constraints recurred across the logs. The first was confidence: what stopped students at the outset was frequently not capability, and the scaffolded pattern of decomposing a problem appeared to lower the threshold to attempt. The second was vocabulary. Students blocked by a term such as base case often could perform the reasoning once it was stated plainly, so paraphrasing and modeling terminology was part of the pedagogy rather than a courtesy. The authors interpret the articulation pattern through the [[icap-framework|ICAP framework]]'s constructive mode, and they are explicit that the excerpts illustrate recurring themes rather than measure understanding, [[transfer-of-learning|transfer]] or retention.

## Where scaffolding can exclude

The benefit was uneven, and the exceptions carry the argument. Sessions that opened confidently moved efficiently under either configuration, and the scaffolded tutor cost those students time they did not obviously need. Sessions that opened with low confidence or vocabulary stalls showed the clearest movement toward self-generated reasoning, which is why the authors treat an undifferentiated answer-giving deployment as a mechanism that could widen the gap it is promoted to close. But some low-confidence students also disengaged under scaffolding, pressing for the answer, and some confident students benefited from being made to justify their steps. Lecturers linked the frustration to classroom expectations in which help means being given the answer; where norms made reasoning the expected currency, the same configuration was experienced as guidance. The observed attempt to extract answers from a withholding tutor is the [[cognitive-offloading|offloading]] impulse in its most visible form, and the authors argue that integrity policies aimed at [[ai-detection|detection]] leave the answer-giving design that invites it untouched.

## Why the authors frame inclusion as a curriculum question

Rather than treat the tutor as an efficiency gain or a cheating risk, Axel et al. argue that its [[inclusive-learning|inclusive]] value turns on what counts as knowing when a tutor is always available. If an always-present scaffold can hold many students within reach of the next step, then the lecture, the tutorial and the examination each need justifying again rather than assuming their roles, and assessment built on solo unassisted work describes a world the students no longer inhabit. The paper's normative propositions go beyond its evidence: that inclusive AI pedagogy is a [[curriculum-design|curriculum]] question before a technology question, that African universities should not import policy wholesale from systems with different staffing, infrastructure and epistemic traditions, and that organizational culture may matter more than procurement. Menya's public guest interface is online at menyaneza.com.

## What this means for practice
- **Instructors.** Configure an AI tutor to withhold final answers by default and to escalate hints, and tell students why the answer is being held back before the first session.
- **Instructors.** Watch for students who open a session with "I don't know how to start" and check whether a smaller first question gets them moving; that is the group the scaffolded mode appears to help most.
- **Faculty developers.** Establish the classroom norm that help means being enabled to reason, because the same tutor was read as guidance in some classes and as obstruction in others.
- **Administrators.** Fund the pedagogical and language work of a deployment — prompt design, lecturer review of responses, and norm-setting — rather than treating a tutor license as the intervention.
- **Policymakers.** Differentiate guidance by discipline, learner stage and institutional conditions instead of importing a uniform rule written for better-resourced systems.

## Limitations
- Single exploratory case in one college at one university: no control group, no counterbalancing (answer-giving always came first), so configuration differences may reflect topic difficulty, familiarity or novelty.
- Confidence and disciplinary-language fluency were characterized from session indicators and field notes rather than measured with a scale or language test.
- The tutor held no memory between sessions, so its diagnosis of a learner was local to one conversation.
- The researchers designed and taught with the tool; consent was verbal and sought by lecturer-researchers, and coding was collaborative without an inter-coder agreement statistic.
- School resourcing did not vary in the cohort and was not analyzed, so no claim is made about students from under-resourced secondary schools.

## Citation
Axel, M. H., Marie, K. A., Hanyurwimfura, D., Ndikumana, R., & Musabe, R. (2026). [*Differentiated AI pedagogy as inclusive practice in an exploratory case of a Socratic tutor in Rwandan higher education*](https://doi.org/10.1007/s44217-026-02601-8). *Discover Education*, 5, Article 1513.
