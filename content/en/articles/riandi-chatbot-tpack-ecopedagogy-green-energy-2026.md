---
title: "An AI-supported chatbot model integrating adaptive TPACK and ecopedagogical reflection in green energy science education"
created: "2026-11-28T15:04:32-05:00"
updated: "2026-11-28T18:00:00-05:00"
type: article
page_kind: [design case]
research_method: [design and evaluation study]
evidence_context: educational
level: [middle school, k 12]
audience: [instructors, instructional designers, faculty developers, researchers]
discipline: [science education]
sources: ['raw/papers/riandi-chatbot-tpack-ecopedagogy-green-energy-2026.md']
source_url: "https://doi.org/10.1007/s44217-026-02451-4"
doi: "10.1007/s44217-026-02451-4"
published: "2026"
source_depth: full text
confidence: medium
verified: [citation, numbers, links]
foundations: [teacher-ai-competency, ai-literacy]
pedagogy: [tpack, reflection, scaffolding]
technology: [conversational-ai, adaptive-learning]
assessment: [formative-assessment, educational-measurement, item-response-theory, learning-gains]
methods: [design-based-research, mixed-methods-research, usability-research]
ethics: [sustainability]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-28"
    agent: hermes-agent
---

> **Synthesis:** Riandi and colleagues (2026) built and evaluated an AI chatbot inside a blended professional-learning course for Indonesian [[secondary-education|junior high]] science teachers, designed to hold together three things such [[educational-development|professional development]] usually separates: AI-supported pedagogy, adaptive [[tpack|TPACK]], and ecopedagogical reflection about green energy. The design is deliberately bounded: the chatbot clarifies concepts, prompts [[reflection|reflection]], and supports [[learning-design|instructional design]] inside a structured module, while teachers keep authority over accuracy, appropriateness, and [[ethics]]. In a limited implementation with 53 teachers and 64 Grade VIII students, conceptual scores rose and the attitude measures behaved acceptably, but the authors read these numbers as feasibility evidence rather than proof, since there was no comparison group and human facilitators were never separated from the chatbot. The paper's most useful contribution is a [[educational-measurement|measurement]] finding: its instruments could not distinguish advanced AI-TPACK judgment from ordinary [[self-report-measures|self-reported]] confidence, which suggests reflective competence needs performance-based evidence.

## Key Findings

1. **The chatbot worked as a reflective mediator, not a tutor.** Its value came from [[prompt-engineering|prompting]] teachers to examine instructional choices rather than from delivering content, and the authors treat that positioning as the design's main contribution.
2. **Teachers' conceptual understanding rose after the program.** Scores moved sharply on a short test of adaptive TPACK, ecopedagogy, AI use, and related ethics, with most participants improving and a handful unchanged or lower.
3. **Readiness was uneven before the program began.** Teachers were comfortable with presentation software, video platforms, and classroom quizzes, and largely unfamiliar with adaptive systems and [[learning-analytics|learning analytics]], while unstable connectivity and electricity constrained what could run.
4. **Students' green energy understanding rose as well.** All 64 Grade VIII students scored higher after the module, and reflections connected energy conservation to emissions and to everyday habits such as switching off lights.
5. **Attitude measurement was reliable but blunt at the top.** Rasch reliability was acceptable, yet the item pool concentrated where most respondents sat, so the scale distinguished foundational and intermediate competence better than advanced AI-TPACK.
6. **Local context carried the sustainability content.** Reflections tied green energy to pollution, drought, mining, and biodiversity in students' own regions, which is where the ecopedagogical framing did visible work.
7. **Infrastructure shaped implementation more than pedagogy did.** Connectivity, devices, electricity, and workload were the barriers teachers named, which pushed the design recommendations toward offline capability and simpler [[visualization|dashboards]].

## A Bounded Chatbot, Not an Autonomous Tutor

The model was developed through educational design research with a 4D development cycle, and five design principles carried the pedagogy. AI support was bounded by the module and its green energy content; prompts were written to [[scaffolding|scaffold]] reflection rather than retrieve answers; activities required teachers to connect technological affordances with pedagogy, content, and learner needs; green energy topics were tied to local environmental problems; and teacher agency was protected by instructing participants that chatbot output could require verification and should not be treated as authoritative.

Two functions ran alongside each other. The chatbot handled concept clarification, reflective prompts, formative feedback, and instructional-design support, while human facilitators gave procedural guidance, clarified tasks, and intervened when a response needed correction. That arrangement is honest about what was tested: the study evaluated a chatbot-supported professional-learning environment, not a chatbot alone, and the authors state that facilitator contributions were never logged or separated.

