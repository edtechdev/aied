---
title: "AI anxiety and adoption intention in higher education based on an extended TAM-UTAUT and PLS-SEM analysis"
created: "2026-12-21T20:09:18-05:00"
updated: "2026-12-21T20:09:18-05:00"
published: "2026-01-16"
type: article
authors: ["Kai Cao", "Ping Wang", "Xiaomin Jiang"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-35823-9"
source_url: "https://doi.org/10.1038/s41598-026-35823-9"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, administrators, researchers]
foundations: [theories-and-frameworks]
pedagogy: [anxiety-and-stress, self-efficacy]
technology: [generative-ai, technology-acceptance-model]
assessment: [self-report-measures]
sources: ["raw/papers/kai-anxiety-adoption-intention-higher-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [anxiety-and-stress, generative-ai, higher-ed, quantitative-research, self-efficacy, self-report-measures, technology-acceptance-model, theories-and-frameworks]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Cao et al. (2026) ask how distinct forms of [[anxiety-and-stress|AI anxiety]] relate to faculty and students' intention to adopt [[generative-ai|generative AI]] in Chinese [[higher-ed|higher education]]. They extend the [[technology-acceptance-model|technology acceptance model]] and UTAUT into a [[theories-and-frameworks|TAM-UTAUT framework]] and test it with [[quantitative-research|PLS-SEM]] on survey data from Sichuan universities. The design separates AI learning anxiety, sociotechnical blindness anxiety, and job displacement anxiety, routes them through acceptance mediators, and tests disciplinary background and [[self-efficacy|AI self-efficacy]] as moderators. Job displacement anxiety suppresses the core acceptance variables. Sociotechnical blindness anxiety has a double-edged pattern, raising effort expectancy and adoption intention while lowering performance expectancy. Learning anxiety is more conditional and depends on self-efficacy. Effort expectancy and social influence, rather than performance expectancy, carry the direct association with adoption intention. The authors read the results as evidence that anxiety is not uniformly inhibitory and that [[self-report-measures|self-report]] anxiety can activate adaptive comparison motives. The key qualification is that the mediating constructs explain little variance, so the indirect mechanism remains tentative.

## Key Findings

1. **Anxiety is not one barrier:** job displacement anxiety suppresses acceptance, sociotechnical blindness anxiety cuts both ways, and learning anxiety is weaker and conditional.
2. **Job displacement anxiety lowers every core acceptance variable,** predicting lower performance expectancy, effort expectancy, social influence, facilitating conditions, and adoption intention.
3. **Sociotechnical blindness anxiety raises effort and intention while lowering performance expectancy,** splitting the acceptance chain in two directions.
4. **Effort expectancy and social influence drive adoption intention,** while performance expectancy and facilitating conditions do not reach significance.
5. **Disciplinary background moderates learning anxiety,** with science and engineering respondents more likely than humanities and social science respondents to convert it into adoption intention.
6. **AI self-efficacy strengthens the learning anxiety pathway,** with high self-efficacy making learning anxiety a stronger positive predictor of performance expectancy and social influence.

## The extended model and sample

The model links TAM and UTAUT constructs to three anxiety dimensions and adds AI self-efficacy and disciplinary background as moderators. The instrument contained 35 items on a 7-point Likert scale and went to faculty and students at three universities in Sichuan Province. Of 500 distributed questionnaires, 407 valid responses remained, an effective recovery rate of 81%. The authors used SmartPLS 4.0 and tested 19 hypotheses with 5000 bootstrap resamplings. AI sociotechnical blindness anxiety was trimmed from 3 items to 2 because its initial composite reliability reached 0.996; the retained scale had CR = 0.900 and Cronbach's alpha = 0.888.

## What the paths show

AI job displacement anxiety predicts lower performance expectancy (β = -0.289, p < 0.01), effort expectancy (β = -0.204, p < 0.05), social influence (β = -0.148, p < 0.005), facilitating conditions (β = -0.246, p < 0.05), and adoption intention (β = -0.206, p < 0.05). AI sociotechnical blindness anxiety predicts lower performance expectancy (β = -0.141, p < 0.05) but higher effort expectancy (β = 0.211, p < 0.05), social influence (β = 0.173, p < 0.05), and adoption intention (β = 0.226, p < 0.05). AI learning anxiety predicts lower effort expectancy (β = -0.126), and its link to performance expectancy strengthens with self-efficacy. Effort expectancy (β = 0.216, p < 0.01) and social influence (β = 0.372, p < 0.01) predict adoption intention, while performance expectancy and facilitating conditions do not. Adoption intention reaches R² = 0.424, but mediated constructs range from R² = 0.019 to R² = 0.063, so the authors describe indirect paths as limited.

## Boundary conditions and interpretation

Disciplinary background strengthens the AI learning anxiety to adoption intention path in the science and engineering group (β = 0.213, t = 2.203, p < 0.05), but not in humanities and social sciences (β = -0.087, t = 0.912, p = 0.362). AI self-efficacy strengthens learning anxiety effects on performance expectancy (β = 0.117, p < 0.05) and social influence (β = 0.135, p < 0.05). At one standard deviation above the mean, the learning anxiety effect on performance expectancy rises from β = 0.193 to β = 0.265, an increase the authors report as 37.2%. The interaction between disciplinary background and self-efficacy is not significant (β = 0.092, t = 1.367, p = 0.172). The authors read these patterns as different cognitive paradigms in STEM versus humanities and social sciences, with [[self-efficacy|self-efficacy]] as a resource that can turn anxiety into an action signal. They also note that social influence and effort expectancy displace performance expectancy as the key drivers in this [[higher-ed|higher education]] setting.

## What this means for practice

- **Instructors.** Address replacement anxiety separately from tool training. Explain where [[generative-ai|generative AI]] supports teaching and research and where human judgment remains central, because job displacement anxiety lowered every acceptance mediator in this model.
- **Administrators.** Design differentiated support rather than one generic AI workshop. Job displacement anxiety calls for career and role guidance, while sociotechnical blindness anxiety calls for exchange communities that use social comparison as a motivator.
- **Faculty developers.** Raise [[self-efficacy|self-efficacy]] through staged, hands-on practice and discipline-specific examples, since the learning anxiety pathway improved with high self-efficacy and among STEM respondents.
- **Educational technology developers.** Reduce effort costs with simple tutorials and concrete scenario cases, and surface peer and disciplinary leader use, because effort expectancy and social influence were the direct drivers of adoption intention.

## Limitations

- The sample is a convenience sample from three universities in Sichuan Province, so regional, institutional, and disciplinary generalizability is limited.
- The data are cross-sectional [[self-report-measures|self-report]], so causal ordering and temporal change cannot be established and common method bias cannot be fully excluded.
- The acceptance mediators have low explanatory power (R² values from 0.019 to 0.063), limiting confidence in the indirect mechanism the authors emphasize.
- The study does not differentiate AI types or include ethical anxiety, both future directions named by the authors.
- The results text contains inconsistent hypothesis labels and contradictory statements about which paths were supported, so hypothesis-level conclusions should be checked against the path table.

## Citation

Cao, K., Wang, P., & Jiang, X. (2026). [AI anxiety and adoption intention in higher education based on an extended TAM-UTAUT and PLS-SEM analysis](https://doi.org/10.1038/s41598-026-35823-9). Scientific Reports, 16(1), 3672.
