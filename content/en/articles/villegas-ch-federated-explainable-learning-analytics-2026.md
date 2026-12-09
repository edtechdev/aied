---
title: "Federated and explainable learning analytics for privacy-preserving academic risk modeling across heterogeneous educational institutions"
doi: "10.1016/j.caeai.2026.100629"
created: "2026-09-07T08:25:00-04:00"
updated: "2026-09-19T11:14:39-04:00"
type: article
technology: [learning-analytics, machine-learning]
ethics: [privacy]
research_method: [experiment]
audience: [learning analytics designers, researchers, institutions, administrators]
level: [higher ed]
page_kind: [evaluation]
sources: ['raw/papers/villegas-ch-federated-explainable-learning-analytics-2026.md']
confidence: high
methods: [ai-ed-evaluation]
---

> **Synthesis:** Villegas-Ch et al. (2026) propose a federated, explainable [[learning-analytics|learning analytics]] framework for modeling academic risk — jointly predicting [[learning-gains|academic performance]] and dropout — across institutions without sharing raw student data. Their "DEAFederated" architecture combines a temporal (GRU) encoder with a tabular feature block and two multitask output heads, trained under a FedAvg/FedProx scheme. Crucially, they simulate *controlled, multidimensional* [[governance|institutional]] heterogeneity (label skew, class imbalance, temporal drift, structural missingness) and evaluate models along four axes — discrimination, calibration, robustness, and explanatory stability — finding that federated training preserves ranking performance and stable feature-importance rankings across institutions, while probabilistic calibration proves far more sensitive to heterogeneity. This surfaces a key decoupling between *ranking* accuracy and *probabilistic reliability* that matters wherever risk predictions trigger threshold-based interventions.

## Key Findings

1. **Federated training preserves discriminative performance under heterogeneity.** On OULAD the model separated at-risk students almost as well as the centralized baseline, and that ranking stayed essentially unchanged as simulated institutional heterogeneity increased, with no monotonic degradation or collapse.
2. **Ranking and probabilistic reliability decouple.** While the ordering of students stayed stable, the confidence attached to those predictions proved markedly more sensitive to distributional shift — in the performance task calibration even *improved* at the most fragmented setting, showing that aggregated decentralized outputs reshape the confidence distribution rather than degrade it cleanly.
3. **Explanatory structure stays stable across institutions.** Feature-importance rankings were near-identical across institutions, so heterogeneity changed *how much* features mattered, not *which order* they ranked — supporting transparency and trust, while attribution *magnitudes* varied with local data.
4. **Local explanations diverge non-monotonically with heterogeneity.** Attribution divergence from the global reference rose and then fell as simulated fragmentation increased in the dropout task, indicating that moderate fragmentation, not the most extreme, is where local explanatory profiles drift most.
5. **Predictive generalization does not imply explanatory equivalence.** A model trained on OULAD still separated at-risk students when transferred to EdNet-KT1 on a proxy dropout label, and its accuracy there even rose, but the authors caution this reflects an alignment between proxy-label construction and temporal persistence features — a near-deterministic boundary — rather than a discovered universal predictor.
6. **Multidimensional evaluation is essential.** Performance, calibration, and interpretability do not evolve uniformly during federated training, so single-metric evaluation mischaracterizes how institutional heterogeneity affects a model.

## Methods in Brief

The framework formulates academic risk as a multitask problem with targets for both performance and dropout. Each institution's data stays local; a global server aggregates model parameters via sample-size-weighted FedAvg (with a proximal FedProx variant). Institutional heterogeneity is *parameterized* — Dirichlet (α) label skew, dropout-class imbalance (β), temporal drift, and structural missingness (γ) — rather than imposed as ad-hoc non-IID partitions. [[explainable-ai|Explainability]] uses SHAP-based feature attributions compared as vectors: each institution's mean attribution profile is measured against a sample-size-weighted global reference via a Euclidean divergence metric (Δ), plus the RankStab rank-stability measure.

## What this means for practice

- **Program designers.** Surface risk as ranks and cohorts rather than probability bands when a federated model is reused across institutions: discrimination held across sites while the dropout task's calibration drifted badly once the model moved to a different platform. Stable feature-importance rankings can also support targeting, flagging persistent behavioral indicators of risk such as persistence, interaction density, assessment behavior and reduced activity for differentiated support.
- **Administrators.** Build per-institution recalibration into the deployment pipeline before any threshold-triggered intervention, since the study applied no post-hoc recalibration and even the centralized baseline sat at an ECE of about 0.391 on the performance task.
- **Administrators.** Choose FedProx over plain FedAvg where institutional label distributions are far apart: FedProx stayed better calibrated at moderate and high fragmentation, while FedAvg's calibration deteriorated sharply once sites diverged.
- **Administrators.** Fund the federated governance layer — local training infrastructure and institutional data agreements — because the architecture keeps raw student records on site while still producing a shared model.
- **Researchers.** Report discrimination, calibration, and explanatory stability together; feature-importance rank stability (RankStab 0.99–1.00) can look reassuring while attribution divergence (Δ) and ECE still shift with local distributions.

## Limitations

The EdNet proxy label is derived from the same temporal-persistence features used as inputs, inflating apparent cross-platform discrimination; the temporal representation abstracts learning into aggregated patterns without social interaction, instructor feedback, or learning-strategy variability; and the controlled experimental design does not capture real distributed-system complexity (variable client sizes, asynchronous updates, communication instability).

## Citation

Villegas-Ch, W., Maldonado Navarro, A., Govea, J., Garcia-Ortiz, J., & Buenaño-Fernandez, D. (2026). [Federated and explainable learning analytics for privacy-preserving academic risk modeling across heterogeneous educational institutions](https://doi.org/10.1016/j.caeai.2026.100629). *Computers and Education: Artificial Intelligence, 11*, 100629.
