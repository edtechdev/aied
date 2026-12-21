---
title: "Prerequisite Skills"
created: "2026-12-21T01:39:44-05:00"
updated: "2026-12-21T04:17:18-05:00"
type: concept
confidence: medium
foundations: [curriculum-design]
pedagogy: [prior-knowledge, expectancy-value-theory, cognitive-apprenticeship, deskilling, scaffolding]
assessment: [evaluative-judgment]
ethics: [accessibility]
connected_concepts: [prior-knowledge, curriculum-design, evaluative-judgment, cognitive-apprenticeship, expectancy-value-theory, deskilling, scaffolding]
connected_articles: [valenzuela-ibarra-bottleneck-skills-curricular-design-2026, salameh-cognitive-delegation-boundaries-2026, generative-ai-guardrails-harm-learning, faraon-learning-cannot-be-delegated-genai-2026, goh-mastery-frontier-prerequisite-placement-2026]
connected_faqs: [designing-ai-into-learning, redesign-assessment-ai-era, verify-ai-output, reducing-over-reliance, skills-before-delegating-to-ai]
contributors: [editor]
ai_assist:
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-21"
    agent: "Codex"
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
  - model: "deepseek/deepseek-v4.1-flash-1214"
    role: revision
    date: "2026-12-21"
    agent: "hermes-agent"
---

> A **prerequisite skill** is something learners need to do as they learn something else. A **bottleneck skill**, in a proposed approach to [[curriculum-design|curriculum design]] for AI use, contains a step that learners need for later learning but can skip even while checking an AI answer correctly. The distinction matters when deciding which parts of an assignment students need to practice.

## Questions to Consider

- Which step in a problem you teach do you now perform so quickly that you sometimes forget to explain it?
- When students struggle in the second course of a sequence, what do you find yourself reteaching from the first?
- What can you tell about a student's ability to solve an equation if you know they can check a proposed solution?
- Think of a tool you rely on professionally. At what point in your training would having that tool have helped you? What practice might you have missed?

## Introduction

A chatbot solves **3(x + 2) = 21** and gives **x = 5**. You ask a student to verify the answer. They substitute 5, add 2, multiply by 3 and get 21. They can explain exactly why that establishes that 5 is a solution.

Now give them **4(x − 3) = 20**. Where should they start?

Checking the first answer required arithmetic and an understanding of what a solution means. Finding a solution from scratch requires choosing transformations that preserve equality. A student can succeed at the first task and get stuck at the second.

Both skills matter. Which one were students supposed to practice? Which one will they need when they learn to rearrange a formula containing several variables?

## Work backward from the next lesson

[[prior-knowledge|Prior knowledge]] includes what a learner already knows, including ideas that can get in the way. A prerequisite describes a relationship between an earlier capability and a later learning task. A skill taught in September might be essential in October, merely convenient in November and irrelevant in December.

[[valenzuela-ibarra-bottleneck-skills-curricular-design-2026|Valenzuela-Ibarra (2026)]] proposes examining each operation within a larger skill. Two questions identify a potential bottleneck.

1. **Does a later learning task depend on the capability built through this operation?** Imagine giving students the finished result every time. Could they still learn the later procedure, or must they carry out this step as part of learning it?
2. **Can students competently check a supplied result without performing the operation again?** Try writing out the shortest sound check. Compare what the checker actually does with what the person who produced the result had to do.

Two yes answers flag practice worth protecting while the learner develops the skill. When a sound check requires doing the operation again, verification itself can provide practice. The instructor still needs evidence that the student performed the check.

In an analysis of five first-semester business courses, the author classified 27 of 124 operations as bottlenecks. Some syllabus objectives combined operations that fell into different categories. One analyst applied the proposed test to documents. Following students into their next courses would help establish whether the predicted difficulties actually arise.

A student may understand the value of practicing a step and still hand it off when time runs short. [[expectancy-value-theory|Expectancy-value theory]] suggests asking what competes with that practice before assuming a lack of interest.

## Two ways verification can fall short

**The learner cannot yet tell whether the answer is sound.** [[salameh-cognitive-delegation-boundaries-2026|Salameh (2026)]] calls this *verification circularity*. Suppose you ask a beginning researcher to check an AI recommendation to use a particular statistical test. If the student has yet to learn how to identify paired observations, a direction to “verify the analysis” leaves them without a way to evaluate a crucial choice.

**The learner checks correctly and still misses practice.** A student running a set of instructor-provided tests can find a defect in a program. The tests may even point to the failing function. The student has had little occasion to decide which boundary cases deserve a test. If writing tests is an objective, ask the student to design a case before showing the test suite.

The first problem concerns the learner's current [[evaluative-judgment|evaluative judgment]]. The second concerns what the check requires. You can address one and leave the other untouched.

## What happens when assistance ends?

[[generative-ai-guardrails-harm-learning|Bastani et al. (2025)]] studied high school mathematics classes. Students with access to a general chat interface did better during practice and worse on a subsequent unaided exam than students in the comparison group. A tutor designed with teacher guidance and hints largely avoided that later disadvantage. The experiment illustrates why a second, independent task matters. It did not test the proposed bottleneck classification.

[[faraon-learning-cannot-be-delegated-genai-2026|Faraon (2026)]] suggests changing the division of work as competence develops. An AI tool can demonstrate a procedure, propose a next step for the student to evaluate, then prompt the student to choose the step. In [[cognitive-apprenticeship|cognitive apprenticeship]], an instructor also watches for evidence that a learner is ready to take over.

Course software can help map dependencies. [[goh-mastery-frontier-prerequisite-placement-2026|Goh (2026)]] used simulated learners to investigate how to select placement questions that clarify readiness for several skills at once. A plausible map is a starting hypothesis. Ask the instructors teaching the next course where students actually get stuck.

When students struggle without assistance, look for evidence that they once performed the step on their own. That history helps distinguish [[deskilling|skill loss]] from a missed opportunity to learn. If the step is new, use [[scaffolding|scaffolding]] to give students another attempt with just enough help to get started.

## Implications for Practice

- **Instructors.** Use a pair of short tasks. Ask students to check a proposed answer, then solve a nearby problem without the supplied step. Plan different follow-up practice for students who struggle with checking, producing or both.
- **Program coordinators.** Bring one early assignment and one later assignment to a department meeting. Circle a step that appears inside the later task. Agree on where students will practice it and how the next instructor will recognize readiness.
- **Instructional designers.** Specify which operation students need to produce, which they may check and which they can delegate. Preserve [[accessibility|access supports]] such as speech input when handwriting is incidental to the objective.
- **Tutors.** If a student stalls, demonstrate one decision on a different example. Have the student choose and explain the corresponding step on the original problem.
- **Researchers.** Ask two instructors to classify operations independently. Follow learners into the later course and compare their difficulties with the predicted dependencies.

## Common Misconceptions

**“Anything that comes first in the textbook is a prerequisite.”** Try changing the order. Sometimes two chapters use the same example but teach skills that can be learned independently.

**“A bottleneck is the hardest topic in the course.”** An easy step can deserve frequent practice if students will need to perform it fluently while attending to a harder decision.

**“If professionals automate a step, beginners can skip it.”** Ask what the professional notices when the tool fails. The experience behind that judgment may be one reason to retain a few carefully chosen practice opportunities.
