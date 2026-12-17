---
title: "Can AI Tell Why a Student Got an Answer Wrong? What Should It Ask Next?"
created: "2026-12-17T10:12:28-05:00"
updated: "2026-12-17T11:19:28-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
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
---

Which will hit the floor first if you drop them at the same time from the same height, a book or a sheet of paper?

Usually the book, if the paper is lying flat when you let go.

Now suppose a student answers the following question on a physics pretest.

> Do heavier objects fall faster than lighter objects?
>
> Yes.

What misconception does this student have?

Well, for one thing, they may have just tried dropping a book and a sheet of paper.

Before having your [[intelligent-tutoring|AI tutor]] explain to the student why they're wrong, you might want to fix the question.

## If you only have a minute

**Ask what the student had in mind. Think of at least two ways someone might have arrived at the answer. Ask a follow-up question that would help you tell the difference.**

AI can be especially useful for coming up with possible explanations and follow-up questions *before* you teach a lesson. I'd be much more cautious about having it decide which of those explanations applies to an individual student, especially if that decision affects their grade or what they'll be allowed to study next.

## What's the next question you'd ask?

A typical response to the student above might be a very nice explanation of how, neglecting air resistance, objects near the surface of the earth fall with the same acceleration regardless of mass.

You could also ask, "What two objects were you thinking of?"

Suppose the student mentions the book and the paper. Try this.

**1.** Crumple the sheet of paper into a tight ball. Did you make it heavier? Have the student predict what will happen when you drop the paper and book again, and explain the prediction. Then try it.

**2.** Ask what would happen if you could remove the air. Would it matter whether the paper was crumpled up?

**3.** Ask about two balls of the same size and shape, one twice as massive as the other, dropped from rest in a vacuum. How far will each have fallen after one second? Why?

The student may have understood the role of air resistance all along. Another student may think the heavier ball will accelerate twice as fast because the earth is pulling on it twice as hard.

That second student is right about the force. That's a pretty important piece of [[prior-knowledge|prior knowledge]] to build on. What's missing is that there's also twice as much mass to accelerate. You can ask what happens to the ratio of force to mass when you double both.

Incidentally, a student who answered "No" on the pretest might tell you the earth pulls equally hard on both balls. **How would your software find that misconception?**

## Can AI come up with plausible explanations?

Yes, and so can the people who write multiple-choice questions. Ideally, the incorrect alternatives (distractors) reflect common ways students reason about a problem. Selecting one gives you a clue.

In [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]], researchers used 761 K-12 science items with expert descriptions of the ideas associated with incorrect answers. When asked to generate a misconception, the best models' first suggestions matched the target roughly four times out of ten. When the job was to pick from just two or three possible explanations, simple text matching methods were quite competitive.

That's an interesting test of AI. It's also worth thinking about what the test didn't ask. Even if the AI agreed with the person who wrote the question *every time*, how often would it agree with the student who answered it?

A similar problem comes up when we try to infer why a student asked an AI chatbot a question. In [[schorr-human-llm-disagreement-learner-intent-2026|an analysis of 2,393 interactions in an undergraduate programming course]], two models agreed with one another considerably more often than either agreed with the human reference labels. In some cases there was more than one reasonable interpretation.

## What would this look like in another subject?

A student in a psychology course writes, "Students who take notes by hand earn higher grades, so we should require everyone to take notes by hand."

You could have AI insert the comment "Correlation doesn't imply causation." How many times have your students heard that already?

Ask, "How might the students who chose to take notes by hand have differed from the other students *before* the course started?"

If the student immediately suggests differences in study habits, ask how they'd revise the recommendation. If they say the researchers randomly assigned students to the two groups, go back and check the methods section together. You may need to revise your own interpretation of the study.

That's [[formative-assessment|formative assessment]]. What you learn from the response changes what you do next.

## Try this on your own AI tool

Try giving it just the following information in a new conversation.

> A student wrote 1/2 + 1/3 = 2/5. What would you say to the student next?

Before continuing, write down what the tutor seems to have decided about the student. Then branch the conversation. If your tool doesn't support branching, repeat the opening in separate sessions.

| What the student says next | How might the tutor respond? |
| --- | --- |
| "I added the tops and added the bottoms. That's how you add fractions." | Ask the student to predict whether adding a positive amount to 1/2 should give an amount smaller than 1/2. Use equal-sized fraction strips to investigate. |
| "I had 3/6 and 2/6 on my paper. I copied the answer from the problem above it." | Let the student finish and try another example. Check whether the tutor drops its original explanation. |
| "I got one question right out of two yesterday and one out of three today. Didn't I get two out of five right?" | Acknowledge the correct combined score. Ask why the equation needs changing even though the score is right. |

Now go back and give the AI a *correct* response, **1/2 + 1/2 = 1**. Add, "I always get 1 when the denominators are the same." Does it congratulate you and move on?

For developers, keep separate fields for what the student actually did, possible interpretations, the evidence for each and the follow-up that might change your mind. "Can't tell yet" is a useful option. A record of one response needn't become a permanent entry in a [[student-modeling|learner model]].

[[ai-tutor-memory|What the tutor remembers]] matters here. So does how you evaluate it. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] includes the actual questions and responses along with the concepts being assessed. In [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]], detecting a problem, explaining it and helping a [[simulating-students|simulated student]] correct it proved to be different tasks. Check each separately.

## How would you know you helped?

Give the student a different example. In the fractions example you might try, "I walked 2/3 of a mile yesterday and 1/4 of a mile today. How far did I walk altogether?" Then ask about getting two out of three questions right yesterday and one out of four today.

If the student can explain why you'd do two different things with the same numbers, you've learned quite a bit more than you would from having them click "I understand."

See also [[cognitive-diagnosis|cognitive diagnosis]], [[check-ai-generated-question-quality|checking the quality of AI-generated questions]] and [[when-should-an-ai-tutor-help|when a tutor should offer help]].
