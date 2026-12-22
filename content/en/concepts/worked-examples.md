---
title: Worked Examples
created: "2026-11-28T14:43:27-05:00"
updated: "2026-12-22T07:40:10-05:00"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_faqs: [when-should-an-ai-tutor-help, ask-ai-for-help-not-answers]
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning, cognitive-apprenticeship, dialogic-feedback]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-17"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
assessment: [dialogic-feedback]
---

> **Worked examples** — fully or partly solved problems that a [[learners|learner]] studies before attempting similar ones unaided. The instructional claim is that novices spend working memory translating a problem statement into a solution path, and an example shows that path so the effort goes into understanding it rather than searching for it. The claim holds mostly for learners without the relevant [[prior-knowledge|prior knowledge]] and mostly for skills rather than facts, which is why worked examples work better as a scheduled scaffold than as a default furniture of instruction.

## Questions to Consider

- When you show a solution on the board, what are students supposed to be doing while you show it? If you cannot name the activity, what are they learning?
- Worked examples help novices and can hurt students who already have the prior knowledge. How would you know which group a given student is in before you choose?
- A worked example removes the search that makes [[problem-solving]] effortful. When does that removal help, and when does it take away the learning?
- Students often prefer the static example to an interactive version. What does that preference tell you about what they are using it for?
- If an [[intelligent-tutoring|AI tutor]] can generate an example on demand, what stops it from becoming the default answer to every struggle?

## Introduction

Worked examples sit on the boundary between assistance and instruction. In the classical account, a solution is broken into steps and a learner studies the steps, with the aim of inducing the rule that links them. The alternative is unguided practice, where the learner searches for the method — productive for some tasks and frustrating for others.

The distinction matters more in AI-supported teaching than it did in textbooks, because a tutor can produce an example for any problem at any moment. That availability turns a designed scaffold into an ambient one, and the difference between the two is where the learning outcomes are decided.

In [[cognitive-apprenticeship|cognitive apprenticeship]], a worked example can be the start of a conversation. Pause before the expert chooses a method. What clue should influence the choice? Let learners compare their explanation with the expert's and try the decision on a fresh problem.

## Why they work, and for whom

The mechanism is about [[cognitive-psychology|attention]]. When a learner has no relevant prior knowledge, a problem statement plus a blank page consumes attention on procedure selection, and little remains for understanding the structure. An example supplies the structure, so the same attention can go into why each step follows.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf's experiments with GenAI support]] show the boundary clearly. Support reduced extraneous load and raised unsupported performance most for lower-expertise learners, and detailed guidance helped them. With higher-expertise learners, the same high guidance raised extraneous load and lowered scores, because the guidance had become material to be processed rather than structure to be borrowed. That is the expertise reversal effect, and it is the single most important caveat for anyone tempted to standardise examples across a cohort.

[[naim-bypass-offload-scaffold-llm-learning-2026|A study of bypass, offload and scaffold pathways with LLMs]] locates the same moderation in prior knowledge: the same support that [[scaffolding|scaffolds]] one student bypasses another. [[llm-adaptive-programming-error-explanations-2026|Work on adaptive error explanations in programming]] makes the design consequence explicit by treating expertise reversal as a reason to adapt the amount of guidance rather than choosing a level in advance.

## The caveats that decide whether an example helps

**What the knowledge is decides the ratio.** [[rachatasumrit-example-problem-ratio-2026|An experiment manipulating the mix of examples and problems]] found the optimum depends on the content: studying examples supported generalizable skill learning, while practice testing supported verbatim fact learning, with no single example-to-problem ratio that suited both. A course that settles on one schedule is optimizing for one kind of knowledge and neglecting the other.

**Delivery format buys [[usability-research|usability]], not learning.** [[hahn-ai-worked-examples-physics-undergraduate-2026|A comparison of a static worked example, an AI-scripted worked example and a conversational intelligent example]] found every condition improving, with no reliable difference between them in learning. At a four-week follow-up the static condition did better than the script condition, and students given free choice overwhelmingly used the static material. The conversational version scored higher on usability. An AI wrapper therefore has to justify itself on engagement or availability, not on learning.

