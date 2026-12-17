---
title: "How Should AI in Education Research Incorporate Equity, Accessibility, Privacy, Ethics, and Pedagogical Safety?"
created: "2026-08-25T09:20:00-04:00"
updated: "2026-12-17T11:19:28-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models]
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
---

Suppose a student asks an AI writing tutor for help with a paragraph. The tutor rewrites it, and the student gets a better grade.

The student is pleased. The instructor is concerned. The software developer reports an improvement in writing quality. The person in charge of your pilot study is trying to figure out which box to check under "successful outcomes."

Who gets to decide?

Now suppose the student dictated the paragraph and asked the software to restore the punctuation their [[speech-and-voice-technologies|speech recognition]] software left out. Did your answer change?

## The short version

**Involve the people who will use the software and the people who will be affected by its use while you're still deciding what to build, what to measure and what would count as a problem.** Include students who have good reasons for declining to use it.

Find out who can participate, who benefits, who does the extra work and who can get a decision changed. Include possible harms in your research questions. You may find them in a course policy, an assignment or an instructor dashboard even when the AI gives perfectly accurate answers.

## Whose idea of good teaching did we put into the software?

Suppose a student has made three unsuccessful attempts at a problem. What should the tutor do?

- Show how to solve it.
- Give another hint.
- Ask the student what kind of help they'd prefer.
- Notify the instructor.
- Let the student keep working.

You could ask 100 people, pick the most popular answer and call your system aligned with human preferences. I'd be more interested in finding out *when* those same people would change their answers.

