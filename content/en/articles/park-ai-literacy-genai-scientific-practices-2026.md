---
title: "Students’ AI literacy and student–GenAI interaction patterns during GenAI-integrated scientific practices"
created: "2026-12-17T05:53:13-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Joonhyeong Park", "Guangji Yuan", "Farhan Ali", "Samuel Tan", "Zhenyi Huang"]
venue: "International Journal of STEM Education"
published: "2026"
doi: "10.1186/s40594-026-00661-8"
evidence_context: educational
foundations: [ai-literacy, critical-thinking, human-ai-collaboration]
pedagogy: [inquiry-based-learning, collaborative-learning, student-ai-interaction, scaffolding]
technology: [generative-ai, conversational-ai, learning-analytics]
assessment: [learning-gains, self-report-measures]
methods: [network-analysis, mixed-methods-research]
discipline: [science education]
level: [secondary]
audience: [instructors, curriculum designers, researchers]
page_kind: [evaluation]
research_method: [case study]
sources: ["raw/papers/park-ai-literacy-genai-scientific-practices-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Park et al. (2026) investigated how secondary students’ [[ai-literacy|AI literacy]] changes across three GenAI-integrated science lessons and how their group-level [[student-ai-interaction|student–GenAI interaction]] patterns relate to those changes. Three teachers and 65 students in Singapore completed a foundational AI literacy lesson followed by two inquiry lessons built around a customized [[generative-ai|GenAI]] chatbot. Perceived AI literacy rose overall, driven by its cognitive and behavioral dimensions, while affective and ethical scores did not change significantly. Students used the chatbot mostly for epistemic work—co-developing scientific models and evaluating its feedback—rather than for retrieving facts, and their interaction networks differed across inquiry designs and classrooms. Yet group-level gains in perceived AI literacy were not reliably associated with the complete configuration of interaction patterns. The authors conclude that self-reported AI literacy and enacted interaction are distinct but potentially related aspects of GenAI-integrated science learning, and propose a conceptual–epistemic–social cognition–metacognition (CES–CM) framework for examining how scientific work and regulation are distributed among students, peers, and GenAI.

## Key Findings

1. **Perceived AI literacy rose overall.** Gains concentrated in cognitive and behavioral dimensions; affective and ethical scores did not shift significantly.
2. **Epistemic work dominated GenAI use.** Epistemic metacognition accounted for 39.92% of coded prompts, with epistemic cognition second; modeling and evaluating feedback were the most common prompt functions.
3. **Interaction differed by inquiry design and class.** Group-level network profiles varied between investigative and model-based inquiry and across the three classrooms.
4. **Literacy gains did not predict network profiles.** Group-mean residualized gains were not reliably associated with the complete 91-edge profile.
5. **Students corrected and filtered outputs.** Two episodes showed them catching a data error, requesting a best-fit line, rejecting some feedback, and justifying what they incorporated.

## Designing GenAI-integrated scientific practices

The intervention ran in three Singapore secondary [[science-education|science]] classrooms with three teachers and 65 Grade 8 and 9 students; none were trained AI educators. Each class received three one-hour lessons. Lesson 1 built foundational AI literacy: GenAI’s capabilities and limitations, probabilistic outputs, a verification activity on the most stable bottle, prompt engineering, and ethical use. Lessons 2 and 3 embedded GenAI in structured [[inquiry-based-learning|inquiry-based learning]]: Classes A and B investigated Snell’s law and total internal reflection; Class C studied diffusion and phase changes. Groups of two or three shared one account. The “IBL partner” chatbot, built on GPT-4o with retrieval over syllabus materials, gave concise hints one step at a time and prompted students to think before answering; students had to evaluate outputs critically.

## What students did with the chatbot

Coded student prompts (673 from 1,346 turns across 29 groups) yielded 724 assignments under the CES–CM framework. Epistemic metacognition accounted for 39.92%, led by evaluating feedback, and epistemic cognition for 36.33%, led by co-developing models; conceptual and social metacognition were far rarer. Students rarely treated the chatbot as an answer service; they asked it to build explanations, interpret data, and judge suggestions, at the meta level to [[metacognition|monitor and evaluate]].

On a 32-item pre–post survey, overall perceived AI literacy rose from 3.51 to 3.71; cognitive and behavioral scores increased, affective scores did not reach significance, and ethical scores stayed high at 4.06. Analysis used 14 codes and 91 possible connections. Group-mean residualized literacy gain accounted for 3.89% of variation in the class-adjusted complete profile—not a statistically reliable association. Profiles differed by inquiry design and classroom, suggesting context sensitivity, though topic, teacher, and class were partly confounded.

## Distributed regulation in two episodes

In one episode, a Class B pair investigating Snell’s law used GenAI to calculate values and plot a graph. A student noticed an angle of refraction entered as 3° instead of 13°; the pair had it corrected, rechecked the result, then requested a best-fit line and questioned whether the line should pass through the origin. In another, a Class B pair asked for feedback on a model of total internal reflection, judged two later suggestions unhelpful, and used the critical angle to explain why light stays in the fiber. Both cases show distributed regulation: students delegated calculation, graphing, or critique while retaining responsibility for checking and deciding what to use, which the authors distinguish from risky offloading.

## What this means for practice

- **Instructors.** Treat the chatbot as an inquiry participant, not an answer key. Require students to check outputs against their own data and record which feedback they accepted, rejected, or revised.
- **Curriculum designers.** Pair foundational AI literacy with subject-specific inquiry tasks, and build explicit verification, justification, and model-revision checkpoints into lessons.
- **Researchers.** Measure enacted interaction alongside self-report using CES–CM type frameworks, separate inquiry design, teacher, and topic in study designs, and develop performance-based assessments.
- **School leaders.** Support non-specialist teachers with a curated retrieval corpus and reviewed chatbot setup, and plan sustained, reflective integration rather than expecting quick shifts in confidence or ethics.

## Limitations

- Single-group pre–post design: all students received the same three lessons, with no comparison group or random assignment. Gains are changes during the study, not causal effects; pre–post testing cannot separate lesson types or show persistence.
- Literacy was measured with a 32-item self-report questionnaire (Ng et al., 2024), not a performance-based or science-specific assessment; results describe perceived, not demonstrated, literacy, and affective and ethical findings may reflect the short sequence.
- In three intact Singapore classrooms, teacher, topic, and inquiry design were partly confounded; too few classes to model classroom-level dependence, and the curriculum and GPT-4o chatbot limit generalization.
- The 29-group, 91-edge analysis had limited precision; the null result means no reliable association was detected, not no relationship. Chat logs excluded peer talk and teacher guidance; episodes illustrate rather than estimate prevalence, and chatbot adherence was not systematically assessed.

## Scope and open questions

The study does not settle whether perceived AI literacy aligns with demonstrated, science-specific AI literacy; the authors call for performance-based assessments. Nor does it show whether scaffolds, group arrangements, or inquiry designs produce the observed patterns, or whether regulation prompts, ethical reflection, and longer integration transfer to other AI systems and sustain epistemic [[agency|agency]].

## Citation

Park, J., Yuan, G., Ali, F., Tan, S., & Huang, Z. (2026). [*Students’ AI literacy and student–GenAI interaction patterns during GenAI-integrated scientific practices*](https://doi.org/10.1186/s40594-026-00661-8). *International Journal of STEM Education, 13*, 79.
