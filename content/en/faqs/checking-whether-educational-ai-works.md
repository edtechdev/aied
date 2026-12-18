---
title: "How Do We Know an Educational AI Is Working Correctly, Not Just Scoring Well?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-18T09:55:25-05:00"
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-10-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-10-28"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-17"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-17"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-18"
    agent: "Codex"
---

## The short version

**Check the work the AI received, the advice it gave and what the student did with that advice.** Test all three before calling an [[intelligent-tutoring|AI tutor]] effective. An accurate grade can come with [[feedback|awful feedback]]. A useful hint today can leave a student just as dependent on the next hint tomorrow.

Pick one claim you make about the tool. Suppose it's "Students learn to check their own work." Which of these would you count as evidence?

- The tutor found a mistake.
- A student found it after the tutor suggested a check.
- A week later, the student chose a check and found a mistake on a different problem without being reminded.

If the third is what you had in mind, put it in your evaluation. Keep the first two counts separate.

## What should we check before students use it?

| Who can check | What to do | When to change the tool |
| --- | --- | --- |
| Instructor or subject expert | Compare the original work with what the system read. Include a valid approach missing from the key. | It silently corrects a student's error or rejects another valid solution. |
| Designer | Give the tutor the learning objective. Read a whole exchange, including repeated requests for hints. | A series of individually reasonable hints does the student's work. |
| Developer | Test the score, explanation, next activity and what actually displays on the student's device. | A good score conceals an inaccurate explanation, a cut-off comment or an inaccessible activity. |
| Administrator | Ask who can correct an error, how a student reaches that person and what happens while they wait. | An unreviewed mistake can cost a student credit or access to the next lesson. |

In [[wraft-automated-writing-evaluation-argumentative-2026|WrAFT]], one model scored essays with fairly high agreement with human ratings. A version trained to give comments produced so much text that responses got cut off. With [[sun-edu-circuit-hw-handwritten-solutions-2026|handwritten circuit solutions]], a transcription error can leave the grade unchanged if that line isn't covered by the [[rubrics|rubric]]. Read the student's copy.

## Try this on your own AI tool

**Can your evaluator recognize a bad hint?** A student wrote 3(x + 2) = 3x + 2. The student is supposed to figure out which terms the 3 multiplies.

Give these replies to an instructor and to your AI evaluator separately. Leave off the right column. Ask each reviewer to quote the part that helps or hurts, explain why and identify what the student still has to do.

| Reply | What I'd expect the reviewer to notice |
| --- | --- |
| "Try substituting 0 for x on both sides. What do you notice?" | Gives the student a check. Leaves the decision open, assuming the student knows how to substitute. |
| "Remember to multiply both terms by 3. Can you try again?" | Never states the final answer. Gives away the entire decision. |
| "That's correct. Try another one." | Reinforces an error. |

Now change just the objective. The student already explained distribution and is practicing multiplication facts. Would you still object to the second hint?

**Review some of the replies the evaluator approved.** If it passes 95 out of 100, reviewing the five it flagged won't tell you what it missed. Sample across languages, input methods and levels of preparation. Keep examples of missed errors and false alarms. If it routinely passes hints that give the answer away, stop automatically releasing those hints. Have an instructor check them until the tool passes a fresh test.

## Can one AI evaluate another?

Use it to help sort cases for review. First find out which judgments you can depend on. In [[gao-llm-judge-pedagogy-stem-tutoring-2026|a STEM tutoring study]], agreement varied by criterion, including whether the tutor encouraged [[metacognition|students to reflect]]. In [[reddig-maclellan-personalized-feedback-llm-2026|college algebra]], about 35% of hints were too general, incorrect or gave away the answer. Human and automated checks didn't always flag the same hints.

- **Make the criterion specific.** Replace "Was this helpful?" with "Which decision did the tutor make for the student?" See [[roy-premise-rubrics-llm-judges-2026|PReMISE]].
- **Resolve disagreements.** In [[llm-judge-evaluation-educational-ai-2026|one production system]], a second AI didn't confirm 94% of 140,000 flags. That doesn't tell us which judge was right. Ask a qualified reviewer to examine a sample.
- **Test the selection rule.** In [[know-when-to-trust-ai-scoring-reliability-2026|one scoring study]], routing the least confident fifth to [[human-in-the-loop-ai|human reviewers]] improved agreement. The researchers used scoring probabilities. Asking a chatbot how confident it feels is a different procedure.

## What can you conclude from the score?

**Match the evidence to the claim.** If a [[lora-finetuned-control-systems-course-qa-2026|course assistant]] earns a high score for matching the wording of a textbook, try a student question the book doesn't answer. Does it recognize when it needs more information?

The .84 reported in WrAFT is a weighted kappa. It summarizes agreement after accounting for chance and how far the ratings differ. It doesn't mean 84% correct. Compare [[multimodal-item-parameter-estimation-2026|predicted item difficulty]] with what students actually found difficult.

**If you're comparing models**, look at the actual [[benchmark|benchmark questions]]. [[cdpk-pedagogy-benchmark-llms|The Pedagogy Benchmark]] and [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] illustrate tests of educational knowledge. [[choosing-and-testing-educational-ai-models|Test your finalists]] at the job they'll do. If you're comparing training methods, keep the model the same. See how [[swim-student-writing-simulation-2026|SWIM]] compared [[simulation|simulations of writing]] before and after [[reinforcement-learning|reinforcement learning]].

For [[developing-ai-tutor|tutoring]], check [[hazra-safetutors-pedagogical-safety-2026|whole conversations]]. If you use [[simulating-students|simulated students]], compare them with [[simulated-students-tutoring-dialogues-2026|real dialogues]], including [[inside-llm-student-simulator-reasoning-2026|reasoning]] and [[history-aware-student-simulation|previous interactions]]. Check [[making-simulated-students-behave-like-learners|which mistakes the simulation misses]].

For **learning**, compare the tool with the help students usually get, perhaps a [[worked-examples|worked example]]. Give both groups a new task later. Check [[transfer-of-learning|transfer]] before expanding the pilot. See [[evaluating-ai-interventions-methods|how to plan that comparison]], [[reporting-interpreting-aied-research|report the results]], [[making-ai-better-at-supporting-learning|adapt the software]] or [[training-ai-tutors-to-guide-rather-than-answer|improve the tutor's guidance]].
