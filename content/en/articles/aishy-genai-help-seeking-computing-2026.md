
---
title: "When Do Students Turn to GenAI? Help-Seeking, Independent Effort, and Learning Practices in Computing Education"
created: "2026-12-15T09:33:29-05:00"
updated: "2026-12-15T10:35:30-05:00"
type: article
published: "2026-12-13"
authors: ["Aishy, S. H.", "Ullah, S.", "Anwar, A.", "Noor, J."]
venue: "arXiv preprint (cs.HC)"
source_url: "https://arxiv.org/abs/2612.20604"
sources: ['raw/papers/aishy-genai-help-seeking-computing-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
audience: [instructors, researchers, administrators]
level: [higher ed, undergraduate]
discipline: [cs education]
technology: [generative-ai, llm]
pedagogy: [help-seeking, student-ai-interaction, self-regulated-learning]
assessment: [assessment, academic-integrity]
methods: [mixed-methods-research, qualitative-research, quantitative-research]
foundations: [cognitive-offloading, critical-thinking, ai-literacy]
ethics: [global-south]
institutions: [educational-policy-ai]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Aishy et al. (2026) surveyed 80 undergraduate computing students across 11 Bangladeshi universities and interviewed 10 of them to examine [[help-seeking|help-seeking]] timing in [[generative-ai|generative AI]] use: when, not how often, students turn to AI. Nearly three-fifths used AI on most study days, and one in five opened an AI tool before trying a new assignment themselves. Those AI-first starters reported less confidence working without AI, greater perceived loss of programming skill, and more copying of generated answers with minimal changes than classmates who attempted the task or checked notes first. Weekly usage frequency showed no such relationship. Students who persisted longer before asking for help reported the opposite pattern. Interviews suggested that use shifts with workload: conceptual help during calm weeks gives way to quick answers when deadlines cluster, while unclear course rules and output-focused [[assessment|assessment]] reward polished submissions over honest struggle. Students rejected bans and instead favored guided exploration labs, AI-free practice, and process-oriented grading. The authors propose a low-cost framework pairing learning and assessment contexts with scaffolded or restricted AI access, but do not test it. The study is exploratory [[cognitive-offloading|cognitive offloading]] research: it reports self-reported associations, not causes.

## Key Findings

1. **Timing matters more than frequency.** Students who used [[generative-ai|generative AI]] several days a week were no less confident or more dependent than occasional users; what separated them was whether they opened AI before trying a problem themselves.
2. **AI-first starters reported weaker independent work.** Students who opened an AI tool first on a new assignment reported less confidence without AI, more perceived skill loss, and more minimal-change copying than those who attempted the task or reviewed notes first.
3. **Longer independent effort tracks with better habits.** Students who worked on their own longer before seeking help reported higher confidence without AI, less perceived skill weakening, and less copying, with no similar link for general dependency.
4. **Use shifts under deadline pressure.** Interviews described conceptual help during calm weeks turning into requests for ready answers when quizzes, labs, and assignments clustered; students framed this as pragmatic survival rather than deliberate dishonesty.
5. **Verification claims do not match behavior.** Most students said they test and cross-check AI outputs, yet reported checking showed no link to copying, and interviewees admitted skipping checks when code looked plausible under time pressure.
6. **Students want structure, not bans.** Only a quarter said their courses gave clear AI rules; about two-thirds backed guided exploration labs, AI-free practice, and process-oriented grading over final-output evaluation.
7. **Policy ambiguity blurs integrity lines.** Over a third said they were unsure whether their own AI use was acceptable, nearly three in five had seen peers cross a line, and two in five admitted using AI in ways that might violate course rules.

## What the study did

The authors combined an online survey of 80 undergraduate computer science and software engineering students from 11 public and private universities in Bangladesh with follow-up semi-structured interviews with 10 students. Most respondents were in their second to fourth year; 76.2% attended private universities, and 72.5% had completed a data structures and algorithms course. Interviews were conducted in Bangla, translated into English by the authors, and analyzed inductively alongside 51 open-ended survey responses.

The survey asked how students start a new programming assignment, how long they work before [[help-seeking|seeking external help]], which tools and activities they use, how they perceive their skills and confidence, and which course designs they support. The authors report descriptive statistics and exploratory non-parametric tests: 17 Spearman rank correlations and six Mann–Whitney comparisons between students whose first step was an AI tool and those who did something else first, with false-discovery-rate correction across 23 tests. Because the design is cross-sectional and self-reported, the comparisons describe associations rather than effects. The authors also propose a two-by-two framework for course design, but they did not test it.

## When students turn to AI matters more than how often

GenAI is routine study infrastructure for this sample. During a typical semester week, 58.8% used it at least three days a week. They used it most for understanding concepts, code explanations, and debugging their own code, and much less for generating full assignment solutions. Asked how they start a new programming assignment, 30.0% tried independently first, 23.8% searched documentation or tutorials, 22.5% reviewed lecture notes, and 20.0% opened a GenAI tool immediately. Only 3.8% approached peers or teaching assistants first. Just over half worked independently for 10–60 minutes before seeking help, 16.3% persisted beyond an hour, and 25.0% sought help within 10 minutes.

The key comparison is between AI-first starters (n = 16) and students who tried something else first (n = 64). AI-first starters reported lower confidence working without AI (2.44 versus 3.36; r = 0.312, q = 0.015), stronger perceived skill weakening (3.75 versus 3.06; r = 0.296, q = 0.020), and more minimal-change copying (3.56 versus 2.69; r = 0.293, q = 0.020). Weekly frequency, by contrast, was not significantly associated with confidence without AI (ρ = −0.031, q = 0.786) or perceived skill weakening (ρ = 0.130, q = 0.304). The AI-first and other students did not differ significantly on general assignment dependency, reduced thinking, or procrastination. Longer persistence before seeking help was associated with higher confidence (ρ = 0.276, q = 0.026), lower perceived skill loss (ρ = −0.272, q = 0.027), and less copying (ρ = −0.290, q = 0.020). Sensitivity checks excluding one suspected duplicate and two straightlining cases left the group differences intact.

Students themselves reported the cost: 66.3% agreed that GenAI saves time at the expense of independent problem-solving, 57.5% felt their debugging skills had weakened, and 47.5% reported less patience with difficult problems. A verification gap also appeared. In the survey, 68.8% said they carefully test or review generated code and 75.0% said they cross-check important outputs, yet self-reported review showed virtually no correlation with minimal-change copying (ρ = −0.058, q = 0.669). In interviews, students described checking output when it looked suspicious but skipping verification when it appeared plausible and deadlines were tight.

## Pressure, policy, and the social cost

Interview accounts suggest that GenAI use is not a fixed trait but a response to workload. During calmer weeks, students used AI mainly for explanations and concept clarification; when quizzes, assignments, and lab finals clustered, they asked for ready answers and copied them into their scripts. One participant said that during such weeks they asked for the answer and "don't even try to understand, just write it down." Survey responses reflected this conditionality: 30.0% reported frequently copying AI output with minimal changes, 30.0% acknowledged submitting AI-generated work without fully understanding it, 40.0% said GenAI made them more likely to postpone assignments, and 57.5% reported more distraction during study sessions. Interviewees also described a psychological buffer that lowered the urgency to start early. The shift is better read as a problem of [[self-regulated-learning|self-regulated learning]] under clustered deadlines than as a fixed student type.

The social ecology changed as well. Only 3.8% turned first to peers or teaching assistants, compared with one in five who turned directly to AI, while 78.8% valued being able to keep working without waiting on others. One interviewee described declining student–teacher, senior–junior, and peer interaction, reduced group study, and lower attention in class on the assumption that AI could reconstruct a missed lecture later. Course conditions appear to reward shortcuts. Only 25.0% of respondents agreed that their courses provide clear rules on acceptable GenAI use, while 41.3% disagreed and 53.8% asked for concrete examples of acceptable and unacceptable use. In this guidance vacuum, 36.3% were unsure whether their own use was acceptable, 58.8% had observed peers crossing [[academic-integrity|academic integrity]] boundaries, and 42.5% acknowledged using GenAI at least once in ways that might violate course rules.

Students did not ask for prohibition. About two-thirds supported guided AI exploration labs (68.8%), [[assessment|assessments]] emphasizing reasoning and process over final output (67.5%), AI-free lab sessions (66.3%), grading intermediate drafts and test cases (66.3%), and brief descriptions of how GenAI was used (66.3%). Interviews reinforced why grading design matters: one student described earning the lowest grade for an independently built, almost-complete project while classmates who let AI produce a polished submission received full marks, and said they would do the same in future semesters to protect their grade. Others proposed staged submissions and oral defenses that ask students to explain their decisions.

## A framework the authors propose, not yet tested

Drawing on these findings, the authors propose a low-cost conceptual framework organized along two axes: context (learning versus assessment) and AI availability (scaffolded versus restricted). In learning contexts, scaffolded GenAI calls for an initial attempt and hints rather than instant full solutions, while periodic restricted sessions preserve unassisted debugging, tracing, and peer problem solving. In assessment contexts, scaffolded evaluation grades intermediate drafts, test cases, and brief verification logs, while restricted formats such as oral code defenses and proctored coding exams verify independent mastery. The framework's logic is pedagogical rather than technical, so it does not require bespoke software or paid APIs. The authors present it as a design proposal for future classroom evaluation; no trial of the framework is reported.

## What this means for practice

- **Instructors.** Set a first-step expectation for assignments: students should attempt the problem or consult notes before opening AI, and should summarize what they tried and what the AI supplied. Explain that the expectation targets the order of effort, not the number of AI sessions.
- **Assessment designers.** Grade the process, not only the final artifact. Intermediate drafts, test cases, brief verification logs, and short oral code defenses make unexamined copying less rewarding and produce evidence of understanding.
- **Faculty developers.** Help teaching teams build the two course formats students asked for: guided AI exploration labs that compare alternative solutions, and periodic AI-free practice that keeps debugging and recall intact.
- **Administrators.** Replace vague course rules with short, example-rich guidance on acceptable and unacceptable use. A quarter of students seeing clear rules is a policy gap that students experience as uncertainty about their own conduct.
- **Researchers.** Test the proposed framework in multi-term classroom studies with usage logs, objective coding assessments, and instructor perspectives, since the present evidence is cross-sectional and self-reported.

## Limitations

- The study relies on self-reported survey and interview data collected at one point in time, without course grades or objective coding and reasoning tests, so reported skill changes may reflect memory or reporting bias.
- The sample is a convenience and snowball sample: 80 survey respondents and 10 interviewees, mostly from private universities (76.2% of the survey) and second- to fourth-year cohorts (only 3.8% first-year). Findings may not generalize to public institutions or beginners, and the survey lacks gender and socioeconomic data for subgroup comparison.
- The statistical tests are exploratory and cross-sectional, so the group differences and correlations are associations, not causes. Imputing a small share of missing answers (<3%) with item averages may slightly narrow variation.
- The survey instrument was author-developed and pilot-tested with five students; the paper reports no formal reliability or validity evidence for its scales.
- The study captures student views only, not instructor constraints, grading realities, or outcomes after graduation, and the two-by-two framework has not been evaluated in a classroom trial.

## Citation

Aishy, S. H., Ullah, S., Anwar, A., & Noor, J. (2026). [*When Do Students Turn to GenAI? Help-Seeking, Independent Effort, and Learning Practices in Computing Education*](https://arxiv.org/abs/2612.20604). arXiv preprint (cs.HC).
