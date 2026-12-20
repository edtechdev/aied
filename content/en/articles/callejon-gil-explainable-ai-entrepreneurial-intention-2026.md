---
title: "Unveiling drivers of sustainable entrepreneurial intention in higher education: an explainable AI approach"
created: "2026-12-20T05:34:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-12-17"
type: article
authors: ["Callejon-Gil, A. M.", "Serralvo-Aranda, C.", "Zerreouk, O.", "Radosavljevic, M."]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1957014"
source_url: "https://doi.org/10.3389/frai.2026.1957014"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [business education]
level: [higher ed]
audience: [instructors, researchers, administrators]
pedagogy: [self-efficacy, theory-of-planned-behavior]
technology: [machine-learning]
ethics: [explainable-ai]
sources: ["raw/papers/callejon-gil-explainable-ai-entrepreneurial-intention-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [explainable-ai, higher-ed, machine-learning, self-efficacy, self-report-measures, theory-of-planned-behavior]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Callejon-Gil et al. (2026) ask which individual and contextual factors are the strongest predictors of sustainable entrepreneurial intention among [[higher-ed|university]] students, and whether [[explainable-ai]] methods can rank those predictors transparently. The study surveys 531 business and economics students at one Spanish university and models their responses in two stages: variational autoencoders build a latent score for each construct, and those scores then feed random forest, gradient boosting and support vector regression models compared against an ordinary linear regression. SHAP values rank the contribution of every variable. Contextual support dominates the ranking. Institutional support carries the largest share of total importance by a wide margin, educational support ranks second, and entrepreneurial passion is the strongest individual driver; the eight latent constructs absorb almost all of the explanatory weight while demographic variables contribute very little. The authors are explicit that a cross-sectional, [[self-report-measures|self-reported]] survey at a single institution cannot establish causal mechanisms, and the flexible [[machine-learning|machine learning]] models did not beat the linear benchmark.

## Key Findings

1. **Contextual support outweighs individual traits.** Institutional and educational support hold the first two places in the overall ranking and together account for 61.01% of total importance.
2. **Institutional support is the strongest single predictor.** It is assigned roughly 45% of total importance in the authors' Shapley decomposition, far ahead of any psychological construct.
3. **Entrepreneurial passion is the leading individual driver.** Passion ranks third overall, ahead of self-efficacy.
4. **Self-efficacy and proactive personality matter less once support is included.** Jointly estimated, self-efficacy adds little and proactive personality almost nothing; the authors read this as part of their influence traveling through the conditions that cultivate them.
5. **Business optimism and entrepreneurial alertness reverse direction.** Each correlates positively with the outcome on its own, yet contributes negatively once shared variance with passion and proactivity is accounted for — a suppression pattern.
6. **Demographic characteristics add little.** The five sociodemographic variables together account for 3.55% of total importance.
7. **Machine learning bought interpretability, not accuracy.** All models, including the linear benchmark, explained about 40% of the variance, so the value of the pipeline lies in the transparent ranking rather than in predictive gain.

## How the model was built

Data come from questionnaires completed by 531 economics and business students at the University of Málaga; 86.07% were undergraduates and the mean age was 22.57 years. Nine constructs — six individual, two contextual and the outcome — were measured with 48 items from established scales, and 13 overlapping items were dropped before analysis, leaving 35. Each construct was summarized by its own variational autoencoder, and the resulting scores were checked against confirmatory factor analysis criteria. Correlations between the autoencoder scores and the factor scores ranged from 0.928 to 0.995.

The latent scores and five demographic controls were entered into random forest, gradient boosting and support vector regression models under nested cross-validation, with an ordinary least squares model as the [[machine-learning|machine learning]] benchmark.

## Where the weight sits

Institutional support takes 45.49% of total importance in the gradient boosting model, educational support 15.52%, and entrepreneurial passion 13.42%. Together the top three reach 74.43%, and institutional plus educational support reach 61.01%. The cumulative importance curve is concave: the first few variables do most of the work. The eight latent constructs account for 96.45% of total importance against 3.55% for the five demographic variables.

Simple correlations point the same way. Intention correlates most strongly with institutional support at 0.60, followed by educational support at 0.42, self-efficacy at 0.32 and passion at 0.30; correlations with business optimism, alertness and proactive personality are weak, and those with the demographic variables sit at or below 0.05 in absolute value.

The two reversals deserve attention. Optimism correlates at 0.09 and alertness at 0.12 with intention, yet both show negative conditional contributions in the Shapley analysis. The authors interpret this as a suppression effect: the positive association is carried by the passion and proactivity these dispositions share with intention. The same joint-estimation logic places [[self-efficacy]] fourth at 7.81%, lower than studies examining it in isolation would suggest.

## What a ranking can and cannot say

All four predictive approaches finished in the same neighborhood: gradient boosting at 0.400, random forest at 0.406, support vector regression at 0.407 and ordinary least squares at 0.410 on explained variance, with differences well within one standard deviation of the cross-validated estimates. The authors treat this as informative: it suggests the relationships in this dataset are largely additive and approximately linear, so the contribution of the pipeline is a transparent decomposition of relative importance rather than predictive edge over regression.

That distinction matters for how the numbers should be used. The survey is cross-sectional and self-reported, so the ordering describes associations among measured beliefs, not mechanisms or effects. Because the core constructs of the [[theory-of-planned-behavior|theory of planned behavior]] were not measured, the drivers are best read as distal antecedents. The ranking is also conditional on which variables were entered; factors the study did not collect, such as social networks or digital skills, could shift the picture.

## What this means for practice

- **Instructors.** Treat sustainability-oriented ventures as learnable through structured support, not only personal disposition; contextual support ranks well above personality.
- **Administrators.** Put resources where the model says the weight is: accessible entrepreneurial ecosystems, incubators, mentorship and sustainability-oriented curricula. Institutional support was the strongest predictor.
- **Faculty developers.** Build motivation into entrepreneurship courses rather than focusing only on technical skills; passion is the strongest individual driver.
- **Researchers.** Report jointly estimated rankings alongside bivariate correlations. Optimism and alertness flipped sign once passion and proactivity were included, a pattern single-predictor studies would not surface.

## Limitations

- Single Spanish institution and 531 economics and business students; generalization is limited.
- Cross-sectional design with self-reported measures, so causality cannot be inferred and common-method bias is possible.
- Core constructs of the theory of planned behavior and the entrepreneurial event model were not measured directly; the drivers are distal antecedents and the connecting mechanisms remain untested.
- The machine learning models did not outperform a linear benchmark, and the authors note that model specification and interpretability challenges remain even with SHAP values.
- Relative importance is conditional on the variables entered; the study did not include social networks, digital skills or institutional quality, which the authors list as future directions.

## Citation

Callejon-Gil, A. M., Serralvo-Aranda, C., Zerreouk, O., & Radosavljevic, M. (2026). [Unveiling drivers of sustainable entrepreneurial intention in higher education: an explainable AI approach](https://doi.org/10.3389/frai.2026.1957014). *Frontiers in Artificial Intelligence, 9*, 1957014.
