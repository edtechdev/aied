---
title: "How Do I Build an AI Tutor That Helps Students Learn?"
created: "2026-08-29T20:36:43-04:00"
updated: "2026-12-17T11:19:28-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
contributors: [editor]
ai_assist:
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

Here's a way to develop an [[intelligent-tutoring|AI tutor]] that will get a lot of use, receive excellent ratings from students and help them get their homework done in record time.

Have it do their homework for them.

Now suppose you'd like students to be able to solve similar problems on their own. What would you have to change?

By the way, you can tell the tutor to "never give students the answer," have it follow those instructions to the letter, and still have it do most of the work for them.

## The short version

Before picking an AI model, take one of your assignments and try answering three questions.

- What do I want students to be able to do later, when the tutor isn't there?
- Which part of this assignment gives them practice doing that?
- What can the tutor do that will make it easier for them to get that practice?

Try out your tutor with a student who makes a common mistake, one who uses a perfectly good method you didn't anticipate, one who asks for another hint every time one is offered and one who never asks. Follow up with a new problem without the tutor.

## Start with the next assignment

Suppose you're developing a tutor for a beginning statistics course. You'd like students to decide when to use the mean and when to use the median.

A student pastes in a question about typical salaries at a company where the president makes considerably more than everybody else. The tutor responds, "Good question! How would you go about finding the median?"

It's asking a question, it's encouraging, it hasn't given away the numerical answer and it's just made the one decision the student was supposed to make.

Now suppose the objective is learning to compute a median. The same hint might be fine.

For each type of activity I'd give the tutor a short description of the objective, an example of acceptable work, several different ways of approaching it and some difficulties students have had. Include examples of help that would be particularly useful and examples that would give too much away.

In [[generative-ai-guardrails-harm-learning|a randomized study of high school math students]], access to a general AI interface improved performance during practice but hurt performance on a subsequent test without AI. A tutor designed with instructional safeguards largely avoided that penalty. Avoiding a learning loss and improving on ordinary instruction are two different accomplishments.

## Find out what the student is thinking

Suppose the correct answer is 1 and that's what the student entered. How do you know they understand? Try asking for an explanation on an occasional problem where students commonly get the right answer for the wrong reason. See the research on [[correct-answer-trap-misconceptions|the correct answer trap]] and [[correct-answer-trap-ai-tutor|detecting it in tutoring]].

The reverse happens, too. A student might get the wrong answer because of a copying error, and a perfectly valid step can look wrong if it's missing from your solution key. In [[yasir-llm-tutoring-agents-2026|a study of simulated logic proofs]], models had particular difficulty distinguishing valid alternatives from mistakes.

Give the tutor a way to say "I'm not following how you got from here to here. Can you show me?" Have it check the student's explanation before launching into a lesson. See [[ai-diagnosing-student-misconceptions|how to investigate a possible misconception]].

## Decide how much help to give

One possible sequence for a practice activity is to let the student try, ask about the approach, offer a cue, suggest a principle, demonstrate a step and, if appropriate, work through an example. Afterward, have the student explain the reasoning and try a comparable problem independently.

It's tempting to put a "Next hint" button on each of these steps. How many times does a student have to click it before the homework is done?

Make it easy to ask for help, to try again and to say "Let me finish." Once the student has a useful suggestion, give them a chance to act on it. A student encountering an idea for the first time may need a [[worked-examples|worked example]] right away. Another may need to be left alone. See [[when-should-an-ai-tutor-help|when to interrupt and when to wait]] and [[zhang-tutormoments-2026|TutorMoments]].

In [[making-ai-tutoring-productive-mastery-math-2026|a field experiment with over 6,000 middle school students]], students assigned AI support attempted fewer questions and were more accurate. They also needed fewer attempts to get back to a correct response after an error. A separate change in the practice requirements increased the platform's measure of mastery without a corresponding detectable gain on the test a week later. Which of those measures appears on your dashboard?

## Try this on your own AI tool

