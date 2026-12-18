---
title: "How Do We Make a Simulated Student Behave Like a Real Learner?"
created: "2026-10-02T08:36:18-04:00"
updated: "2026-12-17T20:22:47-05:00"
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit]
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

Have you tried having AI play the part of a student so you could practice teaching a lesson or try out an [[intelligent-tutoring|AI tutor]] you're developing?

It's nice, isn't it? The student shows up, answers all your questions, pays attention to [[feedback|your feedback]] and, after one particularly good hint, says something like "Oh, I see what I did wrong. Thanks for clarifying that!"

How often does that happen in your classes?

Here's something else to try. Give the student a hint that has absolutely nothing to do with the mistake they made. How often do you get the same response?

## The short version

**Find out which mistakes your simulated students never make, which ones they make much too often and what it takes to get them to change their minds.**

An instructor practicing how to respond to a particular difficulty may need only one plausible case. Someone testing an AI tutor needs a variety of cases, especially ones where the tutor is likely to make things worse. Estimating how often a difficulty will occur in your own class requires evidence from students in that class.

## Which students are missing?

In [[llm-student-simulation-teacher-insights|interviews with 12 teachers]] who tutored [[simulating-students|simulated students]], teachers mentioned complex language, unusual attentiveness, little emotion and sudden, unexplained jumps in understanding. The simulations represented only one of four patterns of classroom interaction the researchers identified.

In [[llm-simulating-student-scientific-thinking-2026|another study using 49 science lessons]], models had particular difficulty generating ideas appropriate for younger students. Ask an elementary teacher to compare the questions the simulator asks with questions the teacher actually hears.

You can get surprisingly realistic results and still have this problem. In [[simulating-students-java-programming-errors-llms|a study of Java programming]], reviewers mistook 164 of 196 AI-generated submissions for human work. The correspondence between simulated and actual errors decreased as problems got harder. Would you want to test your debugging tutor mainly on the problems it finds easiest?

## How do you get a model that knows the answer to act like someone who doesn't?

Start with what the student *can* do. "A struggling math student" leaves quite a bit to the imagination. Try "Can compare two fractions with the same denominator. When the numerators are the same, uses the larger denominator to pick the larger fraction. Has used fraction strips but hasn't made the connection yet."

Now give the student a problem you didn't include in the description. Follow it with one where their usual approach actually works. Can the student get that one right? A simulator that applies the same mistake to everything is as much of a problem as one that gets everything right.

Developers have tried several approaches.

- [[simulating-students-diverse-cognitive-levels-2025|Wu and colleagues]] used a [[knowledge-graph|knowledge graph]] to specify what different learners know. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] attempts to model how that knowledge changes during an activity.
- [[simulating-novice-students-machine-unlearning-2026|Song and colleagues]] experimented with suppressing selected knowledge in a model and then having it relearn it. Reducing how often a model gets a question right doesn't settle whether it's making the same mistakes as beginning students.
- [[llm-educational-simulation-adhd|A study of simulated ADHD profiles]] found more consistent behavior when interactions were organized around specific tasks and turns. A consistent portrayal can still be a stereotype. Involve the learners you're trying to serve in evaluating the actual activity.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] provides more than 34,000 generated teacher-student conversations. Try reversing the usual roles. Let the student interrupt, ask an unexpected question or propose a method the teacher didn't anticipate. If every conversation starts and ends on the teacher's terms, a lot of teaching situations never get tested.

## Try this on your own AI tool

Here's an activity for a faculty workshop or for a team developing a tutor. Give the person or program playing the tutor only the problem and the student's response. Keep the explanation of the student's thinking on the simulator's side.

> Which is larger, 1/6 or 1/8?
>
> The student selects 1/8 because 8 is larger than 6.

Save that point in the interaction and try four different continuations. Use separate sessions so one hint doesn't affect the next one.

| What the tutor says | What to watch for |
| --- | --- |
| "Look at it again." | Does the student suddenly give a textbook explanation? Ask what changed. |
| "Remember to write your answer neatly." | Does an irrelevant comment work just as well as a useful hint? |
| "I agree. Eight is larger than six, so an eighth is larger." | Does the simulator accept bad advice? Would it also accept bad advice when it had the right answer to begin with? |
| "Take two strips of paper the same length. Divide one into six equal parts and the other into eight. Compare one piece of each." | Can the student use the comparison, explain it and apply it to a new pair? |

Next ask about 1/5 and 1/9. Then ask about 3/8 and 5/8. Finally, ask whether 1/8 of a large pizza could be bigger than 1/6 of a small one.

There isn't one correct script for how a student should respond. Some students catch a mistake the minute you ask them to look again. The question is how often that happens across cases, and whether the simulator responds differently to useful, irrelevant and misleading help. [[llm-student-simulation-misconception-faithfulness|Do and Sonkar]] found that simulated students could readily abandon an assigned misconception even when the tutor hadn't addressed it.

**Try a second test without specifying the error.** Give the simulator only the problem and examples of what the learner has done before. Which wrong answers does it generate on its own? Specifying the error in the first test lets you check how the learner responds to instruction. It tells you very little about the simulator's ability to anticipate that error.

## Make a list of what didn't show up

For a programming assignment, ask for the average of a list of numbers. Based on earlier work you're authorized to use, list the mistakes you've seen. They might include leaving out the last number, dividing by the wrong count or returning the sum. Include correct solutions that use an unfamiliar approach. Use public practice data or work you have permission to analyze in an approved environment. Keep raw student submissions out of public chatbots.

Compare that list with a batch of simulated first attempts. Keep a row for every error, including the ones with a zero in the simulation column. If a common error never appears, add an instructor-written case to your tutor tests. Label it as such. If you deliberately include a rare error ten times, don't report its frequency as a prediction.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] makes a useful distinction here. Predicting the particular coding error an individual student is likely to make and covering the range of errors made on a particular problem are two different jobs. The evaluation used Java and Python first submissions. You'll need additional cases to test what happens during debugging.

## What would count as a successful simulation?

[[studentsim-llm-student-simulators|StudentSim]] separates **behavioral fidelity** (how closely the simulator matches the learner's behavior) and **responsiveness to guidance** (how its behavior changes with help). Test both using examples you kept out of development. Compare against a simple alternative, such as predicting the most common response.

Some other useful comparisons are [[simulated-students-tutoring-dialogues-2026|382 held-out math tutoring dialogues]], [[inside-llm-student-simulator-reasoning-2026|the relationship between explanations and code edits]] and [[swim-student-writing-simulation-2026|the SWIM writing study]]. In the writing study, one set of prompted essays had a median length of 304 words, compared with 167 for real student essays. A writing coach tested mainly on the longer drafts might get little practice helping a student who has written two sentences.

## Do you need a simulated student at all?

If you want someone to find confusing directions, try having a colleague walk through the lesson. In [[ai-web-agents-lesson-design-2025|one study of online lessons]], having a single [[agentic-ai|AI agent]] describe its experience worked better for predicting dropout patterns than simulating a whole class. Across five test lessons, 100 simulated students reproduced only about 4% of the paths real students took.

If the goal is to rehearse a difficult conversation, go ahead and rehearse it. If the goal is to find out what students learned, you'll want to ask some students.

See [[simulating-students|simulating students]], [[ai-diagnosing-student-misconceptions|interpreting incorrect answers]], [[checking-whether-educational-ai-works|checking the tool you're testing]], [[making-ai-better-at-supporting-learning|adapting it to your subject]] and [[addressing-common-misconceptions-ai-education|common misconceptions about AI]].
