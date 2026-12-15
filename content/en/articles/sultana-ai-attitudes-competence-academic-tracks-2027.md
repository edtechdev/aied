---
title: "Why do students differ in AI competence? Examining the role of attitudes across academic pathways"
created: "2026-12-04T18:10:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/sultana-ai-attitudes-competence-academic-tracks-2027.md']
source_url: "https://doi.org/10.1016/j.ijer.2026.103156"
doi: "10.1016/j.ijer.2026.103156"
published: "2027"
confidence: medium
evidence_context: educational
audience: [curriculum designers, instructors, administrators, researchers]
level: [secondary]
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
foundations: [ai-literacy]
pedagogy: [self-efficacy, motivation, student-engagement]
technology: [technology-acceptance-model, ai-technologies]
assessment: [self-report-measures]
ethics: [equity-in-ai-education, differential-effects-across-learner-groups]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: Hermes-Agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Sultana et al. (2027) report that across 1,519 [[secondary-education|high school]] students in a three-track system, attitudes toward AI — exploration, determination, collaboration — were positively associated with perceived AI competence, and the association was moderate to large: attitudes accounted for about a quarter of the variance in competence. The study's real point is not that attitudes matter but that they matter unevenly. The association was strongest in Social Science and weakest in Technology, and only the Social Science–General Science gap cleared significance. The authors read that pattern as tracks indexing different opportunities to learn — curricular exposure, [[ai-technologies|AI tool]] use, instructional emphasis — rather than evidence that students in some pathways are more capable.

## Key Findings

1. **Attitudes and perceived competence move together, at a moderate-to-large effect.** The path was positive and significant in the full sample, with AI attitude explaining roughly a quarter of the variance in perceived competence.
2. **The association is positive in all three tracks, and steepest in Social Science.** Social Science showed the largest path coefficient and most variance explained; General Science sat in the middle and Technology came last on both.
3. **Only one pairwise comparison reaches significance, and it is not the largest.** Social Science differed significantly from General Science only; the Technology comparisons were not significant, even though the Social Science–Technology gap was the widest.
4. **The attitude instrument is strong; the competence instrument is only adequate.** Attitude items loaded cleanly and cleared every reliability threshold; the competence scale's internal consistency sat at the exploratory floor.
5. **The endogeneity check finds nothing to correct.** A Gaussian copula term added to the model came out non-significant while the direct path stayed positive and significant.
6. **Out-of-sample prediction is positive but thin, and rests on one dimension.** Predictive relevance was highest for human-centered mindset, fell sharply for ethics and system design, and was near zero for techniques of AI.
7. **Competence here is self-reported, never measured.** Every result describes what students say about AI alongside what they say about their own capabilities; no task or objective test stands behind the outcome.

## What the model actually claims

The framework marries [[motivation|expectancy-value theory]] with opportunity-to-learn. Expectancy-value supplies the learner-side mechanism: students who value AI learning invest effort, persist, and engage, and that [[student-engagement|engagement]] should surface as competence. The value side is operationalized as a three-part attitude — exploration (intrinsic value), determination (expectancy and persistence), and collaboration (social value); the outcome side as a four-dimension higher-order construct covering human-centered mindset, ethics of AI, techniques and applications, and system design. That is a claim about perceived cognitive, ethical, and applied capability, not technical skill. Opportunity-to-learn supplies the context: outcomes depend on curricular exposure, instructional time and resources, and track is a coarse proxy for them. Hence two hypotheses only — a positive association, and variation in its strength by track. Neither claims causation. The pooled estimate is β = 0.499 (t = 16.987, p < 0.001), with R² = 0.249 and f² = 0.336. The measurement model is lopsided: attitude alpha 0.835, composite reliability 0.900, AVE 0.751; competence loadings 0.557 to 0.884, alpha 0.626, composite reliability 0.746, AVE 0.50.

## How the tracks differ

