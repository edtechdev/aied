---
title: "General responsibility orientations and situated professional judgment in generative artificial intelligence–supported teaching: a repeated-vignette study"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-09T12:00:00-05:00"
type: article
authors: ["Sun, X."]
published: "2026"
venue: "Frontiers in Psychology, 17, 1992619"
source_url: "https://doi.org/10.3389/fpsyg.2026.1992619"
doi: "10.3389/fpsyg.2026.1992619"
technology: [generative-ai]
methods: [quantitative-research]
foundations: [teacher-role]
pedagogy: [professional-training]
assessment: [evaluative-judgment]
ethics: [ethics]
level: [k 12]
audience: [researchers, instructors]
research_method: [survey]
page_kind: [evaluation]
sources: ['raw/papers/sun-responsibility-orientations-professional-judgment-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Sun (2026) asks whether teachers' general responsibility orientations predict how they judge specific GenAI-supported actions. A single-wave survey of 487 in-service K-12 teachers at 28 schools in northeastern China presented four fixed-order vignettes covering lesson and material preparation, student feedback, [[assessment|assessment and grading]], and higher-impact student support; each teacher rated the specified course of action for professional appropriateness and then for personal intention to act, yielding 1,948 paired observations. Two orientations from the MAD-AI scale were modeled separately: Ethical Transparency and Accountability (ETA) and Professional Integrity (PI). In the integrated model PI was positively associated with [[evaluative-judgment|situated judgment]], while the hypothesized ETA association was not supported and pointed slightly negative. Perceived Formal and Caring ethical school climates showed a differentiated but non-exclusive pattern, with Formal tracking ETA more strongly and Caring tracking PI more strongly, in both cases at roughly twice the coefficient. For [[teacher-role|teacher professional judgment]] and [[generative-ai|GenAI]] policy, the finding is that general endorsement of verification does not carry into case-level evaluation.

## Key Findings

1. **Professional integrity predicted case judgment; accountability did not.** With both climate dimensions and both orientations in the model, PI was associated with Situated GenAI Professional Judgment at b = 0.289, whereas the ETA coefficient was near zero at b = −0.033, so the hypothesized ETA–SGPJ association was not supported.
2. **Formal climate tracked accountability more than integrity.** Perceived Formal Ethical School Climate was associated with ETA at a standardized 0.482 and with PI at 0.226, a difference of 0.2562 whose interval excluded zero.
3. **Caring climate reversed the ordering without excluding the other path.** Caring was associated with PI at a standardized 0.315 and with ETA at 0.132, a difference of 0.1829, and both contrasts held in all 28 leave-one-school-out fits.
4. **The same teachers judged the four cases differently.** Of 487 teachers, 453 (93.0%) changed their SGPJ rating at least once across the four vignettes, and the unconditional model partitioned variance into 0.693 between teachers and 0.628 within teachers, for an intraclass correlation of 0.524.
5. **Judgment and stated intention moved together at both analytic levels.** The between-teacher coefficient was 0.383 and the within-teacher coefficient 0.182; SGPJ exceeded IPA in 862 of 1,948 paired responses (44.3%), equaled it in 548 (28.1%), and fell below it in 538 (27.6%).
6. **No detectable heterogeneity across the four cases.** The ETA-by-vignette joint test was nonsignificant at 0.871 and the PI-by-vignette test at 0.753, with all six pointwise interaction intervals including zero.

## What the repeated vignettes isolate, and what they confound

The design's contribution is the separation of levels. Climate perceptions and the two responsibility orientations were measured once, as teacher-level constructs, and the judgments were measured four times, once per case. Because every teacher rated all four cases, the analysis can ask whether a teacher who rates one action as appropriate rates the next one the same way, and the answer is largely no: 93.0 percent changed at least once. That is the empirical basis for treating professional judgment as a [[situated-learning|situated]] act rather than a stable trait expressed as a general rating.

The four vignettes were presented in a fixed sequence through one questionnaire flow, so vignette content and presentation position cannot be separated. Each vignette produced exactly one SGPJ item and one IPA item, which means within-vignette reliability cannot be estimated, and the within-teacher residual of 0.628 therefore mixes person-by-vignette response with measurement error. The author says so directly and proposes larger domain-sampled pools with parallel vignettes and counterbalanced orders. Mean ratings were 5.109, 5.283, 5.343, and 4.795 across the four positions, and the overall fixed effect of vignette-position combination was detectable, LR χ²(3) = 148.11, p < 0.001, which establishes that the cases were not interchangeable without establishing what drove the differences.

The vignettes themselves were developed with the usual apparatus of this method: structured review by five experts, two rounds of cognitive interviews with four participants to check that the judgment and intention items were read as distinct, and a reported focus on residual risk and two-sided professional costs. That is reasonable evidence that the items measured what they were meant to. It is not evidence that four cases sample the space of GenAI teaching decisions, and the author treats the resulting estimates as tied to the observed vignette-position combinations rather than to GenAI teaching in general.

## Why professional integrity survived the integrated model

The most interesting result is the divergence between the two orientations, because it runs against a simple story in which people who care more about checking AI outputs judge AI-supported actions more favorably. ETA was positively correlated with mean SGPJ at the zero-order level, r = 0.356, but its conditional coefficient collapsed once the other predictors entered. The author reads this as overlap with the other measured constructs and explicitly declines to explain it further: the underlying explanation remains unresolved, and the ETA and PI coefficients were not directly compared, so their different conditional patterns are not evidence of a statistically significant difference between them.

PI behaved differently. It retained a positive conditional association, and the interpretation offered is that the vignettes preserved teacher review, attention to students, and responsibility for the final decision rather than delegating judgment to the model. Teachers who endorse fairness, privacy, professional standards, and role responsibility would then evaluate those retained responsibilities favorably. ETA, by contrast, centers on verification of AI content, and each vignette action leaves residual risks or incomplete checks, which could pull teachers with strong verification norms toward more critical ratings. Both mechanisms are plausible, and the data cannot adjudicate between them.

The climate results add a second, weaker signal about where [[ethics|ethical norms]] originate. Formal climate, which covers rules, procedures, standards, and efficiency expectations, was the stronger correlate of accountability, and Caring climate, which covers welfare, mutual support, and relational concern, was the stronger correlate of integrity. All four cross-paths were positive, so the pattern is one of relative weighting rather than one-to-one matching. The author frames this as differential normative salience and notes that direct tests of how salience is formed were not conducted.

## What this means for practice

- **Instructors.** Treat a general commitment to checking AI output as a poor predictor of how you will judge a specific case; the case-level question is which verification steps the situation actually requires and [[agency|who remains accountable]] when they are incomplete.
- **Administrators.** Rules, procedures, and efficiency expectations were more strongly associated with staff endorsing verification and error accountability than with their sense of professional integrity, so a compliance-heavy AI policy may shape one responsibility orientation and leave the other untouched.
- **Teacher educators.** Case-based judgment exercises, in which teachers identify what needs verification, whose interests are at stake, and when a case should be escalated, follow from the finding that judgments vary across situations rather than tracking a general disposition; [[professional-training]] of this kind has not yet been tested as an intervention.
- **Researchers.** Report between-teacher and within-teacher components separately when using repeated vignettes, and counterbalance presentation order, since a fixed sequence leaves content and position permanently confounded.

## Limitations

- The design is single-wave and cross-sectional, so no temporal ordering or causal process can be established; the four indirect quantities the paper reports are described as theoretically ordered associations, not mediation.
- All core variables were [[self-report-measures|self-reported]] by the same teachers, and IPA immediately followed SGPJ within each vignette, which the author notes may inflate consistency through demand characteristics or response carryover.
- The 28 schools were convenience recruited from one region of northeastern China, and eligibility required teaching-related GenAI use in the preceding six months, so the findings describe recently experienced teachers in participating schools rather than Chinese K-12 teachers generally.
- Factor scores entered the mixed models as observed predictors, so conditional standard errors do not incorporate uncertainty from factor-score estimation; near-singular covariance warnings occurred in 297 of the 1,000 full-pipeline bootstrap resamples.
- The climate measures were translated and adapted for this study, and the author notes that semantic fidelity of the Chinese wording requires evidence beyond overall confirmatory fit.

## Citation

Sun, X. (2026). [General responsibility orientations and situated professional judgment in generative artificial intelligence–supported teaching: a repeated-vignette study](https://doi.org/10.3389/fpsyg.2026.1992619). Frontiers in Psychology, 17, 1992619.
