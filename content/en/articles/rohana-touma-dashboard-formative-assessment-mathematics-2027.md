---
title: "Beyond insights: Facilitating interactions with students' generative work using an interactive dashboard in the mathematics classroom"
created: "2026-12-03T21:51:41-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2027"
doi: "10.1016/j.lindif.2026.103033"
sources: ['raw/papers/rohana-touma-dashboard-formative-assessment-mathematics-2027.md']
confidence: low
evidence_context: educational
page_kind: [implementation]
research_method: [case study]
discipline: [math education]
level: [secondary]
audience: [instructors, administrators, researchers]
pedagogy: [scaffolding, inquiry-based-learning]
technology: [learning-analytics]
assessment: [formative-assessment, feedback, assessment]
methods: [qualitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Rohana-Touma (2027) reports that Three mid-career Israeli [[math-education|mathematics]] teachers, graduates of the same year-long [[educational-development|professional development]] program, taught the same open-ended modeling task on the same platform with the same dashboard. What differed was what they did with it. One ran whole-class verification, one handed the testing to students, one validated on their behalf. The dashboard's distinguishing feature was not display but editability: it let the teacher alter a submission and project the result, inserting a counter-example the student had not thought of. Rohana-Touma and Olsher argue that this editability is what moves a [[learning-analytics|learning analytics]] display from insight into [[formative-assessment|formative assessment]].

## Key Findings

1. **The same affordances produced three different formative practices.** All three teachers followed a recognizable sequence — monitor a submission, intervene, prompt reflection — but it did different work: Tamer for collective verification, [[llm-training-and-fine-tuning|Lora]] for student-directed testing and revision, Amani for teacher-directed validation. Access to functions was identical; orchestration was not.
2. **Editing a student's answer turns a report into an intervention.** The "Red Button" inserts a rectangle into a student's existing set and re-runs the sorting simulation, so a measure that looked adequate fails in front of the class at once, on the student's own construction.
3. **Teachers chose the scale of intervention, and the scale changed the lesson.** Tamer used general analytical data to add a square to every submission at once, producing class-wide hypothesis testing. Lora and Amani worked submission by submission; Lora also sent students back to the interface to test revisions.
4. **The variable that mattered was who held the judgment.** In Lora's lessons students proposed rectangles designed to break their own expressions and revised them unprompted. In Amani's, students waited for her to test and confirm, and several interactions stopped at monitoring.
5. **Formative sequences looped rather than ran in a line.** Single interactions contained up to six recurrences of monitor, intervene, and reflect within a few minutes, including returns to monitoring after [[feedback|feedback]]; adaptation is continuous, not a decision taken between activities.
6. **Goal-sharing and closing feedback were compressed into the intervention itself.** Explicit criteria, and feedback talk that wrapped up an interaction, were scarce. The authors argue criteria were folded into the choice of counter-example — selecting a rectangle states what counts as square — rather than abandoned.

## What the study actually measured

Rohana-Touma and Olsher ran a [[qualitative-research|qualitative]] multiple-case study in one STEM high school in Israel. Three [[secondary-education|secondary]] mathematics teachers took part — Tamer and Lora teaching 10th grade, Amani teaching 9th — each with five to eight years of experience, working with students aged 14 to 16. All three had completed a year-long program on technology-enhanced formative assessment practices and were recruited by purposive convenience sampling for their familiarity with STEP. Findings are illustrative, not generalizable.

Lessons were built around Task 2 of "Squareness" (Schwartz, 2013). Students create at least five rectangles, propose an expression in height H and width W that quantifies squareness, and run a simulation that sorts them from least to most square; a second workspace lets them try a revised measure. Approaches vary: subtractive |W − H|, ratio H/W, and less common measures. Each teacher taught it over two consecutive lessons of roughly 90 minutes between March and July 2025; one in a classroom, two over Zoom, with STEP constant.

Data were the submissions, lesson video, field notes, and a 30-minute interview with each teacher. The unit of analysis was a "[[pedagogy|pedagogical]] interaction": two to seven minutes of discourse and dashboard use, from selecting a submission to closing its discussion. Coding used the FaSMEd practices A, B1, B2, B3, and C, crossed with five technology codes. Ten percent of the FA coding was double-coded at 88.3% agreement (kappa 0.82); 20.6% of the technology coding at 88.6% (kappa 0.86). Cross-case synthesis then aggregated interactions into one pathway per teacher, checked against a frequency count.

## Three teachers, three ways of handling the evidence

Tamer treated the dashboard as a whole-class verification environment. He used the counter-example tool to insert rectangles built to break a student's measure, then asked "Do you think this result is correct?" and "What do you notice here?", connecting the simulation to numerical and symbolic work on the board. His interventions were mostly collective.

Lora pushed judgment outward. After challenging a measure she asked students to propose rectangles that would make their own expressions fail, then invited them to revise and resubmit; in several episodes students produced counter-examples unprompted and tested them through the student interface, mirroring her move.

Amani kept the judgment. She used squares as quick validation cases, sometimes suggested the revision herself — absolute value, subtraction — and students waited for her to test their work. Several of her interactions never moved past monitoring. Three lessons, one tool, one task, three distributions of who evaluates whom.

## What editing a submission changes

A dashboard built for [[visualization|visualization]] answers what students did. STEP's interactive version adds a collage of all submissions, a mouse-over that reveals the hidden expression or dimensions without asking the student to present, and a counter-example tool that inserts a rectangle into a set and re-sorts it live. Adding a 20 × 20 square does not tell a student that her measure fails; it makes her measure fail, visibly and immediately, on her own rectangles.

This is the move beyond insights: data stops being an end product and becomes a pedagogical object. The edit is not saved, so the original submission stays intact, and the teacher chooses which rectangle to add and when to run the simulation. An automated system could flag the same flaw, but it could not stage the moment, and staging produced the class talk.

## Where the formative work thinned out

The framework's outer practices were thin. Explicit sharing of goals and criteria, and feedback that closed an interaction, appeared rarely; the authors describe a pedagogical compression in which, under time pressure, teachers embed criteria in the counter-example rather than stating them. A square inserted into a set communicates a standard, but only to students able to read it as one — a [[feedback-literacy|feedback literacy]] problem the dashboard does not solve.

Divergence carries costs as well as variety. Where the teacher retained validation, interaction complexity stayed low and the lesson resembled ordinary recitation with a faster display; where students tested their own measures, the discourse carried more revision. Group size, time, and the [[misconceptions|misconception]] in front of the class appeared to drive which pattern a teacher fell into. The intellectual mirror is context-responsive: the [[teacher-role|teacher's role]], not the software, decides what follows.

## What this means for practice

- **Instructors.** Plan the interval between seeing a submission and acting on it. The intervention, not the report, is where the work happens; decide beforehand what a counter-example would have to be.
- **Professional developers.** Train orchestration rather than features. All three had identical access; the difference was whether they handed the test to students or performed it.
- **Tool designers.** Make edits reversible and unsaved, and let one insertion reach a group or a single student. Both scales were used here, deliberately.
- **Department chairs.** Budget for a learning curve after a dashboard rollout. These teachers had a year of support and still landed in three different places.
- **Researchers.** Code the sequence, not just the function. Counting dashboard clicks would have made the three lessons look alike.

## Limitations

- Three teachers in one country and one school: enough for an existence proof of divergent enactment, not for prevalence.
- Purposive convenience sampling: all three already knew STEP, so the sample says nothing about teachers meeting such a tool for the first time.
- One task. Task 2 is open-ended by design, giving a dashboard more to work with than a closed item would.
- The coding scheme is the researchers' own construction on the FaSMEd framework; categories such as B2 carry interpretive weight, and another scheme could have drawn the boundaries elsewhere.
- No student outcome measures. Learning is inferred from revised expressions and from students initiating counter-examples: indicators of [[self-regulated-learning|self-regulation]] rather than achievement.
- The year-long professional development means these are not typical adopters, and two of the three taught over Zoom, so support and setting differ from ordinary conditions.

## Citation

Rohana-Touma, M., & Olsher, S. (2027). [*Beyond insights: Facilitating interactions with students' generative work using an interactive dashboard in the mathematics classroom*](https://doi.org/10.1016/j.lindif.2026.103033). Learning and Individual Differences, 133, 103033.
