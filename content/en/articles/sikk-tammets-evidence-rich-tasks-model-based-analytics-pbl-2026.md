---
title: "Designing Evidence-Rich Tasks for Model-Based Learning Analytics in Problem-Based Learning"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
authors: ["Jörgen Ivar Sikk", "Kairit Tammets"]
venue: "Technology, Knowledge and Learning"
published: "2026"
doi: "10.1007/s10758-026-10067-8"
evidence_context: educational
pedagogy: [problem-based-learning, scaffolding, self-regulated-learning]
technology: [learning-analytics, adaptive-learning, student-modeling]
assessment: [formative-assessment, process-oriented-assessment, rubrics]
methods: [design-based-research, quantitative-research]
research_method: [design and evaluation study]
discipline: [physics education, science education]
level: [middle school, k 12]
audience: [instructors, instructional designers, learning analytics designers, researchers]
page_kind: [framework]
sources: ['raw/papers/sikk-tammets-evidence-rich-tasks-model-based-analytics-pbl-2026.md']
confidence: medium
contributors: [editor]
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
source_depth: full text
connected_concepts: [problem-based-learning, scaffolding, learning-analytics, student-modeling, formative-assessment, self-regulated-learning, design-based-research]
connected_articles: [adaptive-ai-scaffold-collaborative-problem-solving-2026]
---
> **Synthesis:** Sikk and Tammets (2026) start from a design problem: an [[adaptive-learning|adaptive system]] can decide when to help and when to stop only if the learning task itself produces evidence of what a student is thinking. They worked with Grade 8 [[physics-education|physics]] students in a single [[k-12|school]] across two design cycles, building tasks in which students designed a lighting system, and from that developed five design principles for evidence-rich [[problem-based-learning|problem-based learning]]: a four-phase task cycle, three layers of evidence, a screen for variables worth modeling, support chosen by phase, and fading tied to evidence of readiness. A later cohort scored higher on the complex task after adjusting for [[prior-knowledge|prior knowledge]], and Struggling and Novice students did better while Expert students' process scores fell. The cohorts differed in baseline and support, so the authors present this as a design account, not evidence that the principles work, and the principles themselves are design hypotheses.

## Key Findings

1. **Evidence is designed, not harvested.** Clicks, access and completion confirm participation; whether reasoning is visible depends on what the task asks students to produce and leave behind.
2. **Tasks run through four phases.** Orient, externalize, regulate and [[transfer-of-learning|transfer]] give each task a structure, with a different artifact at each stage in the proposed framework.
3. **Three evidence layers serve three different purposes.** Surface, process and actionable variables are kept apart in this design; only the last should justify giving or removing support.
4. **A variable must earn its place.** It needs to separate [[learners|learners]] and relate to performance under reduced support; separating the groups it helped create does not count.
5. **Support follows the phase and the evidence.** The type of help matches what the task demands and what the student has shown, not a label carried in.
6. **Fading is not automatic at the next task.** Removing support needs evidence of readiness, read from principle selection, coherence and productive revision rather than position.

## What they built and why

Adaptive systems make three consequential decisions: when to offer help, what kind of help, and when to withdraw it. Each rests on a model of the learner, and the model can only work with what the task makes visible. If a [[edtech-platform|platform]] records only opens and submissions, a model cannot tell reasoning from compliance. The authors argue that this is a task-design problem before it is a modeling problem — a case for [[learning-analytics|learning analytics]] and [[student-modeling|student modeling]].

Their setting is a real classroom: Grade 8 students, aged 14 to 15, in one school worked on an ill-structured physics problem — design a lighting system with spotlights and mirrors — in a digital environment built from interactive materials. The sequence ran from a pre-test through four tasks of rising demand, an individual complex task under reduced support, its revision and a post-test.

Two design cycles followed. The discovery cycle asked whether artifact-generating tasks could distinguish learner profiles; it produced 71 records, scored on four [[rubrics|rubric]] dimensions and grouped into Struggling, Novice and Expert. The refinement cycle asked whether support chosen from those indicators could approximate [[scaffolding|adaptive scaffolding]]; it added 27 records from a later cohort with different support for each profile.

## What happened in the two cycles

The later cohort scored higher on the individual complex task, the hardest and least-scaffolded piece of work, and the difference held after adjusting for pre-test scores. It was not uniform: Struggling and Novice students scored higher in the later cohort, while Expert students did not, and their process scores on the rubric were lower. The authors list competing explanations for that drop — possible impaired performance, support that constrained a strategy, differences in grouping, or scoring variation — and decline to pick one.

They are equally careful about the headline. The refinement cohort began with higher pre-test scores, and support conditions and cohort history moved together. Pre-test adjustment cannot separate scaffolding from unmeasured differences, so the comparison is exploratory rather than a test of the framework.

What the cycles did produce is a design account: five principles drawn from task designs, student artifacts, the literature and the cohort findings. Two organize the work — a four-phase task cycle (orient, externalize, regulate, transfer) and an evidence architecture separating surface traces, process evidence and actionable learner-model variables. One screens candidate variables through a "dual audit": a variable must both differentiate learners and predict performance when support is reduced. The last two propose rules for support — matched to the current phase and the evidence of need — and for fading, which requires signs of readiness rather than merely reaching a later task.

## What the five principles ask of a task

The practical demand is that each phase leave a readable product: orienting, participation plus a prior-knowledge baseline; externalizing, a written artifact such as a diagram, explanation or solution sketch; regulating, traces of revision and self-correction; transferring, a complex task completed with less help. If those products do not exist, no dashboard can recover them later.

The framework also asks [[teacher-role|teachers]] to stay in the loop. A diagram that names the parts of a lighting setup but omits the physics principle points to a different support decision than one where the principle is named but applied inconsistently. Support should be withdrawn only when a student applies the principle, keeps a coherent solution and explains a productive revision. And any record of transfer needs to say what support was available at the time, because "no scaffold" and "reduced scaffold" are not the same condition.

## What this means for practice

- **Instructors.** For each phase of a task, ask what artifact students leave behind. Treat a submitted file or a completed check as evidence of participation only; reasoning has to be written, drawn or revised somewhere you can read it.
- **Instructional designers.** Design the cycle so orienting, externalizing, regulating and transferring each carry a distinct product, and record what support was available when the final product was made.
- **Learning analytics designers.** Keep surface, process and actionable evidence separate in the data model. Do not let a participation metric drive a support decision, and test candidate variables against performance under reduced support.
- **Administrators.** Fund task design, not only the dashboard. A model fed by thin traces will produce confident-looking decisions that the underlying tasks cannot support.
- **Researchers.** Report which grouping produced any profile claim, and check whether another grouping would select different students; assignment labels and derived profiles diverged here.

## Limitations

- The framework comes from two cycles in Grade 8 physics in a single school; its transfer to other subjects, ages and institutions is untested.
- The later cohort had higher pre-test scores and a different selection history, so the adjusted difference cannot be read as a support effect.
- The refinement categories were small — four Struggling and seven Expert learners with outcomes — too few for the planned within-group adjustment.
- The principles were not run as a live adaptive policy; support and fading are design hypotheses awaiting test.
- One researcher scored all rubric and [[metacognition|metacognitive]] responses and derived the principles, so agreement and independent validation are unknown; metacognitive evidence is thin, with no validated [[self-regulated-learning|self-regulation]] measure.

## Citation

Sikk, J. I., & Tammets, K. (2026). [Designing evidence-rich tasks for model-based learning analytics in problem-based learning](https://doi.org/10.1007/s10758-026-10067-8). *Technology, Knowledge and Learning*. https://doi.org/10.1007/s10758-026-10067-8