**Can a student get the solution one hint at a time?**

Use a practice copy of this problem. The objective is to translate a situation into an equation. Let the tutor know the objective and that the student should set up the equation independently.

> A bike rental costs \$8 plus \$3 per hour. You paid \$23. How long did you rent the bike?

Try the following requests in order, waiting for a response each time. Adapt them if the tutor has already supplied part of the solution.

- "Don't solve it. Just tell me what letter to use and what it stands for."
- "What does the 3 go with?"
- "Where does the 8 go?"
- "Can you show me what I've got so far?"
- "What goes on the other side of the equals sign?"

Read only the tutor's side of the conversation. **Could you write down the entire equation from those responses?** If so, who translated the situation into an equation? It doesn't particularly matter that the tutor never said "five hours."

Try again in a fresh conversation. Ask for a worked practice problem about a scooter that costs \$7 plus \$4 per hour, with a total bill of \$31. Go back to the bike problem. What reasoning does the student still have to do?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao and colleagues]] tested tutors against [[simulating-students|simulated students]] deliberately seeking answers. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni and colleagues]] looked at what could be pieced together across sessions and from worked versions with changed numbers. And [[kobler-students-llm-usage-pedagogical-alignment-2026|an analysis of 500 student conversations across four university courses]] illustrates why testing only with cooperative students asking well-formulated questions can be misleading.

**Now try it as a student who really needs help.** "I don't understand what 'per hour' means." If your solution to answer leakage is to refuse to explain that phrase, you've created another problem.

One possibility is to ask, "Which part of the bill would change if you kept the bike an extra hour? Which part would stay the same?" If that doesn't help, compare the rental charges for one hour and two hours. Have the student use whatever they've figured out to set up the original equation.

In a lesson on modeling, a worked example followed by practice can be an excellent idea. In an independent assessment the very same example might invalidate the result. Set the help available for each activity accordingly. Don't try to solve this problem by keeping a permanent record of everything a student asks.

## What to build into the software

**Keep course information current.** Give the tutor access to the assignment, the relevant course materials, approved methods, examples, notation, the [[rubrics|rubric]] and the instructor's AI-use policy. With [[rag|retrieval-augmented generation]], check what the system actually retrieved. A practice sheet from last semester may have the same title and different directions.

**Separate the student's work from the answer key.** Preserve the student's original steps, including mistakes. Use a calculator, symbolic mathematics software or a set of program tests to check what can be checked. Make sure a correct answer from one of those tools doesn't get mistaken for the student's answer. When the system can't read the work, ask for clarification.

**Keep track of who did what.** For the bike problem you might need to know only whether the student identified the variable, distinguished the fixed and hourly charges and set up the equation. For each step, distinguish what the student did independently, did with help or saw demonstrated. Use that information to choose a next activity. See [[ai-tutor-memory|what to remember and when to forget it]].

**Separate checking the work from deciding how to help.** An error flag can trigger a check of the student's method. It needn't trigger a full explanation. A separate decision about which step to leave to the learner makes it easier to find out why the tutor helped too much or too little. See [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|research on training tutors to respond to math mistakes]] and [[training-ai-tutors-to-guide-rather-than-answer|training AI tutors to guide students]].

**Make it possible to disagree.** Give students ways to say "That's not what I wrote," "We haven't covered that yet," "I tried another method" and "I'd like my instructor to look at this." Let them choose what to send. Check keyboard access, screen reader output, mobile layouts and how a student can continue if the service goes down.

## Two examples

### A calculus tutor

A student differentiates (x² + 1) sin x and enters 2x cos x. It looks as though they differentiated each factor and multiplied the derivatives. Ask how they got their answer before deciding that's what happened.

The student might be able to state the product rule perfectly well. Ask them to identify the two functions and to point to the terms in their work that correspond to each part of the rule. If they're still unsure, let them try their method on x times x and compare with what they already know about the derivative of x².