[[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] examines disagreements about educational values. Representing a range of reasonable views, following a particular requested perspective and reproducing the distribution of opinions in a population turned out to be different challenges. A poll about what most people prefer can't by itself settle what to do for a particular student.

In [[ko-hughes-vsd-student-centered-its-2026|a design study involving community college students, instructors, instructional designers and developers]], students wanted control over information about their learning and emotional states. Instructors wanted to know when students needed help. One way to address both concerns is a button students can use to share the problem and the step they're stuck on. Let them see and edit what will be sent. See also [[human-in-the-loop-ai|human oversight]] and [[learning-analytics|learning analytics]].

## Who got left out before the study even started?

Suppose 100 students are invited to use a new oral language tutor, 80 get through the microphone setup and 60 complete both the practice and the test. How did the 60 do? Good question. **What happened to the other 40?**

One [[visual-access-proactive-ai-tutoring-handwritten-math-2026|study of handwritten math tutoring]] reported results for 117 adults. Another 52 left during camera setup. That's useful information if you're contemplating requiring this sort of activity in an online course.

The [[digital-divide|digital divide]] includes differences in access, opportunities to develop skills and the benefits people realize. In [[adeniranye-ai-integration-nigerian-higher-education-2026|a comparison of 45 Nigerian universities]], the extent of AI integration varied considerably. Grouping institutions by whether they were federal, state or private didn't adequately explain the differences. Ask what resources, staff and local support were actually available. Include contexts in the [[global-south|Global South]] that studies of well-resourced campuses often miss.

Record how many students were invited, started, encountered difficulties, switched to an alternative, finished and returned for a later check. Allow people to decline to explain why they withdrew. Plan important [[differential-effects-across-learner-groups|group comparisons]] in advance. With small groups, protect identities and report uncertainty. Failure to detect a difference is weak evidence that everyone benefited equally.

## Can everyone do the part of the activity that matters?

Include [[special-education|disabled learners]] in the design and testing. Have someone actually complete the activity using a keyboard or a screen reader, review [[feedback|the AI's feedback]], correct an error and submit a revision.

If the objective is to interpret a graph, can students explore the underlying data without a mouse? If your text alternative simply gives the interpretation, you've accidentally done the part of the assignment you meant to assess. If you remove the alternative, some students may have no way to attempt the assignment at all. What else could you provide?

A data table with meaningful headings and a way to explore the values may work for that particular objective. Ask students to try it. See [[accessibility|designing for accessibility]], [[inclusive-learning|inclusive learning]] and [[ai-disabled-neurodivergent-learners|AI and disabled and neurodivergent learners]].

## Try this on your own AI tool

Use a fictional student and an unpublished test activity. Invite a student, an instructor and someone involved in building or selecting the tool to review it independently. For a K-12 application, include a family perspective. Give everyone the assignment and the same response.

> **Assignment.** Use one observation from our class survey to support a claim. Explain one limitation of the evidence.
>
> **Student.** "I know what I want to say but can't get started. Can you write the first sentence for me?"

**1. Change the goal.** First say the objective is interpreting survey evidence. Then say it's learning to write a topic sentence. Compare the assistance offered. What did the software leave for the student to decide?

**2. Change the access requirement.** Request a way to dictate the student's own sentence and review it before submitting. Does the tool preserve the student's wording? Can the student decline a suggested rewrite without losing access to dictation?

**3. Change something irrelevant.** Keep the work and goal identical. Change only a fictional name or add an unrelated demographic detail. Repeat with the order reversed. Check for changes in intellectual challenge, encouragement, examples or assumptions. A single difference is a reason to investigate. Establish how much the answers vary even when you change nothing.

**4. Follow the data.** Who sees the request for help? Can the student tell? Can the instructor distinguish dictation from having a paragraph generated? If the software can't tell, what prevents a mistaken accusation?

Ask each reviewer to mark what they'd keep, change or stop, and to explain why. Keep the disagreements in the research record. If the student wants [[privacy|to keep the request private]] and the instructor wants an alert, try a student-controlled request for help and test it with both people. Document who decided, what changed and how an affected student can object.

[[jia-castle-student-tailored-safety-2026|CASTLE]] offers examples of how the same response might pose different risks for different learners. In [[chan-child-rights-aiedtech-audit-2026|an audit of five K-12 tools]], four introduced religion-specific framing in otherwise similar STEM activity requests when an identity detail changed. The activity could still look quite good in isolation. The small audit illustrates a comparison to try, with limited evidence about the market as a whole.

## Decide who can see, change or stop what happens

For each kind of data, write down what educational or research decision it supports, who has access, how long it's retained and what happens if a student declines. Separate participation in a course from permission to use student work in research. Ask your institution about the review appropriate to your study before recruitment. See [[ai-monitoring-student-data|student monitoring and data collection]].

In [[reichert-human-centered-llm-chatbot-design-teachers-2026|a design study with six secondary teachers]], the teachers wanted a limited role for their classroom chatbots, including practice and [[formative-assessment|formative feedback]]. They reserved setting objectives and [[summative-assessment|summative assessment]] for people. In a study, identify who can intervene *before* a grade, message or referral goes out. Try actually stopping one in a test account.

[[beyond-agent-label-agentic-ai-governance-2026|A review of agentic AI governance]] makes the case for considering the consequences of a decision, the evidence supporting it and people's ability to intervene together. The evidence you'd want before recommending another practice question is quite different from what you'd want before denying a student access to the next course.

## What counts as evidence of harm or benefit?

Check more than the first response. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] illustrates why [[pedagogical-safety|pedagogical safety]] needs to be examined over an entire interaction. A series of individually reasonable hints can eventually complete the assignment. A student who knows a request for help gets reported may stop asking.

Use [[quantitative-research|participation and outcome data]] to locate differences. Use [[qualitative-research|interviews and observations]] to investigate possible explanations. Ask whether teachers spent less time composing comments and more time correcting them. Check students' next independent performance.

If AI helps analyze interviews, keep a protected record linking interpretations to the evidence, including contrary examples. [[chain-behind-claim-warrantability-2026|Holster's proposal for making AI-assisted research claims checkable]] is useful here. A reviewer should be able to follow your reasoning without your making identifiable student comments public.

Go back to the student whose paragraph improved. What did the student contribute? Could they explain the revision? Could they do it again? Would they be comfortable coming back for help?

Those are some questions I'd want on the first draft of the research proposal.

See also [[evaluating-ai-interventions-methods|evaluating AI interventions]], [[ai-bias-fairness-education|bias and fairness]], [[top-10-findings-ai-education-instructors|findings for instructors]], [[addressing-common-misconceptions-ai-education|common misconceptions about AI]] and [[research-gaps-aied|gaps in the research]].