Run separately, the model holds in every track, though not equally. General Science: β = 0.488 (t = 12.583), 95% CI 0.410 to 0.564, R² = 0.238, f² = 0.313. Technology: β = 0.463 (t = 6.042), CI 0.358 to 0.644, R² = 0.214, f² = 0.273. Social Science: β = 0.611 (t = 13.500), CI 0.518 to 0.697, R² = 0.374, f² = 0.597. The authors read this as substitution rather than deficit. In Technology and General Science the curriculum already supplies mathematics, programming, and analytical problem-solving, so a favorable attitude adds less on top of what instruction delivers. In Social Science, where AI content is least embedded, personal orientation carries more weight, which is why the link runs tightest there. The multi-group analysis puts the pairwise differences at 0.123 for Social Science minus General Science (p = 0.041, two-tailed), 0.175 for Social Science minus Technology (p = 0.132), and 0.025 for General Science minus Technology (p = 0.761). The largest gap is not the significant one: Technology's smaller group and wider interval leave that comparison underpowered.

## What the robustness checks do and do not settle

The Gaussian copula addresses one specific worry — an unobserved common cause driving both attitudes and perceived competence. With the copula term in the model the direct path is β = 0.520 (t = 3.497, p < 0.001) and the term itself is β = −0.039 (t = 0.319, p = 0.749): consistent with no such bias, though the test detects particular forms of endogeneity and cannot order the constructs in time. Configural and compositional invariance hold across all three pairs (composite correlations of 0.999, 0.972, 1.000, 0.970, 0.997, and 0.994, permutation p-values above 0.05), while equality of means and variances fails, leaving partial invariance. That permits comparing structural paths but not latent means. PLS-Predict returns Q²predict of 0.201 (human-centered mindset), 0.050 (ethics of AI), 0.044 (system design) and 0.002 (techniques of AI); RMSE 0.597 against the benchmark's 0.590 for human-centered mindset and lower elsewhere. No SRMR or other absolute fit index is reported.

## Reading a self-report outcome honestly

Both sides come from one questionnaire, so part of that 0.499 may be shared method rather than shared substance. The full-collinearity VIFs of 1.0 rule out the collinearity form of common method bias, not a general halo in which students who like AI also rate themselves generously on AI-shaped questions. A second worry is cross-track: self-assessment is calibrated against peers and visible tasks. A Technology student surrounded by programming coursework has a harder internal benchmark than a Social Science student who has met AI mainly as a topic of discussion, so identical ability can yield a different slope. [[self-report-measures|Self-report]] is the right instrument for perceived capability, which is what the authors say they model, and the wrong one for claims about AI skill, which the paper does not make.

## What this means for practice

- **Curriculum designers.** read the track differences as a [[curriculum-design|curriculum]] signal before an ability signal, and build discipline-relevant AI work where it is thinnest — bias and policy in Social Science, data interpretation in General Science, systems in Technology.
- **Instructors.** guided experimentation, scaffolded tasks, constructive feedback, and collaborative problem-solving are what the authors link to attitude and [[self-efficacy|self-efficacy]]; the study did not test them, so treat them as extensions to check locally.
- **Administrators.** audit what AI exposure each pathway delivers, since track membership stood in for that exposure and nobody measured it. The opportunity-to-learn gap the model describes is one a school could close — and an [[equity-in-ai-education|equity]] problem if it does not.
- **Researchers.** pair self-reported competence with performance tasks and measure opportunity-to-learn directly rather than inferring it from track; the proxy is the weakest joint in a careful design.

## Limitations

- **Cross-sectional design.** One survey wave cannot show that attitudes precede competence; the authors call for longitudinal work tracking orientations and exposure together.
- **Self-reported competence.** Social desirability and students' own sense of ability both feed the outcome; the authors recommend coding tasks, problem-solving exercises, or project evaluation to compare perceived against demonstrated capability.
- **Track was an optional item.** Of the 1,519 retained responses, 494 carried no track information, so the 1,025 students in the multi-group analyses form a subset that may differ from the full sample.
- **Single-country, purposive sample.** Schools were chosen because they enrolled the three tracks of interest, and track structures vary widely across systems, so the pattern may not travel.
- **No direct measure of opportunity-to-learn.** Track membership captures neither teacher expertise, school resources, instructional practice, nor extracurricular access — all flagged as unmeasured.

## Citation

Sultana, A., Abdul Latheef, N., Siby, N., & Ahmad, Z. (2027). [Why do students differ in AI competence? Examining the role of attitudes across academic pathways](https://doi.org/10.1016/j.ijer.2026.103156). *International Journal of Educational Research, 141*, 103156.
