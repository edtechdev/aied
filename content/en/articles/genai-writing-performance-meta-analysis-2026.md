---
title: "Effectiveness of GenAI in enhancing writing performance: a meta-analysis"
doi: "10.1186/s40862-026-00444-2"
created: "2026-09-25T11:42:38-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/genai-writing-performance-meta-analysis-2026.md']
confidence: high
page_kind: [synthesis]
research_method: [secondary analysis]
discipline: [writing education, language learning]
level: [higher ed, undergraduate, graduate]
audience: [instructors, instructional designers, researchers, administrators]
foundations: [cognitive-offloading, interpreting-and-applying-aied-research, theories-and-frameworks]
pedagogy: [metacognition, scaffolding, self-regulated-learning, sociocultural-learning, student-ai-interaction, transfer-of-learning]
technology: [conversational-ai, generative-ai, human-in-the-loop-ai, llm]
ethics: [ai-use-disclosure]
assessment: [ai-feedback-quality, automated-assessment, automated-essay-scoring, feedback, learning-gains, academic-integrity]
methods: [meta-analysis-systematic-review, quantitative-research, research-methods-aied]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-25"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Teng (2026) reports that this [[meta-analysis-systematic-review|meta-analysis]] pooled [[generative-ai|GenAI]]-supported instruction's effects on second-language [[writing-education|writing]] across 11 study-level effects drawn from 31 eligible studies published between 2023 and 2026. The primary random-effects model gave a large pooled advantage, but heterogeneity was high enough that the author frames the result as implementation-contingent rather than universal. Bias diagnostics came back non-significant and a dependence-aware model still favored AI, though with a smaller estimate. The only robust [[research-methods-aied|moderator]] in [[meta-analysis-systematic-review|meta-regression]] was risk-of-bias classification: methodological quality, not pedagogy, explained most of the variance.

## Key Findings
1. Primary random-effects synthesis across 11 study-level effects found a large average advantage for AI-enhanced writing instruction over comparison conditions, with an interval that stayed clearly positive.
2. Between-study heterogeneity was substantial: study effects varied widely around that average, so the pooled figure describes the typical study only loosely and should not be read as an expected gain for any particular classroom.
3. Study-level effects ranged from a moderate negative effect in one graduate-level study to a very large positive one, across samples of 39 to 274 participants in Chile, Hong Kong, Saudi Arabia, mainland China and Iran.
4. The direction held under robustness checks: a cluster-robust model on a smaller set of dependent effects, exclusion of in-press studies, and a high-risk-of-bias subgroup all produced smaller but still positive averages.
5. Bias diagnostics showed no evidence of publication asymmetry, and the bias-corrected average remained large, though the prediction interval still ran from a negative effect to a very large positive one.
6. Risk-of-bias classification was the only significant moderator in robust meta-regression — unrated studies showed larger effects than high-risk ones — while duration, sample size and instructional model were not.
7. Instructional model was significant in subgroup analysis, with traditional classrooms showing a larger average advantage than AI-teaching contexts, but the contrast weakened to non-significance once other factors were controlled.

## How the evidence base was assembled
A January 1, 2026 search across Scopus and Web of Science returned 4,760 records (Scopus n = 3,077; Web of Science n = 1,683), 2,630 unique after de-duplication. Screening excluded 1,916 records; 714 full texts were assessed; after 302 and then 381 exclusions, 31 studies met all criteria within a peer-reviewed 2023–2026 English-language window. Coding followed Cooper's (2016) framework, with two doctoral-student coders reaching intercoder agreement of 0.852.

Risk-of-bias appraisal used ROBINS-I for 30 studies and RoB 2 for one: 21 rated high risk, 10 "some concerns," none low risk. Only 11 of the 31 studies entered the pooled model, each contributing one principal between-group post-test writing effect to preserve statistical independence and construct equivalence; of those, 8 were high risk, 3 unrated.

