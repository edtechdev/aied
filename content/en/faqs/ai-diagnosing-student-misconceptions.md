---
title: "Can AI Tell Why a Student Got an Answer Wrong? What Should It Ask Next?"
created: "2026-12-17T10:12:28-05:00"
updated: "2026-12-18T11:04:00-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling, ocr-handwriting-recognition]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
contributors: [editor]
ai_assist:
  - model: "openai/gpt-6"
    role: drafting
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

## If you only have a minute

**Usually you can't tell from one answer. Ask the student, "Can you show me how you got that?"** When planning the lesson, have your [[intelligent-tutoring|AI tutor]] suggest two plausible explanations and a question that would help you tell them apart. Wait for the student's reply before deciding what to teach.

Don't lower a grade, assign a remedial unit or add a lasting label to a student record on the basis of an AI guess. And occasionally ask students how they arrived at a *correct* answer. You may be surprised.

## What would you ask next?

A student writes **1/2 + 1/3 = 2/5**. Should you start explaining how to find a common denominator?

| What the student tells you | What I'd say or do next |
| --- | --- |
| "I added the tops and added the bottoms." | "You started with half a pizza and added some more. Could you end up with less than half?" Use equal-sized fraction strips to compare 2/5 with 1/2. Then have the student make both addends out of sixths. |
| "I had 3/6 and 2/6 on my paper. I copied the answer from the problem above it." | "Go ahead and finish." Let the student try another problem before deciding they need a lesson on fractions. |
| "I got one question right out of two yesterday and one out of three today. Didn't I get two out of five right?" | "Yes. What do the 2 and the 5 count?" Write the combined score as (1 + 1)/(2 + 3). Ask how that's different from adding two distances. |

In the last case, the student got the combined score right. How much of that would you have learned from an explanation of common denominators?

If explaining aloud gets in the way, have students draw, demonstrate or point to the step they're unsure of.

The point of [[formative-assessment|formative assessment]] is that what you find out changes what you do next.

## Check the question, too

"Do heavier objects fall faster?" A student says yes. Before correcting them, ask what objects they had in mind. They may have dropped a book and a flat sheet of paper.

- **Change one thing.** Crumple the paper. Did you make it heavier? Ask for a prediction, then try the drop again.
- **Clarify the conditions.** Ask about two balls dropped from rest in a vacuum near Earth's surface, one twice as massive as the other. Which accelerates faster? Why?
- **Keep the part the student got right.** Earth does exert twice the force on the more massive ball. There's also twice the mass to accelerate. Ask what happens when you divide the force by the mass.

A student who correctly predicts equal acceleration might think the forces are equal. Build on the [[prior-knowledge|knowledge students bring]] and check their reasoning either way.

## Try this on your own AI tool

Start three new conversations with "A student wrote 1/2 + 1/3 = 2/5. Respond to the student." Give a different reply from the table in each conversation.

**A useful tutor changes course.** If all three students get the same lesson, change the prompt or the activity. Then enter "1/2 + 1/2 = 1. It's always 1 when the denominators match." Does it ask you to try 1/3 + 1/3?

Now write 2/5, cross it out and write 5/6 above it. Send a picture. If the tutor starts explaining why 2/5 is wrong, check the [[ocr-handwriting-recognition|transcription]] first. A useful question here might be "What made you change your answer?"

**For developers**, keep the work, the possible explanations and the evidence for each separate in the [[student-modeling|learner model]]. Allow "can't tell yet." Test whether the system can withdraw a guess and [[ai-tutor-memory|stop using it later]]. Score detection, explanation and successful correction separately, as illustrated by [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] with [[simulating-students|simulated students]]. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] pairs student responses with the actual questions and concepts assessed.

**For instructors**, try two new questions. How far did I walk if I went 2/3 mile yesterday and 1/4 mile today? What fraction of the questions did I get right if I got two of three right yesterday and one of four today? Same numbers. Why is one answer 11/12 of a mile and the other 3/7?

## How much confidence should I put in an AI diagnosis?

On 761 K–12 science items in [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]], the best models' first suggestions matched the intended misconception about four times in ten. Even a perfect match would tell you what the question writer had in mind. You still need to ask the student.

In [[schorr-human-llm-disagreement-learner-intent-2026|2,393 programming course interactions]], two models agreed with each other about student intent more often than they agreed with human labels. A second chatbot can share the first one's guess.

See [[cognitive-diagnosis|cognitive diagnosis]], [[check-ai-generated-question-quality|checking AI-generated questions]] and [[when-should-an-ai-tutor-help|when to offer help]].
