---
title: "From Time-Saving to Skill-Building: Evaluating a Theory-Informed AI Lesson-Planning Coach in Teacher Education"
created: "2026-12-18T09:20:15-05:00"
updated: "2026-12-31T14:25:00-05:00"
type: article
authors: ["Sims, C.", "Vernholz, M.", "Treagust, D. F."]
venue: "Education Sciences"
published: "2026-12-16"
doi: "10.3390/educsci16122162"
source_url: "https://doi.org/10.3390/educsci16122162"
evidence_context: educational
foundations: [ai-literacy]
pedagogy: [self-efficacy, tpack, scaffolding, reflection]
technology: [generative-ai, conversational-ai]
assessment: [feedback]
methods: [quantitative-research, mixed-methods-research]
discipline: [teacher education]
level: [higher ed]
audience: [instructors, faculty developers, researchers]
page_kind: [evaluation]
research_method: [quasi-experiment]
sources: ["raw/papers/sims-ai-lesson-planning-coach-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Sims, Vernholz, and Treagust (2026) tested whether a theory-informed AI Lesson-Planning Coach could strengthen pre-service [[teacher-role|teachers]]' planning without [[writing-education|writing]] their lesson plans. In an Australian quasi-experimental pre–post comparison, 27 matched pre-service teachers with Coach access gained more than 35 in a non-equivalent control offering on [[tpack|TPACK]] [[self-efficacy|self-efficacy]] and lesson-planning confidence after adjusting for baseline scores. Most Coach users described judging the [[feedback|feedback]] selectively, accepting, adapting, or rejecting suggestions, and observed engagement with the tool tracked larger gains among the 16 who shared transcripts. A German transfer study showed the same feedback architecture held in vocational [[teacher-education|teacher education]]. The authors argue that the value of [[generative-ai|generative AI]] in planning depends on what role the tool is permitted to play: [[scaffolding|scaffolding]] professional reasoning rather than producing the finished artifact.

## Key Findings

1. **Feedback beats replacement.** A Coach built to critique plans rather than generate them was associated with larger gains than the standard unit alone.
2. **Gains concentrated in technology domains.** Additional TPACK gains appeared in the technology-related domains, while pedagogical and content knowledge improved in both groups.
3. **Students evaluated the advice.** Twenty of 27 Coach users described accepting some suggestions while rejecting or adapting others to fit their year level, learners, or pedagogy.
4. **Engagement tracked gains.** Among the 16 participants who shared transcripts, more captured interaction was associated with larger gains in both TPACK self-efficacy and confidence.
5. **Revision went deeper.** Coach users more often described substantial revisions, especially to differentiation and success criteria; control participants made smaller adjustments to timing and assessment.
6. **The architecture transferred.** In German vocational teacher education, the adapted Coach kept its feedback structure and proposed 378 revisions, mostly on diagnostics, goals, and differentiation.
7. **The tool was a GPT.** The Coach ran as a custom GPT in ChatGPT on GPT-5 during the study, constrained by a system prompt that prohibited writing complete lesson plans.

## What the study tested

The study tracked two offerings of the same lesson-planning unit at an Australian [[higher-ed|university]] in 2026: one with access to the Coach and one without, taught by the same coordinator with different tutors. The Coach is a custom GPT in ChatGPT, running on GPT-5, that rates a submitted plan against rubric dimensions, gives mastery feedback, shows a worked example, and proposes a small number of revisions per cycle. Participants completed the [[self-efficacy|TPACK self-efficacy]] questionnaire and a single lesson-planning confidence slider before and after. Because allocation was by teaching offering rather than random, and the offerings differed in delivery mode and survey procedure, the authors used baseline-adjusted comparison of post scores and reported sensitivity analyses. Of 141 baseline respondents, 62 had matched pre- and post-surveys.

## What changed for pre-service teachers

Both offerings improved, but the Coach offering improved more: an adjusted 0.20 points on TPACK overall (d = 0.69) and 4.8 points on confidence (d = 0.86). The pattern across domains was the clearest result: adjusted differences were large in technological, pedagogical-content and technological-content domains and close to zero in pedagogical and content knowledge. That is not because the Coach weighted technology above other feedback dimensions, but because every cycle asked participants to consider media alongside methods and content, making technology integration a regular planning decision. Reliable improvement on the technology-integration composite was more than three times as common in the Coach offering. It is worth reading this as [[self-efficacy|perceived capability]], since the outcome measures were [[self-report-measures|self-report]] and not linked to the quality of submitted plans.

## Judgment, revision, and the boundaries of the design

The qualitative evidence is the study's strongest contribution. Twenty of 27 Coach users described weighing advice rather than complying with it, rejecting suggestions pitched at the wrong year level or inconsistent with their professional judgment. Eleven described substantial plan revisions (41%) against six in the control group (17%). Coach users attributed rising confidence to being able to justify and defend decisions, or to the back-and-forth itself; control participants more often attributed it to checking the plan against criteria. Some participants became less confident after noticing weakness in their plans, and one participant's written account disagreed with an eight-point slider increase, a reminder that confidence measures can mask calibration. In Germany, the Coach was adapted for vocational teacher education by adding action orientation, and its 378 proposed revisions were mostly about diagnosing prior knowledge, making goals measurable, and planning for learner differences.

## What this means for practice

- **Faculty developers.** Constrain generative AI to critique and [[feedback|feedback]] on plans rather than generate them, and write the theory the tool should use into its system prompt. Treat planning time and revision quality as the [[productivity-and-workload|productivity]] outcomes.
- **Teacher educators.** Present the Coach as a source of advice to be judged, and require a brief rationale for each suggestion accepted, adapted, or rejected as assessable evidence of professional reasoning.
- **Instructors.** Require diagnostic steps and observable success criteria to be explicit in the plans students submit for review; these were the areas where the Coach's proposed revisions and participants' substantial edits clustered.
- **Program leaders.** Retain a common feedback architecture across contexts but adapt the curriculum parameters, as the German vocational implementation did.

## Limitations

- The Australian comparison involved one offering per condition with non-random allocation, and the offerings differed in delivery mode and survey procedure.
- Only 27 of 106 baseline respondents in the Coach offering completed matched post-surveys; the authors report equivalence with non-completers on TPACK overall and a tipping-point check.
- Outcomes were self-reported perceptions of capability, not observed lesson quality or independent assessment of plans.
- The German phase had nine participants and no control group, and was analyzed as a transfer study rather than a comparison.
- The Coach's validity of feedback was not judged by experts, and both samples were older than typical school-leaver cohorts, limiting generalization.
- The tool ran on GPT-5 during the study, so results are specific to that model and prompt version.

## Citation

Sims, C., Vernholz, M., & Treagust, D. F. (2026). [*From Time-Saving to Skill-Building: Evaluating a Theory-Informed AI Lesson-Planning Coach in Teacher Education*](https://doi.org/10.3390/educsci16122162). *Education Sciences, 16*(12), 2162.