## A large average effect built on wide dispersion
A pooled [[feedback|feedback]] effect of g = 0.80 sits well above zero, but I² = 92.21% means almost all variability is between studies, not within them. The 95% prediction interval (−0.59 to 2.19) is the practical translation: a new implementation could plausibly yield a near-zero or negative effect. Every robustness variant — RVE, in-press-excluded, high-risk-of-bias — stayed positive but smaller: the direction is robust, the magnitude fragile.

## Moderators: methodological quality outruns pedagogy
The robust meta-regression (HC3 standard errors) found only risk-of-bias classification significant (β = 0.93, 95% CI [0.19, 1.68], p = 0.014), explaining roughly 50% of between-study variance (Pseudo R² = 0.50). Instructional model, country grouping, ChatGPT focus, duration, and sample size were all non-significant.

The instructional-model contrast collapsed under control: significant in subgroup analysis (QB = 27.26, p < 0.001; traditional classrooms g = 1.19 vs. AI-teaching g = 0.69), it fell to β = 0.41 (p = 0.230) once methodological quality and sample size were controlled — suggesting confounding by study quality, not [[pedagogy|pedagogical]] format. Duration was non-significant (β = 0.05, p = 0.430; Pseudo R² = 0.00) and non-missing for only k = 9 studies, too little range to detect a time effect. Sample size category was non-significant (QB = 0.50, p = 0.479), as was continuous sample size (p = 0.171).

## Lower-order gains, higher-order uncertainty, and a K–12 gap
The primary literature shows [[generative-ai|GenAI]] is consistently stronger on lower-order writing features — grammatical accuracy, lexical diversity, sentence-level fluency — while higher-order effects on argumentation, coherence, and [[critical-thinking|critical reasoning]] remain inconsistent. The author links this to [[automated-essay-scoring|AI]]-only feedback being generic and formulaic, and reports consensus that hybrid human–AI models outperform AI-only configurations for discourse-level quality.

Education level, the moderator the study most wanted to test, could not be tested: all 11 pooled studies sat in [[higher-ed|higher education]], with no primary or secondary settings — a hypothesis-generating gap multi-site, proficiency-stratified trials could fill.

## What this means for practice
- **Instructors.** Treat AI writing support as a designed instructional component, not a standalone treatment: embed it in structured revision cycles, guided [[reflection|reflection]], and clear genre expectations; tool access alone does not guarantee gains.
- **Instructional designers.** Favor guided and [[human-in-the-loop-ai|hybrid]] configurations pairing AI suggestions with [[teacher-role|teacher]] feedback for higher-order outcomes (coherence, argumentation); AI-dominant delivery was weaker.
- **Administrators and research leaders.** Expect headline effects to shrink under stronger designs, risk-of-bias status being the strongest moderator. Fund longer (over 12 weeks), proficiency-stratified, multi-site trials testing durability, not just immediate facilitation.
- **Researchers.** Improve transparency on duration, teacher involvement, feedback protocols, assessment criteria, and learner characteristics, and pair outcome measures with process-level ones (revision behavior, uptake, [[metacognition|metacognitive monitoring]]) to explain heterogeneity current moderators leave unmodeled.

## Limitations
- The synthesis rests on only 11 independent study-level effects, constraining power for moderator analyses; the multivariate meta-regression risks overfitting.
- Heterogeneity exceeded 90% (I² = 92.21%) while most candidate moderators were non-significant, leaving explanatory variables — instructional orchestration, teacher mediation, learner metacognition, task design — unoperationalized or unreported.
- All pooled studies sat in higher education (no K–12 settings), limiting generalization across developmental stages.
- The evidence window (2023–2026) rests on earlier model generations, so the pooled effect may not transfer to current systems; the meta-analysis itself used ChatGPT 5.2 for proofreading, reference management, and analytical support.

## Citation
Teng, M. F. (2026). [*Effectiveness of GenAI in enhancing writing performance: a meta-analysis*](https://doi.org/10.1186/s40862-026-00444-2). Asian-Pacific Journal of Second and Foreign Language Education.