---
title: "Customized GenAI Chatbots and Students' Ability to Write for a Specific Audience"
source_url: "https://doi.org/10.1016/j.compcom.2026.103044)."
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
sources: ['raw/papers/genai-chatbots-audience-awareness-writing-2027.md']
confidence: medium
evidence_context: educational
research_method: [experiment, quasi-experiment]
discipline: [writing education]
audience: [instructors, instructional designers, faculty developers]
technology: [generative-ai, llm, pedagogical-agent]
pedagogy: [scaffolding, self-efficacy, transfer-of-learning, retrieval-spacing-interleaving, worked-examples]
assessment: [rubrics, feedback, learning-gains, self-report-measures]
methods: [quantitative-research]
foundations: [interpreting-and-applying-aied-research]
connected_concepts: [generative-ai, scaffolding, self-efficacy, transfer-of-learning, retrieval-spacing-interleaving, feedback]
connected_articles: [ai-writing-support-stage-ownership-2026, genai-writing-performance-meta-analysis-2026, ai-feedback-critical-thinking-writing-2026]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Pottmeyer et al. (2027) ran the same short sequence of audience-awareness exercises before a graded [[writing-education|writing assignment]] in eight [[higher-ed|university]] courses, varying only whether students did the exercises with a customized [[conversational-ai|chatbot]] or with websites, a checklist and a [[rubrics|rubric]]. Both groups wrote better than classmates who got no extra practice, and the two groups did not differ from each other. The [[learning-gains|gain]] came almost entirely from how students used evidence. Students in all conditions felt [[self-efficacy|more confident]] about writing for an audience, and the largest confidence gain came from the non-AI version. The exercises were the active ingredient; the model was a delivery mechanism, and an expensive one to build. The authors do not call the [[conversational-ai|chatbot]] inert: it made a sequence possible that an [[teacher-role|instructor]] could not easily stage three times, and it matched the non-AI version at a cost a course would have to weigh. The comparison arm was an earlier semester rather than a simultaneous control, and the site was a selective university whose courses already taught the skill.

## Key Findings

1. **Practice improved the writing; the kind of practice did not.** Students who did either version of the three exercises scored higher on audience awareness than classmates who did none, and the two versions tied.
2. **The gain showed up in one place only.** Of the four things the rubric scored, only use of evidence separated the groups; vocabulary, tone and level of expertise did not move.
3. **Control students were far from ceiling.** Even with motivated students and explicit instruction in most courses, the comparison group averaged in the sixties on the rubric.
4. **Confidence rose in every group.** In the courses that [[self-report-measures|surveyed students]] before and after, all three groups felt more able to write for a particular audience by the end.
5. **The non-AI version produced the largest confidence gain.** The only difference in how confidence grew favored the group that researched audiences on websites and checked itself against a rubric.
6. **The design, not the model, is the expensive part.** Building and testing the three custom [[pedagogical-agent|agents]] took a subject-matter expert, a learning engineer and two educational developers.
7. **Off-the-shelf tools would not reproduce this.** The authors warn that students [[prompt-engineering|prompting]] a general chatbot on their own should not expect the same result.

## How the study was built

Eight courses at a selective research university in the Midwest were chosen from 28 applications, across five disciplines and both [[undergraduate-education|undergraduate]] and [[graduate-education|graduate]] levels. Each already had an individual assignment written to an audience outside the instructor — a recommendation report to a company's executives, an op-ed, an email to employees during a crisis — and each instructor had taught the course before. Across two semesters, 592 students took part.

Within each course, students were randomly assigned to one of two intervention arms, with a historical control from the same instructor's earlier semester. The genAI+ arm completed three asynchronous modules built on customized ChatGPT agents that were given the assignment and the research rubric. The genAI− arm did the same three activities, with the same skills and time on task, but researched audiences on instructor-provided websites and checked their own work against a checklist. The sequence moved from comparing versions of a text written for different audiences, to building an audience profile, to rewriting for a new audience and getting feedback on the rewrite. Activities were released one per day, and the assignment that followed was the [[transfer-of-learning|transfer task]], written without AI.

## What the two versions produced

Both intervention arms beat the control; neither beat the other. Control students averaged in the high sixties on the rubric and both intervention groups sat around 71, a move the authors describe as roughly half a letter grade from about ninety minutes of asynchronous work. Nearly all of the movement came from one of four components: use of evidence. Vocabulary, tone and level of expertise showed no condition effect. A covariate for whether the course already taught audience awareness dropped out, because students in courses that taught it scored higher overall but the intervention worked the same way in both kinds of course.

The survey result ran the other way. In the three courses that collected surveys in the control semester, students in every condition felt more confident by the end, and the biggest increase was in the non-AI group. The authors offer two readings without choosing: performance may be the more sensitive measure when a course already teaches the skill heavily, and a larger sample might expose a mechanism this subset cannot. What the survey measured was confidence, not demonstrated skill, and the two diverged here.

## Why the AI added nothing, and when that is not the point

The affordances the study used — role play across audiences, rapid generation of [[worked-examples|worked examples]], instant [[feedback|feedback]] — are the usual reasons to bring a chatbot into a writing course. None beat a checklist and a set of websites. What did work was [[retrieval-spacing-interleaving|spacing]] three short exercises before the draft, aligning each to a rubric component, and requiring a [[reflection|reflection]] written without AI.

The authors are careful about what this means. It does not mean chatbots are inert: the agent arm matched the other and made possible a sequence an instructor could not easily stage three times. It does mean the design, not the model, does the work, and an off-the-shelf tool bolted onto a weak activity will not rescue it. The [[conversational-ai|chatbot]] here is a delivery mechanism for a designed sequence, and the sequence is the costly part. A course that wants audience practice for the first time can start with the non-AI version, which matched the agent at a fraction of the cost.

## What this means for practice

- **Instructors.** Put audience practice before the draft, not after. The modules ran one to three weeks ahead and the gain appeared on the assignment that followed.
- **Instructional designers.** Build each activity against a named rubric component and end with feedback on the student's own rewrite. The only component that moved was the one the activities kept returning to.
- **Faculty developers.** Treat the non-AI version as a legitimate first implementation. Websites, a checklist and a reflection matched a customized agent.
- **Course teams in low-support disciplines.** Start here if the course asks for audience-tailored writing but teaches nothing about audience. Students with existing instruction started higher; students without it have further to climb.
- **Program leaders.** Do not fund the chatbot before the sequence. The evidence says the short, spaced, rubric-aligned practice is what changed the writing, and it can be delivered without AI.

## Limitations

- Audience awareness was measured as four components; other writing outcomes may behave differently.
- The site was a highly selective university where familiarity with AI is high and many courses already taught the skill. Eligibility required an individual assignment, which excluded several STEM courses that taught no audience awareness at all.
- The comparison arm was a prior semester taught by the same instructor, not a concurrently randomized group.
- Only three courses collected control-semester surveys, and all were high-support courses.
- The agents were purpose-built on ChatGPT 4o with the assignment and rubric in their knowledge base; results are tied to that configuration and to the testing effort behind it.

## Citation

Pottmeyer, L. O., Ellington, H. E., Feng, Q., & Hershock, C. (2027). [*Impacts of customized GenAI chatbots on students' abilities to write for a specific audience*](https://doi.org/10.1016/j.compcom.2026.103044). Computers and Composition, 83, 103044.
