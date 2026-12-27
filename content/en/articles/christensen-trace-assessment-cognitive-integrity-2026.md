---
title: "Preserving Cognitive Integrity: The TRACE Framework for AI-Assisted Assessment in Computing and Cybersecurity Education"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/christensen-trace-assessment-cognitive-integrity-2026.md"]
authors: ["Kristine M. Christensen"]
venue: "Proceedings of the 27th Annual ACM Conference on Cybersecurity and Information Technology Education (SIGCITE '26)"
doi: "10.1145/3857770.3858289"
source_url: "https://doi.org/10.1145/3857770.3858289"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
methods: [qualitative-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, assessment designers, researchers]
foundations: [cognitive-offloading, cognitive-surrender]
pedagogy: [bloom-taxonomy, desirable-difficulties, productive-failure, scaffolding, transfer-of-learning]
technology: [generative-ai]
assessment: [academic-integrity, assessment, assessment-validity, process-oriented-assessment]
ethics: [ai-use-disclosure]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Christensen (2026) proposes TRACE, a practice-based [[assessment|assessment]] framework for computing and cybersecurity courses, built to keep a defensible link between a learning outcome and the cognition a student can credibly demonstrate once [[generative-ai|generative AI]] can produce the artifact. Its five stages, Target the learning outcome, Retain essential cognition and manage friction, Assign AI intentionally, Collect evidence of mastery, and Evaluate transfer, were formalized from recurring teaching practice in community college Internet of Things, Web Design, and UI/UX Design courses. The paper separates barrier friction to remove from [[desirable-difficulties|productive friction]] to preserve, and pairs the stages with a matrix for deciding whether cognition is preserved, scaffolded, delegated, or reclaimed through critique. It rests on informal observations and student feedback, not a controlled evaluation.

*This page summarizes a conceptual, practice-based paper. It reports no new data: TRACE was formalized from the author's instructional experience in community college computing courses, and the classroom observations described were not collected with a systematic evaluation instrument.*

## Key Findings

1. Generative AI can produce polished artifacts, so a finished product no longer shows which cognition the student actually performed.
2. TRACE targets the learning outcome first and assigns AI a role only after the cognition to retain has been identified.
3. The framework separates barrier friction to reduce from productive and professional friction to preserve.
4. The same AI action can remove either an irrelevant barrier or the intended thinking, so friction and delegation decisions belong together.
5. A task can be reclaimed after AI does central work by requiring students to critique, verify, correct, or defend it.
6. Evidence of mastery includes explanations, process traces, revision histories, rejected AI recommendations, and brief oral defense.
7. Informal classroom observations suggested students treated a first AI response as a draft rather than a finished answer.

## Why a polished artifact is no longer evidence

Computing courses have long treated a working program, a risk analysis, or an incident report as evidence that a student can do the associated thinking. [[generative-ai|Generative AI]] breaks that inference because it can produce each artifact convincingly. Christensen's point is that performance and learning are separate: code that runs does not show that its author can trace control flow. Her framework builds on [[cognitive-offloading|cognitive offloading]], the use of external tools to reduce cognitive demand, which she treats as contextually appropriate rather than harmful. The extreme case is [[cognitive-surrender|cognitive surrender]], where delegation replaces the reasoning or judgment the outcome names.

The paper draws on [[productive-failure|productive failure]] and desirable difficulties to argue that some effort is worth keeping. It sorts friction into barrier friction, which consumes effort without advancing the outcome, productive friction, which develops or reveals the target competency, and professional friction, which reflects genuine ambiguity, trade-offs, risk, and accountability in practice. The rule is to reduce the first, preserve the second, and retain the third when navigating such complexity is itself part of the competency.

## The five TRACE stages

