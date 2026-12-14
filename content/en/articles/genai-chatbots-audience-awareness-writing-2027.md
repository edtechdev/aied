---
title: "Customized GenAI Chatbots and Students' Ability to Write for a Specific Audience"
source_url: "https://doi.org/10.1016/j.compcom.2026.103044)."
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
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

---
> **Synthesis:** Pottmeyer and colleagues (2027) placed three short, [[scaffolding|scaffolded]] audience-awareness exercises before a graded writing assignment. They raised the quality of students' audience tailoring whether a customized [[generative-ai|generative AI]] chatbot delivered them or an equivalent non-AI version did — the technology matched good practice but added nothing to it.

## Key Findings

1. **Practice moved the writing; the platform did not.** Students who completed either version of the three-activity intervention outscored control classmates on an audience-awareness rubric, and the two intervention groups did not differ.
2. **The gain concentrated in how students handled evidence.** Only one of the four rubric components separated the conditions: use of evidence. Vocabulary, tone, and level of expertise did not move.
3. **Control students were nowhere near ceiling.** Even with motivated students and explicit instruction in six of the eight courses, the control mean sat in the sixties.
4. **Self-efficacy rose in every condition.** In the three courses that ran pre- and post-surveys, students felt more confident writing for a particular audience afterward, regardless of condition.
5. **The largest confidence jump came from the non-AI practice.** The one condition-by-time interaction in the survey was driven by the genAI- group, not the chatbot group.
6. **This is a design claim rather than a tool claim.** The authors credit targeted, rubric-aligned, spaced practice with feedback, and warn that off-the-shelf tools would not reproduce it.

## How the study was built

The study ran in eight courses at a highly selective, research-intensive university in the midwestern United States, selected from twenty-eight applicants. Five disciplines appear, undergraduate through graduate, and every course already required an individual assignment written to a named audience outside the instructor — a recommendation report to a company's C-suite executives, an op-ed, an email to employees during a crisis. Across two academic semesters, 592 students took part.

Each course fielded three conditions, with students randomly assigned within a course to one of the two intervention arms. The genAI+ arm completed three asynchronous modules built on customized ChatGPT 4o agents; the genAI- arm completed an isomorphic version with the same skills, active learning, and time on task, but researched audiences on instructor-provided websites and self-evaluated against a checklist. The third arm was a historical control: the same course, instructor, and assignment from a prior semester no more than eighteen months earlier, with drafts, feedback, timing, and assignment weight held constant.

The activities moved from dependence toward autonomy. The first, 45-60 min, had students compare versions of a text written for different audiences, with genAI+ students prompting an agent to rewrite a sample for five audiences. The second, 30-45 min, had them build an audience profile of background, values, needs, and preferred tone. The third, 30-45 min, had them rewrite a standard text for a new audience, then either receive agent [[feedback]] built on the research rubric or run a guided self-evaluation. All reflections were written without AI. Canvas released one activity per 24-hour period, an application of [[retrieval-spacing-interleaving|spaced practice]], and completion earned participation points worth 1-5% of final course grades.

Scoring used a four-component rubric — vocabulary, tone, level of expertise, use of evidence — on six levels from absent to achieved all the time, converted to percentages. Instructors rescored de-identified work from all conditions after grades were submitted, with prior academic performance as a covariate. The assignment itself served as the [[transfer-of-learning|transfer task]], one to three weeks after the modules, written without AI.

## What the three conditions produced

Both intervention arms beat the control, and neither beat the other. Control students averaged 67% on the rubric; both intervention groups sat around 71%, a 4% increase the authors describe as roughly half a letter grade from a 90-minute asynchronous intervention. Nearly all of that movement came from one component: on use of evidence, control students scored significantly lower than both intervention arms, while vocabulary, tone, and level of expertise showed no condition effect. The no-AI arm scored higher on three of the four components — vocabulary, tone, and use of evidence — and the chatbot arm on level of expertise.

A covariate for existing instruction dropped out. Students in courses that already taught audience awareness outperformed students in courses that only named an audience in the prompt, but it did not interact with condition, so the authors removed it. Background instruction raised everyone's floor without changing what the intervention did.

## The self-efficacy subset

Three instructors ran the pre- and post-survey in their control semester as well, giving a subset for a two-way mixed analysis with prior performance as a covariate. Students in all three conditions reported significantly higher [[self-efficacy]] for writing to an audience at post than at pre. The condition-by-time interaction was significant, and the genAI- group's improvement was larger than either of the others.

That inverts the performance pattern. The authors offer two readings without settling on one: performance may be the more sensitive measure when a course already teaches the skill heavily, and all three self-efficacy courses were high-support, so even control students were getting instruction. A larger sample might expose a mechanism this subset cannot.

The survey was a composite of two six-item sets on confidence in adapting arguments to an audience: belief, not demonstrated skill, and the two diverged here.

## What it means when the AI adds nothing

The affordances the intervention used — role play across audiences, rapid generation of many worked examples, instant and varied feedback — are the usual reason to bring a chatbot into a writing course. None beat a checklist and a set of websites. What did was spacing three short exercises before the draft, aligning each to a rubric component, and requiring a reflection written without AI.

The authors are careful about what this means. It does not mean chatbots are inert: the genAI+ arm did as well as the genAI- arm, and the technology creates practice that would otherwise not exist in a course where an instructor cannot stage audience analysis three times. It does mean the pedagogical design, not the model, is doing the work, and a chatbot bolted onto a weak activity will not rescue it.

An implementation warning applies. Building and testing the agents took significant effort — a subject matter expert, a learning engineer, and two educational developers defined the skills, wrote the rubric, and quality-assured outputs — and students using off-the-shelf tools with their own prompts should not expect these results. The [[generative-ai|chatbot]] is a delivery mechanism for a designed sequence, and the sequence is the expensive part.

## What this means for practice

- **Instructors.** Put audience practice before the draft, not after it. The modules ran one to three weeks out, and the gain showed up on the assignment that followed.
- **Instructional designers.** Build each activity against a named rubric component and end with feedback on the student's own rewrite. The only component that moved was the one the activities kept returning to.
- **Faculty developers.** Treat the non-AI version as a legitimate first implementation. Websites, a checklist, and a written reflection matched a customized agent at a fraction of the cost.
- **Course teams in low-support disciplines.** Start here if the course asks for audience-tailored writing but teaches nothing about audience. Students with existing instruction started higher; students without it have further to climb.

## Limitations

- **One skill, four components.** Audience awareness was operationalized as vocabulary, tone, level of expertise, and use of evidence; other outcomes may behave differently.
- **Elite, writing-rich sample.** The site was a highly selective research university where student familiarity with genAI is high, many courses already taught the skill, and eligibility required an individual rather than a group assignment — which excluded several STEM courses that taught no audience awareness at all, the setting where the intervention might matter most.
- **Historical control.** The comparison arm was a prior semester taught by the same instructor, not a concurrently randomized group, so term and cohort differences are controlled by design choices rather than randomization.
- **Small self-efficacy subset.** Only three courses collected control-semester surveys, and all were high-support courses, so the survey findings describe a narrow slice.
- **Tool and version dependence.** The agents were purpose-built on ChatGPT 4o with the assignment and rubric in their knowledge base; results are tied to that configuration and to the testing effort.

## Citation

Pottmeyer, L. O., Ellington, H. E., Feng, Q., & Hershock, C. (2027). [*Impacts of customized GenAI chatbots on students' abilities to write for a specific audience*](https://doi.org/10.1016/j.compcom.2026.103044). Computers and Composition, 83, 103044.
