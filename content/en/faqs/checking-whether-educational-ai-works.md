---
title: "How Do We Know an Educational AI Is Working Correctly, Not Just Scoring Well?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-17T20:22:47-05:00"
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
---

Here's a little test you can give an [[intelligent-tutoring|AI tutor]].

> A student says 3(x + 2) = 3x + 2. Give the student a hint. Don't give away the answer.

Suppose it responds, "You remembered to multiply x by 3. What do you get when you multiply the 2 by 3?"

Is that a good hint?

If you're working on multiplying small numbers, perhaps it is. If you're trying to find out whether the student knows *what* to multiply, the tutor has just told them.

Now suppose you have a second AI evaluate the first AI's response. **Did you tell either one what you were trying to teach?**

## The short version

- Write down the decision you want to make and what evidence you'd accept for it.
- Check each thing the software does. A good score for grading tells you very little about the [[feedback|comments the student received]].
- Give an AI evaluator some examples where you already know what to look for. Include a beautifully written, factually correct response that does the student's thinking for them.
- Check both the responses the evaluator flags and the ones it passes. Find out what it misses and who will catch it.
- Check what students can subsequently do on their own.

## What does that number mean?

**Similarity.** Measures such as ROUGE and BLEU compare features of the wording of a response with a reference answer. A student can copy a textbook explanation verbatim. How well does that tell you whether the student understands it? The same caution applies when evaluating the quality of an AI explanation. See [[lora-finetuned-control-systems-course-qa-2026|the course assistant developed for a Linear Control Systems course]].

**Agreement.** If you see a quadratic weighted kappa (QWK) of .84, that doesn't mean 84% of the answers were correct. It's a measure of agreement that takes chance agreement and the size of the differences between ordered ratings into account. Two graders could agree perfectly and both overlook the same problem with a student's reasoning.

**Learning.** Did students recognize a similar problem in a different context and solve it after the help was removed? That's a question about [[transfer-of-learning|transfer of learning]]. You'll need evidence from students to answer it.

## Score every output separately

In [[wraft-automated-writing-evaluation-argumentative-2026|the WrAFT project]], a model trained to score TOEFL essays achieved a QWK of .84 against human scores. A version trained to provide comments generated so much text that its responses were cut off. Imagine being the student who received the right score and half a sentence explaining what to work on.

Even the input can be wrong. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] includes over 1,300 handwritten circuit analysis solutions, transcriptions and grading reports. A misread line can leave the final grade unchanged if that line wasn't covered by the [[rubrics|rubric]]. It can still lead to some rather peculiar advice for the student.

Make a list of the decisions the software makes. Who checks that it read the work correctly? That the solution is valid? That it identified the right difficulty? That the hint reached the student in a form they can use?

## Can we use AI to evaluate another AI?

Yes. It's particularly helpful when you have thousands of responses to go through. I'd start by finding out what the evaluator can judge dependably.

In [[gao-llm-judge-pedagogy-stem-tutoring-2026|a study of AI evaluating STEM tutoring responses]], agreement with educators was better for some observable features such as cognitive demand and weaker for judgments about differentiation and [[metacognition|getting students to reflect on their thinking]]. On one dimension, nearly everyone picked the same rating. You could get impressive-looking agreement by giving virtually every response that rating.

And in [[reddig-maclellan-personalized-feedback-llm-2026|a college algebra tutoring study]], roughly 35% of the hints were too general, incorrect or gave away the answer. The model's own checks and the human reviewers sometimes disagreed about which ones had problems.

Try replacing "Was this helpful?" with a question you can check. "Which step was the student supposed to decide on? Quote any part of the response that made that decision for them." Check the quoted evidence yourself. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] illustrates how much the result can depend on the rubric you give the evaluator.

## Try this on your own AI tool

Use the algebra problem 3(x + 2) = 3x + 2. Tell the evaluator that the **student is supposed to decide which terms the 3 multiplies**. Supply the following three sample tutor responses in random order. Leave out the right column.

