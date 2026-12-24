---
title: "Using AI Agents for generating dynamic educational plans"
created: "2026-12-24T08:23:21-05:00"
updated: "2026-12-24T08:23:21-05:00"
published: "2026-12-21"
type: article
authors: ["Khaled Omar"]
venue: "Research Square"
doi: "10.21203/rs.3.rs-11969071/v1"
source_url: "https://doi.org/10.21203/rs.3.rs-11969071/v1"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [cs education]
level: [undergraduate]
audience: [instructors, instructional designers, curriculum designers, educational technology developers, researchers]
foundations: [agentic-ai, learning-design]
pedagogy: [prior-knowledge]
technology: [generative-ai, pedagogical-agent, personalized-learning]
assessment: [automated-question-generation]
sources: ["raw/papers/omar-ai-agents-dynamic-educational-plans-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Omar (2026) describes a six-agent system that assembles a complete course plan on request and reports how undergraduates at a Syrian private university performed when they studied Java programming fundamentals with one of its plans. The design is [[agentic-ai|agentic AI]] in a narrow sense: each agent takes a small input, such as a plan overview or a concept description, and returns one artifact: sessions, concepts, flashcards, multiple-choice questions or a two-voice podcast. The author presents the design as a shift from a fixed, one-size-fits-all curriculum toward [[personalized-learning|personalized learning]] that can be regenerated for another subject, level or language. In the pilot, students' mean score rose from 41.8 on the pre-test to 82.6 on the post-test, and students with lower grade-point averages gained more than higher-achieving peers. The author reads that pattern as evidence the plan narrowed rather than widened existing gaps. This is a preprint, and the study has no control group.

## Key Findings
1. **Six agents split plan generation into fixed stages.** A Plan Agent writes the overview, and five further agents build each layer from the previous one's output.
2. **Structured response schemas keep the generated plan complete.** Pydantic classes constrain every agent's output so sessions, concepts, cards and items arrive in required fields instead of free text.
3. **Students posted a high normalized gain.** The mean normalized gain was 0.70, which the author classes as a high-gain result under Hake's benchmark.
4. **Lower-GPA groups gained more than higher-GPA groups.** In both academic years, students below 70 percent GPA recorded larger mean absolute gains than classmates above that line.
5. **Every participant finished at or above the passing mark.** The lowest post-test score was 60, which the author treats as evidence the plan worked across prior ability.
6. **The podcast agent works in two stages.** It drafts a question-and-answer dialogue between two speakers, then converts the script into multi-voice audio.
7. **The cross-domain claim rests on design, not on testing.** The author argues the pipeline fits any subject, level and language, but only one Java plan was evaluated.

## How six agents turn a request into a course plan

The system is a pipeline of [[pedagogical-agent|pedagogical agents]], each with a narrow contract. The Plan Agent turns a title, category, language, level and outcomes into an overview. The Sessions Agent turns that into eight sessions; the Concepts Agent produces three concepts per session; the Flashcards Agent writes five two-sided cards per concept; the Questions Agent writes five four-option items with one correct answer. The Podcast Agent drafts a spoken dialogue and renders it as audio.

Each agent receives only the slice of state it needs, so a session prompt never carries the full curriculum. Every output is also bound to a Pydantic class, so a malformed response fails instead of entering the plan, which the paper credits with keeping the product consistent. This is a [[learning-design|learning design]] move as much as a software one: the blueprint fixes granularity, and [[generative-ai|generative AI]] fills it. The models are not named and the prompts are not reproduced.

[[automated-question-generation|Automated question generation]] is built in rather than added afterward. Items come from each concept's description, so they serve as study material and as both tests.

## What the Java pilot measured
Fifty third- and fourth-year students in a College of Information Technology Engineering studied Java programming fundamentals with a generated plan for three weeks. They sat a pre-test before any exposure, worked through the plan's sessions, cards and items, and listened to a podcast per concept. The post-test covered the same concepts but reordered the options and reworded the stems to limit memorization.

Mean scores moved from 41.8 (SD 12.4, range 18 to 66) to 82.6 (SD 9.3, range 60 to 97). Mean absolute gain was 40.8 points, and mean normalized gain was 0.70 (SD 0.14, range 0.35 to 0.92). The author notes that Hake reserves that band for highly interactive interventions. A perception survey and a paired-samples effect size were planned, but neither is reported.

## Why the lower-GPA advantage is the most interesting result
Participants sat in four cells defined by year and grade-point average. Mean absolute gains were 46.3 for third-year students below 70 percent, 39.5 for third-year students at or above it, 42.7 for fourth-year students below and 33.9 for fourth-year students above. Lower-GPA cells outgained higher-GPA cells, which the author reads as a narrowed gap.

That reading is plausible but not established. The paper gives no pre-test means by cell, so it cannot show that lower-GPA students started behind. [[prior-knowledge|Prior knowledge]] is the mechanism invoked, yet the design offers no interactive adaptation: plans are regenerated on request from a title and outcomes, not revised mid-course from student data. Ceiling pressure is a simpler rival explanation, since high scorers had less room to rise. What it does show is that every cell gained substantially from the same compact plan.

## What this means for practice
- **Instructional designers.** Use the six-stage split as a checklist when commissioning generated course materials, and inspect each stage's output before the next runs.
- **Instructors.** Treat generated plans as drafts, check that sessions, cards and items match your outcomes, and do not assume the item bank matches what you will assess.
- **Educational technology developers.** Bind every model call to an explicit schema, as this system does, so malformed outputs fail loudly rather than reaching learners.

## Limitations
- Preprint posted on Research Square and not peer-reviewed; one author, one institution and one course.
- Single-group design with no control condition, so gains cannot be attributed to the agentic plan rather than to structured study.
- The Questions Agent wrote the pre-test and post-test items, and no item-level overlap, reliability or validity evidence is reported.
- Only cohort summaries are given, not cell pre-test means, so the gap-closing interpretation cannot be tested.
- The effect size and perception survey appear in the plan but not the results; no delayed post-test measured retention; and plans are static once generated.

## Citation

Omar, K. (2026). [*Using AI Agents for generating dynamic educational plans*](https://doi.org/10.21203/rs.3.rs-11969071/v1). *Research Square*. Preprint.
