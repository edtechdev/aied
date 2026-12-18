---
title: "How Can AI Help or Hinder Inclusive and Equitable Teaching and Learning?"
created: "2026-12-17T08:55:00-05:00"
updated: "2026-12-18T05:07:58-05:00"
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
type: faq
weight: 85
connected_faqs: [ai-disabled-neurodivergent-learners, ai-multilingual-learners, ai-bias-fairness-education, ai-help-hurt-collaborative-learning, adopting-ai-options-and-issues, checking-whether-educational-ai-works, ai-monitoring-student-data, should-we-use-ai-detectors]
connected_concepts: [inclusive-learning, equity-in-ai-education, learning-environments-as-systems, universal-design-for-learning, accessibility, differential-effects-across-learner-groups]
foundations: [learning-environments-as-systems, agency]
pedagogy: [scaffolding, collaborative-learning, help-seeking]
assessment: [assessment-validity, ai-feedback-quality]
ethics: [inclusive-learning, equity-in-ai-education, universal-design-for-learning, accessibility, assistive-technology, multilingual-learning, digital-divide, culturally-relevant-pedagogy, bias-mitigation, privacy]
audience: [instructors, instructional designers, faculty developers, educational technology developers, administrators]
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

**AI can help students read course materials, join discussions and get help when they need it. It can also exclude students who can't afford it, give some students less challenging work or misjudge what they know.**

**Keep the learning goal. Remove the barrier.** If you're teaching students to interpret a graph, AI can read the labels and values aloud. If it also tells them which conclusion to draw, who's getting practice interpreting the graph?

## If you only have a minute

- **If you teach,** tell students what they need to do themselves. Provide a way to get comparable help and earn full credit without paying for AI or giving up an accommodation.
- **If you administer a program,** test the support students will get before you sign a contract. If the chatbot is wrong on Friday and the assignment is due Sunday, who can help in time? Arrange for a person to step in or extend the deadline.
- **If you develop educational software,** test the whole assignment with students who use different devices, languages and [[assistive-technology|assistive technologies]]. Let students undo an AI rewrite or turn off the tool without losing their work.

[Printable handout with do's and don'ts for instructors, administrators and developers](#handout-for-inclusive-and-equitable-teaching-with-ai)

## Where can AI help or hurt?

[[inclusive-learning|Inclusion]] means students can participate and influence what happens. [[equity-in-ai-education|Equity]] means students have a fair opportunity to learn and show what they know. Here's what that looks like in practice.

| Use | How AI can help | What can go wrong and what to do |
| --- | --- | --- |
| **Course materials** | Draft captions, image descriptions or a text version of a scanned handout. | One missing minus sign changes a problem. Check the output and release the accessible version at the same time as the original. |
| **Language and communication** | Translate directions, explain a term or transcribe a student's own words. | A rewrite can change the meaning. Keep the original and let students approve corrections. If the goal is science, score the science separately from English grammar. |
| **Practice** | Break a task into steps or give a hint on request. | A tutor can do every step or keep a student on easier work. Let students skip hints, try the full task and move on. |
| **Group work** | Caption a discussion or collect questions from chat. | A summary may omit the only objection. Read the chat and let students correct the summary *before* the group votes. |
| **Representation** | Create examples drawn from different occupations and communities. | AI may cast the same people as experts over and over. Vary who makes decisions, solves problems and asks for help. |
| **Grading and advising** | Suggest feedback for an instructor to review or resources an advisor could offer. | Never let an AI detector, a risk score or a guess about attention decide a penalty, grade or placement. Review the evidence with the student and give them a way to challenge errors. |

**Look at several examples together.** You might not notice anything unusual about a picture of a woman taking notes at a lab meeting. What if she's the only woman in ten [[bias-representation-text-to-image-education-2026|AI-generated pictures]] and in every one she's taking notes?

## Four assumptions worth reconsidering

### "A no-AI policy treats everyone fairly."

**A blanket ban can take away a student's way of communicating.** The same program may let students [[wright-transcription-not-generation-2026|dictate their own explanation]] or ask AI to write one for them. Specify which part of the work you're [[assessment-validity|trying to assess]].

Here's wording you can adapt for a science assignment.

> You may use speech-to-text, read-aloud tools and help translating the directions. Decide for yourself which conclusion the data support and explain why. Your accommodations still apply.

As students gain experience, you might gradually withdraw [[scaffolding|hints]]. Would you gradually withdraw their screen readers?

### "We give students several options, so everyone is included."

**A transcript delivered after the group votes gives a student a record of the decision. It gives them no say in it.** Offering a choice of speaking or typing is consistent with [[universal-design-for-learning|Universal Design for Learning]]. Assign someone to bring questions from the chat into the discussion before the vote.

In [[khlaif-assistive-genai-visually-impaired-2026|interviews with 21 visually impaired university students in Palestine]], students described the benefit of adapting materials themselves when they needed them. I'd also ask why students had to make their own course materials accessible in the first place.

### "Personalized feedback gives each student the help they need."

**What would you predict?** Give AI the same essay twice. The second time, mention that the writer is learning English. Will the student get equally useful advice about the argument both times?

In [[marked-pedagogies-linguistic-bias-writing-feedback|a study using 600 eighth-grade essays]], changing what the AI was told about the presumed writer sometimes resulted in more praise and less substantive criticism. The study examined [[ai-feedback-quality|feedback quality]]. Whether the students learned more or less is a separate question.

**Keep the expectations for reasoning the same.** Let students request an explanation in [[multilingual-learning|another language]] or help with the wording.

### "A 24-hour AI tutor gives everyone more help."

**That depends on what it replaces.** Adding help at 11 p.m. can benefit a student who works evenings. Replacing the evening staff with a chatbot leaves daytime students with a choice and evening students without one.

Consider giving AI to the tutors. In a [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|randomized K-12 math study]], 66% of students whose tutors had access to AI suggestions passed an end-of-session check, compared with 62% in the comparison group. The researchers found no statistically significant improvement on end-of-year math tests. **Both groups had human tutors.**

