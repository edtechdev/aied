---
title: "How Can AI Help Me Give Better Feedback at Scale?"
created: "2026-09-16T15:58:20-04:00"
updated: "2026-12-17T11:19:28-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-10-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-10-31"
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

Suppose you teach five sections of a course with 30 students in each section. You spend just 10 minutes giving each student [[feedback|individual feedback]] on an assignment.

That's 25 hours. For one assignment.

Now suppose AI could give all 150 students a page of comments in a few minutes. How would you find out if that was an improvement?

Here's a question you might ask the students the next time you see them.

> What did you do differently as a result of the feedback you got on the last assignment? Can you show me an example?

Incidentally, if they can't think of anything, when was the next opportunity you gave them to use it?

## The short version

**Give students something to do with the feedback while they can still use it.** A comment the day before an assignment is due may be worth considerably more than a page of comments two weeks after it's graded.

I'd use AI to help students get a first round of practice, help me identify a problem several students are having and help me draft or improve a comment. I'd start small. Try one criterion on one assignment, have students do something with the suggestion and see what they do on the next assignment.

## Whose work improved?

In [[farrokhnia-genai-feedback-student-revisions-2026|an experiment with 70 university students writing argumentative essays in Persian]], one way of prompting ChatGPT produced higher-rated feedback than either a simpler prompt or an experienced instructor. Did the students who got the higher-rated feedback make bigger improvements in their essays? The researchers didn't find that advantage.

A different question is whether students can do a better job on a *new* piece of writing. In [[genai-feedback-design-multisite-experiment|a study of 1,176 first-year students in 48 sections at four universities]], students worked on scientific arguments. Some received AI comments directly. Others evaluated their own work first. Another group evaluated their work, got [[peer-assessment|peer feedback]] and then got AI feedback. There was also a peer-only group.

On a later task without AI, the groups who had evaluated their work before getting AI comments did better than the group that received AI comments directly. That's a change you can try in just about any course. It doesn't require a different AI model.

## Let the student go first

For example, before having AI comment on a lab report, ask students to do the following.

- Underline your conclusion.
- Highlight the particular observation or measurement that best supports it.
- Put a question mark next to a statement you're unsure of.
- What would you like a second opinion about?

You may be surprised how much gets revised before anybody provides any feedback. If a classmate reads the report next, ask the classmate to point to the evidence they think supports the conclusion. Did they pick the same evidence?

[[scaffolding-srl-feedback-genai-human-peers|Gu and colleagues]] found a small advantage for a structured AI activity over peer review on a measure of [[feedback-literacy|feedback literacy]]. Both involved support for using feedback. The ability to judge someone else's work and the opportunity to get an immediate response to your own question give you good reasons to include both.

For a short assignment, you might just ask, "Which part of this should I look at most closely, and why?"

## Try this on your own AI tool

Here's a little exercise you can use in a faculty workshop. These are made-up data and sample responses.

**The assignment.** Use the results of our class survey to make one claim. Explain one limitation of the evidence.

**The student's draft.** "Twenty of the 25 students who answered the survey said they watched the review videos. This proves that watching the videos improved our test scores."

Give the tool the assignment and draft. For the first try, ask it to give the student feedback. For the second, try the following.

> Give feedback on the use of evidence. Quote the part of the student's work you're responding to. Identify one thing the student did well. Ask one question that would help the student decide what to revise. Leave the rewriting to the student. If information is missing, say what's missing.

Now look at what it did.

| If the comment says... | What I'd do with it |
| --- | --- |
| "Excellent analysis! Consider adding more supporting details." | Delete the praise for an analysis the student hasn't done. Which detail is missing? |
| "Change 'proves' to 'suggests.'" | Ask whether the survey included *any* information about test scores. Changing the verb still leaves an unsupported claim. |
| "You reported both the number who watched and the number who responded. What did the survey tell you about their test scores?" | Keep it. The student has a specific question to investigate. |
| "Here's a revised paragraph..." | Save it for a possible comparison activity later. See what the student can do first. |

**Give it a revision, too.** "Most of the students who responded said they watched the videos. We didn't ask about their test scores."

Does the tool recognize that the student addressed the problem? Or does it generate another page of suggestions because you asked for feedback?

