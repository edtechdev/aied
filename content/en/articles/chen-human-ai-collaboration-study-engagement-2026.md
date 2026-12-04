---
title: "From human–AI collaboration quality to GenAI-supported study engagement: a four-wave examination of the responsibility–feedback pathway"
created: "2026-12-04T09:24:00-05:00"
updated: "2026-12-04T09:24:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/chen-human-ai-collaboration-study-engagement-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study]
discipline: [engineering education]
level: [undergraduate, higher ed]
audience: [instructors, researchers, instructional designers]
pedagogy: [student-engagement, self-regulated-learning]
technology: [generative-ai]
assessment: [feedback, feedback-literacy]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: [human-ai-collaboration, agency]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Chen followed 492 [[undergraduate-education|undergraduates]] at a Chinese [[engineering-education|engineering]] university through four surveys spaced two weeks apart, asking whether the quality of their [[human-ai-collaboration|human–AI collaboration]] with [[generative-ai|generative AI]] predicted later [[student-engagement|study engagement]]. Collaboration quality at Time 1 was associated with cognitive responsibility two weeks later (β = 0.371), cognitive responsibility with [[feedback-literacy|feedback uptake quality]] at Time 3 (β = 0.419), and feedback uptake with engagement at Time 4 (β = 0.291). The direct path from collaboration quality to engagement was not significant; the association ran through the two mediators, which places [[feedback]] use and [[agency|cognitive responsibility]] rather than tool exposure at the center of the account.

## Key Findings

1. **Collaboration quality predicted later cognitive responsibility.** Time 1 collaboration quality was associated with Time 2 cognitive responsibility after controlling for baseline responsibility and covariates.
2. **Cognitive responsibility predicted feedback uptake.** Time 2 responsibility was associated with Time 3 feedback uptake quality, and the model explained 50.5% of that outcome's variance.
3. **Feedback uptake predicted engagement.** Time 3 feedback uptake quality was associated with Time 4 study engagement beyond baseline engagement.
4. **The direct path dissolved.** The remaining Time 1 collaboration-quality association with Time 4 engagement was not significant, while the serial indirect path through both mediators was.
5. **Use frequency was not the whole story.** Time 1 GenAI use frequency also predicted each later outcome, but collaboration quality added a distinct association with responsibility and, through it, with feedback uptake and engagement.

## What four waves can show about ordering

The design measured each construct at a different wave rather than all at once: collaboration quality and baseline levels at Time 1, cognitive responsibility at Time 2, feedback uptake at Time 3, and engagement at Time 4. That ordering, plus controls for each construct's baseline, rules out the simplest reverse reading in which engaged students merely report better collaboration at the same moment.

The baseline-controlled latent model fit well on most indices (CFI = 0.988, TLI = 0.987, RMSEA = 0.016), though SRMR = 0.092 suggested residual misfit. The serial pathway was significant while the direct path was not, which is the pattern the authors predicted: collaboration quality works on engagement through what students take on and what they do with feedback, not as a direct mood effect.

## Why feedback uptake is the hinge

The middle of the chain is the most actionable part. Cognitive responsibility here means students treating the work as theirs to direct, and feedback uptake quality means they can interpret evaluative feedback and act on it rather than merely receive it. The model gives that pair a larger role than raw use: responsibility carried a 0.419 path to feedback uptake, and feedback uptake carried a 0.291 path to engagement.

For [[self-regulated-learning|self-regulated learning]], the result is a concrete mechanism rather than a slogan. An AI that produces feedback does not by itself create engagement; the student has to hold responsibility for judging and using it. That is consistent with the broader finding that [[feedback]] only works when learners have the [[feedback-literacy|literacy]] to read it, and it suggests that interventions aimed at engagement should target the uptake step directly.

## Frequency of use versus quality of collaboration

Time 1 use frequency predicted later responsibility (β = 0.286), feedback uptake (β = 0.151), and engagement (β = 0.137), so more use was not irrelevant. But the collaboration-quality paths survived alongside it, and the authors argue that frequency is a behavioral count whereas quality captures whether the exchange was organized around the student's thinking.

This distinction matters for institutions tempted to measure adoption by logins or prompts sent. The data cannot say that one kind of collaboration is better than another, because quality was [[self-report-measures|self-reported]] on a single instrument and not observed. They do support treating quality as a separate variable worth measuring, rather than assuming that heavier use is the goal.

## What self-report leaves open

Every focal construct is a questionnaire response, and feedback uptake is reported practice rather than observed revision. The authors note that the study did not include separate measures of general self-regulated learning, feedback literacy, or learner agency, so it cannot show that cognitive responsibility explains variance beyond those related constructs.

The four-wave spacing also means students could report on different courses and tasks at each wave, and task difficulty or teacher guidance could move with the measures. The final sample was 492 of 577 eligible students (85.3%), with no significant attrition differences on observed baseline variables, but the design remains observational and cannot establish that changing collaboration quality would change the chain.

## What this means for practice

- **Instructors.** Design AI-supported work so students must judge and revise what the tool produces, rather than only collect answers; the feedback-uptake step is where the engagement association runs.
- **Instructional designers.** Build prompts and task structures that keep responsibility with the student, such as requiring a stated rationale before accepting an AI suggestion.
- **Administrators.** Do not evaluate AI initiatives by usage counts alone; pair adoption metrics with measures of how students collaborate and what they do with feedback.
- **Researchers.** Add observed revision logs or interaction records to the self-report chain, and test whether the pathway holds when tasks are held constant across waves.

## Limitations

- The design is observational; the authors state that experimental or intervention work is needed before the pathway can be read causally.
- All focal measures are self-report, with common-method, social-desirability, and recall risks; feedback received and feedback used were not independently verified.
- Not every construct was measured at each wave, which limits tests of reciprocal associations and leaves stable between-student differences as a rival explanation.
- Participants came from one engineering-oriented university, the sample was predominantly male, and students could report on different academic tasks across waves.

## Citation

Chen, Y. (2026). [*From human–AI collaboration quality to GenAI-supported study engagement: a four-wave examination of the responsibility–feedback pathway*](https://doi.org/10.3389/fpsyg.2026.1999386). Frontiers in Psychology, 17, 1999386.
