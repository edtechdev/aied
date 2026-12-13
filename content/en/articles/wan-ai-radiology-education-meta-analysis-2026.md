---
title: "Effects of artificial intelligence-supported instruction on learner outcomes in diagnostic radiology education: a systematic review and meta-analysis"
doi: "10.1186/s12909-026-11008-w"
created: "2026-12-13T10:20:00-05:00"
updated: "2026-12-13T10:20:00-05:00"
type: article
sources: ['raw/papers/wan-ai-radiology-education-meta-analysis-2026.md']
confidence: medium
evidence_context: educational
research_method: [literature review]
discipline: [medical education]
audience: [instructors, administrators, researchers]
technology: [generative-ai]
assessment: [assessment-validity]
methods: [meta-analysis-systematic-review, quantitative-research]
foundations: [human-ai-collaboration]
connected_concepts: [medical-education, human-ai-collaboration, feedback, assessment-validity, transfer-of-learning, adaptive-learning]
connected_articles: [wei-ai-pbl-cbl-medical-dental-meta-analysis-2025, ai-supported-instruction-stem-meta-analysis-2026, ai-induced-deskilling-medicine-review-2025, genai-medical-education-transformation-review-2026]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
---
> **Synthesis:** A [[meta-analysis-systematic-review|systematic review]] of controlled studies finds that adding AI to radiology teaching raises short-term test scores, but the trials are small, mostly Chinese and mostly at risk of bias, and almost none test whether learners can interpret images without the tool.

## Key Findings

1. **The record base is broad; the pooled base is narrow.** Only 29 retained reports supplied a controlled quantitative comparison, and 23 randomized trials carried the main estimate.
2. **Most randomized evidence is Chinese-language.** Fifteen of the 23 primary trials were Chinese, had about twice the learners of the English trials and a similar pooled result, with thinner reporting on randomization and assessment.
3. **AI function did not reliably separate effects.** [[adaptive-learning|Adaptive tutorials]], detection support, image processing and language-model teaching all pointed the same way, but the between-group test was not significant and several categories were too small to pool.
4. **The estimate describes packages.** In 11 trials AI arrived with other instructional changes such as case-based or problem-based learning, so the tool cannot be separated from the redesign.
5. **Unaided interpretation was barely tested.** Only a few trials withheld AI during assessment, and their outcomes were too dissimilar to pool.
6. **Certainty is low, and retention is unknown.** Every trial estimate favored AI, but most were at high risk of bias, the funnel was asymmetric, and outcomes were immediate posttests.

## What the Review Searched and Included

Wan and colleagues searched PubMed, Ovid Embase, the Web of Science Core Collection, CENTRAL, CNKI and Wanfang through October 3, 2026, using concept groups for AI, radiology and imaging, and education or training. Eligible learners were medical students, interns, residents, postgraduate students and physicians in further training in radiography, CT, MRI or broad [[medical-education|medical education]] curricula. Ultrasound, nuclear medicine and dental or oral imaging were excluded, as was AI taught as subject matter rather than used in instruction.

Of 6409 unique records screened, 74 reports representing 73 studies were retained, and only 29 supplied a quantitative comparison with a concurrent non-AI control. Twenty-three randomized trials formed the primary analysis: 8 English-language and 15 Chinese-language reports published from 2015 to 2026, with 1233 learners. Seventeen ran in mainland China, 3 in Australia, and 1 each in Italy, Pakistan and Taiwan. Interventions included adaptive tutorials, AI-assisted reconstruction and lesion detection, AI-supported [[feedback|feedback]], and large language model teaching; in 11 trials AI came with other instructional changes such as case-based or problem-based learning. Outcomes were mostly theory or knowledge examinations.

## The Pooled Effect and How Far It Travels

Across 23 randomized trials and 1233 learners, the pooled Hedges g was 0.96 (HKSJ 95% CI 0.75–1.16; P < 0.001), favoring AI-supported instruction. Heterogeneity was moderate (I² = 57.7%, τ² = 0.116) and the 95% prediction interval ran from 0.22 to 1.69. All 23 trial estimates were positive, ranging from 0.10 to 2.44, though five confidence intervals crossed zero. Language did not separate the results: the difference between Chinese- and English-language trials was 0.22 (95% CI − 0.21 to 0.65; P = 0.30).

The exploratory cross-design analysis added two allocation-unclear and two nonrandomized studies: 27 studies, 1397 learners, g = 0.99 (95% CI 0.77–1.21; I² = 67.0%). Sensitivity analyses kept the estimate positive, from 0.83 to 1.36 with intervals excluding zero; the 7 trials not judged at high risk of bias gave 1.12 (95% CI 0.76–1.47). Restricting outcomes to knowledge examinations gave 0.95 (95% CI 0.72–1.18) across 19 trials, while separately reported diagnostic subscores gave 1.36 (95% CI 0.97–1.75; I² = 76.0%) across 13.

The classical Egger test suggested small-study effects (t(21) = 2.32, P = 0.03) and the funnel plot was asymmetric, while the sample-size-based test was not significant (t(21) = 1.57, P = 0.13).

## Certainty of Evidence and What It Does to the Conclusion

