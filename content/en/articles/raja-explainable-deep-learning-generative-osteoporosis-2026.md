---
title: "Artificial intelligence, explainable deep learning, and generative models for osteoporosis and bone disease prediction: a systematic review and future research roadmap"
created: "2026-12-20T16:51:41-05:00"
updated: "2026-12-20T16:51:41-05:00"
published: "2026-10-02"
type: article
authors: ["M. Raja", "Avulapalli Jayaram Reddy"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1930437"
source_url: "https://doi.org/10.3389/frai.2026.1930437"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [medical education]
level: [graduate]
audience: [researchers, medical educators]
technology: [generative-ai, machine-learning, multimodal]
ethics: [explainable-ai, equity-in-ai-education]
institutions: [regulation]
sources: ["raw/papers/raja-explainable-deep-learning-generative-osteoporosis-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [bias-mitigation, equity-in-ai-education, explainable-ai, generative-ai, human-in-the-loop-ai, machine-learning, medical-education, meta-analysis-systematic-review, multimodal, privacy, regulation, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Raja and Jayaram Reddy (2026) review how [[machine-learning]], [[explainable-ai]], [[generative-ai]] and [[multimodal]] methods have been applied to osteoporosis screening, bone mineral density estimation and fracture risk prediction, and argue that progress is fast but fragmented and seldom validated outside the development site. The authors follow PRISMA procedures, searching Scopus and Google Scholar for studies published since 2020, screening in duplicate and synthesizing 58 studies narratively across five themes because heterogeneity ruled out pooling. Their central finding is a widening gap between demonstrated accuracy and demonstrated readiness: deep learning reported strong discrimination on internal data, explainability work addressed clinical interpretability, and generative models eased data scarcity, yet most evidence rests on retrospective single-site studies while attention to [[equity-in-ai-education|equity]] and [[regulation]] remains thin. The main contribution is a roadmap built around MXGNet, a proposed framework that fuses imaging, clinical and record data with generative augmentation and built-in explanation. The review is descriptive rather than [[meta-analysis-systematic-review|meta-analytic]] and its own quality appraisal is incomplete.

*This page summarizes a review. It reports no new primary data: it synthesizes 58 studies of artificial intelligence for osteoporosis and bone disease and proposes a roadmap centered on a multimodal, explainable, generative framework.*

## Key Findings

1. Deep learning for opportunistic imaging dominates the evidence base, with consistently high accuracy on internal validation.
2. Classical machine learning with ensemble methods remains competitive for tabular risk prediction and is easier to deploy.
3. Explainable AI is applied largely as a post-hoc layer, and its explanations are rarely tested.
4. Generative models, mostly adversarial networks, are used to offset class imbalance and data scarcity.
5. Multimodal and record-integrated models gain performance consistently yet remain the smallest and least validated body of work.
6. External and prospective validation are rare, and performance falls where they appear.
7. Geographic representation and regulatory readiness are the least developed dimensions.

## Accuracy without validation

Deep learning for imaging was the largest theme (24 of 58 studies, 41.4%) and multimodal fusion the smallest (4, 6.9%). Internal validation looked strong: deep learning for imaging reached AUC 0.82 to 0.96, and among the eight studies reporting directly comparable AUCs the median internal value was 0.94 (interquartile range 0.86 to 0.95). The multicentre abdominal CT pipeline of Serpa et al. (2026) dropped from 0.96 internally to 0.82 (95% CI 0.74 to 0.89) on external data, a chest radiograph classifier from 0.93 to 0.89, and a lumbar MRI model from 0.86 to 0.82, while one tabular model improved from 0.845 to 0.876 on temporal validation. The design profile explains the pattern: 49 of 58 studies (84.5%) were retrospective, 5 (8.6%) reported prospective or temporal validation and 4 (6.9%) multicentre external validation. Architecture mattered less than data and validation, with attention-augmented and hybrid models differing by only 2% to 5% in accuracy.

## Explainability, synthesis and the evidence gap

Interpretability is handled in two lanes. SHAP is used almost exclusively downstream of tabular and ensemble models, while Grad-CAM and attention maps are used on imaging models, and no included study benchmarked explanation methods against one another or measured faithfulness or stability. The authors treat this as the central methodological gap, noting that Grad-CAM showed knee radiograph models relying on soft-tissue shadow rather than trabecular bone despite acceptable accuracy. Generative work shows a parallel transition: adversarial networks dominate through 2023 and diffusion models from 2024, but only HealthiVert-GAN offers bone-specific validation, and the rest of the diffusion evidence is borrowed from adjacent radiology domains. Synthetic-sample validation has focused on downstream classifier accuracy rather than realism or [[bias-mitigation|fairness]] across subgroups, and the authors flag a circularity: generative models are offered as a remedy for scarce data, yet they need large, diverse datasets to produce plausible bone images.

## The MXGNet roadmap and clinical readiness

On that basis the review proposes MXGNet, a four-stage template that encodes imaging, clinical and record data separately, adds a generative branch for minority classes and rare subgroups, fuses modalities through gated cross-attention with dropout, and returns predictions with uncertainty estimates. SHAP and Grad-CAM outputs are built into the architecture rather than applied afterwards, an abstention rule routes high-uncertainty cases to human review, and federated learning is proposed for multi-institution training without sharing patient records, which connects the design to [[privacy]] and [[human-in-the-loop-ai]]. MXGNet remains a hypothesis rather than a validated model. The evidence base is skewed: East and South-East Asia contributed 55.2%, North America 20.7% and Europe 15.5% of studies, 8.6% came from the Middle East and South America, and none from sub-Saharan Africa, Central Asia or Pacific Island communities. Regulatory readiness is tied to the [[trust]] of clinicians who must act on model output.

## What this means for practice

- **Medical educators.** Use documented failure modes as teaching cases in [[medical-education]] so trainees interrogate saliency maps rather than accept them.
- **Researchers.** Pair internal validation with external or temporal testing and report subgroup performance by sex, ethnicity, age and body mass index.
- **Institutions.** Make calibration and subgroup reporting conditions of procurement for screening tools, and plan the review step that an abstention rule requires.
- **Policymakers.** Treat regulatory readiness and representation of under-served populations as linked obligations.
- **Educational technology developers.** Build explanation and uncertainty output into the prediction path, and log whether explanations are faithful and stable.

## Limitations

- The promised instrument-based risk-of-bias appraisal (PROBAST, QUADAS-2, Newcastle-Ottawa Scale) is not completed; design-level indicators are reported in its place.
- The review was not preregistered, inter-reviewer agreement was not quantified, and screening decisions were not logged in a form that allows a kappa calculation.
- Heterogeneity in outcome definitions and validation schemes precluded meta-analysis; only eight studies reported comparable AUCs and two reported confidence intervals.
- Coverage is limited to English-language peer-reviewed articles in Scopus and Google Scholar, with preprints excluded.
- MXGNet has no empirical evaluation, and the search closed in June 2026, so fast-moving work may be missed.

## Citation

Raja, M., & Jayaram Reddy, A. (2026). [Artificial intelligence, explainable deep learning, and generative models for osteoporosis and bone disease prediction: a systematic review and future research roadmap](https://doi.org/10.3389/frai.2026.1930437). Frontiers in Artificial Intelligence, 9, 1930437.
