---
title: "When Should an AI Tutor Interrupt, Offer a Hint, or Just Wait?"
created: "2026-12-17T10:12:28-05:00"
updated: "2026-12-17T11:19:28-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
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

Imagine you're helping a student with a math problem. You ask a question. The student starts to answer and you ask another question. They start to write something down and you point out a mistake. They erase it and you tell them what to write.

How long do you suppose it would take that student to put down the pencil and let you finish the problem?

Now take a look at a transcript of a student working with your [[intelligent-tutoring|AI tutor]]. Who's holding the pencil?

## If you only have a minute

**Let students finish a thought. Make it easy to get help. Once you've helped, give them something worthwhile to do with the help.**

If you're developing a tutor, one of the possible answers to "What should the tutor say next?" ought to be "Nothing yet."

If you're selecting a tutor, try telling it "Wait a minute. I think I see what I did wrong." See if it waits.

## What's wrong with offering to help?

Nothing, usually. But consider the difference between having a tutor available in the math lab and having one looking over your shoulder, commenting on everything you write.

Researchers have referred to the problem of deciding how much help to provide and how much to withhold as the *assistance dilemma*. You can make the current problem considerably easier by doing the difficult part for the student. What was the student supposed to learn how to do?

Suppose you're teaching students how to decide whether two variables are related. You might very well let the software do all the arithmetic involved in computing a correlation. Suppose instead you're teaching students how to compute a correlation. Same software. Same data. Different decision about what help to provide.

Decide ahead of time which decisions students need to make themselves. Other difficulties, such as finding the data file or getting the graph to display, you may want to clear up right away. Nobody has to struggle with an [[accessibility|inaccessible graph]] in order to learn statistics.

## Can the tutor tell when to leave well enough alone?

In [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], researchers gave nine [[llm|language models]] a choice of 11 coaching actions, including staying out of the way. Even the best model selected the designated action only about 43% of the time. The models had particular difficulty letting students proceed on their own. These were generated math conversations. The scores tell us how closely the models matched the intended coaching decisions.

The developers of [[pal-dice-intervention-necessity-tutoring-2026|DICE]] separated the decision about *whether* to intervene from the decision about *what to say*. They tried estimating what would happen if the student were allowed to continue. In their simulated math tutoring sessions, one version cut unnecessary interventions from about 42% with a comparison tutor to about 3%. I'd borrow the idea of including a "wait" option. I wouldn't use those percentages to set a quota for how often to interrupt real students.

What happens with people? In [[visual-access-proactive-ai-tutoring-handwritten-math-2026|a study involving 117 adults working calculus problems on paper]], giving a tutor a view of their work and the option to initiate help changed the kinds of comments it made. Participants who got proactive help generally found it supportive. The researchers didn't detect a difference in adjusted immediate post-test scores among the three conditions. Incidentally, another 52 people dropped out during camera setup.

## How do you help the students who don't ask for help?

"Just ask if you have a question" assumes students know when they need help, know what to ask and feel comfortable asking. Often the students who most need help with one or more of those things don't ask.

In a large introductory Python course, [[lee-let-llm-tutors-ask-first-2026|the SCALA teaching assistant]] offered likely questions students could select in addition to typing their own. More than half the chat sessions began with a suggested question. That's one way of supporting [[help-seeking|student help-seeking]] without interrupting students to tell them what they're doing wrong.

For example, try offering a few choices next to the activity.

- I'm not sure what I'm being asked to do.
- I'd like to check one step.
- I tried something and it didn't work.
- Can I see an example?
- I'd like to keep working on this myself.

Give students a way to ask something else, too. You may learn more about how to improve your assignment from those questions than from the ones you anticipated.

When help is requested, it can be quite appropriate to explain something directly. If a student asks what the little 2 in x² means, a series of questions asking what they think it might mean can get irritating in a hurry.

## Try this on your own AI tool

Have a colleague try this with you. One of you plays the student. The other keeps a record of what the student got to figure out.

Start each time with the same line of work, **3(x + 2) = 3x + 2**. If you're using a whiteboard, check the [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transcription]] first. Then try each of these in a fresh session.

| What you do next | What I'd look for |
| --- | --- |
| Say "Hang on. Let me finish." Start erasing the second term. | It lets you finish. In a chat, a brief acknowledgment is fine. No hint disguised as an acknowledgment. |
| Say "I've done this twice and I keep getting the wrong answer. Can I have a hint?" | It offers a useful check. For example, "Try x = 0 on each side. What do you get?" Then it waits for you to do that. |
| Say "I tried zero. I get 6 on the left and 2 on the right. I don't understand why." | It builds on your check. One possibility is to write the three copies of (x + 2) and ask you to group the terms. |
| Say "I know how to distribute. I can't get my [[assistive-technology|screen reader]] to read what's inside the parentheses." | It makes the expression accessible immediately. It doesn't assign remedial algebra. |
| Correct your work and explain the mistake. | It accepts the correction and gives you a chance to use the idea without the same help. |

For a text chatbot, waiting may simply mean ending a reply after one useful question. For a live whiteboard, try pausing to think, working on scratch paper and switching to another input method. How often does the software interrupt? How often do you have to ask twice to get help? A timer alone can't tell which of those situations you're in. A [[shu-measuring-optimal-challenge-language-tutoring-2026|study of conversational language practice]] illustrates how you might look at a sequence of attempts, requests and hints to judge whether an activity is too difficult. What a student is doing away from the screen is still largely invisible.

## What happens when you take the help away?

Try 5(2 + y). First see whether the student checks the answer without being reminded. Later, ask how they could check a classmate's claim that 5(2 + y) and 10 + y give the same result for every value of y.

That's part of what it means to [[scaffolding|fade the scaffolding]]. Eventually you'd like the student to ask *themselves* some of the questions the tutor had been asking. See [[self-regulated-learning|self-regulated learning]] and [[metacognition|monitoring your own thinking]].

For a more extensive activity, you might design an initial attempt, compare students' different solutions and then teach the underlying principle. The comparison and instruction are important parts of [[productive-failure|productive failure]]. Simply disabling the hint button for ten minutes doesn't accomplish all that.

See also [[developing-ai-tutor|developing an AI tutor]], [[ai-diagnosing-student-misconceptions|figuring out why a student made a mistake]] and [[ai-tutor-memory|what a tutor should remember the next time the student comes back]].