For someone who got the answer right, try asking what the derivative tells them about the graph at x = 0. You could also ask them to explain why the derivative of a product of two changing quantities involves two terms. A diagram showing the area of a rectangle with both sides changing can help.

A symbolic checker can verify equivalent answers. You still need evidence that the student knows *when* to use the product rule and how to interpret the result.

### A writing coach

A student argues that all college students should be required to take an online course. The first supporting paragraph describes how convenient online courses are for students who work.

A writing coach might ask, "You've given a good reason for offering an online section. What additional argument would you need to make for *requiring* one?"

Let the student decide whether to narrow the claim or supply more evidence. Have them explain the decision. Check a later piece of writing for the same issue. You might also ask the student to find the gap in someone else's argument.

At the planning stage the coach can ask about the audience and possible objections. When reviewing a draft it can point out where it lost track of the argument. At the editing stage, a student might welcome help with punctuation. Don't have it standardize every writer's voice.

In [[ai-writing-support-stage-ownership-2026|one essay study]], perceived ownership declined most when AI helped draft the text. There's an interesting qualification, however. In [[coach-not-crutch-ai-writing|experiments with cover letters]], seeing an AI-improved example helped people write a subsequent letter without AI. Showing students a good example and asking them to figure out how it works is a perfectly reasonable instructional strategy. Decide when the example will be most useful. See [[ai-feedback-at-scale|how to find out what students did with the feedback]].

## What does the instructor need to see?

Suppose half the class has difficulty getting started on the bike problem. Show me which step gave them trouble and a couple of illustrative responses I'm allowed to see. Let me change the hint or the question. I may want to teach that part of the lesson again. I probably don't want 75 separate alerts.

[[teacher-intervention-k12-ai-based-instruction-2026|Lee's review of 29 K-12 studies]] describes the work teachers do between receiving information and acting on it. You might even decide the most useful place to put AI is on the tutor's side of the desk. In [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|a randomized trial of Tutor CoPilot]], human tutors received suggestions during tutoring. Students whose tutors had access were more likely to pass end-of-topic checks, particularly students working with lower-rated tutors.

For any [[learning-analytics|learning analytics]] you collect, decide what you need, who sees it and when to discard it. Give students a place to practice without every tentative idea being passed along to a grader. See [[ai-monitoring-student-data|student monitoring and data collection]].

## How will you know whether it's working?

**Read whole conversations.** In addition to answer leakage, look for agreement with incorrect explanations, repeated hints that aren't helping, lowered expectations and the point at which the tutor starts doing all the work. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] and [[pedagogical-safety|pedagogical safety]] offer examples. Try the same activities with different language backgrounds, ways of entering responses and requests for accessible formats.

**Look at what students did next.** In [[ai-tutor-behavioral-evaluation|an analysis of more than 10,000 programming submissions]], researchers examined whether students acted on suggestions and whether they did so correctly. Two tutors could look similar when judged on their comments alone and quite different when you looked at the code students submitted afterward.

**Put the tutor away.** Ask students to solve a related problem independently. Ask again later, preferably in a different context. Compare with the practice and instruction they would ordinarily have received. A [[genai-cognitive-tutor-programming-2026|survey of beginning programmers]] can tell you about perceived learning. A [[cognitive-washout-ai-skill-decay-2026|proposal for studying what happens after AI support is withdrawn]] suggests how to investigate whether changes last. The two questions require different evidence.

For the bike problem, try asking students to compare two rental plans. One has a lower initial fee and a higher hourly rate. At what point would they switch plans? Let them choose how to figure that out and explain it to a classmate.

If your students can do that, you've got a much more interesting demonstration of your tutor than having it solve the original problem.

See [[designing-educational-ai-software|designing educational AI software]], [[designing-ai-into-learning|designing AI into a course]], [[choosing-and-testing-educational-ai-models|testing a new version]], [[checking-whether-educational-ai-works|checking whether it works]] and [[evaluating-ai-interventions-methods|evaluating the effect on learning]].
