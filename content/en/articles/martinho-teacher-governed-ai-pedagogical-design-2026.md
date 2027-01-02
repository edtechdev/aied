---
title: "Teacher-Governed AI Pedagogical Design: A Closed-Loop Framework for Learning Design and Analytics in Mathematics Education"
created: "2027-01-02T07:00:00-05:00"
updated: "2027-01-02T07:00:00-05:00"
published: "2026"
authors: ["Martinho, C.", "Rézio, S.", "Geraldes, J."]
venue: "Proceedings of the Asian Technology Conference in Mathematics (ATCM 2026)"
source_url: "https://atcm.mathandtech.org/EP2026/regular/22487.pdf"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis, system development]
methods: []
discipline: [math education]
level: [higher ed]
audience: [administrators, instructional designers, instructors, researchers]
foundations: [agency, human-ai-collaboration, learning-design]
pedagogy: []
technology: [generative-ai, learning-analytics, llm]
assessment: [feedback, formative-assessment]
institutions: [governance]
ethics: [explainable-ai, privacy]
sources: ["raw/papers/martinho-teacher-governed-ai-pedagogical-design-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Martinho et al. (2026) propose Teacher-Governed AI Pedagogical Design (TGAPD), a five-layer cycle that keeps a mathematics teacher in charge of what AI generates, what analytics report and what changes next. The framework comes from a design-science synthesis of work on teacher [[agency|agency]], [[learning-design|learning design]], analytics, explainability and [[human-ai-collaboration|human-AI collaboration]]. Its distinctive move is a **mandatory validation gate**: no AI-generated task reaches students until the teacher approves it, and no recommendation is enacted without a recorded decision. Mathematics supplies the leverage, because a generated linear program can be checked by a solver and dynamic-geometry actions carry mathematical meaning. A reference implementation in a first-year optimization course and a worked scenario show the cycle can be built. No student outcomes were measured, and the authors claim feasibility, not effectiveness.

*No new student data were collected: the paper reports a conceptual design-science framework, a reference implementation and a worked scenario, with no outcome or individual-level analysis.*

## Key Findings

1. **A teacher-centered promise needs architecture behind it.** Saying a teacher is "in the loop" is not enough; authority has to appear in permissions, gates and default actions.
2. **Every AI artifact passes a gate before students see it.** The AI layer cannot release a generated task, hint or feedback message without direct approval or traceable inheritance from an approved template.
3. **Mathematics lets the gate be automated.** Feasibility, boundedness and the optimal vertex of a linear program are decidable, so a solver can refute an unsuitable task before teacher review.
4. **Analytics are indexed to objective components, not platform events.** Labels such as omitted variable or inverted objective tie evidence to the named objective rather than to clicks and time on task.
5. **Recommendations stay advisory.** Decision support exposes its triggering traces and rationale; the teacher accepts, edits, delays or rejects each proposal, and nothing student-facing runs until that record exists.
6. **Redesign leaves a version history.** Approved changes branch from the previous design, preserving what changed, when and against which evidence.
7. **Each principle names what would refute it.** The seven principles pair every commitment with an observation an auditor could find in system records, which makes the framework an audit instrument.

## A five-layer cycle with two gates

TGAPD runs as a closed loop across pedagogical design, AI augmentation, learning analytics, decision support and continuous improvement. The first layer holds objectives, content, prerequisites, task structures, representations and assessment criteria as explicit, machine-readable objects. The second generates candidate tasks, variants, examples, distractors, hints and feedback. The third converts student interaction into indicators by objective, task component and time. The fourth turns indicators into candidate interventions with their evidence and rationale. The fifth returns accepted changes to the first layer as a new version. The paper's [[learning-design|learning design]] stance explains the weight on the first layer: implicit intentions cannot condition generation or let evidence be read in their own terms.

Authority sits in two gates, so the [[teacher-role|teacher role]] is written into permissions rather than assumed. Nothing leaves the AI layer for students without approval, and nothing is executed from the decision layer without a recorded teacher decision. The teacher, not a later layer, edits objectives; structural change, out-of-range parameters or a failed verification reopens the gate. The paper names the gap as architectural: teaching intentions are rarely precise enough for generation, analytics and redesign to share objects.

## Why mathematics makes the loop testable

Two subject-specific affordances matter. A generated mathematical task has an objective admissibility test: for a linear program, feasibility and boundedness are decidable and the optimal vertex computable, so a solver can check an item before a teacher opens it. And a dynamic mathematics environment records actions that are already mathematical — which constraint was plotted, which half-plane was selected — which can be mapped to components of an objective and makes an objective-level [[learning-analytics|learning analytics]] layer plausible.

The worked scenario asks students to formulate a linear-programming model from a situation described in natural language, decomposed into variables and units, optimization direction, objective function, constraint translation, inequality directions and non-negativity. An AI-proposed variant gives weekly quantities x1 and x2 with unit contributions of 40 and 30, subject to 2x1 + x2 ≤ 100, x1 + x2 ≤ 80 and x1 ≤ 40, with x1, x2 ≥ 0. The optimum lies at (20, 60), with the first two constraints binding. Before publication the teacher checks coherence between statement and model, plausibility of the data, boundedness, uniqueness of the optimum and difficulty. A variant with contradictory constraints or an unbounded objective is not released because it was generated. Responses are labeled by component: omitted variable, incorrect unit, inverted objective, wrong coefficient, inequality direction or non-negativity.

Decision support uses teacher-authored rules, not autonomous policies. The paper's example proposes a maximize/minimize contrast after an inverted-objective error recurs and returns a recommendation object with its traces, objective and rationale; the teacher can accept, edit, delay or reject. Solver checks report verified, refuted or inconclusive. Inconclusive covers unsupported classes, parse failures, timeouts and solver unavailability; the interface shows "INCONCLUSIVE – teacher decision required" with no correctness claim.

## Reference implementation and unvalidated layers

A reference implementation was built for first-year higher-education mathematics and used in an introductory optimization course. The design layer held objectives, prerequisites and task structures; the AI layer offered tutoring and formative feedback; analytics recorded completion, attempts, performance and inactivity; decision support used transparent, teacher-configurable rules; improvement supported teacher-led revision. The paper reports the first two layers in use, analytics capture in use, decision support implemented but not validated, and versioned redesign a prototype. No student outcome data are reported; feasibility rests on inspectable artifacts: design records, validated content and revision history, objective-linked events, and recommendations with evidence and rationale.

Validation is defined at the smallest pedagogically invariant object. A teacher may approve a locked template, parameter ranges and transformations after solver checks; instances inside that envelope inherit approval, while structural changes, out-of-range values and refuted or inconclusive checks reopen the gate. The authors state that the decision layer remains unvalidated: its recommendations have not been shown consistently appropriate, equitable or superior to unaided teacher decisions.

## Data minimization at the model boundary

The framework sets a data boundary for external generative models. Only the mathematical template, bounded parameter values, non-identifying task or objective identifiers and minimum prompt metadata are transmitted. Names, e-mail addresses, institutional identifiers, grades and raw analytics traces stay inside the institution, and responses are re-linked locally through pseudonymous request IDs. Provider-side retention is disabled where contractually available. The principle can be audited from outbound payloads and API logs, though this supports rather than guarantees compliance with data-protection rules. The same logic makes [[explainable-ai|explainability]] a property of the record and keeps the [[privacy|privacy]] boundary checkable by an outsider.

## What this means for practice

- **Instructors.** Write objectives and task components before asking for variants, and check the mathematical structure of each generated item rather than its fluency.
- **Instructional designers.** Treat the validation gate and the version history as part of the design: name the template, the admissible parameter ranges and the conditions that reopen review.
- **Administrators.** Ask providers to expose approval records, objective-level indicators and outbound payloads; a dashboard of attempts and clicks is not evidence that a process is governed.
- **Researchers.** Test the five proposals the paper sets out: agreement between recommendations and experienced teachers, workload and bypass rates at the gate, transferability beyond the original context, dynamic-mathematics instrumentation, and differential performance across groups, languages and topics.

## Limitations

- The literature delimitation was theory-oriented rather than systematic, so another selection could produce different requirements, and the foundation-to-requirement mapping was not independently coded.
- The reference implementation was developed in the same context as the framework, so it demonstrates feasibility but not transferability.
- No comparative empirical study exists; no layer has been externally validated, and the decision-support recommendations have not been shown accurate, equitable or better than unaided judgment.
- The instantiation is anonymized for blind review, so readers cannot inspect its code, interface or records, and no student outcome data are reported.
- The data-minimization design supports but does not by itself guarantee compliance with applicable educational data-protection requirements.

## Citation

Martinho, C., Rézio, S., & Geraldes, J. (2026). [*Teacher-Governed AI Pedagogical Design: A Closed-Loop Framework for Learning Design and Analytics in Mathematics Education*](https://atcm.mathandtech.org/EP2026/regular/22487.pdf). In *Proceedings of the Asian Technology Conference in Mathematics (ATCM 2026)*. https://atcm.mathandtech.org/EP2026/regular/22487.pdf
