---
title: "From dialogue to differentiation: AI-agent-supported coaching for teacher efficacy with multilingual language learners"
created: "2026-12-20T14:55:00-05:00"
updated: "2026-12-20T14:55:00-05:00"
published: "2026"
type: article
authors: ["Alta Joy Broughton", "Kathleen M. Randolph", "Emily Ovalle"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1923508"
source_url: "https://doi.org/10.3389/feduc.2026.1923508"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, interviews, thematic analysis]
methods: [mixed-methods-research]
discipline: [language learning, teacher education]
level: [k 12]
audience: [instructors, curriculum designers, instructional designers, administrators, researchers]
foundations: [teacher-role, teacher-ai-competency]
pedagogy: [scaffolding, self-efficacy]
technology: [generative-ai, llm, prompt-engineering, human-in-the-loop-ai]
assessment: [rubrics, formative-assessment, assessment-validity]
ethics: [multilingual-learning, equity-in-ai-education, inclusive-learning]
sources: ["raw/papers/broughton-ai-coaching-teacher-efficacy-multilingual-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [automated-assessment, human-in-the-loop-ai, k-12, language-learning, llm, mixed-methods-research, multilingual-learning, rubrics, scaffolding, self-efficacy, special-education, teacher-ai-competency, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Broughton, Randolph, and Ovalle (2026) report a year-long, mixed-methods study of a job-embedded professional development model that paired instructional coaching with an AI agent built to turn the WIDA Language Charts into curriculum-based [[rubrics|rubrics]] for [[multilingual-learning|multilingual learners]]. Working with 5th grade teachers at one southeastern US elementary school where about half the students were MLLs, coaches led a weekly data-dialogue protocol while teachers used the agent's rubrics to plan instruction, set explicit language objectives, and monitor [[language-learning|English]] language development. The authors describe the agent as a translation layer that lowered the interpretive burden of a dense standards framework and as a [[scaffolding|scaffold]] for [[self-efficacy|teacher efficacy]] rather than a replacement for professional judgment. Teachers reported stronger confidence on two validated inventories, and the students tracked across the year exceeded their growth thresholds at a higher rate than the prior cohort, though the authors caution that the design cannot attribute that growth cleanly to the AI tool.

## Key Findings

1. **Coaching plus the AI agent raised teacher efficacy on two inventories.** Teachers rated themselves more confident in accessing and interpreting language proficiency data, in teaching multilingual learners, and in assessing progress, while self-reported data anxiety fell.
2. **The agent served as a translation layer, not a decision-maker.** Teachers uploaded lesson plans or unit success criteria and received rubrics leveled across WIDA proficiency bands, rendering standards language as observable objectives and supports.
3. **Teachers judged the AI-generated rubrics more usable than the source charts.** On every comparison item they rated the rubrics easier to understand, more useful for identifying strengths, and more supportive of consistent scoring than the WIDA Language Charts alone.
4. **Coaches described the tool as a cognitive offload that returned time to instruction.** They saw teachers vet and revise rubrics against student work and treated the agent as a supplement to professional judgment, not a substitute.
5. **Confidence gains were uneven across tasks.** Growth was thinnest in distinguishing language difference from disability, supporting home languages, and choosing instruction for multilingual learners, with the disability distinction flagged as the highest-stakes gap.
6. **The qualitative strand traced three mutually reinforcing patterns.** Teacher efficacy, instructional planning, and data-driven assessment practices developed together, with the shared rubric becoming the object around which planning and confidence spread.
7. **Tracked students exceeded their expected growth.** WIDA ACCESS proficiency levels rose on average and a larger share of students met their state growth targets than in the prior cohort, though the authors advise caution comparing scores across test versions.

## What the study did

Twelve educators participated — four coaches and the 5th grade teachers and specialists, eight of whom had complete survey data — in a concurrent [[mixed-methods-research|mixed methods]] design combining pre/post scores on two validated teacher-efficacy inventories, coach focus groups and WIDA ACCESS outcomes for 41 students who moved from 4th to 5th grade. The first author coached the coaches, built the custom [[llm|GPT]] named the WIDA-Aligned Rubric Builder, and holds copyright to the protocol, conflicts the team names in its reflexivity statement.

## The agent as a translation layer

The rubric builder was configured to analyze lesson plans and standards, separate content mastery from language development, and produce interpretive and expressive objectives across WIDA levels without lowering conceptual rigor. Teachers ran it on weekly plans or end-of-module tasks, and coaches checked every rubric for validity and accuracy before use — a [[human-in-the-loop-ai|human-in-the-loop]] arrangement in which the agent handled [[rubrics|rubric]] translation rather than an [[automated-assessment|automated grading]] pipeline.

## What the coaches saw change

Before the study, coaches described siloed planning, uncertain teachers, and a "what" and "why" of data use with no "how." Once the tool and protocol arrived, three patterns — efficacy with English language development, differentiated planning, and data-driven assessment — began to feed each other. Language objectives grew more specific, rubrics were debriefed and altered, and specialists modeled tracking for colleagues; the authors call this a change in [[teacher-role|teacher role]] and [[teacher-ai-competency|AI competency]], not just tool access.

## Where the growth was thinner

Distinguishing language difference from disability improved least, which the authors read as a [[special-education|special education]] risk and a boundary on what rubric translation alone can do, since the judgment requires clinical knowledge the agent was never designed to supply. Gains in supporting home languages also lagged, and student outcomes cannot be separated from teachers' wider differentiation skill.

## What this means for practice

- **Instructors.** Treat AI-generated rubrics as a planning draft: check proficiency-leveled expectations against real student work before they shape grouping, scaffolding, or referrals.
- **Curriculum designers.** Write language objectives into Tier 1 unit materials from the start, so rubrics and tasks agree rather than being reconciled later.
- **Instructional designers.** Build the review step in: a coach or specialist who validates each rubric keeps the tool inside a [[human-in-the-loop-ai|human-in-the-loop]] boundary.
- **Administrators.** Protect the weekly meeting time and the coaching layer; the agent saved translation time, but the protocol and human coaching carried the gains.
- **Researchers.** Replicate with a comparison condition and validated language measures before treating the student gain as an effect of the AI tool.

## Limitations

- Exploratory, single-site design with a small sample — 8 teachers in survey analyses and 41 student pairs — so generalizability is limited; replication across [[k-12|schools]] and grade bands is needed.
- Student growth cannot be attributed to the AI rubric: small-group placement was fluid by design, exposure was not controlled, other professional development ran concurrently, and there was no comparison group.
- The first author designed the AI agent and the protocol and holds copyright to the latter, a confirmation-bias risk; coaches' independent reports and standardized instruments were used to mitigate it.
- The state assessment changed between the two years, so the authors compared proficiency levels and recommend caution; effect sizes from so few students are unstable.
- Protocol fidelity was fluid, and rubrics were validated only as a professional development scaffold, not as an assessment instrument.

## Citation

Broughton, A. J., Randolph, K. M., & Ovalle, E. (2026). [From dialogue to differentiation: AI-agent-supported coaching for teacher efficacy with multilingual language learners](https://doi.org/10.3389/feduc.2026.1923508). Frontiers in Education, 11, 1923508.