**Examples can crowd out the effort that produces understanding.** Worked examples belong to the same family as [[desirable-difficulties|desirable difficulties]], but they point the other way: they remove a difficulty deliberately. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Work on perceptual scaffolding in mathematics]] shows the tension in practice, where support that makes a problem legible can also make it too easy to think with. The question is not whether to scaffold but which processing the scaffold leaves to the student.

**Adaptive scheduling outperforms a fixed diet.** [[adaptive-scaffolding-cognitive-engagement-its|An intelligent tutoring study comparing adaptive policies]] found both adaptive policies beating non-[[adaptive-learning|adaptive instruction]], and the [[reinforcement-learning]] policy chose guided examples for most of its assignments while still outperforming a fixed sequence. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] reaches the same conclusion from the [[help-seeking]] side: adaptive timing that fires only on vague questions avoids becoming the expertise reversal problem. OATutor shows the same principle in an [[open-source]] tutor, where example-guided practice is sequenced rather than offered everywhere.

**A worked example is not a substitute for feedback on the learner's own attempt.** The examples literature is about initial acquisition. Once a student is producing work, the question shifts to what the [[feedback|feedback]] says about their attempt, and an example of a correct solution answers a different question.

## Using examples with AI, without over-scaffolding

The practical risk in an AI-supported course is that the example becomes the first response to any difficulty. [[ai-particle-physics-education-redesign-2026|A particle-physics course redesign]] built examples into a sequence of prerequisite preparation, worked examples, feedback and consolidation, which is the pattern the evidence supports: examples placed before practice, withdrawn as competence grows.

Two design rules follow from the studies above. First, tie the example to the knowledge being learned — examples for skills, practice and retrieval for facts. Second, make the withdrawal a visible rule rather than a judgment call, so a student who no longer needs the example does not keep receiving it.

The harder rule is about timing. A student who has not yet tried does not know what to look for in an example, and one who has struggled productively is ready to see the structure. Placing the example after an attempt — even an unsuccessful one — preserves the [[desirable-difficulties|productive struggle]] that the example is meant to inform.

Access to a [[generative-ai|generative solver]] is a different design problem from presenting a static example. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González and Dans Álvarez de Sotomayor (2026)]] propose *productive cognitive latency*: the regulated interval in which a formatively valuable operation must still be performed by the learner before the system resolves it. The paradox they name is the same asymmetry that governs example use: learners with more knowledge can evaluate assistance better, so unregulated access widens the gap it is meant to close. Their rule is that the interval is designed rather than left to a fixed delay.

## When a learner gets stuck during review

A learner may understand the words “explain your reasoning” and still have no idea what an explanation looks like. During [[dialogic-feedback|a feedback exchange]], show two lines from a different solution. Think aloud about why the second line follows from the first. Then ask the learner to supply the missing connection in their own example.

## Implications for Practice

- **Place examples before practice, not in place of it.** Study a solved case, then attempt a similar one unaided, then compare. The comparison is where the learning is consolidated.
- **Match the example to prior knowledge.** Students with the relevant background gain less and can lose ground; let them attempt first and consult the example as a reference.
- **Use examples for procedures, practice for facts.** A single example-to-problem ratio across a course will be wrong for half its content.
- **Do not expect an AI-delivered example to teach more.** It may be more usable and more available; the learning evidence does not show it outperforming a well-made static example.
- **Keep the struggle before the demonstration.** An example offered before any attempt removes the search that makes the following explanation meaningful.

## Common Misconceptions

- **"More worked examples means more support."** Beyond the point where a learner has the structure, an example adds material to process rather than structure to borrow, and higher-expertise students do worse with it.
- **"A conversational example must teach more than a printed one."** Usability and preference moved in the comparison; learning did not, and students chose the static version when given the choice.
- **"Worked examples and productive struggle are opposites, so pick one."** They are sequenced: the struggle makes the example legible, and the example makes the next struggle productive.
- **"Examples are a safe default because they cannot harm anyone."** They can, for learners who already have the knowledge, and they can quietly replace the [[retrieval-spacing-interleaving|retrieval practice]] that facts need.
