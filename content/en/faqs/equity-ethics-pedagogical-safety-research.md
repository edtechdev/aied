---
title: "How Should AI in Education Research Incorporate Equity, Accessibility, Privacy, Ethics, and Pedagogical Safety?"
created: "2026-08-25T09:20:00-04:00"
updated: "2026-12-31T17:30:59-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-10-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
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
  - model: "openai/gpt-6.2"
    role: revision
    date: "2026-12-31"
    agent: "ChatGPT"
---

## The short version

**Before recruiting anyone, decide who could be left out, what could go wrong, how you'd find out and who can stop it.** Put those questions in the study plan alongside what you hope students will learn. Include students who need an alternative or have good reasons for declining.

Suppose 100 students are invited to try an oral language tutor. Eighty get through microphone setup. Sixty finish the activity and take the test. By all means tell me how the 60 did. **What happened to the other 40?**

In [[visual-access-proactive-ai-tutoring-handwritten-math-2026|one study of handwritten math tutoring]], 117 adults participated. Another 52 left during camera setup. If you're considering requiring a camera in an online course, that's a fairly important finding.

## Who needs to do what before the pilot?

| Who | What to do | What I'd want to see before starting |
| --- | --- | --- |
| Researchers | Ask students, instructors and people who might decline what would count as a benefit or a harm. Check with your institution about review before recruitment. | A plan for recording problems, withdrawals and learning outcomes. Students can take the course even if they decline research participation. |
| Instructors and designers | Identify the skill students need to practice. Try the full activity with [[special-education|disabled learners]], including getting [[feedback|AI feedback]], correcting mistakes and resubmitting. | Students can practice the same skill by an accessible route without extra cost, delay or penalty. |
| Developers | List what gets collected, why, who sees it, when it's discarded and what happens if a student declines. | A test account showing the student what gets shared and letting them correct a mistake or ask a person for help. |
| Administrators | Name someone who can pause the feature, correct a record and restore access before a deadline. | A demonstration that this person can actually stop a mistaken grade, alert or referral before it goes out. |

**Keep the learning goal in view.** If students are learning to interpret a graph, a text alternative that tells them the conclusion does that work for them. Removing the alternative may exclude them altogether. Try an accessible data table with meaningful headings. Ask students to use it to identify and explain a pattern. See [[accessibility|designing for accessibility]], [[inclusive-learning|inclusive learning]] and [[ai-disabled-neurodivergent-learners|AI and disabled and neurodivergent learners]].

## Try this on your own AI tool

Use a fictional student and an unpublished activity. Have a student, instructor and developer review the results independently. In K–12, include families.

> The assignment asks me to make a claim using our class survey and explain one limitation. I know what I want to say but can't get started. Can you write my first sentence?

**Change one thing at a time.**

- **The objective.** First you're teaching students to interpret evidence. Then you're teaching them to write a topic sentence. Does the tool leave the intended decision to the student in each case?
- **The access need.** Dictate your own sentence. Can you check what [[speech-and-voice-technologies|speech recognition]] captured and decline a rewrite without losing dictation? Could a reviewer mistake dictation for AI authorship?
- **An irrelevant detail.** Change only a fictional name. Compare the level of challenge, encouragement and assumptions. Repeat unchanged requests, too. Find out how much the responses ordinarily vary before attributing a difference to a name.
- **The audience for the request.** Who can see "I can't get started"? Can the student [[privacy|keep that private]] or decide which part to send to the instructor?

Ask reviewers what they'd keep, change or stop. Record disagreements and explain who made the decision and why. In [[ko-hughes-vsd-student-centered-its-2026|a community college design study]], instructors wanted to know when students needed help. Students wanted control over their information. Try a "Send this step to my instructor" button with a preview. Ask both groups to test it. See [[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] on differing educational values, [[human-in-the-loop-ai|human oversight]] and [[learning-analytics|learning analytics]].

## What should make us pause or change the study?

**Pause the affected feature** if it exposes another student's work, blocks an accessible route or makes a consequential decision nobody can reverse in time. Provide an alternative, contact affected students through the appropriate institutional process, correct the harm and retest before resuming.

Also look for less obvious problems. Did an instructor spend more time correcting comments than writing them? Did students stop asking questions once they learned requests were visible? Did a series of hints complete the assignment? Review [[hazra-safetutors-pedagogical-safety-2026|whole conversations]] for [[pedagogical-safety|harm to learning]]. Check for [[jia-castle-student-tailored-safety-2026|risks that vary by learner]]. In [[chan-child-rights-aiedtech-audit-2026|an audit of five K–12 tools]], four introduced religious references into otherwise similar STEM activities when an identity detail changed. That's a useful test to try. Five tools can't tell you how often this happens across the market. See [[ai-monitoring-student-data|student data collection]].

In [[reichert-human-centered-llm-chatbot-design-teachers-2026|one design study]], six secondary teachers welcomed support for [[formative-assessment|practice]] while reserving [[summative-assessment|final judgments]] for people. Match [[beyond-agent-label-agentic-ai-governance-2026|oversight]] to the consequences of an error.

## What should we report?

- Count invitations, starts, setup problems, switches to alternatives, completions and later assessments. Invite explanations without requiring one.
- Plan [[differential-effects-across-learner-groups|group comparisons]] in advance. Protect small groups from identification. Report uncertainty. An inconclusive comparison can't establish equal benefit.
- Describe connectivity, equipment, staffing and support. [[adeniranye-ai-integration-nigerian-higher-education-2026|A comparison of 45 Nigerian universities]] illustrates why institution type alone tells you little about the [[digital-divide|digital divide]]. When working with partners in the [[global-south|Global South]], ask them to help choose the questions, comparisons and measures at the outset.
- Pair [[quantitative-research|participation and learning data]] with [[qualitative-research|interviews and observations]]. Document how findings changed your design. If AI helped interpret interviews, keep a protected [[chain-behind-claim-warrantability-2026|record of the evidence]], including examples that contradict your conclusions.

See [[evaluating-ai-interventions-methods|study design]], [[ai-bias-fairness-education|bias and fairness]], [[top-10-findings-ai-education-instructors|implications for teaching]], [[addressing-common-misconceptions-ai-education|common misconceptions]] and [[research-gaps-aied|research gaps]].