## What Changed for Teachers

Teacher scores on the conceptual test moved from a mean of 51.70 to 78.30, an observed increase of 26.60 points, with a within-group effect size of .76 and most of the 53 participants improving. The authors describe this as preliminary evidence associated with participation in the program and list the alternatives they cannot exclude: repeated testing, [[prior-knowledge|prior knowledge]], facilitator support, and the novelty of an AI-supported setting.

[[adaptive-learning|Adaptive]] [[conversational-ai|conversational]] support showed up differently in the reflections. Teachers described using AI summaries of student performance to plan remedial work, using its identification of [[misconceptions]] to adjust explanations, and reconsidering their own strategy when the data contradicted what they expected. Others reported a shift in how they thought about technology itself, from an end to a means, which is the kind of reframing that [[teacher-ai-competency|teacher AI competency]] frameworks tend to assert rather than demonstrate.

The gains sit against a starting point the paper is unusually candid about. Participants could run a quiz but had not tried adaptive technology, and several worked where the internet and the power supply were unreliable. Any claim that a chatbot raised teacher competence has to survive the fact that many participants were learning two things at once: the pedagogy and the infrastructure.

## The Measurement Problem at the Top of the Scale

The most transferable finding is psychometric. The 30-item adaptive TPACK survey produced person reliability between 0.82 and 0.88 and item reliability between 0.95 and 0.98, with separation indices of 2.00 to 2.50 for persons and 4.00 to 6.00 for items. Those numbers look healthy, and the authors still refuse to call the instrument validated: a Wright map showed teacher ability clustered in the moderate-to-high range with too few demanding items above it, so the scale could not separate advanced AI-TPACK from advanced confidence.

That gap matters for anyone building [[formative-assessment|formative]] or [[summative-assessment|summative]] measures of AI competence. The competencies the study cares about, such as judging whether AI-generated science content is accurate, deciding when AI should not be used, and adapting AI explanations to a misconception, are exactly the ones a self-report item pool tends to miss. The authors' remedy is scenario-based and performance-oriented items, which is a design instruction rather than a result.

Student measurement told a similar story with a better fit. The 24-item ecopedagogical attitude scale returned person reliability of 0.82, item reliability of 0.95, a Cronbach's alpha of 0.87, and separation indices of 2.15 and 4.34, with a mean person measure of +0.62 logits placing students above average [[item-response-theory|item difficulty]]. Scores on the 20-item cognitive test rose from 35.70 to 95.15 with a within-group effect size of .87 and every student improving, which is a large movement that the design cannot attribute to the chatbot.

## What this means for practice

- **Teacher educators.** Build professional learning around instructional dilemmas, not tool tours. The reflective prompts did the [[pedagogy|pedagogical]] work, and the paper's own recommendations ask for scenario-based tasks and collaborative [[ai-ed-evaluation|evaluation of AI]] output.
- **Instructional designers.** Bound the chatbot inside the module and say so to learners. Telling teachers that responses may be wrong, and that verification is their job, is a design decision that costs nothing and protects judgment.
- **School leaders.** Assess connectivity, devices, and power before promising an AI-supported program. Teachers in this study named infrastructure, not pedagogy, as the binding constraint.
- **Measurement specialists.** Do not infer advanced AI competence from self-report scales. Item targeting has to reach the judgment tasks the construct is about, or the instrument will report confidence and call it competence.

## Limitations

- The one-group pretest–posttest design has no comparison condition, so gains may reflect repeated testing, novelty, prior knowledge, or facilitator support.
- Baseline [[ai-literacy|AI literacy]], digital competence, and prior chatbot experience were not measured as covariates, leaving a plausible alternative explanation for who benefited.
- Human facilitation was neither logged nor quantified, so the relative contribution of the chatbot and the facilitators cannot be estimated.
- The adaptive TPACK instrument showed item–person targeting limits at the advanced end, and the 10-item teacher conceptual test covered the construct thinly.
- The sample was purposive, from a limited implementation context, over a short period, with no [[longitudinal-research|longitudinal]] follow-up on whether attitudes or practice persisted.

## Citation

Riandi, R., Ismail, I., Mohd Anuardi, M. N. A., Kaniawati, I., Sopandi, W., Rostikawati, D. A., Hamka, D., & Suhendar, S. (2026). [An AI-supported chatbot model integrating adaptive TPACK and ecopedagogical reflection in green energy science education](https://doi.org/10.1007/s44217-026-02451-4). *Discover Education*, 5, 1385.
