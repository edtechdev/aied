---
title: "Motivational Dimensions, Satisfaction, and Preferences for Future ChatGPT-Supported Role-Playing in Higher Education"
doi: "10.1016/j.caeo.2026.100439"
created: "2026-12-06T08:17:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
sources: ['raw/papers/geyer-stampfl-role-playing-chatgpt-motivation-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [survey]
level: [higher ed, graduate]
audience: [instructors, instructional designers, researchers]
pedagogy: [motivation, experiential-learning]
technology: [generative-ai, conversational-ai]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-06"
    agent: hermes-agent
evidence_context: educational
source_depth: full text
---

> **Synthesis:** Experiential pedagogies are often justified by [[motivation|motivation]] rather than by measured learning, and Geyer and Stampfl test that justification for one popular format: a discipline-specific negotiation role-play run with ChatGPT. In a post-intervention survey of 168 Master's students across three Austrian programs, they measured the four ARCS dimensions — attention, relevance, confidence, satisfaction — and asked whether relevance predicts wanting more such assignments once satisfaction is controlled. Attention and relevance predicted satisfaction while confidence did not, but the predictors were so intertwined that roughly half the explained variance was shared, and an exploratory factor analysis failed to reproduce the four ARCS factors at all. Two thirds of respondents (67.3%) wanted more ChatGPT role-plays, and that preference tracked all four dimensions — yet relevance added nothing over satisfaction in the logistic model.

## Key Findings
1. **Attention and relevance tracked satisfaction; confidence did not.** In a regression adjusted for study program, the two perceptual dimensions predicted satisfaction while confidence fell short of significance and was not robust to the choice of covariates.
2. **The motivational dimensions behaved as one factor.** Roughly half the explained variance was shared among the predictors, and a factor analysis failed to reproduce the four-dimension structure the instrument assumes.
3. **Two thirds of students wanted more ChatGPT role-plays.** Of 168 respondents, 113 said they would like similar assignments in other courses, and that group scored higher on all four dimensions with large differences.
4. **Preference tracked satisfaction rather than relevance.** Satisfaction predicted wanting more assignments strongly, and adding relevance did not improve the model, which undercuts the study's second hypothesis.
5. **The intervention is reproducible.** Discipline-specific negotiation prompts for three master's programs are published with the article, which is the part of an AI role-play that carries pedagogical weight.
6. **It measures motivational response, not learning.** No achievement outcome was collected, so the study speaks to how students felt about the exercise rather than to what they learned.

## Why a role-play, and why ChatGPT
The intervention embedded program-specific negotiation scenarios in three Master's programs — Business Process Engineering and Management (n = 78), E-Learning and Knowledge Management (n = 56) and Cloud Computing Engineering (n = 34) — during the summer semester of 2024. Students played one side of a negotiation against a [[conversational-ai|ChatGPT]] counterpart configured for their discipline, partly in synchronous online sessions and partly independently, then completed an adapted and translated Instructional Materials Motivation Survey. The design is a sensible use of [[experiential-learning|experiential learning]] at scale: a role-play that would otherwise need trained partners becomes repeatable, and the discipline-specific prompts are the part that does the pedagogical work. The appendix publishes the prompts per program, which makes the intervention reproducible in a way most motivational studies are not.

## Reading the ARCS result honestly
The paper's most useful move is to report what its own instrument failed to show. ARCS treats attention, relevance, confidence and satisfaction as a motivational sequence, and a confirmatory structure would have supported that reading; the exploratory analysis instead returned highly correlated facets that behave almost as one satisfaction factor. The authors follow the evidence and describe the dimensions as closely related rather than defending the model. That has a practical consequence for anyone using ARCS to evaluate an AI intervention: a post-test survey of this shape will tell you whether students liked the activity and felt it mattered, not which motivational lever produced the response, because the levers are not separable in the responses.

## What the null on relevance means
The second hypothesis is the more interesting failure. Relevance was expected to predict wanting more AI role-plays over and above satisfaction, on the theory that students value a task they see as professionally pertinent. It did not, while satisfaction predicted preference with an odds ratio of 5.13. Read alongside the factor-analysis result, the likely explanation is that relevance and satisfaction are not distinct in students' responses at all, so the regression is asking one construct to out-predict itself. The instructional implication is not that relevance does not matter; it is that a single post-intervention satisfaction survey cannot separate the two, and a study wanting to make that case needs pre-measures or a design that manipulates relevance independently.

## What this means for practice
- **Instructors.** Use discipline-specific role-play prompts and publish them, as this study does; the scenario text is the part of an AI role-play that carries pedagogical weight, and it is reusable across cohorts.
- **Instructional designers.** Do not treat a high satisfaction score as evidence that a role-play taught anything; this design measures motivational response and reported no learning outcome.
- **Faculty developers.** When evaluating AI activities, prefer a short pre/post design or a comparison task over a single post-test, because ARCS dimensions measured after the fact collapse into one another.
- **Researchers.** Report factor structure before building regression models on subscale scores; here the EFA result changes how the entire path model should be read.

## Limitations
- The design is a post-intervention cross-sectional survey with no control group, no pre-measure and no learning-outcome measure.
- All 168 participants came from three Master's programs at one Austrian [[higher-ed|university]] of applied sciences, and the role-play was a mandatory course component.
- The ARCS dimensions did not separate empirically, so the regression coefficients describe closely related facets rather than distinct motivational constructs.
- The survey relied on self-report, and the 2024 data collection predates the model versions students would use today.
- Satisfaction accounted for most of the preference effect, leaving the study unable to test its central claim about relevance as a distinct driver.

## Citation
Geyer, B., & Stampfl, R. (2026). [Motivational Dimensions, Satisfaction, and Preferences for Future ChatGPT-Supported Role-Playing in Higher Education](https://doi.org/10.1016/j.caeo.2026.100439). *Computers and Education Open*, 100439.
