---
title: "From Correlation to Causation in Educational Data Analysis: What Each Step Can and Cannot Tell Us"
created: "2026-12-21T22:45:53-05:00"
updated: "2026-12-21T22:45:53-05:00"
published: "2026-12-18"
type: article
authors: ["Chenxi Dong"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.30833"
source_url: "https://doi.org/10.48550/arXiv.2612.30833"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers]
foundations: [interpreting-and-applying-aied-research]
pedagogy: [motivation]
technology: [learning-analytics, machine-learning]
sources: ["raw/papers/dong-correlation-causation-educational-data-analysis-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [expectancy-value-theory, explainable-ai, interpreting-and-applying-aied-research, learning-analytics, machine-learning, motivation, quantitative-research, self-determination-theory]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Dong (2026) offers a tutorial for reading observational [[quantitative-research|data analysis]] in [[learning-analytics|learning analytics]] as three separate questions: how strongly a feature co-varies with an outcome, what remains after adjusting for background covariates, and when an adjusted number earns a causal reading. The author derives closed-form targets, examines a simulated cohort on study hours and [[motivation]] to show how linear adjustment leaves curvature-driven bias, and replaces the straight line with cross-fitted [[machine-learning|double machine learning]]. A second simulation is the sharper lesson: three temporal orderings that share the same joint distribution of the observed variables correspond to genuinely different effects, so the table alone cannot choose among them. Framed for [[interpreting-and-applying-aied-research|applied researchers]], the contribution is guidance on which claims each quantity supports, plus a reporting checklist. The qualification is that both demonstrations rest on stylized simulations with a single scalar covariate, independent sampling and error-free measurement, though the conceptual separation survives those simplifications.

## Key Findings
1. A raw association between study hours and exam scores overstates what an extra hour would earn, because motivated students study longer and score higher.
2. Linear adjustment for motivation removes the straight-line portion of that bias and leaves shared curvature in both residuals.
3. Cross-fitted double machine learning captures the bend, centers on the true effect, and produces intervals that mostly cover it.
4. An unbiased average slope can hide diminishing returns, so local contrasts matter where the return to a feature varies.
5. Three causal graphs that respect the measured time order can generate identical observational data while implying different effects.
6. No sample size can distinguish those graphs, so identification has to come from measurement dates, theory and sensitivity analysis.

## Where the raw slope imports motivation twice

Post-hoc attribution tools such as [[explainable-ai|SHAP]] describe how a fitted model uses its inputs; knowing that students who log in often get higher grades says nothing about whether requiring more logins would raise grades.

With no covariates the slope reduces to univariate OLS, the Pearson correlation rescaled by the ratio of standard deviations. In population terms it adds to the true effect a covariance term for the two background curves, divided by the variance of the feature. Here the true effect is 2.00 points per weekly study hour and the marginal target is 5.000.

Linear adjustment follows the Frisch-Waugh-Lovell theorem, regressing outcome residuals on regressor residuals after projection on the covariates. A straight line removes only the linear part of each background curve. Study hours rise steeply at low motivation and flatten at high motivation, and exam scores bend likewise, so shared curvature survives and pushes the adjusted target to 3.439. The error is misspecification, so a larger sample narrows the interval around the wrong value.

## What cross-fitting buys, and what one slope hides

In Study 1 the illustrative cohort of 2,000 students gives a marginal slope of 4.97, with r = 0.89; across 100 cohorts of 1,000 students it averages 5.01 against a true 2.00. Linear OLS averages 3.43 with coverage of 0%. Cross-fitted double machine learning fits the nuisance curves with five-fold natural cubic splines, averages 2.04, cuts RMSE from 1.440 to 0.106, and covers the truth in 92% of cohorts.

Plugging a flexible fit into the regression fails twice: regularization leaks bias into the slope, and scoring students on the curve that trained on them correlates it with random error. Cross-fitting predicts out of fold.

A clean average can still mislead. With diminishing returns the average slope stays at 2.00 at median motivation, yet moving from 6 to 7 hours adds 2.75 points while moving from 9 to 10 adds 1.25.

## One distribution, three causal effects

Three structural models in Study 2 respect temporal order and generate the same trivariate distribution. With baseline motivation as a confounder the adjusted slope is 2.01 and the true effect +2.00. With study practice building mid-term motivation the mediated path carries 3.0 points of the total of +5.00, so adjusting recovers only the direct part. With an unrecorded factor such as prerequisite mastery the adjusted slope is 1.92 and the true effect 0.00.

At 3,000 students per world the correlations are 0.889, 0.891 and 0.892, and Kolmogorov-Smirnov tests detect no difference. Survey dates exclude the mediation model when motivation was measured first; the unmeasured-confounder model survives. Choosing among them leans on theory about when motivation acts, such as [[expectancy-value-theory|expectancy-value]] accounts or [[self-determination-theory|self-determination theory]].

## A reporting checklist and what the tutorial adds

Four rules follow: state whether the goal is forecasting, adjusted description or intervention; report all three estimates with local contrasts where curvature is plausible; draw the graph before choosing controls, since omitting a confounder or adjusting for a mediator each cost about 3 points; and state untestable assumptions plainly.

The move from 5.00 to 3.44 to 2.00 is estimation, settled by flexible cross-fitted adjustment. The same 2.00 mapping onto effects of +2.00, +5.00 and 0.00 is identification, which no estimator settles.

## What this means for practice

- **Researchers.** Report marginal, linear-adjusted and cross-fitted estimates together, name the estimand, and justify the adjustment set from a graph built on measurement dates.
- **Learning analytics designers.** Label model attributions as descriptions of a fitted model and keep them out of any surface that implies what an intervention would pay.
- **Administrators.** Treat a dashboard slope as a description of who studies more until the institution can show a defensible adjustment set.
- **Instructors.** When returns likely fall with hours, speak to a student's current level instead of quoting an average slope.

## Limitations

- The simulations use a single scalar covariate, independent sampling, Gaussian errors and error-free measurement, so classroom clustering, missing data and measurement error in self-reported study time are untested.
- No field data appear: both studies are stylized demonstrations with known ground truth.
- The checklist is a recommendation, and the paper does not test whether reporting all three estimates changes what analysts or committees conclude.

## Citation

Dong, C. (2026). [From Correlation to Causation in Educational Data Analysis: What Each Step Can and Cannot Tell Us](https://doi.org/10.48550/arXiv.2612.30833). arXiv preprint arXiv:2612.30833.