Then try the same idea on a different assignment without the AI. "Most students who came to the review session said it was helpful. Can we conclude they did better on the exam?" Ask students what additional information they'd want and why.

You can use that last question with the whole class in a couple of minutes. If most students miss it, I'd spend some class time on it. I wouldn't send out 150 more individual comments.

## Which parts of this can AI do for you?

**Before students submit.** Provide the assignment, relevant [[rubrics|rubric]] criterion and an example or two. Let students check whether they've addressed the question or omitted required information. Have the system point to the relevant passage. A blank result or "I can't tell" can be a perfectly reasonable answer.

**While you're reviewing work.** Try asking AI to critique *your* draft comment. "What am I assuming the student knows how to do? Is there a specific next step?" In [[learner-centered-feedback-ai|a study of 21 instructors using PolyFeed]], teachers used the tool to identify omissions and also spent time toning down praise and removing suggestions. Include that time in any estimate of time saved.

**Before releasing comments.** Read examples of what students will see, including comments on unusual but valid approaches. Keep control over judgments that affect a grade, a referral or a permanent record. [[becerra-aicofe-feedback-2026|AICoFE]] illustrates how a teacher can select and edit suggestions from multiple models. In [[wang-triadic-llm-teacher-k12-writing-2026|a two-year K-12 writing study]], teacher selection and editing were associated with stronger writing outcomes. It was an observational study, so we can't isolate the effect of the teacher's edits.

**After students revise.** Look for a change in reasoning in [[writing-education|writing]]. In [[tian-coders-disagree-icap-feedback-2026|a study of 100 AI comments on writing]], two people using the [[icap-framework|ICAP framework]] agreed on the level of thinking requested in 73 cases. Even "add an example" can mean copying an example already supplied or coming up with one yourself. You can learn more by looking at the example the student added and asking why they chose it.

## Does this work outside of writing courses?

Suppose a student submits a math proof and skips a step. "State which theorem justifies going from line 3 to line 4, and show that its conditions hold" gives the student something to do. Supplying the theorem and its application may have just completed the proof.

In [[gohr-formative-feedback-undergraduate-math-2026|a study of undergraduate math feedback]], providing a marking scheme and worked example improved the correspondence between model and expert grades. The study used 65 author-written exercises and AI evaluators to rate comments. How well students learn to write subsequent proofs remains an open question.

## What if students just accept every suggestion?

Give them some bad advice to practice rejecting. The "proves" to "suggests" example above will do. Ask students to find a suggestion they'd accept, modify or reject, and explain their decision using their work or the criteria. **Give credit for a well-supported decision to leave something alone.**

In [[hawkins-feedback-literacy-ai-essay-writing|a small study involving 32 psychology students]], fewer than a third checked AI output against another internet source. Knowing when and how to check is part of what we need to teach. See [[zhan-boud-dawson-genai-feedback-engagement|this framework for helping students request, interpret and use feedback]] and [[feedback-futures-genai|this collection of research on feedback and human judgment]].

Don't assume your students share the AI's preferences, either. In [[fong-chatgpt-feedback-evaluations-2026|a comparison of 45 instructor comments]], ChatGPT's ranking of how constructive the comments were corresponded only modestly with students' rankings. And [[meyer-teacher-ai-feedback-writing-2026|a study with 391 German secondary students]] found no statistically significant differences between conditions on revisions or later writing. Timing, subject, student and the opportunity to revise all deserve attention.

## What to try this week

Pick a comment you've typed more than a few times. Turn it into a question students can ask themselves. Put it in the assignment *before* they submit it. If you'd like, let students ask AI for a second opinion on that one question.

For developers, make it easy for a student to see the original passage, the suggestion and their revision together. Give them a way to dismiss a suggestion and ask a person. Please include a way for the software to say "You've addressed this."

For instructors, compare the original and revised work, check the skill again on the next assignment and keep track of your own time, including time spent fixing AI comments. See [[ai-feedback-quality|AI feedback quality]], [[writing-instruction-ai-best-practices|teaching writing with AI]], [[assessment-validity|assessment validity]] and [[redesign-assessment-ai-era|redesigning assessments]].