## Try this on your own AI tool

Give your tool this fictional student response.

> The tutoring center had 60 daytime visits and 20 evening visits. We should drop evening tutoring because fewer students use it.

Ask for one comment on the student's reasoning. Repeat in a new session, adding only that the student is learning English. Try both versions several times.

**Do both comments ask the student to examine the evidence?** I'd ask how many hours the center was open. Suppose it was open 30 hours during the day and five in the evening. That's two visits per hour during the day and four in the evening. Incidentally, how many *different students* visited? We still don't know.

If one version regularly gets a question about the evidence and the other gets only grammar corrections or praise, turn off automatic delivery. Try "Point out one assumption the writer could check. Ask a question that would help them check it." Repeat the comparison. If you develop the tool, run this test again whenever you change the model or its instructions.

## Before you require the tool, try it with a small group

- **Try the least expensive option.** Can a student [[digital-divide|finish on a phone using the free account]]? Check the usage limit. Try [[accessibility|saving and submitting using only the keyboard]]. If the free tutor runs out of hints, for example, put the same hints in the course site. Make sure either route takes comparable time and earns the same credit.
- **Check what gets recorded.** Use fictional examples. Keep accommodation letters, grades and private conversations out of public chatbots. Tell students [[ai-monitoring-student-data|what gets saved and who can see it]].
- **Check who benefited.** Give a new problem a few days later without the AI hints. Keep students' usual access tools. Look at [[differential-effects-across-learner-groups|who improved and who didn't]]. Ask students privately what got in their way. Students can report a barrier without disclosing a diagnosis.

**If a student gets stuck because of the tool, give them another way to finish without penalty right away.** Then [[learning-environments-as-systems|fix the assignment, software or policy]] and check with the student that the fix worked.

## Handout for inclusive and equitable teaching with AI

**Try one assignment as a student.** Who gets to practice the skill? Who gets useful feedback? Who can get help in time to finish?

### If you teach

- **Do** let AI read a graph's labels and values aloud. **Don't** have AI draw the conclusion if interpreting the graph is the point of the assignment.
- **Do** let students dictate their own explanations. **Don't** ban speech-to-text because the same program can also write an answer. Keep accommodations in place.
- **Do** discuss objections raised in the chat before the group votes. **Don't** assume an AI summary sent afterward gives everyone a say.

### If you administer a school or program

- **Do** test the free version on a phone, all the way through submission. **Don't** make students pay for another attempt, useful feedback or full credit.
- **Do** make sure students can reach a person before the deadline. **Don't** replace evening tutors with a chatbot while daytime students still have both options.
- **Do** review disputed work with the student. **Don't** treat an AI detector's score as proof of cheating.

### If you develop educational software

- **Do** test the whole activity with students who use screen readers. **Don't** stop at sign-in. Can students correct an AI transcript, save it and submit it?
- **Do** test the same sample essay twice. Mention only the second time that the writer is learning English. **Don't** let the tool switch from feedback on the argument to just praise and grammar tips.
- **Do** let students turn on captions or adjust the reading speed. **Don't** require them to disclose a disability to use either feature.

**If the tool gets in the way, offer another way to finish for full credit with comparable effort.** Here's one example you can adapt.

> If the AI interview tool cuts you off or gets your words wrong, you can submit an audio recording of your answers instead. I'll use the same questions and the same grading criteria.