Risk of bias was the decisive problem. Sixteen of the 23 trials were judged at high risk overall and 7 had some concerns; none was at low risk. High-risk judgments came mainly from outcome measurement (13 trials), often because reports said too little about how assessment was conducted, and from missing outcome data (4 trials). Twenty-one trials described randomization incompletely, and all 23 raised concerns about selection of the reported result without a prespecified plan. The high-risk trials contributed 70.8% of the random-effects weight.

GRADE rated the randomized evidence low certainty, downgrading one level each for risk of bias and possible publication bias and none for inconsistency, indirectness or imprecision. Every trial estimate pointed the same way, and the mean confidence interval excluded both zero and the 0.5 threshold the authors used. But 0.5 is an author-defined marker, not a validated minimal important difference, and the prediction interval included smaller effects, so a future trial could plausibly find much less. The cross-design evidence was rated very low, and a ROB-ME assessment recorded some concerns about missing evidence.

The conclusion is therefore narrower than the effect size suggests: AI-supported instructional packages may improve short-term objective test performance, mainly on knowledge examinations, with low certainty.

## What the Trials Did Not Test: Unaided Interpretation and Transfer

The outcome that matters most is unaided interpretation. Only Wong and Cheng explicitly withheld AI for the selected primary outcome (110 learners); Hu and Yan withdrew it for diagnostic subscores, with Hu finding no significant difference in independent pulmonary-nodule interpretation and Yan reporting higher chest-CT report-writing scores. Four trials covering 252 learners included an explicitly unaided assessment, but the outcomes differed and were not pooled.

Most trials did not report whether AI was available during testing. A posttest taken with the tool present measures performance with assistance, not retained skill, so the [[assessment-validity|assessment validity]] question stays open. Because outcomes were immediate, locally developed theory examinations without delayed testing or unfamiliar cases, [[transfer-of-learning|transfer of learning]] remains untested.

Subgroups caution against treating AI as one intervention. Adaptive tutorials and personalized feedback pooled at 0.59 (95% CI 0.20–0.97; I² = 11.5%) across 5 studies and 283 learners; detection or interpretation support during case practice pooled at 1.04 (95% CI 0.75–1.32; I² = 58.9%) across 15 studies and 761 learners. Two image-processing studies (133 learners) and one [[generative-ai|generative-AI study]] (56 learners; g = 1.33) were too few to pool. The omnibus test was not significant (P = 0.28), and co-interventions did not separate results (0.91 versus 0.88; P = 0.88). The review cannot say which function, if any, does the work, and [[human-ai-collaboration|human-AI collaboration]] is only as good as the assessment that follows it.

## What this means for practice

- **Radiology educators.** Define what the AI is for — wider case exposure, adaptive practice, personalized feedback or assessment support — and judge it against that function, because the pooled estimate mixes all four.
- **Program directors.** Require an unaided assessment before scaling an AI-supported curriculum; a higher immediate posttest score does not show that residents can interpret studies with the tool switched off.
- **Instructors.** Read the effect as a signal about structured practice and feedback, not a guarantee, and do not assume that adding AI to an unchanged session will reproduce it.
- **Researchers.** Report allocation methods, outcome-assessor blinding, missing data and whether AI was available during testing; add delayed tests, unfamiliar cases and a preregistered analysis plan.
- **Administrators.** Fund evaluation alongside procurement, because with low certainty and a single-country evidence base, local pilots that measure outcomes will be more informative than a purchase justified by one pooled number.

## Limitations

- **Risk of bias.** Sixteen of 23 trials were at high risk and none at low risk; those high-risk trials supplied 70.8% of the weight, so the estimate rests on studies with incomplete randomization, outcome measurement or missing-data reporting.
- **Small-study effects.** The classical Egger test was significant (P = 0.03) and the funnel plot asymmetric, though the sample-size-based test was not (P = 0.13); uniformly positive effects across mostly small trials are compatible with selective publication.
- **Short-term, local outcomes.** Most assessments were immediate, locally developed theory examinations, leaving no evidence on retention, delayed performance or transfer to unfamiliar cases.
- **Bundled interventions and thin comparators.** Eleven trials combined AI with other teaching changes, comparator resources and teaching time were often poorly described, and the review cannot attribute the effect to AI rather than to the redesign.
- **Fragile handling of two reports.** Two reports had dispersion measures not identifiable as SDs or standard errors; under the SD interpretation their effects were 3.85 and 4.19, and adding them raised I² to 89.5% with a prediction interval of − 0.60 to 3.07 that included zero.
- **Review process limits.** Registration was retrospective, the Chinese-language search and outcome hierarchy were added after the English results were known, SinoMed was not searched, 137 full texts were unavailable (20 potentially eligible), and one study relied on a single-author risk-of-bias judgment.

## Citation

Wan, S., Ye, Z., Hu, N., Yue, Q., Song, B., & Huang, Z. (2026). [Effects of artificial intelligence-supported instruction on learner outcomes in diagnostic radiology education: a systematic review and meta-analysis](https://doi.org/10.1186/s12909-026-11008-w). *BMC Medical Education*. https://doi.org/10.1186/s12909-026-11008-w
