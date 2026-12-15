---
title: "LumiNote: LLM-Assisted Multimodal Instruction for VR Stage Lighting Education"
type: article
foundations: [learning-design, teacher-role]
pedagogy: [experiential-learning, professional-training]
technology: [generative-ai, human-in-the-loop-ai, llm, multimodal, virtual-and-augmented-reality]
created: "2026-09-16T09:40:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
sources: ['raw/papers/luminote-llm-vr-stage-lighting-education-2026.md']
confidence: high
research_method: [system development, user study]
page_kind: [implementation]
discipline: [humanities education]
level: [higher ed]
audience: [instructors, instructional designers, learners]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Liang et al. (2026) report that Stage lighting instruction must hold four layers together — aesthetic intent, fixture operations, visible effects, learner-facing explanations — yet existing [[virtual-and-augmented-reality|VR]] systems simulate hardware without supporting that teaching work. LumiNote turns spoken [[pedagogy|pedagogical]] intent into reviewable [[llm|LLM]]-generated spatial annotations, executable demonstrations, and jargon explanations. Across 55 prompts and 531 actions, assistance was strongest for expressive, under-specified goals (visual effects: 212 of 245 applied) and weakest for fixture-specific requests, where 26 of 28 rejections traced to misread directional references like "left light." Instructors used suggestions as a [[human-in-the-loop-ai|controllable refinement process]], reprompting rather than hand-fixing and shifting effort from [[simulation|manual setup]] to expression while keeping [[teacher-role|authority]]. The caution: cues best externalizing expert reasoning were not those novices found easiest to follow.

## Key Findings

1. **Assistance paid off at the intent-to-operation gap.** Visual effects were the largest prompt category and the most adopted; composition strategies were adopted about three-quarters of the time, while fixture/configuration was lowest.
2. **Directional requests exposed grounding failures.** Most rejected fixture/configuration actions involved directional-reference interpretation — the wrong fixture chosen for "left light".
3. **Suggestions served as controllable refinement.** Of the rejected or modified suggestions with recorded follow-up, most triggered a new prompt, a few drew no action, and only one was adjusted directly.
4. **Effort shifted toward expression, not away from decisions.** NASA-TLX and session duration fell, and SUS usability rose.
5. **Expert-facing and learner-facing representations diverged.** Instructors rated demonstrations and arrows highest, both at the top of the seven-point scale, with console tags and the avatar next; students ranked the laser pointer highest and console tagging second.
6. **Presence and articulation rose, not immediate performance.** With the LLM, presence was higher on the seven-point scale, yet usability, workload, self-ratings, completion time, and expert scores did not differ.

## The Instructional Problem: Bridging Intent, Operation, and Representation

Technical theater arts fuse artistic expression with complex operations, demanding instruction that combines explanation with demonstration. Instructors move among aesthetic intent, fixture decisions, visible effects, and explanations, and inside [[virtual-and-augmented-reality|VR]] they face "instructional friction" coordinating all three. Design tools and [[simulation|simulation]] relieve scarce venues but serve design, not instructional work linking operations to spatial behavior; immersive systems cover structured practice and authored tutorials, leaving spontaneous live teaching unsupported — a problem of [[learning-design|instructional design]], not hardware fidelity.

## Design Requirements from a Formative Study with Four Experts

Interviews with four experts — two stage lighting instructors (5 and 3.5 years) and two theater arts professors (15 and 7) — were coded to a Cohen's Kappa of 0.8927. Participants noted that 2D previsualization tools cannot reproduce the spatial scale and [[embodied-learning|embodied]] viewpoint a real venue demands; realism alone is insufficient, since replicating only physical scenarios lets complexity outweigh immersion. VR must therefore make invisible relationships visible, accelerate demonstrations, and support feedback hard to deliver physically: DR1, situated spatial annotation; DR2, on-demand demonstrations; DR3, linguistic support for jargon.

## LumiNote: From Spoken Intent to Reviewable Scene Actions

