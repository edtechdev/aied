---
title: "Designing Evidence-Rich Tasks for Model-Based Learning Analytics in Problem-Based Learning"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-13T08:55:10-05:00"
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
source_depth: full text
connected_concepts: [problem-based-learning, scaffolding, learning-analytics, student-modeling, formative-assessment, self-regulated-learning, design-based-research]
connected_articles: [adaptive-ai-scaffold-collaborative-problem-solving-2026]
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Sikk and Tammets argue that because [[adaptive-learning|adaptive systems]] decide when to help, what help to give, and when to stop, and every one of those decisions rests on evidence the learning task either produced or failed to produce, task design is an upstream condition for [[learning-analytics|learning analytics]] rather than a downstream detail of it. They develop a five-principle framework from two [[design-based-research|design-based research]] cycles in a Grade 8 physics classroom where students designed a lighting system. The framework specifies a four-phase task cycle, a three-layer evidence architecture, a dual audit for candidate [[student-modeling|learner-model]] variables, phase-sensitive [[scaffolding|scaffold]] selection, and evidence-indexed fading. The empirical support is deliberately modest: 71 students in the discovery cycle and 27 in the refinement cycle, a single rater, and a later cohort that scored higher on the complex task but differed in baseline and selection history. The authors present the principles as an empirically informed design account whose effectiveness as a live adaptive policy remains untested.

## Key Findings

1. **Evidence is designed, not harvested.** Whether a model can distinguish reasoning from compliance depends on what the task requires students to produce, and click, access and completion traces confirm participation while saying very little about the quality of thought behind it.
2. **Each task runs through four phases.** Orient, externalize, regulate and transfer give a sequence a structure in which different artifacts appear at predictable points, and the outputs of one cycle become the input conditions for the next.
3. **Three evidence layers carry different decision rights.** Surface data, process data and actionable learner-model variables are kept apart, and only the third is allowed to justify selecting or withdrawing support.
4. **Candidate variables must pass a dual audit.** A variable qualifies only if it differentiates learner profiles and is associated with performance under reduced support; separation on the same variables used to build the profiles is descriptive rather than independent validation.
5. **Support type follows phase demand and current evidence.** Conceptual, procedural, metacognitive and strategic scaffolds are matched to what the phase requires and to what the evidence state shows, not to the label a learner carried into the task.
6. **Fading is indexed to readiness, not to position.** Reaching a later task is not evidence that support can be removed; readiness is read from principle selection, logical progression, productive monitoring, and revision or transfer without heavy external support.
7. **The cohort comparison is a design signal, not an effect.** Later students scored higher on the complex task after adjustment for prior knowledge, but the cohorts also differed in baseline knowledge and selection history, and the expert subgroup's lower process scores admit more than one explanation.

## Why the modeling problem starts in task design

The opening argument is that adaptive systems already make consequential decisions, and that the learning analytics literature has largely treated the difficulty as one of modeling rather than one of measurement opportunity. [[learning-analytics|Model-based learning analytics]] grounds support and fading in explicit models of competence and regulation, with teachers interpreting what the model reports. If the environment only records that a student opened a task and submitted something, the model has nothing to interpret, and distinctions the design intended to detect, such as reasoning versus compliance, collapse.

Three research strands are assembled to show what is missing. Design-aligned analytics holds that pedagogical intent should determine what is measured, connecting checkpoint and process analytics to the learning design that produced them. Evidence-Centered Design supplies an architecture linking student, evidence and task models, and its expanded form adds learning processes and task support. Closed-loop and human-centered analytics emphasize feedback between analytics and instruction and co-design with stakeholders. None of them explains, on the authors' account, how the task itself should be built so that the evidence these frameworks need appears.

[[problem-based-learning|Problem-based learning]] raises the stakes because learners coordinate higher-order thinking with metacognitive regulation across an ill-structured problem. The task has to make those operations visible in artifacts scored against the same cognitive demand it set, and do so often enough that a change in support can be justified. The authors pair Bloom's revised taxonomy, which specifies what a task should demand, with the Minnesota Assessment of Problem Solving rubric, which specifies how the written solution is assessed, so that demand and evidence are defined against each other.

## Two cycles in one Grade 8 physics classroom

The empirical base is two sequential design cycles in the same school, with Grade 8 students aged 14 to 15 working on an ill-structured problem: design a lighting system using spotlights and mirrors. The environment was built from H5P materials inside a Drupal learning management system. The sequence ran from a pre-test through four progressively complex tasks, an individual complex task, its revision, and a post-test, with cognitive targets rising from recall toward creation.

The discovery cycle asked whether artifact-generating tasks could differentiate learner profiles, and it produced 71 student records. Problem-solving quality was scored on four rubric dimensions, each on a 0 to 5 scale, and profiles were derived by Ward clustering refined with K-means, yielding three groups labeled Struggling, Novice and Expert. The refinement cycle asked whether support assigned from those early indicators could serve as a first approximation for adapting scaffolds, and it contributed 27 records, 26 of which had complete outcome scores. Its support packages were differentiated: minimal strategic support with on-demand hints for the Expert category, worked examples with faded steps for Novice, and decomposed procedural micro-scaffolds for Struggling.

