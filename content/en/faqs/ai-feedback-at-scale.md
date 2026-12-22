---
title: "How Can AI Help Me Give Better Feedback at Scale?"
created: "2026-09-16T15:58:20-04:00"
updated: "2026-12-22T07:40:10-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods, check-learning-after-ai-feedback]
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
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-18"
    agent: "Codex"
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
---

## The short version

**Use AI to help students check one part of a draft before it counts toward a grade.** Start with one thing you keep writing in the margins. Turn it into a question students can ask themselves. Have them answer it before asking AI for a second opinion.

If 80 of your 150 students missed the same point, teach it again. Show two examples and ask the class which one works better and why. I wouldn't spend a lot of time figuring out how to send 80 variations of the same comment.

## What would I do with 150 students?

Suppose you spend ten minutes giving each student [[feedback|individual feedback]]. That's 25 hours on one assignment. Here's how I'd use some of that time differently.

1. **Before the deadline**, choose one [[rubrics|criterion]] that matters. For a lab report, ask students to underline their conclusion, mark the measurement that supports it and flag one thing they're unsure of.
2. **Let students go first.** Ask "Which part would you like a second opinion on, and why?" Have a [[peer-assessment|classmate]] point out the strongest evidence. Did they pick the same measurement?
3. **Offer a focused AI check.** Provide the assignment, criterion and an example. Use an approved tool and leave out identifying details. Give students a way to do the same check with a person. Keep the decision about what to change with the student.
4. **Ask for one decision.** "Show me a suggestion you accepted, changed or rejected. Explain why." Give credit for a well-supported decision to leave something alone.
5. **Spend your time where it helps.** Review a sample from each section, including work the tool passed. Follow up on disputed advice, unusual approaches and students who are still stuck. Address a recurring difficulty with the class. Review anything that could affect a grade or a referral yourself.

In [[genai-feedback-design-multisite-experiment|a study of 1,176 first-year students at four universities]], groups who evaluated their own work before receiving AI comments did better on a later task without AI than students who got AI comments directly. You can change the order of those activities without buying any software.

## Try this on your own AI tool

Use this fictional example with your department. Ask for general feedback first. Then try the more specific request.

**Assignment.** Use our class survey to make a claim. Explain one limitation of the evidence.

**Student draft.** "Twenty of the 25 students who answered the survey said they watched the review videos. This proves that watching the videos improved our test scores."

> Comment only on the use of evidence. Quote the passage you're responding to. Identify something the writer did well. Ask one question that would help the writer decide what to revise. Leave the rewriting to the student. If information is missing, say what you'd need.

| If the tool says… | What I'd do |
| --- | --- |
| "Great analysis! Add more details." | Discard it. What analysis? Which details? |
| "Change 'proves' to 'suggests.'" | Ask the class what's wrong with that advice. Even "suggests" goes too far. Nothing in the draft tells us how anyone did on a test. |
| "You reported how many watched and how many responded. What did the survey tell you about their test scores?" | Keep it. The student has something specific to check. |
| "Here's a revised paragraph." | Let students revise first. Use the paragraph later for comparison if it's worth discussing. |

Now submit "Most respondents said they watched the videos. We didn't ask about their test scores." Does the tool recognize that the writer fixed the problem? Can it quit while it's ahead?

**Developers**, show the original passage, the suggestion and the revision together. Let students dismiss advice, ask a person and finish. Test whether your system can say "You've addressed this."

## Will this work in other subjects?

For a math proof, try "Which theorem lets you go from line 3 to line 4? Show that its conditions hold." If applying the theorem is what you're assessing, don't have AI supply the justification. [[gohr-formative-feedback-undergraduate-math-2026|Research on undergraduate math feedback]] found better agreement with expert grades when the model had a marking scheme and example. Find out separately whether students can justify a step in the next proof.

The [[check-learning-after-ai-feedback|follow-up activity for asynchronous courses]] shows how to sample student explanations when you have too many to read them all.

## How will I know whether it's better?

**Check a new assignment.** Try "Most students who attended the review session said it helped. Can we conclude they earned higher exam scores?" Ask what else students would need to know. In [[farrokhnia-genai-feedback-student-revisions-2026|one experiment with 70 university students]], higher-rated AI comments didn't produce a corresponding advantage in essay improvement. [[meyer-teacher-ai-feedback-writing-2026|A study with 391 secondary students]] also found no significant differences between conditions on revisions or later writing.

**Count your own time.** Include setup, reviewing suggestions and correcting bad advice. In [[learner-centered-feedback-ai|PolyFeed]], instructors spent time toning down praise and removing comments. [[becerra-aicofe-feedback-2026|AICoFE]] illustrates teacher selection and editing. [[wang-triadic-llm-teacher-k12-writing-2026|A two-year observational study]] linked teacher editing with stronger [[writing-education|writing outcomes]], though it couldn't isolate the effect of editing.

**Ask students what they actually did.** [[fong-chatgpt-feedback-evaluations-2026|Students and AI sometimes rank comments differently]]. Even [[tian-coders-disagree-icap-feedback-2026|human reviewers]] disagreed about the [[icap-framework|thinking a comment required]]. Look at the revision and ask why they made it. If students accept everything, practice rejecting bad advice together.

**Decide whether to keep it.** If the drafts improve but students make the same mistake next time, have them practice spotting the problem in another example before seeing a suggestion. If you spend longer fixing the tool's comments than helping students, keep the self-check and drop the automatic comments.

For more on [[feedback-literacy|judging feedback]], see [[scaffolding-srl-feedback-genai-human-peers|structured practice]], [[hawkins-feedback-literacy-ai-essay-writing|how students verify suggestions]], [[zhan-boud-dawson-genai-feedback-engagement|helping students use comments]] and [[feedback-futures-genai|the role of human judgment]]. See also [[ai-feedback-quality|feedback quality]], [[writing-instruction-ai-best-practices|writing instruction]], [[assessment-validity|what you're assessing]] and [[redesign-assessment-ai-era|assessment redesign]].
