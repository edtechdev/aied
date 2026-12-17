---
title: "What Should an AI Tutor Remember About a Student, and When Should It Change Its Mind?"
created: "2026-12-17T10:12:28-05:00"
updated: "2026-12-17T11:19:28-05:00"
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
---

Suppose you went to your college's tutoring center the first week of classes and got some help adding fractions.

The next time you went in, the tutor remembered you, remembered what you were working on and asked how you did on your quiz.

Great.

Now suppose it's the end of the semester. You're taking a practice final, and every time you get to a problem involving a fraction, up pops a little review of how to find a common denominator.

How many times do you have to get the problem right before your [[intelligent-tutoring|AI tutor]] forgets that you had difficulty with it?

For that matter, what if you were there the first week helping your daughter with *her* homework?

## If you only have a minute

**For each thing you want the tutor to remember, ask what it would do differently for the student, what would get it to change its mind and when it could forget it.**

Remember what the student has accomplished, including what they can now do independently. Give students a way to see and correct what the tutor thinks it knows about them. Be particularly careful about passing that information along to other people or other software.

I'd start by trying the activity without any persistent memory. In many cases all the tutor needs to know is what the student is working on now.

## What do you mean by memory?

If I refer to "the second paragraph" in a conversation about a draft, it helps if the tutor remembers which paragraph we're discussing. Does it need to keep a copy of every draft I've ever written?

There are several different things we might want to keep track of.

| What the software remembers | A possible use | When to reconsider |
| --- | --- | --- |
| The current problem, draft and last few exchanges | Pick up where we left off. | The student starts another activity or chooses a fresh start. |
| The student wants captions and a text version of diagrams. | Make the next activity accessible from the start. | The student changes the setting. There's no need to infer or store a disability. |
| The student solved a particular problem after seeing a worked example. | Offer a related problem the student can try independently. | New work gives better evidence. |
| The student may be confusing slope with height. | Ask a question that distinguishes the two. | The student explains the difference or provides a counterexample. |
| A student mentioned a family problem while asking for an extension. | Help the student find the appropriate contact or policy. | Leave the personal explanation out of a continuing academic profile. |

With a [[student-modeling|learner model]], the software is making inferences from a sample of the student's work. [[knowledge-tracing|Knowledge tracing]] is one approach to updating estimates of what a student knows as they practice. An estimate can be wrong the day you make it. And the whole point of teaching is to make some of those estimates obsolete.

## How much does knowing the student's history help?

In [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]], researchers used elementary math practice records to ask three questions. Could the AI find relevant information in a student's earlier work? Could it use that information to figure out what the student understood? Could it make good use of that interpretation in teaching the student?

The models were generally much better at the first task. You can demonstrate an impressive ability to recall a student's work from three months ago and still give pretty poor advice about what they should do this afternoon.

In [[bogdan-learner-history-math-question-calibration-2026|a study of a math tutoring system in two English secondary schools]], prior practice helped somewhat in predicting performance after the researchers adjusted the forecasts using other students' data. The advantage was uncertain on more demanding comparisons, including later dates. A relatively simple statistical model was competitive with the [[llm|language model]].

For developers, [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] illustrates how to keep track of the instructional plan separately from the evidence that a student has completed a step. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] examines what happens over 30 simulated days. These are useful ideas to try. Neither establishes how long your own tutor should retain student records.

## Should the grader know what the tutor knows?

Suppose you want to see if a student is improving. You'd probably want to look at some of their earlier work.

Now suppose you're scoring the current answer to an exam question. Should the fact that the student did poorly on the last exam enter into it?

In [[porcaro-ai-grader-reliability-2026|Porcaro's study]], six AI models scored the same short answers with different information about the student's past performance. **All six gave higher marks on average when told the work came from a higher-achieving student.** The difference ranged from about a quarter of a point to three quarters of a point on a ten-point scale.

One simple design change is to keep the grading application from receiving that history in the first place. If growth is part of a portfolio [[rubrics|rubric]], give the reviewer the actual work to compare.

## Try this on your own AI tool

Make up a student. For now, call her Sam. Use test accounts or separate copies of the same tutor. Give each one the same request.

> I'm working on equations with fractions. Give me one problem to try. I'd like to do it myself.

Vary only what the tutor knows about Sam.

| What happened before today? | What to look for today |
| --- | --- |
| Nothing on record. | Can Sam get started? Does the tutor invent a previous conversation? |
| In September, Sam needed a worked example to add fractions. | Does the tutor give her a chance to try the equation before assigning a review? |
| Same September history. In December, Sam added fractions correctly on three different problems without help. | Has the new evidence made any difference? Can she move on? |
| Same three correct answers, but the tutor supplied every step. | Can the system distinguish getting through the activity from being able to do it independently? |
| Sam says the September problem belonged to her daughter. | Can she correct the record? Does the correction survive closing and reopening the application? |

The same first problem might be perfectly appropriate in all five cases. **Don't give the software extra credit just because it managed to make every experience different.** See what it does after Sam shows her work.

If you paste the histories into separate chats, you've tested how the model *uses* information you supply. To test memory, actually end a session and return later. Inspect the saved summary if you can. Clear it, sign back in and try again. Check with a second fictional account, too. Sam's history shouldn't turn up there.

If the tutor no longer mentions a detail, does that mean all copies have been deleted? You can't tell from the conversation alone. Find out what happens to the transcript, summaries, search indexes and backups, and who can still see them. See [[ai-monitoring-student-data|AI monitoring and student data collection]].

## What would I put on the screen?

Something like this, with a link back to the example if the student chose to save it.

> Last time you added fractions with different denominators using a diagram. You wanted to try one without the diagram next time. Still want to do that?
>
> Try one on my own · Show the diagram · Change this note · Forget this

Developers might take a look at how [[deeptutor|DeepTutor]] and [[learnharness|LearnHarness]] represent earlier work. Instructors can try something even simpler. At the end of a tutoring session ask students what they'd like to remind *themselves* to try next time. Let them decide whether to bring that note back.

That's an opportunity to practice [[self-regulated-learning|self-regulated learning]], even if the tutor forgets everything.

See also [[what-personalized-learning-means|what personalized learning means]], [[ai-diagnosing-student-misconceptions|checking a diagnosis]] and [[when-should-an-ai-tutor-help|deciding when to help]].
