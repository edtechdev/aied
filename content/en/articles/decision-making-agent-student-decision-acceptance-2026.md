---
title: "Teacher or Artificial Intelligence? The Effect of Decision-Making Agent on Junior High School Students' Decision Acceptance: A Moderated Mediation Model"
created: "2026-09-30T13:47:09-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
sources: ['raw/papers/10.3390_bs16071227.md']
confidence: high
published: "2026"
doi: "10.3390/bs16071227"
page_kind: [evaluation]
research_method: [experiment]
discipline: [math education]
level: [middle school]
audience: [instructors, assessment designers, researchers]
foundations: [ai-education, human-ai-collaboration, teacher-role, theories-and-frameworks, limitations-in-aied-research]
pedagogy: [student-ai-interaction, student-experience, social-emotional-learning]
technology: [ai-technologies, human-in-the-loop-ai]
assessment: [automated-assessment, feedback, self-report-measures, evaluative-judgment]
methods: [quantitative-research]
ethics: [trust, explainable-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Zhang, Fan, and Qi ran a 2 (decision-making agent: [[teacher-role|teacher]] vs. AI) × 2 (explanatory [[feedback|feedback]]: with vs. without) between-subjects experiment with 250 seventh-grade students in a city in Henan Province, China, who read a vignette in which a mathematics exercise was graded 6 out of 10 either by their regular teacher or by an automated system. Students reported significantly higher decision acceptance and perceived fairness for teacher-made decisions than for AI-generated ones, and perceived fairness partially mediated the agent–acceptance link, carrying 67.52% of the total effect. Explanatory feedback moderated only the path from the decision-making agent to perceived fairness, and it widened rather than closed the human–AI fairness gap. The most important qualification is that fairness and acceptance were [[self-report-measures|self-report measures]] taken at a single time point, so the mediating pathway is correlational, and the 6 out of 10 score keeps every finding inside an unfavorable-outcome condition.

## Key Findings

- **Teacher-made decisions were accepted more than AI-made decisions.** Students accepted a decision graded by their teacher far more readily than the same score delivered by an automated system, and the gap was large and statistically reliable.
- **Perceived fairness showed the same gap.** Teacher decisions were rated fairer than AI decisions, and the difference was reliable.
- **Perceived fairness partially mediated the effect, carrying most of it.** Fairness carried about two-thirds of the relationship between who decided and whether students accepted the decision, with the rest running directly from the agent to acceptance. How much fairness mediated depended on whether explanations were given.
- **Explanations raised both outcomes but did not close the agent gap.** Explanations raised acceptance on their own, in both the teacher and the AI conditions, while their interaction with the agent was not significant for acceptance.
- **On fairness, explanations widened the gap instead.** The interaction on fairness was significant: teacher decisions gained substantially in perceived fairness when explanations were added, while AI decisions barely moved.
- **The mediating pathway was significant only when explanations were present.** The pathway through fairness was reliable only when explanations were present; without them it could not be distinguished from zero, though a direct effect remained in both groups.

## How the study was run

The authors recruited 258 seventh-grade students and excluded 8 for failing manipulation checks or answering every item identically, leaving 250 (126 boys, 50.40%; 124 girls, 49.60%; mean age 13.27 years). An a priori power analysis with effect size f = 0.25, α = 0.05 and power 0.85 set the minimum sample at N = 146. Randomization was by intact class rather than by individual: four complete classes were each assigned one condition, so all students in a class received the same treatment. The vignette described a medium-difficulty mathematics homework exercise scored 6 out of 10, with the grading source (regular math teacher or automated AI grading system) and the presence of a written explanation as the only manipulated factors. Perceived fairness was a two-item, 5-point scale (Cronbach's α = 0.90) and decision acceptance a four-item, 7-point scale (α = 0.89); the four core items yielded KMO = 0.82 and a Bartlett test of χ² = 602.31, df = 6, p < 0.001. Familiarity with AI and frequency of AI usage served as covariates, and the moderated mediation model was estimated with PROCESS Model 8 in SPSS 26.0 using 5000 bootstrap resamples.

## Why explanations did not close the gap

The authors read the pattern as a boundary condition rather than a failure of transparency. In their account, [[secondary-education|junior high]] students already hold stable trust in teachers built through daily classroom interaction, so a teacher's decision is accepted with or without an explanation, while a single scoring rationale cannot dislodge a standing perception of algorithmic evaluation as cold and rule-bound. Providing explanations is argued to make the two logics visible side by side — a teacher's contextual, person-aware reasoning against an algorithm's mechanical derivation — which sharpens the [[evaluative-judgment|evaluative judgment]] contrast and enlarges the differential fairness perception instead of narrowing it. The result qualifies the assumption behind much [[explainable-ai|explainable AI]] work, that disclosure reliably levels the field between human and automated [[automated-assessment|automated assessment]].

## What this means for practice

- **Assessment designers.** Keep a teacher in the loop for grading decisions that carry weight: the acceptance gap persisted at every level of explanation, and the authors recommend reserving final decision authority and interpretation power for teachers rather than handing it to an automated system.
- **Assessment designers.** Provide written rationales for scores anyway. Explanatory feedback raised acceptance and lifted perceived fairness in both conditions, even though it did not equalize them.
- **Educational technology developers.** Do not treat interpretability as a substitute for relationship, as [[educational-technology-developers|edtech developers]] are learning. Clear, specific grading criteria are still worth building, but the study's pattern suggests they will not by themselves close a gap rooted in students' trust in the person deciding.
- **Administrators.** Build [[ai-literacy|AI literacy]] alongside AI tools. The authors argue that a single evaluation experience does not reshape stable attitudes toward algorithms, and that acceptance shifts only through sustained, routine contact with AI in schoolwork.
- **Program leaders.** Evaluate acceptance, not only scoring accuracy. The mediating path shows that the same score can land differently depending on who is seen to have produced it.

## Limitations

- Perceived fairness and decision acceptance were self-reported at a single time point, so the mediation is correlational. The authors state that the experimental manipulation establishes the agent's temporal priority but that they cannot confirm perceived fairness causally shapes decision acceptance, and reverse or reciprocal relationships remain possible.
- The sample was one grade-seven cohort in a single city in Henan Province, tested with a scenario-based vignette about standardized mathematics homework scoring, so the findings should not be generalized to other regions, grade levels or to subjective decisions such as [[well-being|mental health]] assessment or rewards and sanctions.
- The teacher was the students' own regular teacher, so the human condition confounds the decision-maker's identity with long-term familiarity, interpersonal trust, classroom authority and [[discipline-specific-aied|subject-specific]] knowledge; the design cannot separate the pure effect of human versus AI from those accompanying variables.
- The decision was fixed at an unfavorable outcome, a score of 6 out of 10, and the authors note that favorable high scores may shrink the teacher–AI acceptance gap by weakening students' sensitivity to the decision-maker's identity.

## Citation

Zhang, Z., Fan, S., & Qi, C. (2026). [Teacher or Artificial Intelligence? The Effect of Decision-Making Agent on Junior High School Students' Decision Acceptance: A Moderated Mediation Model](https://doi.org/10.3390/bs16071227). *Behavioral Sciences*, 16(7), 1227.