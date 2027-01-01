---
title: "Self-Efficacy, Cognitive Load, and Technology Acceptance as Correlates of Design Outcomes in AIGC-Assisted Design Education"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-21"
type: article
authors: ["Dong, J.", "Jiang, H."]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.1996518"
source_url: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1996518/pdf"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [design education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers]
foundations: []
pedagogy: [cognitive-load-theory]
technology: [generative-ai]
assessment: [rubrics]
ethics: []
sources: ["raw/papers/dong-self-efficacy-cognitive-load-aigc-design-education-2026.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Dong and Jiang (2026) asked 114 sophomore design majors to complete one standardized 120-minute design task with Midjourney v6 and ChatGPT, then measured self-efficacy, [[cognitive-load-theory|cognitive load]], and technology perceptions. Four design professors blind-scored the finished work, and partial least squares modeling related the scores to the survey answers. Perceived usefulness had the strongest association with design outcomes, while perceived ease of use showed a small negative link. Self-efficacy was associated with more germane and less extraneous load, and germane load ran through usefulness to design quality. Extraneous load was unrelated to technology perceptions. The model explained about a fifth of the variance in outcomes, with no control group and one time point, so the paths describe a single cohort's associations rather than effects of AIGC.

## Key Findings

1. **Perceived usefulness was the strongest correlate of design quality.** Among the modeled variables, its path to the experts' score was the largest, and self-efficacy's link to quality ran partly through it.
2. **Ease of use had a small negative association with quality.** Students who rated the tools easier to use tended to receive slightly lower scores, a result the authors call preliminary.
3. **Self-efficacy went with more germane load.** Students who were more confident about AIGC-assisted designing reported more mental effort devoted to making sense of the task.
4. **Germane load was linked to usefulness and ease.** It also carried indirect associations from self-efficacy to both technology perceptions.
5. **Extraneous load did not predict technology perceptions.** It was unrelated to either usefulness or ease of use, against the authors' hypothesis.
6. **The pathways ran in sequence.** Self-efficacy, germane load, usefulness, and design quality formed a significant chain, with usefulness and germane load as successive links.
7. **The model explained little of the outcome.** Roughly a fifth of the variance in design scores was accounted for, so most differences between designs lay elsewhere.

## The task and the sample

Participants were 114 sophomore design majors at a Chinese university, 76.3% of them female, with a mean age of 20. They had all taken design coursework, and about half described their AI use as occasional. Each attended a 120-minute computer-lab session in five phases: consent and background, a 20-minute standardized tutorial on Midjourney v6 or ChatGPT, the design task, a questionnaire, and submission.

The task was to create an IP design around a set theme, producing a main illustration and a three-view drawing with the tools, plus a description of no more than 200 characters. Research assistants were present but gave no design guidance, and prompt or generation attempts were unlimited. Questionnaires measured [[design-education|design self-efficacy]] in four items adapted from creative-work and AI self-efficacy scales, [[cognitive-load-theory|cognitive load]] in nine items covering intrinsic, extraneous, and germane load, and perceived usefulness and ease of use in four items each after Davis. Intrinsic load was measured but left out of the structural model, a decision the authors attribute to sample size and model parsimony.

Within two weeks, four design professors who were blind to participants' identity and conditions scored each submission for Novelty, Aesthetics, and Consistency on a seven-point rubric. Inter-rater agreement was 0.833 overall, weakest for Consistency. Analysis used PLS-SEM in SmartPLS 4.1 with 5,000 bootstrap resamples.

## What the model showed

The direct paths were uneven. Perceived usefulness was the strongest positive correlate of the design score; perceived ease of use had a negative path, and self-efficacy related to usefulness and ease of use only modestly. Self-efficacy also associated with lower extraneous load and higher germane load. In turn, germane load associated with both usefulness and ease of use, while extraneous load associated with neither.

Indirect associations supported three chains: self-efficacy through usefulness to design quality, germane load through usefulness to quality, and self-efficacy through germane load and usefulness to quality. The model's explanatory power was modest: it accounted for about 21% of the variance in design scores, and its predictive fit was near zero. The authors also report that their sample fell slightly below an a priori requirement for the most complex part of the model, and a post-hoc check indicated low power for small effects.

## Why ease of use may not track quality

The negative ease-of-use path is the result the paper spends most of its discussion on, and it keeps the claim small. The authors note that the acceptance model was built to explain whether people use a technology, not how well they design with it, so a negative association with quality is not a refutation. Their proposed reading is that a very easy interface may invite reliance on default outputs and less deep processing. Nothing in this design measures iteration, revision, or attention, so that mechanism remains an inference.

The same caution shapes the extraneous-load result. A standardized, familiar tool interface may compress differences between students, so extraneous load has little room to predict perceptions; low statistical sensitivity is an alternative explanation. The practical emphasis the authors draw is to treat [[generative-ai|AIGC]] as a subject of design reasoning rather than as a button: students who understand what the tool is good for, and where it fails, may engage more germane effort. The experts' [[rubrics|rubric]] is a further constraint, since Consistency had the lowest agreement and the authors report a sensitivity check on that dimension.

## What this means for practice

- **Instructors.** Teach why a tool suits a design decision, not only where its controls are; usefulness, not ease, was the quality correlate here.
- **Instructional designers.** Build tasks that require explaining, revising, or rejecting generated output, so that germane effort has somewhere to go.
- **Administrators.** Read low effort ratings with care: a tool students find easy may still not be supporting the thinking the course is for.
- **Researchers.** Replicate with a control group, more than one task, and behavioral traces of iteration before treating the ease-of-use path as a mechanism.

## Limitations

- A single group measured once after one task, with no control condition, so causality, temporal order, and reverse paths are unresolved.
- The sample was 114 students at one institution in one major, below the authors' own a priori target, with limited power for small effects.
- Intrinsic load was measured but excluded from the model, and the authors lack data on prior expertise, creativity, and task familiarity.
- Common-method bias was checked with Harman's test and collinearity diagnostics but not a marker variable; both the outcome variance explained and the model's predictive fit were low.
- Design quality rested on four experts with moderate agreement on two dimensions, and only one task type was scored.

## Citation

Dong, J., & Jiang, H. (2026). [*Self-Efficacy, Cognitive Load, and Technology Acceptance as Correlates of Design Outcomes in AIGC-Assisted Design Education*](https://doi.org/10.3389/fpsyg.2026.1996518). *Frontiers in Psychology*, 17, 1996518.
