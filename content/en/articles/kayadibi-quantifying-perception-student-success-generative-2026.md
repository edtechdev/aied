---
title: "Quantifying Perception-Based Student Success with Generative AI: An Exploratory Monte Carlo Simulation"
created: "2026-12-21T08:07:54-05:00"
updated: "2026-12-21T08:07:54-05:00"
published: "2026-05-25"
type: article
authors: ["Seyma Yaman Kayadibi"]
venue: "Education Sciences"
doi: "10.3390/educsci16060832"
source_url: "https://doi.org/10.3390/educsci16060832"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [quantitative-research, meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, researchers, institutions]
foundations: [limitations-in-aied-research]
pedagogy: [student-experience]
technology: [generative-ai]
assessment: [self-report-measures]
ethics: [privacy]
sources: ["raw/papers/kayadibi-quantifying-perception-student-success-generative-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, educational-measurement, generative-ai, limitations-in-aied-research, meta-analysis-systematic-review, privacy, quantitative-research, self-report-measures, student-experience, usability-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yaman Kayadibi (2026) addresses the [[limitations-in-aied-research|reporting limits]] that hold back quantitative synthesis of [[student-experience|student experience]] with [[generative-ai|generative AI]] in [[higher-ed|higher education]]. The design pairs a PRISMA-informed Scopus search, a structured search rather than a full [[meta-analysis-systematic-review|meta-analysis]], with an exploratory Monte Carlo simulation. Of the identified empirical studies, six reported item-level means and standard deviations suitable for probabilistic modeling. A single usability-oriented instrument from a health sciences study serves as the canonical proof-of-concept dataset, its items grouped into themes and aggregated by inverse-variance weighting before a large synthetic sample is drawn. The simulated composite clusters high on the scale, yet the weighting rule rather than any measured construct explains which theme dominates. System Efficiency and Learning Burden receives the largest weight because its corrected variance is smallest, a feature the author attributes to response homogeneity or ceiling effects in Likert data rather than substantive importance. The framework is offered as a transparent, reproducible, [[privacy|privacy-preserving]] route to [[quantitative-research|quantitative]] modeling of [[self-report-measures|self-report]] perceptions. The author is explicit that the score is an exploratory proxy, separate from academic achievement, grades, retention and measured learning.

*This page summarizes a review. It reports no new primary data: the author combines a PRISMA-informed Scopus search with an exploratory Monte Carlo simulation of published summary statistics.*

## Key Findings
1. A PRISMA-informed Scopus search identified a set of empirical studies, of which only six reported the item-level summary statistics needed for simulation.
2. The framework defines student success as a perception-based proxy for usability and efficiency, separate from grades, retention and measured learning.
3. The simulated composite concentrated near the top of the five-point scale.
4. Inverse-variance weighting gave the smallest-variance theme the largest influence on the composite.
5. System Efficiency and Learning Burden dominated because its corrected variance was smallest, a property of the weighting rule.
6. A sensitivity analysis across weighting schemes preserved that dominance under reduced-gap weights and flattened it under equal weights.
7. The diagnostic regression reproduced the weighting structure and was not an independent predictor of success.

## Design and evidence base
A Scopus query returned 2191 records, a stricter abstract query reduced the pool to 274, manual screening produced 49 core studies, and 19 empirical studies met the eligibility criteria. Only six supplied item-level means and standard deviations on five-point scales. The author selected one canonical instrument, a 10-item usability-oriented survey from an [[undergraduate-education|undergraduate]] health sciences study, and reorganized its items into three themes: Ease of Use and Learnability, System Efficiency and Learning Burden, and Perceived Complexity and Integration. Negatively worded items were reverse-coded, and the themes were analytical groupings rather than validated factors; factor analysis was impossible without raw data. Item statistics were combined with inverse-variance weights, and theme variance used a Bessel-type correction. The Monte Carlo step drew 10,000 synthetic learner observations from normal distributions, added a small noise term (σ = 0.05), and clipped the composite to the 1 to 5 range. The Python 3.10.11 implementation used a fixed random seed.

## What the weighting rule explains
Two of the theme composites had weighted means of approximately 4.12, and the third had approximately 3.71; corrected standard deviations were about 0.27, 0.09 and 0.22. System Efficiency and Learning Burden had the smallest dispersion, so the inverse-variance rule assigned it the largest weight. The simulated composite had a mean of 4.0666 and a standard deviation of 0.0956, with an interquartile range from 4.0032 to 4.1308. Rescaling the mean to a 0 to 100 usability index gives approximately 76.75, offered only as an interpretive benchmark.

The internal diagnostic regression shows the same mechanics: coefficients of 0.0856 for Ease of Use and Learnability, 0.7823 for System Efficiency and Learning Burden and 0.1381 for Perceived Complexity and Integration. The outcome was generated from the same three inputs, so the coefficients confirm that the weighting rule propagated into the score. Under equal weights the coefficients became nearly symmetric and the R2 rose to 0.8535; under a reduced-gap scheme the pattern stayed close to baseline. The sensitivity results show that dominance is conditional on the inverse-variance logic, not that efficiency and burden are inherently most important.

## What the study adds
The contribution is methodological. Most perception studies are descriptive and report only aggregate satisfaction; this paper turns published item-level statistics into a distribution of a composite instead of a single weighted average. The workflow also respects [[privacy|privacy]] because it never touches respondent-level records. For [[usability-research|usability research]], the move from a SUS-based instrument to three analytical themes shows what is possible when only summary statistics survive, though the themes carry no construct-validity evidence. For [[assessment-validity|assessment validity]] and [[educational-measurement|educational measurement]], the paper is a cautionary case as much as a method: a composite built from [[self-report-measures|self-reports]] inherits the ceiling effects and response homogeneity of its items, and the label "success" travels further than the evidence does.

## What this means for practice
- **Researchers.** Report item-level means and standard deviations with perception surveys, rerun this pipeline across the other eligible instruments, and test the themes against raw data.
- **Instructors.** Read a high usability score as evidence that a tool felt easy and efficient, not that students learned more; keep outcome measures separate.
- **Institutions.** Before adopting a ChatGPT-style tool, check the burden and workflow fit students describe, and treat a perception composite as one input to review.
- **Educational technology developers.** Reduce friction and learning burden during onboarding, since those items carried the most weight in this model.

## Limitations
- The search used Scopus alone and is PRISMA-informed rather than exhaustive.
- Only six of 19 eligible studies reported usable item-level statistics, and the simulation draws on one canonical instrument.
- The three themes are exploratory groupings, not a validated factor model, and factor analysis was impossible without raw data.
- Inverse-variance weighting gives low-variance Likert items more weight, which may reflect ceiling effects or homogeneous responses.
- Normal distributions for bounded ordinal Likert data are an approximation, and the score was never validated against grades, retention or learning gains.

## Citation

Kayadibi, S. Y. (2026). [Quantifying Perception-Based Student Success with Generative AI: An Exploratory Monte Carlo Simulation](https://doi.org/10.3390/educsci16060832). Education Sciences, 16(6), 832.
