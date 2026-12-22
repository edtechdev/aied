---
title: "How can I encourage students to ask AI for help instead of answers?"
created: "2026-12-21T03:32:53-05:00"
updated: "2026-12-22T07:40:10-05:00"
type: faq
weight: 79
connected_faqs: [why-motivated-students-use-ai-shortcuts, introduce-and-fade-ai-assistance, study-with-ai, when-should-an-ai-tutor-help, disagree-with-ai-feedback]
connected_concepts: [help-seeking, intelligent-tutoring, worked-examples]
pedagogy: [worked-examples, help-seeking]
technology: [intelligent-tutoring]
ethics: [privacy]
audience: [instructors, instructional designers, faculty developers, learners]
contributors: [editor]
ai_assist:
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-21"
    agent: "Codex"
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
---

## The short answer

**Show students how to ask for one hint, pause the conversation and try the next step themselves. Give them a chance to practice asking for help before the first graded assignment.**

Try this in class. Project a problem that students have permission to use with AI. Ask, “What could I ask the tutor that would leave me something important to figure out?” Collect a few questions before opening the tool.

[Print or save a prompt card for students](#handout-for-students-asking-ai-for-help)

## What does a useful exchange sound like?

Suppose you're teaching students to distinguish a percentage change from a change in percentage points. Enrollment in an optional workshop rose from 40% of a class to 50%. A student writes, “Participation went up 10%.”

Here is an example you can act out with a colleague or student.

**Student** “I subtracted 40 from 50 and got 10. I'm unsure what unit to put after the 10. Ask me one question that will help me decide. Wait for my answer.”

**Tutor** “Imagine a class of 100 students. To describe the increase relative to the original attendance, what number would you divide the ten extra students by?”

**Student** “Ten more came. We started with 40. So if I'm describing the increase compared with where we started, I have to compare 10 with 40.”

Pause there. Ask the class to write two accurate sentences before you show the result.

- Participation rose **10 percentage points**, from 40% to 50%.
- Participation rose **25% relative to the original rate**, since 10 divided by 40 is 0.25.

Now give the class a change from 20% to 30%. What stays the same? What changes? Students who can explain why the relative increase is now 50% have done something you couldn't tell from the chat alone.

## How can I make it easier to ask a good question?

Give students a choice of requests beside the assignment. They can use these with a classmate, a campus tutor, you or an approved [[intelligent-tutoring|AI tutor]].

| When a student says… | Try asking… |
| --- | --- |
| “I don't know how to start.” | “Show me a simpler example with different numbers. Then let me choose the first step on mine.” |
| “My answer looks wrong.” | “Point to the first step you would check. Give me a clue about why. Leave the correction to me.” |
| “My draft is weak.” | “Which claim needs more evidence? Ask me what I could add. Leave the wording to me.” |
| “I think I get it.” | “Give me a new case where my usual method might fail. Wait until I explain my choice before giving feedback.” |

A beginner may need to see a [[worked-examples|worked example]] before they can make a meaningful attempt. “I can read the graph, but I don't understand what the shaded area means” is already a useful start.

## What if the tutor gives the answer anyway?

Treat the answer as a worked example. Cover it, change one feature of the problem and have students predict what will change in the solution. Then check against a reliable course example or ask a person. A second confident reply from the same tool can repeat the first mistake. See [[verify-ai-output|how to verify AI output]].

If the tutor keeps asking questions and the student keeps repeating the same error, change tactics. Offer an explanation of the missing idea, model one step or bring in a human tutor. In an analysis of chemistry tutoring conversations, students were less likely to get unstuck as the difficulty persisted. The usefulness of further questions also declined ([[guided-ai-tutor-impasse-resolution-2026|Ahtisham et al., 2026]], preprint).

A student can also question the hint itself. Try the [[disagree-with-ai-feedback|exercise on challenging AI advice]] to practice asking for evidence when a suggested change seems wrong.

## What should I give credit for?

Look for what happened **after** the help. A student can ask for a hint and copy it without thinking. Another can study a complete solution and then solve a new problem. That's why [[help-seeking|help-seeking]] is difficult to judge from the prompt alone.

In a study of 999 students using a math tutoring system, requesting hints before trying and clicking through them quickly were associated with lower learning gains ([[lak2026-hint-button-unproductive-use|An et al., 2026]]). The study doesn't show that making everyone wait for help would improve learning.

Try a short exit question. “What did you change after getting help? Show how you used that idea on the next example.” Accept an explanation or demonstration regardless of where the help came from. Students can show you their reasoning and protect their [[privacy|privacy]] without handing over a chat history.

## Handout for students asking AI for help

Check what your instructor allows. Use a practice example and leave out private information. You can also use these questions with a person.

1. **Name what you're learning.** “I'm trying to learn how to ___. I can already ___.”
2. **Point to the difficulty.** “I got as far as ___. I'm unsure about ___.” If you can't begin, ask for a simpler example.
3. **Ask for one kind of help.** “Give me one hint, point out one step to check or ask me one question. Then wait.”
4. **Take a turn.** Put the reply aside. Try the next step and explain why you chose it.
5. **Try again.** Change the numbers, the passage or the situation. Can you still do it? Check your reasoning against a course example.

If the tool gives away the answer, try a different problem. If you're going in circles, show a tutor or instructor exactly where the explanation stopped making sense.
