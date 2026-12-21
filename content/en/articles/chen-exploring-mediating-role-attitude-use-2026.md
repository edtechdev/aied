---
title: "Exploring the mediating role of attitude toward use in GenAI adoption for pre-service music teacher: insights from the UTAUT2 framework"
created: "2026-12-21T12:27:59-05:00"
updated: "2026-12-21T12:27:59-05:00"
published: "2026-04-07"
type: article
authors: ["Qihuan Chen", "Li Pan", "Yannan Liu", "Xiaojing Sun", "Jiyon Lee"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1793554"
source_url: "https://doi.org/10.3389/feduc.2026.1793554"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [music education, teacher education]
level: [higher ed, undergraduate, graduate]
audience: [instructors, administrators, researchers, educational technology developers]
technology: [generative-ai, technology-acceptance-model]
assessment: [self-report-measures]
sources: ["raw/papers/chen-exploring-mediating-role-attitude-use-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [creativity, generative-ai, music-education, quantitative-research, self-report-measures, teacher-education, technology-acceptance-model, theory-of-planned-behavior]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Chen et al. (2026) test whether attitude toward use carries the influence of the [[technology-acceptance-model|technology acceptance]] predictors to pre-service music teachers' intention to adopt [[generative-ai]]. Their [[quantitative-research|survey]] of 848 pre-service music teachers at [[higher-ed|universities]] in Hubei and Jiangxi provinces measured performance expectancy, effort expectancy, social influence, facilitating conditions, hedonic motivation, price value and habit with a [[self-report-measures|self-report]] instrument, added attitude toward use as a mediator, and estimated the model with covariance-based structural equation modeling. Attitude toward use was the strongest direct predictor of intention and partially mediated every antecedent, and adding it raised explained variance modestly. Price value was the sole exception, predicting attitude without a direct path to intention. The authors read the pattern as evidence that cognitive and affective judgments both matter in [[music-education|music education]], a reading their regional, self-reported data qualify. The design lets direct and indirect routes be separated within a single model that also tests the fit of the whole structure.

## Key Findings

1. Attitude toward use was the strongest direct predictor of pre-service music teachers' intention to adopt GenAI.
2. Social influence and hedonic motivation were the next strongest direct predictors of intention.
3. Performance expectancy, habit, facilitating conditions and effort expectancy each added a smaller positive direct effect on intention.
4. Price value predicted attitude toward use but had no detectable direct effect on intention.
5. Attitude toward use partially mediated every antecedent, including price value.

## Why attitude was put back in the model

UTAUT and UTAUT2 omitted attitude for parsimony (Venkatesh et al., 2003, 2012), and a meta-analysis of the original framework found no significant gain from restoring it (Or, 2023). Attitude descends from the theory of reasoned action and is a core determinant in the [[theory-of-planned-behavior|theory of planned behavior]]. Dwivedi et al. (2019) found that it partially mediates the effects of performance expectancy, effort expectancy, facilitating conditions and social influence on intention.

The authors argue the omission costs more in [[music-education|music education]], where teaching prizes artistry, [[creativity|creativity]] and personal expression and where musicians report ambivalent views about GenAI-generated music (Herremans et al., 2017; Holster, 2024). Candidates in [[teacher-education]] are still forming professional identities, so attitude works as a bridge from cognitive judgments to intention. He and Ren (2025) had already modeled this population with an extended UTAUT2 using partial least squares and an artificial neural network, explaining 68.2% of the variance. Those methods suit prediction; covariance-based SEM suits theory testing and model fit.

## What the structural model showed

Attitude was the strongest direct path to intention (β = 0.366, p < 0.001), ahead of social influence (β = 0.284), hedonic motivation (β = 0.233) and performance expectancy (β = 0.229), all p < 0.001, then habit (β = 0.165), facilitating conditions (β = 0.091) and effort expectancy (β = 0.049, p = 0.022). Performance expectancy led the paths to attitude (β = 0.463), followed by social influence (β = 0.302) and hedonic motivation (β = 0.246); the remaining predictors were smaller but still significant.

Bootstrap indirect effects through attitude were significant for all seven predictors. Explained variance in intention rose from 0.520 to 0.582, and attitude reached an R² of 0.477. Fit was adequate: CMIN/DF 2.357, CFI 0.962 and RMSEA 0.040 with attitude. Without it, performance expectancy reached 0.397 and social influence 0.397, so attitude transmits part of their influence. Measurement indices cleared the usual thresholds, with AVE above 0.50.

## The price value exception

Price value is the one construct that separated attitude from intention: its path to attitude was significant but small (β = 0.052, p = 0.012), its direct path to intention was near zero (β = 0.003, p = 0.878), and its indirect path was significant (β = 0.019, p = 0.010). The authors point to free versions, educational licenses and institutional platforms, which lower cost salience, so value judgments color evaluation more than intention.

## What the study adds, and how far it reaches

The 848 valid responses came from 1,223 collected, after 238 were dropped for missing values and 137 for overly consistent answers. The sample was 76.77% female, 73.35% [[undergraduate-education|undergraduate]] and mostly beginner users; searching and managing music material (79.95%) was the most common task, and DeepSeek (88.68%) the dominant tool. It is a theory-testing counterpart to that prediction study. Attitude and intention correlated 0.672, the largest association in the matrix, so part of the main path may reflect shared wording.

## What this means for practice

- **Instructors.** Give pre-service teachers hands-on GenAI tasks in methods courses, such as designing lessons or generating accompaniment, since the evaluative response to the tool is what the model ties to intention.
- **Administrators.** Secure reliable access to platforms and licensed tools, then add workshops on GenAI in music creativity and peer-sharing showcases; access alone gave facilitating conditions only a small direct path.
- **Educational technology developers.** [[educational-technology-developers|Development teams]] should build easy-to-learn, music-specific tools that let teachers adjust generated output, run stably on common devices and include templates and shared example libraries.
- **Researchers.** Test whether attitude-targeted support moves both attitude and intention, and replicate the model where cost and identity pressures differ.

## Limitations

- **Regional, non-random sample.** Participants came from eight universities in Hubei and Jiangxi provinces through judgment and convenience sampling, which limits generalization.
- **Self-report only.** All constructs came from one questionnaire, leaving social desirability and shared-method variance in play and no record of actual classroom use.
- **Cross-sectional design.** The survey ran from July 10, 2025 to Feb 09, 2026, so the ordering from attitude to intention is assumed rather than observed.
- **Prior users only.** Screening required prior use of GenAI in music teaching, so teachers who have declined the tools are absent.
- **Context-specific and overlapping.** The authors concede that including attitude may be context-specific, and its 0.672 correlation with intention weakens the claim that it is the strongest predictor.

## Citation

Chen, Q., Pan, L., Liu, Y., Sun, X., & Lee, J. (2026). [Exploring the mediating role of attitude toward use in GenAI adoption for pre-service music teacher: insights from the UTAUT2 framework](https://doi.org/10.3389/feduc.2026.1793554). Frontiers in Education, 11, 1793554.
