---
title: "Student-Initiated Questioning in LLM-based Physics Tutoring: Metacognitive Regulation and Dialogic Uptake"
created: "2026-12-03T01:38:00-05:00"
updated: "2026-12-03T01:38:00-05:00"
type: article
authors: ["Eunhye Kim", "Hunkoog Jho"]
venue: "Journal of Science Education and Technology"
doi: "10.1007/s10956-026-10369-7"
published: "2026"
evidence_context: educational
foundations: [agency]
pedagogy: [metacognition, self-regulated-learning, student-ai-interaction]
technology: [conversational-ai, llm, intelligent-tutoring]
methods: [qualitative-research]
assessment: [feedback]
discipline: [physics education]
level: [higher ed, undergraduate]
audience: [instructors, educational technology developers, researchers]
page_kind: [evaluation]
research_method: [thematic analysis]
sources: ["raw/papers/kim-student-questioning-physics-tutoring-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Kim and Jho (2026) analyze 112 spontaneous, problem-related questions that 18 Korean [[undergraduate-education|undergraduates]] asked a GPT-4o [[conversational-ai|conversational tutor]] while solving thermodynamics problems. Coding every question for the [[metacognition|metacognitive]] function it served and every student response for its level of dialogic uptake, they find that questioning was not information-seeking but regulation: monitoring appeared in 87 of 131 function codes, and 83.8% of student responses reached the two highest uptake levels. The association that carries the paper is between sustained in-task monitoring and the deepest engagement — monitoring accounted for 11 of the 13 Level 3 responses — while retrospective evaluation was rare and never reached transfer. The authors read the result as evidence that conversational [[intelligent-tutoring]] can restore learner [[agency|agency]] in [[physics-education|physics]], and warn that a single conversational tutor may only reach the students who already ask.

*[[qualitative-research|Qualitative analysis]] of logged student–system interactions from an [[llm|LLM]]-based conversational intelligent tutoring system in a thermodynamics course, autumn semester 2024. Eighteen junior and senior undergraduates generated 318 student-initiated utterances, of which 112 problem-related questions were coded for metacognitive function (Cohen's κ = 0.91, with a third coder at κ = 0.89 on 25%) and for uptake level in the AI-trigger → student-response pair.*

## Key Findings

1. **Questions were acts of regulation, not just requests for information.** Across 112 questions the coders recorded 131 metacognitive function codes: Monitoring appeared in 87 questions, Planning in 37, and Evaluation in 7, so students mostly checked their understanding mid-solution rather than setting goals beforehand or reviewing afterwards.
2. **Most student-initiated dialogue reached a high level.** Of the responses to AI turns, 71.4% were Level 2 (Generating and Probing) and 11.6% were Level 3 (Applying and Connecting); Level 1 tracking was rare at 3.6%, while 13.4% showed no uptake at all.
3. **Monitoring, not evaluation, accompanied the deepest engagement.** Monitoring was significantly associated with high-level uptake and accounted for 11 of the 13 Level 3 responses, while the seven Evaluation questions produced none and Planning showed no association with the deepest level.
4. **Framing the problem was the most common intent.** Problem-related requests made up 32.1% of the questions, solution-related requests 23.2%, assessment requests 13.4%, and error-check requests 6.3%, so the first cognitive hurdle was interpreting the problem rather than executing a solution.
5. **Asking was concentrated in a few students.** Of 648 logged interactions, 318 involved a student-initiated utterance; the 112 problem-related questions averaged 7.0 per student but ranged from 1 to 35, and the three most active students produced 58% of them.
6. **Questioning did not track [[learning-gains|prior achievement]].** A student's volume of questioning was not significantly correlated with their accuracy across the problems, whether measured over all student-initiated utterances or over problem-related questions only.
7. **Error checks were rare but qualitatively different.** The smallest category, at 6.3%, was students identifying a contradiction in the system's problem statement or feedback — a role reversal in which the student became a critical partner rather than a recipient.

## A conversational tutor over a knowledge map

The system was built to make student-initiated dialogue possible at any point in a problem. Thermodynamics chapters from a standard textbook were parsed and structured into a three-tiered knowledge map of six domains, reviewed by two physics education experts, and used to generate 648 problems across basic, intermediate, and advanced levels. A Streamlit interface let students solve problems, submit answers, and open an unrestricted dialogue window; after an incorrect answer the system responded with a four-step [[scaffolding|scaffolding]] sequence — problem analysis, concept identification, solution planning, and calculation support — that names the governing principle and sets up the computation without supplying the answer.

Validation of that environment is reported before any finding, and it is worth reading alongside the results. Expert evaluation judged 64.5% of the generated problems to be at an appropriate difficulty level, and the system's judgments of student solutions agreed with a physics education expert in 94.8% of cases. The authors note that misaligned problems may have been productive: an unexpectedly flawed item could act as a pattern break that prompted the error-check and assessment requests they later analyze, which is an honest way to hold a technical limitation and a [[pedagogy|pedagogical]] observation at once.

## From question type to dialogue quality

The five-way taxonomy of inquiry describes what students asked; the uptake framework describes what happened next. Following accountable-talk and classroom-discourse traditions, the coders graded each student response to an AI turn from Level 0 (no uptake, subject changed) through Level 1 (repetition, restatement, acknowledgment) and Level 2 (clarification, elaboration, building, pressing for reasoning, challenging) to Level 3 (connecting to another concept, hypothesizing, applying the principle). Grading the response rather than the question is what separates this study from the prompt-taxonomy literature: a well-formed question can still meet a shallow reply, and a bare confirmation from the tutor can trigger a student to extend the idea to a new system.

The level distribution has to be read inside its selection. Because the analysis is restricted to the 112 interactions in which students actually initiated inquiry, it describes the quality of engagement within student-initiated dialogue, not the base rate across the 648 interactions. Many of those 648 proceeded without a student question at all, and the 13.4% of no-uptake responses were concentrated among utterances unrelated to the conceptual task — session-management moves such as "I'll stop now" and requests to reformat output, which the authors retained rather than discarded so the distribution reflects the full range of student moves.

## Monitoring as the mechanism, and its limits

The paper's explanatory claim is that depth came from continuous in-the-moment monitoring rather than retrospective evaluation. Tested with Fisher's exact tests, Monitoring was significantly associated with Level 2–3 uptake (OR = 5.78, p = .001); Evaluation's association was null over seven questions (OR = 0.00, p = 1.00), and Planning's was not significant (OR = 0.89, p = 1.00). When students checked their reasoning, tested partial solutions, and probed the tutor's replies, those moves were the ones that developed into clarification, challenge, and occasionally [[transfer-of-learning|transfer]]. Evaluation questions, the reflective move that a design might be expected to prize, were too rare to carry anything: seven questions, none reaching Level 3, which the authors treat as a design signal rather than a property of the students.

Three limits bound that reading, and the authors state them. The Level 3 count is 13, so the association is exploratory and offered as a hypothesis for larger samples. The design has no no-affordance comparison condition, so the patterns are observed rather than a measured change from a passive baseline. And the uneven participation — one question at the low end, more than thirty at the high — is not explained by achievement, since accuracy and questioning volume were uncorrelated (ρ = −0.30 across all student-initiated utterances, p = .24; ρ = 0.04 for problem-related questions, p = .89); the authors suggest [[motivation|motivation]], disposition toward [[help-seeking]], or comfort with conversational interaction, none of which the study measured. Their reading of the variation is relational: the same designed environment affords different possibilities depending on what the learner perceives and takes up.

## What this means for practice

- **Instructors.** Put a decision point before the calculation and invite questions there. The most common question was about the problem's conditions, not its execution, so a task that requires students to commit to assumptions gives the monitoring that produced deep dialogue somewhere to happen.
- **Instructors.** Watch who never asks, and do not read silence as mastery. Questioning was concentrated in a handful of students and was not predicted by accuracy — one of the most accurate students asked among the fewest questions — so build in a low-stakes question prompt rather than waiting for volunteers.
- **Educational technology developers.** Make questioning an explicit system move. Because most interactions ran without a student-initiated question, a tutor that only permits inquiry reaches the already-engaged minority; periodic invitations after an incorrect attempt or before a solution path, and deliberate prompts for retrospective evaluation, target the two gaps this study measured.
- **Researchers.** Code the response as well as the question. A question taxonomy records intent, while an uptake level records whether the dialogue built anything, and reporting both — including the no-uptake cases — keeps the account from overstating engagement.

## Limitations

- The sample is 18 junior and senior undergraduates at one Korean university, all native Korean speakers, so the patterns are offered as an in-depth description rather than a generalizable estimate.
- There was no no-affordance or traditional-ITS comparison condition, so nothing here measures a change from a prior state or isolates the conversational design as the cause.
- Only 112 of 318 student-initiated utterances were retained as problem-related, and 15 further utterances were placed in a residual category; that boundary is an analytic decision the authors report rather than a natural kind.
- Problem generation was judged appropriate in 64.5% of cases, so some of the critical questioning may respond to flawed items rather than to the physics.
- The analysis is text-only and measures the learning process rather than outcomes; motivation, prior metacognitive skill, and attitudes toward AI tutoring were not collected, leaving the individual differences in questioning unexplained.
- The 13 Level 3 responses are too few to support the monitoring association as a confirmed effect, which the authors acknowledge in framing it as exploratory.

## Citation

Kim, E., & Jho, H. (2026). [Student-initiated questioning in LLM-based physics tutoring: metacognitive regulation and dialogic uptake](https://doi.org/10.1007/s10956-026-10369-7). *Journal of Science Education and Technology*.
