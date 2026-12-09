---
title: "Brief instruction durably improves students' generative AI prompting skills but not academic performance"
created: "2026-12-03T01:38:00-05:00"
updated: "2026-12-03T01:38:00-05:00"
type: article
authors: ["Ruiwei Xiao", "Runlong Ye", "Xinying Hou", "Jessica Wen", "Harsh Kumar", "Michael Liut", "John Stamper"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-81859-2"
published: "2026"
evidence_context: educational
foundations: [ai-literacy, framing-ai-use-for-students]
pedagogy: [icap-framework, self-efficacy]
technology: [generative-ai, llm, prompt-engineering]
methods: [rct, quantitative-research]
assessment: [learning-gains]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, faculty developers, researchers]
page_kind: [evaluation]
research_method: [experiment]
sources: ["raw/papers/xiao-brief-instruction-prompting-skills-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Xiao and colleagues (2026) report a semester-long [[rct|randomized controlled trial]] in a first-year [[cs-education|computer science]] course testing four ways of teaching students to prompt [[generative-ai|generative AI]] for learning rather than answers. All four approaches, from a two-sentence reminder to a 37-minute constructive task, produced gains in learning-oriented prompting that persisted six weeks later, and the size of the gain rose with the engagement the instruction demanded: 8 percentage points at the lowest level against 51 at the highest. Students in every condition also reported sustained voluntary use, and their confidence rose in step with their measured skill. Final examination scores did not differ between conditions, which the authors read as a boundary at the pathway from prompting skill to [[learning-gains|achievement]] rather than a failure of the instruction.

*Randomized controlled trial in CSC108, an introductory programming course at the University of Toronto Mississauga. All 1,024 enrolled students were assigned to one of four conditions; 431 completed all four study phases and formed the analytic sample. Prompt-writing was scored against a six-component [[rubrics|rubric]] at pre-test, immediately after the intervention, and in a paper-and-pencil delayed post-test inside the final examination.*

## Key Findings

1. **Every approach raised learning-oriented prompting, and the gains held.** Mean immediate gains ran from 8 percentage points in the two-sentence reminder condition to 51 in select-then-write; at the end-of-semester post-test, within-condition gains were still between 6 and 24 points.
2. **The briefest message was enough to change prompts durably.** Students who read only a two-sentence reminder that GenAI should act as a tutor rather than an answer source gained 8 points immediately and 6 at the final examination, with no booster sessions or in-course reinforcement.
3. **Gains scaled with the designed engagement level.** Immediate gains were 8 points after the reminder, 39 after scenario-based reading, 45 after component selection, and 51 after select-then-write; Conditions 2–4 each beat Condition 1, Condition 4 beat Condition 2, and Conditions 3 and 4 did not differ.
4. **The reminder moved only the components its message implied.** Condition 1's gains concentrated in [[guardrails|guardrails]] (+21.7 points) and the tutoring protocol (+22.3), with little movement elsewhere (−5.2 to +7.8); the instructed conditions added 32–60 points on the AI's role and the learner's level, both near-zero at baseline (≤ 3%).
5. **Students kept prompting for learning on their own.** [[self-report-measures|Self-reported]] voluntary use exceeded "once per week" in every condition (means 3.50 to 3.83 on a 5-point scale); the only pairwise difference was higher use after the brief reminder than after component selection.
6. **Confidence grew with skill rather than outrunning it.** Confidence gains were 0.60 to 0.69 in the instructed conditions against 0.17 after the reminder, and individual confidence gains were positively correlated with individual prompting gains.
7. **Examination performance did not move.** Final examination means were 67.2%, 70.8%, 69.1%, and 71.0%; every pairwise difference fell within ±7.6 percentage points, although equivalence within a stricter ±5-point margin could not be established for most comparisons.

## Four instructional options, one policy sentence

The study is designed around a practical mismatch. Institutions have adopted policies asking students to use GenAI "for learning, not solutions", but a policy statement does not tell a student how to write a query that elicits an explanation instead of an answer. The authors operationalize the target as *learning-oriented* [[prompt-engineering|prompting]] across six components — the AI's role, the learner's level, the problem context, difficulty identification, guardrails, and a tutoring protocol — and then build four conditions that occupy ascending levels of the [[icap-framework|ICAP]] hierarchy: a passive reminder, passive [[worked-examples|worked examples]] in comic scenarios, active selection of each component from three options, and constructive select-then-write with automated [[feedback|feedback]] on each component.

The conditions differed substantially in cost, from a median 0.89 minutes to 36.92 minutes on task. That difference matters because it would explain the gradient without invoking engagement at all; controlling for log-transformed time-on-task left the between-condition differences significant and essentially unchanged, and time predicted immediate gains only weakly and delayed gains not at all. The authors are careful about what that leaves: because the conditions also differed in how much of the framework they exposed students to, the gradient reflects the package of design features rather than a pure manipulation of cognitive engagement, and no direct manipulation check was collected.

## What the six components separated

Component-level scoring is where the study becomes usable for teaching. The six components did not move together, and their pattern sorts them into three groups with different instructional implications. Students arrived already supplying difficulty identification and problem context — pasting code and describing the error is how novices naturally ask for help — at 54–61% of the component maximum, and those two showed the smallest gains and no detectable advantage by the end of the semester.

The tutoring protocol improved after the reminder alone, and the instructed conditions added more immediately, but those gains faded to roughly the reminder's level by week 13. Specifying a [[pedagogy|pedagogical]] strategy, the authors suggest, may exceed what a single brief exposure can sustain, and might be better delegated to the system while the student chooses the kind of support they want. The third group is where instruction paid: specifying the AI's role, guardrails, and the learner's level started near zero and gained 32–60 points in the instructed conditions. At the delayed post-test, gains in the learner's level and the tutoring protocol remained above zero in all four conditions, while the AI's role and guardrails decayed most sharply after worked examples — from 48.2 to 5.1 points for the AI's role in Condition 2.

## The path from prompting skill to achievement

The null on examination performance is the paper's most consequential result, and its durability rules out the easy explanation that the intervention was too weak to matter. Two downstream antecedents are offered for why skill did not become achievement. The first is frequency: benefits accumulate only with exposure, and in these data voluntary use was high everywhere but did not follow the engagement gradient, so the conditions that built the most skill did not use it more. The second is interaction quality, which the study did not measure: a well-constructed prompt only opens a tutoring dialogue, and what the student does inside that dialogue decides whether learning follows.

The voluntary-use numbers complicate a common design assumption. Easier use is usually assumed to mean more use, and the brief reminder did report higher use than the demanding component-selection condition — but select-then-write, the most effortful condition, sustained use as high as the reminder. The authors conclude that effort alone does not determine uptake and that the next study needs naturalistic chat logs for dosage and coded student turns for interaction quality, so that a mediation design can test the pathway this trial leaves open.

## What this means for practice

- **Instructors.** Treat a one-line policy reminder as a floor rather than a gesture: telling students to use the tool as a tutor, not an answer source, shifted their prompts for six weeks at a cost of seconds. Say it when you announce the course [[educational-policy-ai|AI policy]], and say why.
- **Instructors.** Choose the longer option by the time you can spend. Worked examples cost about three minutes and returned a 39-point immediate gain; component selection returned 45 points in under a third of select-then-write's time; the 37-minute select-then-write session produced the largest and most durable gains, including 24 points at the end of the semester.
- **Faculty developers.** Build the six components into the materials you already distribute. The components students never supply on their own — the AI's role, the learner's level, and guardrails — are the ones that need to be named explicitly, and naming them is the part a policy document can do cheaply.
- **Researchers.** Do not treat a prompting-skill gain as a learning gain. Pair any prompt-quality measure with a dosage measure and a coded measure of what students do inside the dialogue, or the achievement question stays unanswered.

## Limitations

- The trial ran in one introductory programming course at one institution, with 431 of 1,024 allocated students in the analytic sample and an optional extra-credit delayed post-test, so the estimates describe that course rather than [[higher-ed|higher education]] generally.
- The outcome rubric was derived from the same six-component framework that organized the instruction, so the gains measure adoption of that framework; no student saw the rubric at any test, and pre-test scores averaging 24% of the maximum indicate the target behaviors were rare without instruction.
- The tests measured whether students could write a learning-oriented prompt when asked, not whether they did so in ordinary coursework, and voluntary use was a single self-report item asking about any context, which cannot separate use in CSC108 from [[transfer-of-learning|transfer]] elsewhere.
- The four conditions differed in duration and depth of exposure as well as in designed engagement, and no direct manipulation check was collected, so the engagement gradient is not isolated from those differences.
- The delayed post-test was a single question on a topic the course had not covered, which limits the component-level comparison at follow-up.
- The one gender interaction was exploratory, did not survive correction across the moderation models, and rested on a skippable survey item and a small subgroup.

## Citation

Xiao, R., Ye, R., Hou, X., Wen, J., Kumar, H., Liut, M., & Stamper, J. (2026). [Brief instruction durably improves students' generative AI prompting skills but not academic performance](https://doi.org/10.1038/s41598-026-81859-2). *Scientific Reports*.