The analysis is candid about its own limits. The individual complex task was the primary outcome because it was the most demanding and the least scaffolded. Between-cycle comparisons were exploratory, using exact rank tests, pre-test-adjusted regression with robust standard errors, and Benjamini-Hochberg correction. One researcher scored every rubric and every metacognitive response. The framework itself came from an abductive synthesis in which that researcher mapped each task to its intended evidence and Bloom level, catalogued platform records and artifacts, and screened candidate variables against the two audit criteria.

## What the framework asks of a task

The four-phase cycle is the organizing device. In the orient phase, the evidence is participation plus the prior-knowledge baseline taken from the pre-test and the first task. In externalize, written artifacts from the middle tasks begin to supply process evidence. In regulate, revision patterns and self-correction across the later task and the complex-task revision carry the load. In transfer, the complex task under reduced support provides evidence across the layers. The framework also specifies, phase by phase, which scaffold type is proposed: conceptual and procedural support at orient, profile-adapted support at externalize, metacognitive and strategic support at regulate, and evidence-indexed fading at transfer.

The dual audit is the part that does the filtering work. A candidate variable has to show that learner states differ on it and that it relates to performance when support is reduced. Prior knowledge, problem-solving quality, metacognitive ratings and revision quality remain candidates in the framework, each still needing evidence on both criteria. A variable that separated the clusters cannot validate itself, because it helped construct the grouping.

Their worked example is a diagram that names the objects in a lighting setup but omits the physics principle: process evidence that points to support for principle selection rather than a generic hint. A learner who selects the right principle but cannot apply it coherently is a case for a worked example with faded steps. Support would be reduced only when the learner applies the principle, keeps a coherent solution, and explains a productive revision; completion alone would not justify withdrawal. Teacher judgment sits between artifact and decision, and transfer evidence is interpretable only if the record states what support was available.

## Reading the cohort comparison without overclaiming

The refinement cohort outperformed the discovery cohort on the individual complex task, from a mean of 0.89 to 1.75 on the 0 to 3 scale, a difference of 0.86, and the pre-test-adjusted difference was 0.77 with a 95% confidence interval from 0.36 to 1.18. The pattern was not uniform. Struggling and Novice learners in the stored assignment categories scored higher in the later cohort, while the Expert category did not, and the Expert group's total rubric score and logical progression score were lower in refinement, with a difference of −2.39 on total scores.

The authors refuse the tempting reading. Support conditions and cohort selection moved together, so the comparison cannot separate scaffolding from unmeasured differences between the groups, and the adjusted association is not a causal support effect. For the Expert pattern they list competing explanations: impaired performance or expertise reversal, support that constrained an available strategy, classification differences, cohort history, and unquantified scoring variation. The subgroup was too small for the prespecified adjusted model, and its imprecise contrast cannot show performance was preserved.

The stored assignment categories and the separately derived rubric profiles identify different groups of students, so a category label alone cannot establish a learner's reasoning or determine the next support decision. That is the argument for teacher oversight at profile boundaries, where surface success can hide weak reasoning, and for treating fading as an equity-sensitive decision. Profiles describe current evidence states shaped by prior opportunities, not fixed capacities.

## What this means for practice

- **Instructors.** Ask what artifact each phase leaves behind, and treat a submitted file or completed check as evidence of participation only; the reasoning must be written, drawn or revised somewhere you can read it.
- **Instructional designers.** Build the task cycle so that orienting, externalizing, regulating and transferring each carry a distinct product, and record which support was available when the final product was made, or the evidence cannot be interpreted later.
- **Learning analytics designers.** Keep the three evidence layers separate in the data model and resist letting a participation metric drive a support decision; screen candidate variables on both profile differentiation and performance under reduced support.
- **Researchers.** Report the grouping used for any profile claim and check whether an alternative grouping would select different students, since assignment labels and derived profiles diverged here.
- **Administrators.** Fund the task design work, not only the dashboard, because a model fed by thin traces will produce confident-looking decisions that the underlying tasks cannot support.

## Limitations

- **One school, one subject, one grade.** The framework came from two cycles in Grade 8 physics in a single school, and its transfer to other domains, levels and institutions is untested.
- **Cohort differences are confounded with support.** The later cohort had higher pre-test scores and a different selection history, so pre-test adjustment cannot separate scaffolding from unmeasured differences.
- **Small cells and a coarse outcome.** The refinement categories held four Struggling and seven Expert learners with outcomes, which is too few for the prespecified within-category adjustment, and the bounded 0 to 3 score produced non-normal residuals that make the robust intervals approximate.
- **The framework is not an implemented policy.** Support and fading rules are design hypotheses; they were not run as real-time adaptive decisions, so their operation and instructional value remain to be evaluated.
- **Metacognitive evidence is thin.** Regulation was coded from open-ended responses in the discovery cycle only, with no validated self-regulation instrument and no trace-based measure, and the refinement cycle relied on enacted revision behavior instead.
- **One rater, one synthesizer.** A single researcher scored all rubric and metacognitive responses and derived the principles, so inter-rater agreement is unknown and the synthesis is inspectable but not independently validated.

## Citation

Sikk, J. I., & Tammets, K. (2026). [Designing evidence-rich tasks for model-based learning analytics in problem-based learning](https://doi.org/10.1007/s10758-026-10067-8). *Technology, Knowledge and Learning*. https://doi.org/10.1007/s10758-026-10067-8
