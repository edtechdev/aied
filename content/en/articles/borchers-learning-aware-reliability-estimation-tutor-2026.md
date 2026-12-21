---
title: "Learning-Aware Reliability Estimation for Tutor Skill Assessment Using Large Language Models"
created: "2026-12-21T10:07:04-05:00"
updated: "2026-12-21T10:07:04-05:00"
published: "2026-05-18"
type: article
authors: ["Conrad Borchers", "Danielle R. Thomas", "Jionghao Lin", "Kenneth R. Koedinger"]
venue: "Journal of Learning Analytics"
doi: "10.18608/jla.2026.9133"
source_url: "https://doi.org/10.18608/jla.2026.9133"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [assessment designers, learning analytics designers, instructors, researchers, educational technology developers]
pedagogy: [professional-training]
technology: [llm, learning-analytics]
assessment: [automated-assessment, item-response-theory]
sources: ["raw/papers/borchers-learning-aware-reliability-estimation-tutor-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, formative-assessment, item-response-theory, knowledge-tracing, learning-analytics, llm, open-source, professional-training, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Borchers et al. (2026) introduce a learning-aware split-half procedure for estimating the reliability of short pre-post assessments in which learners are expected to improve, and apply it to [[automated-assessment|automated scoring]] of tutor skill. Cronbach's alpha and similar internal consistency estimates assume a stable trait, which pre-post gains and the sparse item coverage of personalized [[professional-training]] violate. The authors model person ability, item difficulty, and a time effect in an [[item-response-theory|item response theory]] framework, correlate ability estimates across balanced item splits with a Spearman-Brown correction, and report a pooled reliability of 0.774. Simulations that introduce learning gains and missing data recover a target reliability more faithfully than unadjusted baselines. In tutor training data, [[llm|LLM-scored]] open-ended responses proved more reliable than multiple-choice items, and most lessons loaded on one general skill factor. The qualification is scope: the study examines reliability rather than validity, inherits human-rater benchmarks, does not compare models, and is a [[quantitative-research|quantitative study]] in [[learning-analytics]] combining simulation with secondary analysis.

## Key Findings

1. Classical internal consistency estimates understate reliability when learners improve between a pretest and a post-test, absorbing genuine learning into error.
2. Adding a time effect to a Rasch model and correlating ability estimates across balanced item splits recovers a known target under simulated gains and missing data.
3. Unadjusted baselines diverge further from that target as learning gains and missingness grow.
4. Pooled across lessons, model-scored items reach satisfactory reliability, and open-ended responses outperform multiple-choice items.
5. Single lessons are too short to be dependable alone, so reliability rises as responses aggregate.
6. Tutoring skill is largely unidimensional, with small motivational, cognitive, and fairness-related subdimensions.

## A reliability estimate that survives learning gains

In a short pre-post design the trait changes between sittings, so an estimator that treats it as fixed absorbs the change as error. Borchers et al. (2026) fit a mixed-effects logistic model with random intercepts for person ability, item difficulty, and measurement occasion, a Rasch model with a learning term. They split the items into balanced halves, fit each half on observed responses, correlate ability estimates, and apply the Spearman-Brown correction across 1,000 random splits.

The simulation mirrors the lesson structure. With 985 simulated students and 12 lessons of four binary items, an item difficulty standard deviation of 1.8 produced a single-occasion alpha of 0.875; gains in steps of 0.2 and missingness from 0% to 50% were then added. The estimator recovered the target to about 0.015 under missing data and 0.01 under gains, while baselines drifted by 0.03 or more at missingness of 40% or more. The authors also report overestimation at low-to-moderate missingness.

## Reliability of model-scored tutor responses

Reliability depends on what is pooled. Across lessons the combined pool reached 0.774, above the 0.7 threshold the authors invoke; open-ended responses alone reached 0.733 and multiple-choice items 0.652. Within a single lesson the mean was 0.60 (SD = 0.04), the cost of four-item tests. As few as 14 open-ended items across an average of 3 to 4 completed lessons sufficed; the full design averages 28 items. Pooling is defensible only if lessons share a construct.

Scoring used GPT-4turbo classifiers with few-shot prompts, a temperature of 0, and 300-token truncation. Accuracy, precision, or Cohen's kappa measure agreement with a reference standard; reliability concerns stability across parallel measurements. The distinction matters for [[formative-assessment]]: an unreliable score yields inconsistent feedback even when its agreement with humans looks good.

## One general skill, a few subdimensions

A single-factor Rasch model fit better than a model with one dimension per lesson, with lower AIC (20931.51 against 21379.80) and BIC (20963.79 against 21412.08), which underwrites the aggregation. Horn's parallel analysis and three principal component analyses pointed to between two and four components, and a four-factor model gave the best fit (AIC = 20918.85, BIC = 20959.20).

Loadings cut at 0.4 describe a pattern the authors call bifactor-like, though no bifactor model was fitted. Factor 1 spans nearly all lessons except one; secondary factors collect motivational support, fairness-related content, and a factor defined mainly by Using Motivational Strategies. The fit margins are small, so the subdimensions are promising rather than settled.

## What the study adds, and what it leaves open

The study adds a measurement layer for analytics that feed model-scored outcomes downstream: reliability estimates should accompany those outcomes before they serve as predictors or evaluation endpoints. The authors extend the idea to [[knowledge-tracing]] by splitting learning trajectories rather than items, and they release all code and prompts as [[open-source]] artifacts.

The remaining tension is that the criterion is reliability. [[assessment-validity]] lies outside the study, nothing links trainee scores to later tutoring performance, scoring rests on one model family with several versions plausibly present in the data, and the method's evidence is a simulation built on the study's structure.

## What this means for practice

- **Assessment designers.** Pool short pre-post assessments across lessons before trusting a score, and report a learning-aware reliability estimate beside model-scored outcomes.
- **Learning analytics designers.** Treat reliability as a pipeline check: set a minimum item count and route low-stability cases to human review.
- **Instructors.** Prefer open-ended prompts for tutoring skill feedback, since model-scored open responses beat multiple-choice items here.
- **Researchers.** Reuse the Rasch split-half estimator for growth-sensitive designs, and treat partial unidimensionality as support for composite scores.
- **Educational technology developers.** [[educational-technology-developers|Developers]] should version scoring prompts and rubrics, because consistency is a property of the scoring protocol too.

## Limitations

- Participants were 985 college-student tutors at one private [[higher-ed|university]] in the northeastern United States; other educator populations are untested.
- The item pool weighted socio-emotional content, and no item-level psychometrics or bifactor model was fitted.
- Only GPT-4turbo scoring was examined; model versions and hyperparameters were not varied.
- Fairness across linguistic and cultural subgroups was not tested, and validity against real tutoring outcomes is unaddressed.
- Simulations assumed missing at random and stable response behavior, so nonrandom missingness remains untested.

## Citation

Borchers, C., Thomas, D. R., Lin, J., & Koedinger, K. R. (2026). [Learning-Aware Reliability Estimation for Tutor Skill Assessment Using Large Language Models](https://doi.org/10.18608/jla.2026.9133). Journal of Learning Analytics, 13(2), 43-62.
