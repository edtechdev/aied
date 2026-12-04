---
title: "Design of a generative AI agent as a learning support tool for special education needs students"
created: "2026-12-03T06:18:50-05:00"
updated: "2026-12-03T06:18:50-05:00"
type: article
published: "2026"
sources: ['raw/papers/gorczyca-khalid-generative-ai-agent-special-needs-2026.md']
confidence: low
evidence_context: educational
page_kind: [design case]
research_method: [system development]
discipline: []
level: [special education, k 12]
audience: [instructors, software developers]
pedagogy: [scaffolding, student-support-and-success]
technology: [generative-ai, intelligent-tutoring, speech-and-voice-technologies]
assessment: []
methods: []
institutions: []
ethics: [inclusive-learning, accessibility, assistive-technology, neurodiversity]
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Gorczyca and Khalid describe a [[generative-ai|generative AI]] agent built to carry the differentiation work of a mathematics lesson for [[neurodiversity|neurodivergent]] students, then report what happened when eight of them used it once. Seven requirements came from interviews with special educators and the design literature: lesson decomposition, interest injection, a dual visual theme, one interaction per screen, on-demand narration, fixed navigation, and error recovery. The Gemini-based [[agentic-ai|multi-agent]] system rewrites problems around a student-chosen Special Interest Area and renders them in a "Calm" or "Energetic" skin. Enjoyment was high. [[scaffolding|Scaffolding]] of structure was partial, of thinking absent, and runtime code generation broke pages badly enough that one student left.

## Key Findings

1. **Interest injection bought enjoyment; learning is not claimed.** 75% said they had fun (Q10), 62.5% found their favorite interest among those offered, and 37.5% said they had learned something (Q9).
2. **Automated decomposition carried most students partway.** 4 of 8 completed the full three-step introduction-then-practice sequence and 7 of 8 completed at least one step.
3. **Cognitive scaffolding failed across the cohort.** Students rarely opened the Support Agent to get past a hurdle, and keeping a learner inside the [[sociocultural-learning|Zone of Proximal Development]] "cannot yet be left to a statically generated plan".
4. **The repair feature never repaired anything.** Triggered five times, it resolved the compilation error in none, forcing reloads students could not perform; one participant abandoned the session.
5. **Generated layout put controls out of reach.** Half reported control problems (Q3): some navigation elements rendered off-screen, reachable only by resizing the window, and others clicked decorations instead.
6. **Narration was the feature students used.** "Read Aloud" was used by 75% of participants, supporting the decision never to autoplay audio.

## What was designed and how it was tested

The problem is structural: general classrooms are not organized to differentiate, teachers lack time, and special schools admit few students. The agent moves the repetitive part of differentiation into software, placing it inside the [[inclusive-learning|inclusive learning]] agenda rather than beside it.

Seven requirements came from interviews with special educators and the neurodevelopmental literature, each tied to a documented need: a fixed introduction-then-practice sequence (task-initiation [[anxiety-and-stress|anxiety]]); problems rewritten in a Special Interest Area's vocabulary ([[motivation|intrinsic motivation]]); a Calm theme of muted color and reduced motion against an Energetic theme of high contrast and animation (arousal); one interactive element per screen, no scrolling; a read-aloud control built on [[speech-and-voice-technologies|speech synthesis]] that never autoplays; navigation fixed in place with explicit progress (predictability, time blindness); and a repair action as a "safety net" against structural blockers.

The build is a multi-agent RESTful application. An Orchestrator (Gemini 3 Flash) turns onboarding data into a three-step plan; an Academic Sub-agent (Gemini 3 Flash) writes the explanation layer under a brief forbidding premature quizzing; a Developer Sub-agent (Gemini 3 Pro) writes the activity code, which a Code Reviewer (Gemini 3 Flash) checks; a Support Agent answers questions by retrieval over code and event logs without revealing solutions. Code compiles client-side through Sandpack. Model choice reflects benchmark performance and free prototyping credits available during an October 2025 to January 2026 build.

The evaluation is a design-and-demonstration, not a trial: eight neurodivergent students at a 7th-grade academic level used the agent for one mathematics session in a Danish [[special-education|special education]] classroom, in place of their usual review activities, with no control group, pre-test, or post-test. Data came from event tracking and a twelve-item yes/no questionnaire read aloud by evaluators, grouped under ISO 9241 metrics. [[pedagogy|Pedagogical]] quality of the generated content went unassessed.

