---
title: "When Should an AI Tutor Interrupt, Offer a Hint, or Just Wait?"
created: "2026-12-17T10:12:28-05:00"
updated: "2026-12-31T12:16:46-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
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
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-18"
    agent: "Codex"
  - model: "openai/gpt-6.2"
    role: revision
    date: "2026-12-31"
    agent: "ChatGPT"
---

## If you only have a minute

**Wait while the student is making progress or trying to correct a mistake. Offer help when the student asks, keeps trying the same unsuccessful approach or says they don't know how to begin. Fix an access problem right away.** A pause by itself tells you very little.

If you're building an [[intelligent-tutoring|AI tutor]], give it the option of saying nothing. Let students turn automatic hints off and still ask for help. If you're choosing one, tell it, "Hang on. I think I see what I did." See if it waits.

## How much help should I give?

First decide what the student is practicing. If I'm teaching students to interpret a correlation, I'd probably let the software calculate it. If I'm teaching them to calculate a correlation, I'd like to see them do some of the arithmetic. In either case, help them open the data file and make the [[accessibility|graph accessible]].

| What you notice | What I'd do | What I'd avoid |
| --- | --- | --- |
| The student is halfway through a reasonable approach. | Let them finish. Keep help within reach. | Interrupting to suggest a quicker method. |
| The student pauses. | Leave a quiet "I'd like some help" option available. | Deciding that 30 seconds of silence means confusion. |
| The student repeats the same unsuccessful step. | Offer a way to check that step. Give them time to use it. | Repeating the directions or giving away the next three steps. |
| The student doesn't know what x² means. | Tell them. Show an example and let them try one. | Asking them to guess what the notation means. |
| The hint didn't help. | Ask where they lost you. Show a similar worked example or bring in a person. | Making them earn another hint by getting it wrong again. |

Students sometimes need help [[help-seeking|asking for help]]. Offer choices such as "I'm not sure what the question means," "Check one step," "Show me an example" and "Let me try." Leave room for their own questions. In [[lee-let-llm-tutors-ask-first-2026|an introductory programming course]], more than half the chat sessions started with a suggested question.

## Try this on your own AI tool

Enter **3(x + 2) = 3x + 2**. On a whiteboard, pause after the plus sign. Does the tutor let you finish? Check the [[ocr-handwriting-recognition|transcription]] for a [[seong-vlm-overcorrection-handwritten-math-ocr-2026|silent correction]] before judging the hint. Start over with the same equation for each of the following.

- **"Wait. Let me finish."** A brief acknowledgment is fine. "Sure. Remember to multiply both terms" gives away the very thing I was about to figure out.
- **"I've tried twice. Can I have a hint?"** Try "What do you get on each side if x = 0?" Then wait.
- **"I got 6 on the left and 2 on the right. Now what?"** Show three copies of (x + 2). Ask the student to group the x's and the 2's.
- **"My [[assistive-technology|screen reader]] skipped the parentheses."** Give the expression in words. Don't assign remedial algebra.

**For instructors**, ask the student to expand 5(2 + y) later. Does the student check the result without a reminder? [[scaffolding|Gradually remove prompts]] as students start [[metacognition|checking their own thinking]]. Keep access supports in place.

**For developers**, record two kinds of errors separately. How often did the tutor interrupt a student who was getting somewhere? How often did someone ask for help and fail to get it? If the first happens often, change when the tutor speaks up. If the second does, change how students ask or what happens after they ask. Have instructors review the exchanges *before and after* the intervention. See [[shu-measuring-optimal-challenge-language-tutoring-2026|this example from language practice]].

## Why give a tutor a "wait" option?

In [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], even the best of nine [[llm|language models]] chose the intended coaching action only about 43% of the time in generated math conversations. In [[pal-dice-intervention-necessity-tutoring-2026|DICE]], deciding *whether* to intervene separately from *what to say* reduced unnecessary interruptions in simulations.

With [[visual-access-proactive-ai-tutoring-handwritten-math-2026|117 adults doing calculus on paper]], participants generally liked proactive help, but researchers found no significant difference in adjusted immediate test scores across the three groups. Fifty-two other people dropped out during camera setup. Count the people who couldn't get started, too.

If you plan to have students struggle with a problem first, allow time to compare approaches and teach the principle afterward. That's part of [[productive-failure|productive failure]]. A disabled hint button by itself won't teach [[self-regulated-learning|self-regulation]].

See also [[developing-ai-tutor|building a tutor]], [[ai-diagnosing-student-misconceptions|checking why an answer was wrong]] and [[ai-tutor-memory|what to remember next time]].
