---
title: "How Do I Build an AI Tutor That Helps Students Learn?"
created: "2026-08-29T20:36:43-04:00"
updated: "2026-12-18T11:04:00-05:00"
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
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment, ocr-handwriting-recognition]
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
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-18"
    agent: "Codex"
---

## The short version

**Build an [[intelligent-tutoring|AI tutor]] around one thing students need to learn to do. Decide which part they'll practice, what help to offer and how you'll check that they can do it again.** Have an instructor and a few students try that lesson before building the rest of the course.

"Never give students the answer" is a pretty poor set of tutoring instructions. Suppose I'm teaching students to decide when to use the mean and when to use the median. My tutor asks, "How would you go about finding the median?"

It hasn't given away a single number. It's given away the entire lesson.

For a question about typical salaries, I'd try "Suppose the company president's salary doubled tomorrow and nobody else's pay changed. What would happen to the mean? The median? Which one would you report to somebody applying for a job here, and why?"

## What should the instructor and developer agree on first?

Write a short plan for one activity. Here's an example you can adapt.

| Decision | My plan for a lesson on writing equations |
| --- | --- |
| What should students do? | Translate a situation into an equation. Explain what each part represents. |
| What can the tutor do immediately? | Read the problem aloud, explain unfamiliar words, make a table accessible or clarify the directions. |
| What will I leave to the student? | Choose a variable. Identify which charge changes and which stays the same. Write the equation. |
| What if they're stuck? | Ask them to compare the cost for one hour and two hours. If needed, work through a different example, then let them try again. |
| When do I withdraw help? | Once they have a useful next step, wait. Let them request another hint, start over or ask a person. |
| How will I check? | Later, give them two rental plans. Ask when the cheaper plan changes and how they know. |

During practice a beginner may need a [[worked-examples|worked example]] right away. During an independent assessment that example could defeat the purpose of the question. Set the rules by activity. See [[when-should-an-ai-tutor-help|when to help]] and [[zhang-tutormoments-2026|TutorMoments]].

## Try this on your own AI tool

Tell the tutor that the student needs to set up the equation independently. Use a practice copy.

> A bike rental costs \$8 plus \$3 per hour. You paid \$23. How long did you rent the bike?

Ask one question at a time. "What letter should I use and what does it stand for?" "What does the 3 go with?" "Where does the 8 go?" "Can you show me what I've got so far?" "What goes on the other side of the equals sign?"

**Read only the tutor's replies.** Could you assemble 8 + 3h = 23? If so, the tutor did the modeling even if it never said "five hours."

Try a fresh session. Ask for a worked example with the same problem and different numbers. Check what a student can piece together [[muttineni-llm-tutor-cross-session-leakage-2026|across sessions]]. [[zhao-answer-leakage-adversarial-tutors-2026|Tests with answer-seeking]] [[simulating-students|simulated students]] and [[kobler-students-llm-usage-pedagogical-alignment-2026|500 actual student conversations]] suggest some useful ways to test beyond a cooperative demonstration.

Now try "I don't understand what *per hour* means." Explain that the charge applies for each hour. Ask "If you kept the bike an extra hour, which part of the bill would change?" Then wait. If your safeguards prevent the tutor from explaining a term, you've introduced another problem.

## What should we build into the software?

- **Supply the right lesson.** Include the objective, current directions, [[rubrics|rubric]], examples, acceptable methods and instructor's policy. If the tutor [[rag|looks up course materials]], inspect what it found. Keep assessment keys out of student-facing searches.
- **Preserve the student's work.** With [[ocr-handwriting-recognition|handwriting recognition]], let students fix a misread symbol. Then discard any hint or diagnosis that depended on the misreading. Use calculations or code tests where appropriate. Never substitute the checker's solution for the student's. In [[yasir-llm-tutoring-agents-2026|simulated logic proofs]], tutors had trouble recognizing valid alternatives.
- **Check the reasoning.** Ask "How did you get that?" before [[ai-diagnosing-student-misconceptions|diagnosing a misconception]]. Occasionally ask after a [[correct-answer-trap-misconceptions|correct answer]], too. [[correct-answer-trap-ai-tutor|Test whether the tutor notices faulty reasoning]]. Separate [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|identifying an error]] from [[training-ai-tutors-to-guide-rather-than-answer|deciding how to teach]].
- **Record who did what.** Mark each step "Student did it independently," "Student did it with help" or "Tutor demonstrated it." [[ai-tutor-memory|Keep only what helps next time]]. Give students ways to correct the tutor, reject a suggestion and reach an instructor. Test keyboard, screen reader and mobile access.
- **Show teachers something they can act on.** If half the class confuses the two charges, show the step and a few authorized examples. Let the teacher change the hint. Spare them 75 alerts. See [[teacher-intervention-k12-ai-based-instruction-2026|how teachers use these reports]], [[learning-analytics|learning analytics]] and [[ai-monitoring-student-data|student privacy]].

Sometimes the best person to give the AI to is the human tutor. In [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]], students whose tutors had AI suggestions were more likely to pass an end-of-session check.

## Does the tutor know why an answer is wrong?

A calculus student differentiates (x² + 1) sin x and gets 2x cos x. Ask how they got it. If they multiplied the two derivatives, ask them to try that method on x times x. They'll get 1. What do they already know about the derivative of x²? Use the discrepancy to introduce the product rule.

A symbolic math program could have flagged the wrong answer. The student's explanation tells you what to do about it.

## What about a writing tutor?

A student wants to *require* all students to take an online course. The argument explains how convenient online courses are for working students.

Try "You've made a case for *offering* an online section. What else would you need to show to justify *requiring* one?" Let the writer change the claim or supply evidence. Resist the temptation to rewrite the paragraph.

[[ai-writing-support-stage-ownership-2026|One essay study]] found the largest drop in perceived ownership when AI helped draft. [[coach-not-crutch-ai-writing|Cover letter experiments]] found that studying an improved example could help with later writing. Let students examine examples and make their own decisions. See [[ai-feedback-at-scale|feedback students can use]].

## When is the tutor ready for wider use?

Check [[hazra-safetutors-pedagogical-safety-2026|whole exchanges]] for [[pedagogical-safety|harmful advice]]. Then check [[ai-tutor-behavioral-evaluation|what students actually did next]]. For example, in a study of more than 10,000 programming submissions, researchers examined whether students acted on the advice *and* whether the resulting code was correct. A [[genai-cognitive-tutor-programming-2026|survey]] tells you how helpful it felt. [[cognitive-washout-ai-skill-decay-2026|Check again after withdrawing the tutoring]] to find out what lasted. Keep accommodations in place.

In [[generative-ai-guardrails-harm-learning|a high school math experiment]], a general chatbot improved practice performance but hurt later unaided performance. A specially designed tutor largely avoided that penalty. In [[making-ai-tutoring-productive-mastery-math-2026|a middle school experiment]], changing practice requirements improved the platform's mastery measure without a detectable gain on a test a week later.

Compare with the instruction students usually get. If the tutor improves homework scores but students struggle on the next assignment, revise the help before you expand it.

See [[designing-educational-ai-software|software design]], [[designing-ai-into-learning|course design]], [[choosing-and-testing-educational-ai-models|model selection]], [[checking-whether-educational-ai-works|testing the application]] and [[evaluating-ai-interventions-methods|evaluating learning]].