## Engagement moved; the thinking did not

The most interesting result is a dissociation the authors do not overclaim. Four of eight finished the sequence, and enjoyment held at 75% among those who hit academic blockers, a possible decoupling of satisfaction from performance. If that holds, interest injection is the cheapest lever in [[student-support-and-success|student support]]: no domain model, no [[knowledge-tracing|knowledge tracing]], just an onboarding list of interests and a prompt that rewrites word problems into dinosaurs or music.

What did not move is the part that would make the agent a tutor. Structural scaffolding is procedural: split the topic, order the steps, show position. Cognitive scaffolding requires knowing where this student's understanding stops, which a static plan cannot see, and the Support Agent that might have supplied that knowledge went largely unused. The [[intelligent-tutoring|intelligent tutoring]] literature has worked this ground for four decades; a lesson plan does not acquire a model of the learner by being generated.

## Fragility is an accessibility property here

The requirements list already contains the paper's sharpest critique of its own system. Requirement seven treats error recovery as a "safety net" against structural blockers, which the paper names a "primary driver of distress and task abandonment", and the system fails at exactly that: five repair attempts, five failures. For most learners that means reloads. For a student whose tolerance for structural interruption the design was built around, it is the intervention failing at its stated purpose, and [[accessibility|accessibility]] claims do not survive it. Framed as [[assistive-technology|assistive technology]], the system faces a higher bar than a classroom game: assistive tools work on the bad day.

Two decisions made failure likely. A general-purpose code generator sat in the runtime path, so every lesson was a fresh compile with an unbounded failure surface; pre-validated templates with generated content inside them would have kept the [[adaptive-learning|adaptivity]] and none of the risk. And the layout was generated too, so controls could land off-screen, which these students could not work around without an evaluator.

## Why this is weaker evidence than it looks

This is a demonstration, not an evaluation of an intervention. Eight students, one classroom, one afternoon, one subject, no counterfactual: nothing here estimates an effect, and 75% enjoyment is a number any novel activity may produce, as the paper concedes when it names novelty effects. The two findings that would matter most — that the Calm theme regulated arousal, and that students learned something — are the two the design cannot support.

The measurement is thin where it counts. Items were yes/no, read aloud by evaluators who had also built and observed the system, adding a translation step (the session ran in Danish) and a framing effect. No item measured learning, only the feeling of it, and even that is inconsistent: the prose says only one student reported feeling that they had "learned anything", while Table I records three yes answers, 37.5%. Diagnosis data could not be shared, so the dual-theme layer is untested for its own population, and students picked their own theme, several without understanding what it did.

## What this means for practice

- **Instructors.** Collect the interest inventory before you need it. A short list of Special Interest Areas is reusable across tools and was the only element here that needed no new technology.
- **Special education coordinators.** Ask where the content comes from before putting a tool in front of a fragile learner. A pre-validated template that adapts text beats a generator whose failure mode lands on the student.
- **Developers.** Design the recovery path for the user who cannot fix it. Off-screen controls and dead repair buttons are not edge cases here; they are the intervention ending.
- **Researchers.** Stop measuring enjoyment alone. A single-session satisfaction count cannot separate a good lesson from a novel one.
- **Administrators.** Require a fallback before approving a pilot. If generation fails, the [[teacher-role|teacher]] is left with a class and no plan.

## Limitations

- Eight students in one classroom in one country, one subject, one session; the authors call the results indicative rather than confirmatory.
- Diagnosis data could not be shared, so the dual-theme layer's disorder-specific effect is unmeasured, and the commercial iteration has since dropped it.
- The questionnaire captured no learning gain and no visual preference, and cannot separate interest injection from novelty.
- Pedagogical soundness of the generated activities was never assessed by a content expert.
- The robustness findings are tied to Sandpack and to the Gemini 3 models available between October 2025 and January 2026.

## Citation

Gorczyca, F., & Khalid, M. S. (2026). [*Design of a generative AI agent as a learning support tool for special education needs students*](https://orbit.dtu.dk/en/publications/design-of-a-generative-ai-agent-as-a-learning-support-tool-for-sp/). In *Proceedings of the 2nd International Conference on Advances in Computing, Communication, Electrical, and Smart Systems (iCACCESS 2026)*. IEEE, in press.