Each stage is tied to an assessment question. Target asks what competency the assessment should elicit, drawing on [[bloom-taxonomy|Bloom's revised taxonomy]] and evidence-centered assessment. Retain asks which thinking must remain attributable to the learner and which friction should be managed. Assign defines the pedagogical role, timing, and boundaries of AI, which the paper calls an instructional decision rather than a platform configuration.

Collect asks what evidence shows the learner still owns the competency, such as explanation, [[process-oriented-assessment|process traces]], testing, defense, revision, or modification. Evaluate asks whether the learner can adapt, troubleshoot, or defend the competency in a changed context or with reduced support, which the paper ties to [[transfer-of-learning|transfer of learning]]. Where central cognition must remain visible, it recommends Human First, AI Purposefully, Human Final: students attempt or reason first, AI takes a deliberate role, and students return to verify and own the judgment. When delegated work is peripheral, earlier automation may be fine. TRACE is also framed as a complement to [[academic-integrity|academic integrity]], since authorizing or disclosing AI use does not show what a learner can do.

## Deciding what may be delegated

Stages Retain and Assign produce two linked decisions, and the paper argues they belong together because the same AI action can lower a barrier or remove the thinking an assignment was built to elicit. The Productive Friction and AI Delegation Matrix crosses the centrality of the cognition with the degree of delegation.

Preserve applies when cognition is central and should stay with the student, as when a debugging learner must localize a fault and form a hypothesis before seeing a correction. [[scaffolding|Scaffolding]] applies when AI reduces barrier friction without taking the target cognition, for instance by offering an example after an attempt. Delegate applies when the automated work is peripheral, as when a forensics student uses AI to generate a regular expression while the assessed competency is interpreting evidence. Critique/Reclaim applies when AI works close to the center: the student must find flaws, compare alternatives, verify claims, correct generated code, or defend a decision. Verification becomes observable evidence rather than a reason to void the task. The paper also rejects a simple rule that higher Bloom levels permit more AI.

## Classroom applications and informal observations

TRACE was formalized after several community college courses, including introductory Internet of Things, Web Design, and UI/UX Design. In the Internet of Things course, generative AI was not permitted during the first four weeks so students could build programming and code-reading skills. Once allowed, students used it to troubleshoot and extend code but remained responsible for inspecting, testing, and understanding changes. In Web Design and UI/UX Design, students developed an initial design or rationale before asking AI to refine or critique it, and AI output was treated as material to evaluate.

Repeated observations suggested the human-first sequence supported more iterative engagement. Students were less likely to treat a first AI response as a finished product and more likely to revise, test, compare, and keep improving. In UI/UX Design, students used AI to test design ideas and help build user personas, but still judged which suggestions fit the intended users. Informal student feedback was generally positive: students preferred clear expectations to a ban and accepted that checking output remained their responsibility. The author states that these applications were instructional rather than experimental, with no control condition or systematic outcome data, and that the workload of richer evidence has not been measured.

## What this means for practice

- **Instructors.** Name the cognition the assignment is meant to reveal before deciding where AI may enter, and ask for explanation, drafts, or defense alongside the artifact.
- **Instructional designers.** Write permitted-use guidance as roles and timing rather than blanket permission, separating barriers worth removing from effort worth keeping.
- **Assessment designers.** Treat correcting AI output or defending a rejected recommendation as evidence in its own right, and check [[assessment-validity|validity]] with a changed case or reduced support.
- **Researchers.** Evaluate the framework prospectively across courses and institutions with measures of learning, reduced-support transfer, AI reliance, and instructional workload.

## Limitations

- The framework was formalized from the author's own teaching and predates its formalization, so the classroom applications are practice-based observations rather than a test of TRACE.
- No control condition and no systematic outcome measures were used, so the paper provides no evidence that the approach improves learning.
- The evidence comes from a single institutional context, a community college, across a small set of computing and design courses.
- The informal instructor observations and student feedback were anecdotal and were not collected through a systematic evaluation instrument.
- The instructional and grading workload of the richer evidence the framework requires has not been measured, and [[ai-use-disclosure|disclosure]] or AI detection is not treated as evidence of mastery.

## Citation

Christensen, K. M. (2026). [*Preserving Cognitive Integrity: The TRACE Framework for AI-Assisted Assessment in Computing and Cybersecurity Education*](https://doi.org/10.1145/3857770.3858289). *Proceedings of the 27th Annual ACM Conference on Cybersecurity and Information Technology Education (SIGCITE '26)*, 210–216. https://doi.org/10.1145/3857770.3858289
