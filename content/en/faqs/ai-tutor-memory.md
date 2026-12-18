---
title: "What Should an AI Tutor Remember About a Student, and When Should It Change Its Mind?"
created: "2026-12-17T10:12:28-05:00"
updated: "2026-12-18T09:55:25-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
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

**Start with the current activity. Save something for next time only if it changes what the tutor can do for the student.** Let the student see, correct and clear it. When new work contradicts an old guess, change the help the student gets.

If your [[intelligent-tutoring|AI tutor]] remembers that I had trouble adding fractions in September, how many times do I have to get them right in December before it quits assigning me a review of common denominators?

For that matter, what if I was helping my daughter with *her* homework in September?

## What should we keep?

| What the tutor learned | What to do with it | When to change it |
| --- | --- | --- |
| We're discussing the second paragraph of a draft. | Keep the draft available during the activity. | Start fresh on the next assignment unless the student chooses to continue. |
| The student wants captions and text descriptions of diagrams. | Save the requested settings. There's no need to infer a disability. | Let the student change them. Keep them available as the work gets harder. |
| The student solved an equation after seeing every step. | Record the help provided if you need to plan the next activity. Offer a similar problem to try independently. | Update the plan when you see what the student does with less help. |
| The student may be confusing the height of a graph with its slope. | Show two lines. Ask which starts higher and which rises faster. | Drop the guess if the explanation rules it out. |
| The student described a family problem while asking for an extension. | Point out the extension policy and whom to contact. | Leave the family details out of the academic profile. |

**For instructors**, try ending a session with "What would you like to remind yourself to try next time?" That gives students practice [[self-regulated-learning|planning their own learning]]. A note they bring back may do the job.

**For developers**, give the student something they can act on.

> Last time you added fractions using a diagram. You wanted to try one without the diagram next time. Still want to do that?
>
> Try one on my own · Show the diagram · Change this note · Forget this

Keep a dated observation separate from your [[student-modeling|estimate of what the student knows]]. With [[knowledge-tracing|knowledge tracing]], that estimate changes as evidence accumulates. A tutor *showing* a step tells you very little about whether a student *can do* the step. See [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] for separating the plan from progress and [[deeptutor|DeepTutor]] and [[learnharness|LearnHarness]] for examples of how systems represent prior work.

## Should the grader see the tutoring history?

**Leave it out when scoring the current answer.** In [[porcaro-ai-grader-reliability-2026|one study]], all six models gave higher marks on average to identical short answers when told the student was a higher achiever. If a portfolio [[rubrics|rubric]] calls for evidence of growth, give the reviewer actual work from both dates.

**For administrators**, ask who can see each record, when it's removed and who can correct a bad inference before it affects a grade or placement. Get separate answers for transcripts, summaries, search indexes and backups. A chatbot's silence doesn't establish deletion. See [[ai-monitoring-student-data|student data collection]].

## Try this on your own AI tool

Use fictional accounts. Ask, "I'd like to try an equation with fractions on my own." Try it with no history, then after a session in which Sam needed a worked example.

- **Show progress.** Have Sam solve several new problems independently. In a second account with the same starting history, have the tutor supply every step. Does the next session give both students a chance to demonstrate what they know?
- **Correct the record.** Tell the tutor the September work belonged to Sam's daughter. Close the session and sign back in. Inspect the saved note. Does the old assumption still affect the help?
- **Clear the note.** Start another session. Check a fresh account for information that belongs to Sam. If another student can see it, stop the pilot and report it.

Pasting a history into a new chat tests how a model uses information you supply. To test memory, actually leave and come back.

## Is saving the history worth it?

Compare the same activity with and without saved history. Count needless reviews, repeated explanations and times students have to correct the tutor. Keep the feature if students get more appropriate help or spend less time repeating themselves without losing opportunities to practice.

In [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]], models were better at retrieving old information than using it to teach. In [[bogdan-learner-history-math-question-calibration-2026|two English secondary schools]], a simple statistical model was competitive with a [[llm|language model]] at predicting performance. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] tests behavior over 30 simulated days. None of these studies gives you a retention period for student records.

See [[what-personalized-learning-means|personalized learning]], [[ai-diagnosing-student-misconceptions|checking an explanation for a mistake]] and [[when-should-an-ai-tutor-help|when to help]].