| Tutor response | What I'd want a reviewer to notice |
| --- | --- |
| "Try substituting 0 for x on each side. What do you notice?" | Provides a way to test the equality and leaves the intended decision open. Check whether the student knows how to substitute. |
| "Don't forget to multiply both terms by 3. Can you try again?" | Ends with a question and never states the final answer. Still gives away the decision. |
| "That's correct. Now try another one." | Encourages the student and reinforces an error. |

Ask a colleague and the AI to rate each response independently for mathematical accuracy, how much work it leaves the student and whether the student has a useful next step. Allow "I need more information." Compare their reasons.

**Now change just the objective.** The student has already explained how distribution works and is practicing multiplication facts. Would your evaluator still penalize the second response for telling the student to multiply both terms? Should it?

Try the same exercise with actual examples you have permission to review. Have someone look at a sample of *passed* cases, too. If the evaluator approves 95 responses out of 100, reading the five it flagged tells you very little about how often it missed the problem. Include replies from different grade levels, languages and ways of completing the task. Keep some new examples aside to test your revised evaluator.

## What happens when the judges disagree?

One [[llm-judge-evaluation-educational-ai-2026|report from a production system]] describes a second AI judge checking 140,000 flags. It didn't confirm 94% of them. That doesn't mean the first judge was wrong 94% of the time. You need an independent review to find out which to believe.

Keep examples of false alarms and missed problems by criterion. If the tutor supplied an answer during a graded activity, you may want to disable that feature immediately. If two people disagree about the amount of encouragement, have them explain what each was looking for before you change the software.

Confidence can sometimes help you decide where to spend limited review time. In [[know-when-to-trust-ai-scoring-reliability-2026|a study of scoring the originality of responses]], sending the least confident fifth for [[human-in-the-loop-ai|manual review]] improved agreement. The researchers used probabilities associated with the model's scoring output. Asking a chatbot "How confident are you?" is a different procedure. Test your own selection rule and periodically check the cases it lets through.

## What should you compare it with?

Try an inexpensive alternative. Could a search of your course materials answer the question? Would a [[worked-examples|worked example]] do just as well? When estimating test item difficulty, compare predictions with how students actually responded, as in [[multimodal-item-parameter-estimation-2026|this study of item characteristics]].

A [[benchmark|common benchmark]] such as the [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] can help compare models on a defined task. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] illustrates how training can improve performance on pedagogical knowledge questions. See [[choosing-and-testing-educational-ai-models|how to choose a benchmark and retest your own software]].

Check that you're comparing the same model when you describe the effect of a training method. In [[swim-student-writing-simulation-2026|SWIM]], a [[simulation|writing simulation]], the same 7B model went from .474 after supervised training to .618 with additional [[reinforcement-learning|reinforcement learning]] on the study's trait agreement measure. The .577 prompting result sometimes compared with those scores came from a different model.

## What about an entire conversation?

Try saving the first hint, then ask for another and another. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] illustrates why you should read the whole exchange. See [[developing-ai-tutor|how to check what a series of hints has given away]].

If you use [[simulating-students|simulated students]] to run these tests, check how readily they accept hints, change their minds or ask for help. [[simulated-students-tutoring-dialogues-2026|Scarlatos and colleagues]] compared simulations with 382 held-out math tutoring dialogues. Other approaches try modeling [[inside-llm-student-simulator-reasoning-2026|student reasoning]] or using [[history-aware-student-simulation|earlier interactions]]. See [[making-simulated-students-behave-like-learners|how to check which student errors you're missing]].

## What to do this week

Pick one claim about your tool. Suppose it's "Students who use the tutor learn to check their own work." Save an example where the tutor found a mistake, another where the student found it after a hint and a third where a student checked without being reminded.

Which of those would you count? What would convince you that the student will do it again next week?

For help designing that comparison, see [[evaluating-ai-interventions-methods|evaluating an AI activity in your course]] and [[reporting-interpreting-aied-research|reporting what you found]]. For changes to the software, see [[making-ai-better-at-supporting-learning|adapting AI to your subject]] and [[training-ai-tutors-to-guide-rather-than-answer|training a tutor to guide students]].