LumiNote runs inside a 1:1 digital twin of a theater hall with a functional lighting grid, built in Unity (6000.0.23f1) on Meta Quest 3 using Whisper for speech-to-text and GPT-4o for intent interpretation. The instructor taps "Record," speaks a teaching instruction, and the system returns suggested actions, each reviewable before it applies. Aid comes in three families: spatial geometry (beam vectors tracing a spotlight's path), contextual tagging (world-position tags such as "Upstage" plus jumping-star highlights), and actionable demos (dimmer, RGB, beam angle, targeting). Applied adjustments add console tags to the matching controls, linking effect to input, while a jargon pipeline defines terms such as "hue". This is [[multimodal|multimodal]] interaction literally, and it acts as [[scaffolding|scaffolding]]; students see only validated output.

## Constrained Grounding as the Safety Mechanism

Rather than letting the model drive the theater, LumiNote bounds what can be changed, what can be referenced, and how changes are represented. A serialization module snapshots fixture states, transforms, and beams, and an iterative laser anchor resolves deictic references by having the user point. The prompt combines scene context, static metadata, and few-shot examples paired with a predefined action schema, covering fixture/configuration, spatial behavior, visual effects, and composition strategies without [[llm-training-and-fine-tuning|model training]]. Ambiguity is handled at the schema: "make the performer stand out with warmer light" becomes SET_COLOR(Light_27,[255,140,0]). The constraints do not guarantee technical or pedagogical appropriateness; they bound the proposal space, which validation filters before [[human-in-the-loop-ai|human-in-the-loop]] review — [[guardrails|guardrails]], not intelligence, since the point is inspectability, not [[agency|autonomy]].

## Exploratory Study: Three Instructors, Twenty-Four Learners

Three instructors (2M, 1F) taught the same four beginner topics first without LLM support, then with full LumiNote after a 15–20 minute onboarding; the manual session deliberately comes first, a fixed order the authors acknowledge as a limitation. In Phase 2, 24 students (10M, 14F), aged 18–31 (M = 22.62, SD = 4.15), were randomly assigned to a No LLM or With LLM recording. Instructor evidence came mainly from interviews and observed behavior, so interaction-log measures indicate whether a suggestion entered the flow, not model accuracy — a [[research-methods-aied|methodological]] caution for other [[llm|LLM]]-in-classroom studies.

## Where Assistance Helped Most — and Where Grounding Broke Down

All three instructors reported speed gains for presenting an intended effect, and T2 valued LumiNote for effects that were "not very explicit and more feeling-based." Generative value lies at an intent-to-operation gap — experts know what to communicate but have not articulated every action needed — so assistance matters most when intent is expressive and under-specified, while precision requests demand reference disambiguation, spatial anchoring, and parameter confirmation.

## Controllable Refinement, Not Autonomous Instruction

Generated suggestions were not treated as finished plans. T3 insisted the lesson follow a planned flow with an overall goal divided into subgoals, skipping outputs that missed the intended meaning or reprompting for a closer configuration; reprompting, not hand-fixing, was the dominant corrective move. All three wanted templates or preset lighting combinations tied to concepts — structured, modular input rather than open conversation, consistent with work on [[prompt-engineering|prompt engineering]] and [[teacher-role|teacher control]] over AI generation. Use split by experience, with T1 (one year) triggering far more generated actions than T2 and T3.

## The Representation-Alignment Gap Between Experts and Novices

The sharpest finding is a mismatch between expert-facing and learner-facing representations. Instructors described directional arrows as externalizing relationships such as light direction; students instead ranked the green laser pointer highest, along with console tagging ("what to do exactly"). Novices needed representations answering where to look, what changed, and which operation produced the change — attention guidance and operation linkage, not expert spatial reasoning. The authors position the LLM as a mediation layer that preserves the instructor's concept, note that study must show whether richer representations affect retention or [[transfer-of-learning|transfer of learning]], and distil four transfer conditions for expert-in-the-loop grounding, illustrated by a [[chemistry-education|chemistry]] titration example.

## What this means for practice

- **Instructors.** Anchor spatial references by pointing rather than naming: 26 of the 28 rejected fixture/configuration actions traced to misreads like "left light".
- **Instructors.** Aim assistance at expressive, under-specified goals and expect to reprompt rather than hand-fix — visual effects reached 86.5% adoption against 57.6% for fixture/configuration.
- **Designers.** Build learner-facing representations around attention guidance and operation linkage: instructors rated arrows and demonstrations 6.0 of 7, while students ranked the laser pointer highest (M = 5.50).
- **Designers.** Constrain generation and require approval: bound what can be changed, referenced and represented, and keep apply, reject and refine in the instructor's hands.

## Limitations

- The evaluation rests on 3 instructors and 24 students, with n = 3 measures summarized descriptively.
- The instructor phase ran in a fixed No LLM-then-With LLM order, so descriptive falls in workload, duration and SUS may reflect practice or order effects.
- The learner phase used one instructor's recordings and bundled several demonstrations into a single With LLM condition, so it cannot isolate the LLM.
- Adoption counts across the 531 prompt–action pairs indicate whether a suggestion entered the flow, not model accuracy.

## Citation

Liang, D., Li, C. Y., Wei, Z., Xu, X., Xia, M., Qu, H., & Tong, W. (2026). [*LumiNote: LLM-Assisted Multimodal Instruction for VR Stage Lighting Education*](https://arxiv.org/abs/2609.17335). arXiv preprint.
