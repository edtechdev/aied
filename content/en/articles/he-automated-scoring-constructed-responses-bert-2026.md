---
title: "Automated scoring of constructed responses: BERT performance on near- and far-transfer biochemistry problems"
created: "2026-12-20T19:48:00-05:00"
updated: "2026-12-20T19:48:00-05:00"
published: "2026-10-19"
type: article
authors: ["Cheng-Wen He", "Peng He", "Tingting Li", "Logan Fiorella", "Paula P. Lemons"]
venue: "Journal of Science Education and Technology"
doi: "10.1007/s10956-026-10362-0"
source_url: "https://doi.org/10.1007/s10956-026-10362-0"
evidence_context: educational
page_kind: [evaluation]
research_method: [system development, thematic analysis]
methods: [quantitative-research, qualitative-research]
discipline: [chemistry education, biology education]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, educational technology developers, researchers]
pedagogy: [transfer-of-learning]
technology: [educational-nlp, machine-learning]
assessment: [automated-assessment, rubrics]
ethics: [explainable-ai]
sources: ["raw/papers/he-automated-scoring-constructed-responses-bert-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, educational-nlp, explainable-ai, formative-assessment, machine-learning, misconceptions, qualitative-research, quantitative-research, rubrics, transfer-of-learning, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** He et al. (2026) test whether a BERT-based multi-task classifier can reproduce expert scoring of [[undergraduate-education|undergraduate]] explanations about noncovalent interactions in two [[transfer-of-learning|transfer]] conditions. The data are student responses to a near-transfer problem about an amino acid substitution and a far-transfer problem about a drug binding to a protein, each scored by trained coders with an analytic [[rubrics|rubric]]. A shared encoder with six or five classification heads was trained with cross-validation and evaluated through a [[quantitative-research|quantitative]] comparison with human scores plus a [[qualitative-research|qualitative]] thematic analysis of aligned and misaligned cases. This [[educational-nlp|educational natural language processing]] application of [[machine-learning|machine learning]] for [[automated-assessment|automated assessment]] reached overall accuracy of 0.91 in the near-transfer condition and 0.87 in the far-transfer condition, with the high-quality claim category weakest in both. Agreement was strongest with discipline-specific vocabulary and explicit reasoning; misalignment clustered around vague claims, alternative valid reasoning, superficial scientific language, and missed context. The evidence covers two items at one institution, the three-class output limited sensitivity to graded levels, and no [[explainable-ai|interpretability]] analysis examined the features behind predictions.

## Key Findings

1. **The model tracked human raters closely on near-transfer explanations.** Accuracy was high in every rubric category except the high-quality claim category.
2. **Performance declined but stayed usable on far-transfer explanations.** Categories requiring evidence use and new predictions were weakest.
3. **Discipline-specific vocabulary and direct sentences produced agreement.** Clear, unambiguous responses received the same scores from model and raters.
4. **Vague claims were over-credited.** The model gave full credit to responses that implied a change without specifying an interaction.
5. **Familiar scientific terms masked non-normative reasoning.** Answers using words such as polarity or hydrogen bonds incorrectly were sometimes rewarded.
6. **Alternative valid reasoning and missed context produced false negatives.** The model did not credit a correct but uncommon interaction type and overlooked details stated earlier.
7. **The three-class output merged adjacent rubric levels.** Moderately accurate and advanced answers fell into the same class in the evidence categories.

## The scoring task and the model

The problems asked students to identify chemical groups involved in noncovalent interactions and predict how a molecular change would alter them. The near-transfer item kept the surface features of instruction, an amino acid substitution within a protein; the far-transfer item moved to a novel drug and protein scenario. Responses were scored on six rubric categories for the near-transfer item and five for the far-transfer item, grouped as evidence, claim, and reasoning, with theoretical and [[assessment-validity|validity]] evidence for the classification.

The classifier built on BERT-base-uncased, with a shared encoder and six or five heads, one per rubric category, each predicting three output classes. Training used 10-fold cross-validation and 713 responses per condition, with 79 held out for testing. Human coding followed a codebook, with intercoder reliability from 0.66 to 0.80. The rubric's 0.5 point levels were collapsed, with 0 and 0.5 aligned to class 0 and 1 and 1.5 to class 1.

## What the metrics show

On the near-transfer test set, overall accuracy was 0.91. Claim Low was classified perfectly (F1 of 1.00), while Evidence Old and Reasoning stayed high (F1 of 0.96 and 0.94). Claim High was the weak point, at accuracy 0.71 and F1 0.61. Quadratic weighted kappa was 0.92 for Evidence Old, 0.11 for Claim High, and 0.00 for Reasoning, likely depressed by class imbalance, since 745 of 792 responses received a zero there.

On the far-transfer test set, overall accuracy was 0.87. Claim AA was strongest (0.97) and Reasoning followed (0.89), while Claim New (0.85), Evidence Drug (0.82), and Evidence AA (0.80) showed reduced precision. Kappa ranged from 0.60 for Evidence AA to 0.95 for Claim AA.

## Why scoring agrees or diverges

Thematic analysis of the 79 test responses per condition explains the pattern. Agreement came from lexical and concept alignment and from direct language with low ambiguity: short, explicit sentences using terms such as temporary dipole drew the same scores. Divergence came through overgeneralization of concepts, with vague statements earning full Claim High credit, and through failure to detect [[misconceptions|non-normative ideas]] expressed in scientific vocabulary. The model also ignored context supplied earlier in a response, missed alternative valid reasoning such as an induced dipole-ion interaction, and showed reduced sensitivity to graded quality. Human raters used [[rubrics|rubrics]] with 0.5 point distinctions in the evidence categories, and the authors found 7 of 79 near-transfer and 2 of 79 far-transfer cases mis-scored by the rater.

## What the study adds

The contribution is a rubric-aligned multi-task design: one encoder with separate heads for evidence, claim, and reasoning, so shared representations serve every criterion. That suits [[formative-assessment|formative assessment]] in large undergraduate courses. The results also sharpen where automation earns trust: scores are dependable when the task tracks instruction, and less dependable when a task admits multiple valid solutions. The authors recommend ordinal outputs, training data that include uncommon reasoning, and tests of cross-problem generalization.

## What this means for practice

- **Instructors.** Treat automated scores as a first pass on tasks that mirror your instruction, and spot-check vague claims.
- **Assessment designers.** Keep rubric levels explicit and verify that a model can distinguish adjacent levels before collapsing them.
- **Educational technology developers.** Report agreement-based metrics alongside accuracy, and test far-transfer items with several valid solutions.
- **Faculty developers.** Help instructors read scoring errors as patterns, such as credit for surface vocabulary.
- **Researchers.** Move beyond two items and one institution, and compare ordinal outputs and more diverse training data against the three-class design.

## Limitations

- The study examined two problems at one institution with 792 responses pooled across three cohorts and instructional conditions, so generalization is untested.
- The three-class output could not represent graded rubric distinctions, and near-transfer Claim High was weak.
- Intercoder reliability ranged from 0.66 to 0.80, so the human reference labels are themselves imperfect.
- No post-hoc [[explainable-ai|interpretability]] analysis was applied, leaving the features behind individual predictions unexamined.

## Citation

He, C., He, P., Li, T., Fiorella, L., & Lemons, P. P. (2026). [Automated scoring of constructed responses: BERT performance on near- and far-transfer biochemistry problems](https://doi.org/10.1007/s10956-026-10362-0). Journal of Science Education and Technology.
