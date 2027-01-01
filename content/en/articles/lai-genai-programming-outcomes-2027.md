---
title: "Exploring the impact of generative artificial intelligence assistance on programming learning outcomes"
created: "2027-01-01T05:55:00-05:00"
updated: "2027-01-01T05:55:00-05:00"
published: "2026-03-29"
type: article
authors: ["Lai, C.-H.", "Lin, C.-Y."]
venue: "Educational Technology & Society"
doi: "10.30191/ETS.202701_30(1).RP07"
source_url: "https://doi.org/10.30191/ETS.202701_30(1).RP07"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: []
pedagogy: [cognitive-load-theory, scaffolding, motivation]
technology: [generative-ai, llm]
assessment: []
ethics: []
sources: ["raw/papers/lai-genai-programming-outcomes-2027.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Lai and Lin (2027) report a single-session pre–post study of a [[generative-ai|generative-AI]] programming assistant in an introductory C course. Thirty-five first-year [[higher-ed|university]] students used a system with Hint, Debug, and User-defined Question modes while external AI tools were blocked. Across 28 students with valid data, programming test scores rose from a mean of 25.63 to 39.32, while [[motivation|learning motivation]] and [[cognitive-load-theory|cognitive load]] showed no significant overall change. Exploratory cluster analyses suggested that students with lower initial motivation or lighter initial cognitive load benefited most. The study has no control group, a small sample, and only one short session, so it supports a hypothesis about learner differences rather than a causal claim about AI assistance.

## Key Findings

1. **Achievement improved after the AI-supported session.** Mean scores on parallel programming tests rose from 25.63 to 39.32 among the 28 students with valid data.
2. **Motivation did not change overall.** Mean ARCS motivation scores moved from 3.71 to 3.60 and the difference was not statistically significant.
3. **Cognitive load rose slightly but not significantly.** Mean reported cognitive load increased from 3.73 to 3.93 on a five-point scale.
4. **Students with low initial motivation showed the largest gain.** One cluster of five students improved significantly; clusters with higher initial motivation did not.
5. **Students with lighter initial cognitive load improved.** The low-load cluster of seven students improved significantly, while the moderate-load and high-load clusters did not reach significance.
6. **Use of AI functions was associated with scores.** A regression using AI-function usage accounted for about 93.5% of score variance, but with only 28 students and several correlated predictors this estimate is likely unstable.
7. **The authors recommend calibrated, autonomy-supportive scaffolds.** They argue that difficulty and information volume should be adjusted to learner readiness rather than delivering the same support to everyone.

## How the study was conducted

Participants were 35 first-year undergraduates (22 men, 13 women; average age 18) in a required C programming course covering syntax, functions, and pointers. All students completed one structured two-hour session with six programming tasks. They could use a research-provided assistant in three modalities: Hint gave heuristic step-by-step guidance, Debug diagnosed errors with explanations, and User-defined Question allowed contextual questions. External AI tools such as ChatGPT were prohibited during the session. The comparison was within-subject: the same students took parallel programming tests before and after the session. Twenty-eight students had valid data for the paired analyses.

The motivation measure followed the ARCS framework, with Attention, Relevance, Confidence, and Satisfaction subscales. Cognitive load was surveyed immediately before and after the session. The authors used a two-stage clustering procedure, combining hierarchical clustering with k-means refinement, to form groups based on pre-test motivation and pre-test cognitive load. They describe the subgroup results as exploratory because several clusters were very small.

## What the results showed

The pre-test achievement mean was 25.63 with a large standard deviation of 28.65; the post-test mean was 39.32 with a standard deviation of 30.83. A paired-samples test gave t = -2.069, df = 27, p = .048, with a mean difference of -13.69 and a standard deviation of 35.02. The wide spread means the group average masks substantial variation: some students scored near zero at both points, while others improved markedly.

The ARCS motivation composite declined from 3.71 to 3.60 (t = 1.022, p = .316). None of the four subscales differed significantly. Cognitive load rose from 3.73 to 3.93 (t = -1.892, p = .069), a change the authors describe as slight and not statistically significant but close to their threshold.

The [[motivation|motivation]] clusters were C1 (n = 5), C2 (n = 16), C3 (n = 2), and C4 (n = 5). Cluster 4, the lowest initial motivation group, improved significantly (t = -3.859, p < .05); the high-motivation cluster of five showed essentially no change (t = .074, p = .945). For cognitive load, the low-load cluster of seven improved significantly (p = .019), the moderate-load cluster of 17 did not reach significance (p = .052), and the high-load cluster of four showed no significant change (p = .507). These patterns align with a [[cognitive-load-theory|cognitive load]] interpretation and with [[scaffolding|scaffolding]] that should be calibrated to prior knowledge, but they are post hoc and based on very small groups.

The regression model predicting achievement from AI-function usage reported an R-squared of .935. That figure is unusually high for a 28-student sample with multiple correlated predictors and no held-out validation; it should be treated as an exploratory association, not an estimate of how much AI use explains learning.

## What this means for practice

- **Instructors.** Treat a short AI-assisted session as a possible support for students who begin with low motivation or low load, not as a universal intervention; do not assume it will lower cognitive load.
- **Instructional designers.** Offer Hint, Debug, and question modes as optional scaffolds, and calibrate task difficulty and the amount of AI explanation to learners' prior knowledge.
- **Researchers.** Use a comparison group, a delayed or transfer task, and a larger sample before claiming that AI assistance caused achievement gains; the current design cannot separate AI support from test practice and history.
- **Program leaders.** Monitor whether AI support reaches students who need it while keeping independent programming practice, because the study did not test whether students could solve unfamiliar problems alone.

## Limitations

- There was no control group: all students received the AI-supported session, so gains cannot be attributed to the AI assistance rather than practice, novelty, or the second test.
- The analytic sample was 28 of 35 students in one required course at one university, and the session lasted only two hours.
- Motivation and cognitive load were self-reported immediately before and after the session.
- Several clusters contained two to seven students; the subgroup comparisons are exploratory and underpowered.
- The study tested a custom system with external AI blocked, so results may not generalize to ChatGPT, Copilot, or open-ended AI use.
- The reported regression R-squared is likely inflated by the small sample and correlated predictors.

## Citation

Lai, C.-H., & Lin, C.-Y. (2027). [*Exploring the impact of generative artificial intelligence assistance on programming learning outcomes*](https://doi.org/10.30191/ETS.202701_30(1).RP07). *Educational Technology & Society, 30*(1), 126–140. https://doi.org/10.30191/ETS.202701_30(1).RP07
