---
title: "Privacy-aware learning analytics for exploratory behavior through federated and explainable AI"
created: "2026-12-20T15:11:30-05:00"
updated: "2026-12-20T15:11:30-05:00"
published: "2026"
type: article
authors: ["Rommel Gutierrez", "Aracely Mera-Navarrete", "Ana Cristina Villegas", "Vanessa Guevara", "William Villegas-Ch"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1898699"
source_url: "https://doi.org/10.3389/frai.2026.1898699"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [learning analytics designers, researchers, administrators, instructional designers]
pedagogy: [self-directed-learning]
technology: [learning-analytics, machine-learning, student-modeling]
ethics: [privacy, explainable-ai]
institutions: [governance]
sources: ["raw/papers/gutierrez-privacy-aware-learning-analytics-federated-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [explainable-ai, learning-analytics, online-teaching-and-learning, privacy, self-directed-learning, student-modeling]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Gutierrez et al. (2026) ask whether exploratory, [[self-directed-learning|self-directed]] behavior can be reconstructed from virtual learning environment traces without centralizing the raw records. Using OULAD, they build an operational [[learning-analytics|learning analytics]] proxy from resource diversity, revisits, temporal dispersion, navigation irregularity, and non-evaluative activity, recovering 29,228 student–module–presentation units. Their contribution is methodological: they compare centralized models with simulated federated averaging in one pipeline assessing proxy recovery, utility preserved when data stay local, and stability of the explanation ranking. The answer is encouraging but narrow. They describe the target as a trace-based operational representation, not a pedagogical classification. A linear model recovers the operational proxy almost perfectly, which the authors read as an upper bound on reconstructing a transparent construct rather than as external prediction of learning; a compact network under federated averaging matches its centralized counterpart and preserves the dominant features. Recovery still varies widely across module-based clients, and the authors claim no formal [[privacy|privacy]] guarantee.

## Key Findings

1. **A simple linear model recovers the operational proxy almost perfectly**, which the authors read as an upper bound on reconstructing their own definition, not external prediction of exploratory learning.
2. **The signal survives removal of the proxy's direct components**: both models still separated exploratory from non-exploratory units after those variables were excluded.
3. **The percentile cutoff mattered less than the proxy's composition**: adding forum activity, out-of-window activity, or extra components reshaped the exploratory class far more than shifting the threshold.
4. **Simulated federated training preserved classification utility**, matching the centralized network across partitions even with light noise added to the updates.
5. **Explanatory rankings stayed stable under federation**, with centralized and federated models sharing the same top features and nearly the same ordering.
6. **Aggregate performance hid uneven client-level recovery**: module-based clients ranged from poor to strong, while random partitions were more even but cost more communication.

## How the trace-based proxy was built

An audit chose OULAD over EdNet: EdNet's events cluster around question answering in fragmented user files, whereas OULAD's integrated schema links students, modules, presentations, resources, and activity order. They grouped 10,900,970 interactions into 29,228 student–module–presentation units, describing each with five components: non-evaluative activity, resource diversity, revisits, temporal dispersion, and navigation irregularity. After min–max normalization, equally weighted components form a composite score; units in the upper quartile were labeled exploratory. They stress that this is a [[student-modeling|student modeling]] layer built from behavior, not a psychological state or pedagogical classification, and it deliberately avoids grades or assessment outcomes.

[[explainable-ai|Explanations]] came from permutation importance, compared through top-10 overlap and rank correlation. Logistic regression and random forest baselines were compared with a compact two-hidden-layer network trained centrally and under simulated FedAvg, partitioned by academic module or at random, plus a light-noise variant.

## What the proxy recovers, and what the ceiling means

In the full operational configuration, logistic regression reached an F1 of 0.977 and an AUC-ROC of 1.000; random forest reached 0.920 and 0.993. The authors read the near-perfect linear result as an upper bound on recovering a transparent additive proxy, since the target is an equally weighted sum of the predictors, not as external prediction of informal learning. After excluding the variables used to define the proxy, logistic regression still reached an F1 of 0.905 and random forest 0.873, so the pattern is not only a restatement of the formula.

The p70, p75, and p80 variants agreed closely and shared most of the exploratory class. Composition mattered more: adding forum activity, out-of-window activity, or two extra components lowered Jaccard overlap to 0.659, 0.509, and 0.479. Heavy interaction volume was not exploration, and the score distribution had no natural break at the threshold.

## Federated utility is not a privacy guarantee

Federated training matched the centralized network: the MLP and FedAvg models partitioned by module or at random all reached an F1 of 0.671 and an AUC-ROC of 0.886, and light noise gave 0.673 and 0.887. Explanatory stability was high: top-10 features overlapped completely, rank correlations were 0.985 and 0.979, and temporal dispersion and resource transitions dominated in both. Linear baselines' rankings diverged far more, which the authors attribute mainly to model family.

The aggregate hid local variation: random clients clustered in the 0.64–0.66 range, while module-based clients ranged from below 0.50 to above 0.75, a spread the authors tie to curricular differences. Module partitioning also exchanged fewer updates and less data.

Privacy claims stayed narrow. Because only parameter updates left the clients, the study's exposure proxy approaches its maximum by construction, yet the authors call this reduced direct exposure; no differential privacy, secure aggregation, or cryptography was implemented; the noise variant was a sensitivity check, not a privacy mechanism. For [[online-teaching-and-learning|online teaching and learning]], the case rests on a simulated partition of one public dataset.

## What this means for practice

- **Instructional designers.** Treat exploratory indicators as trace patterns to surface for reflection, not diagnoses: the authors say logs reconstruct patterns compatible with autonomous exploration, not proof of it.
- **Researchers.** Report utility, exposure, and explanatory stability together, and pair aggregate metrics with per-client results, since module-level clients varied widely while global scores matched.
- **Administrators.** Do not describe federated learning as anonymous or compliance-grade privacy: only parameter updates were shared and no formal differential privacy was implemented.
- **Policymakers.** Require evidence of formal privacy mechanisms and multi-institutional testing before treating a federated pilot as a safeguard for student records.

## Limitations

- The exploratory class is an operational upper-quartile label, not an observation of informal learning; no expert or external labels validated it.
- The federated setting was simulated by partitioning OULAD within one institution, so real cross-institution heterogeneity remains untested.
- Privacy rests on local storage and parameter-only exchange under an internal exposure proxy; no differential privacy, secure aggregation, or attack evaluation was conducted.
- Only compact, interpretable models were tested, so the findings may not transfer to larger architectures or other VLE platforms.

## Citation

Gutierrez, R., Mera-Navarrete, A., Villegas, A. C., Guevara, V., & Villegas-Ch, W. (2026). [Privacy-aware learning analytics for exploratory behavior through federated and explainable AI](https://doi.org/10.3389/frai.2026.1898699). Frontiers in Artificial Intelligence, 9, 1898699.
