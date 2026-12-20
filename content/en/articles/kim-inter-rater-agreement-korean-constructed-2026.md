---
title: "Inter-rater agreement in Korean constructed-response writing assessment: a large-scale empirical baseline from the AI Hub 2024 writing evaluation dataset"
created: "2026-12-20T17:31:33-05:00"
updated: "2026-12-20T17:31:33-05:00"
published: "2026-07-23"
type: article
authors: ["Taeryeong Kim"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1887497"
source_url: "https://doi.org/10.3389/feduc.2026.1887497"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [writing education]
level: [primary education, k 12]
audience: [assessment professionals, researchers, educational technology developers]
foundations: [human-ai-collaboration]
technology: [llm]
assessment: [automated-essay-scoring, rubrics, educational-measurement]
sources: ["raw/papers/kim-inter-rater-agreement-korean-constructed-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-essay-scoring, benchmark, educational-measurement, evaluative-judgment, human-ai-collaboration, item-response-theory, llm, primary-education, quantitative-research, rubrics, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Kim (2026) reports a criterion-level [[automated-essay-scoring|automated essay scoring]] baseline from the AI Hub 2024 Writing Automated Evaluation and Feedback Dataset, a Korean corpus of [[primary-education|elementary]] fifth-grade constructed responses in four subjects and two formats. The study is a [[quantitative-research|quantitative]] secondary analysis of 12,873 responses, each scored by two of 42 raters on nine [[rubrics|rubric]] criteria, with agreement indexed by Quadratic Weighted Kappa, Pearson correlation, and intraclass correlation and decomposed across format, subject, and score level by many-facet Rasch measurement. Criterion-level agreement ranged from .432 to .924 around a mean of .645, and format effects were significant for six of nine criteria. Criterion difficulty spanned roughly three times the rater-severity range, and [[educational-measurement|measurement]] coding of rubric specificity tracked agreement descriptively. Because model accuracy cannot reliably exceed human agreement, the baseline bounds what [[llm|LLM]] scorers can be expected to reach. The author presents the dataset as infrastructure for differentiated scoring design and [[human-ai-collaboration|human-AI collaborative]] review, while treating the specificity association, built on nine criteria, as exploratory.

## Key Findings

1. Criterion-level agreement ranged widely, from near-ceiling on rule-based criteria to moderate on impressionistic criteria.
2. Raters rarely disagreed by more than one point, with a within-one agreement rate of 95.4% averaged across criteria.
3. Agreement indices converged across criteria, pointing to decision ambiguity rather than systematic rater leniency.
4. Format changed agreement for six of nine criteria, with rule-based criteria the most sensitive.
5. Subject differences were small within format, though the mathematics short-answer cell reached the highest agreement.
6. Disagreement peaked in the middle of the score scale, where identical rubric language supports several defensible scores.
7. Rule-based criteria achieved much higher agreement than judgment-based criteria, consistent with the rubric-specificity coding.

## What the agreement profile shows

The dataset draws on 12,873 fifth-grade responses across four subjects, 8,407 short-answer and 4,466 essay, each scored by two of 42 raters working in 29 fixed pairs, for 204,894 rater-item judgments. Nine criteria, one holistic and eight analytic, used a five-point scale, and many-facet Rasch measurement served as the [[item-response-theory|Rasch]] measurement model.

Mean QWK was .645, ranging from .432 for lexical appropriateness to .924 for appropriateness of explanation. Mean exact agreement was 59.9 percent and mean within-one agreement 95.4%. Pearson r and ICC(2,1) never differed by more than .004, so systematic leniency or severity differences were negligible and the residual disagreement reflects criterion and score-level ambiguity. The criterion-difficulty range was approximately 3.09 logits against a 1.003-logit rater-severity range (separation 7.33, reliability .982), and the reported 3:1 ratio makes criterion difficulty the dominant structural source of variation.

## Format, subject, and score-level structure

Format effects reached significance in six of nine criteria. The largest appeared for appropriateness of explanation and grammatical accuracy, with ΔQWK of −.269 and −.145; task fulfillment, sentence connectivity, and lexical appropriateness showed no significant format effect. Mean QWK was .665 for short-answer and .582 for essay responses, a gap consistent with the specificity hierarchy.

Among subjects with both formats, short-answer QWK lay between .643 and .655 while essay QWK ranged from .553 to .615. The highest cell was mathematics short-answer at .710, the lowest Korean Language essay at .553. Rasch subject and format estimates sat near zero, so these differences concern agreement rather than average stringency.

Disagreement concentrated in the middle of the scale: at a mean score of 3.0 exact agreement was 90.2% and severe disagreement 9.8%. Conditional same-score probability was highest at score 1 (70.5%) and dipped at score 2 (55.6%). Criteria that require [[evaluative-judgment|evaluative judgment]] admit the widest range of defensible scores in this zone.

## Rubric specificity, model fit, and what the study adds

Two coders placed each criterion into three specificity levels before seeing agreement data, with kappa = .82. Rule-based criteria averaged QWK of .915, criterion-referenced criteria .597, and judgment-based criteria .528; the Spearman rank correlation between level and QWK was rho = −.686 (p = .041, N = 9). With nine criteria, the author treats the association as descriptive.

The Rasch analysis added a dissociation. The highest-agreement criteria were not the best fitting: grammatical accuracy reached QWK of .905 yet showed clear underfit (Outfit MNSQ = 2.004), and appropriateness of explanation neared the boundary (Outfit MNSQ = 1.394). The holistic criterion was the most difficult (+2.108 logits) and strongly overfit (Outfit MNSQ = 0.475), consistent with a weighted summary of the analytic criteria. Agreement and model fit carry non-redundant information about [[assessment-validity|assessment validity]].

Against international [[benchmark|benchmarks]], the mean of .645 sits just below the ASAP range of .72 to .85 and above the ELLIPSE figure below .60, with far wider criterion-level dispersion than English-language datasets. For Korean [[writing-education|writing assessment]], it offers a public baseline for setting expectations about which criteria are feasible automation targets.

## What this means for practice

- **Educational technology developers.** Match architecture to specificity: keyword lookups or spell-checkers can serve rule-based criteria, while judgment-based criteria need models trained on rater distributions.
- **Assessment professionals.** Report score distributions or calibrated confidence intervals for central-scale responses instead of point estimates, and stratify protocols by response format.
- **Instructors.** Use the criterion-level baseline to target rater training and rubric revision, adding anchor exemplars and moderation for judgment-based criteria.
- **Institutions.** Reserve human review for high-uncertainty responses; the 95.4% within-one rate means most cases need no escalation.
- **Researchers.** Test the specificity association with more criteria, extend beyond Grade 5, and model rater covariates.

## Limitations

- The analytic sample is Grade 5 only, leaving generalization across grade levels untested.
- Fixed pairs induce correlated errors; a pair-level cluster bootstrap widens intervals but preserves conclusions.
- Joint maximum likelihood estimation faces the incidental parameter problem, which the cross-validation checks mitigate but do not remove.
- Rater covariates such as experience, subject expertise, and training history were not modeled.
- The specificity association rests on nine criteria and is underpowered as a confirmatory test.
- Essay-format Mathematics was absent, leaving a partial format by subject design.

## Citation

Kim, T. (2026). [Inter-rater agreement in Korean constructed-response writing assessment: a large-scale empirical baseline from the AI Hub 2024 writing evaluation dataset](https://doi.org/10.3389/feduc.2026.1887497). Frontiers in Education, 11, 1887497.
