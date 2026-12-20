---
title: "The impact of artificial intelligence with multi-head self-attention based deep learning model for students' academic performance monitoring"
created: "2026-12-20T16:51:41-05:00"
updated: "2026-12-20T16:51:41-05:00"
published: "2026-09-03"
type: article
authors: ["Mahmoud Ragab"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1904923"
source_url: "https://doi.org/10.3389/frai.2026.1904923"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, benchmark]
discipline: [learning sciences]
level: [higher ed, secondary]
audience: [researchers, learning analytics designers]
pedagogy: [student-support-and-success]
technology: [machine-learning, learning-analytics]
ethics: [explainable-ai]
sources: ["raw/papers/ragab-impact-artificial-intelligence-multi-head-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, benchmark, explainable-ai, learning-analytics, limitations-in-aied-research, machine-learning, personalized-learning, quantitative-research, student-modeling, student-support-and-success]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ragab (2026) reports an offline evaluation of IAIMSA-SADMOA, a hybrid [[machine-learning]] pipeline that classifies students' grade bands from demographic, behavioral and educational records. The design chains min-max normalization, fruit fly optimization for feature selection, a bidirectional LSTM with multi-head self-attention for classification, and a sparrow search algorithm for hyperparameter tuning. The stated novelty is joint optimization of feature selection and model parameters, where earlier [[learning-analytics]] work optimizes one stage at a time; the practical promise is [[student-support-and-success]] through earlier identification of students who need help. Operating under [[quantitative-research]] conventions on two public [[benchmark]] datasets, the model reaches 99.27% accuracy on the larger secondary-school file and outperforms several comparison algorithms, with the ablation attributing gains to attention, feature selection and tuning. The evidence is confined to random splits of pre-Generative AI Kaggle data: no deployment, no external cohort, and no account of how classifications would change real decisions, and the author defers [[explainable-ai]] techniques to future work. The contribution is a modeling demonstration rather than a tested monitoring system.

## Key Findings
1. A bidirectional LSTM with multi-head self-attention classifies grade bands more accurately than the comparison algorithms on both datasets.
2. Adding multi-head self-attention to the bidirectional LSTM improves accuracy over the LSTM alone.
3. Feature selection with fruit fly optimization and hyperparameter tuning with the sparrow search algorithm each add accuracy in the ablation.
4. The same architecture remained strongest on the undergraduate dropout dataset, at somewhat lower accuracy than on the secondary-school data.
5. The model also reports lower execution time and memory use than the comparison methods in both benchmark comparisons.
6. Performance is stable across k-fold validation, with mean accuracy close to the held-out split results.
7. Recall is weakest for the smallest grade band, and for the top band in one data split, so errors cluster at the boundaries between adjacent classes.

## How the pipeline is assembled

The study treats performance monitoring as supervised classification. The secondary-school dataset holds 2,392 samples in five grade bands, labeled 0 to 4 and keyed to GPA ranges; the undergraduate dataset covers enrollment, socioeconomic and academic fields across several programs. After min-max normalization, fruit fly optimization selects 10 of 14 features in the first dataset, using a fitness function that penalizes classification error and rewards a smaller feature subset. The classifier is a bidirectional LSTM with 128 hidden units and 2 layers, dropout of 0.5, and 8 attention heads that reweight features by educational relevance; the sparrow search algorithm sets the learning rate, dropout and related hyperparameters. The author states normalization, feature selection and tuning were fit on the training partition and applied unchanged to test. That addresses single-split leakage but not dependence among students sharing a class or school.

## What the numbers support

On the 80:20 split of the secondary-school data the model reports 99.27% training accuracy and 99.00% test accuracy, with test precision of 96.63%, recall of 94.76%, F score of 95.63% and AUC of 97.02%. The 70:30 test split gives 98.94% accuracy, and the undergraduate data give 97.14% accuracy at 80:20 and 98.81% at 70:30. The ablation is the clearest result: accuracy rises from 96.74% for BiLSTM alone to 97.65% with attention, 98.12% with feature selection and 98.58% with tuning, reaching 99.27% for the full model. Execution time is 6.66 s against 24.70 s for the nearest comparison, and 10-fold means reach 99.17% with a standard deviation of 0.06.

Two issues weaken that reading. The comparison table draws baseline results from other publications, even though the text claims shared preprocessing and partitions, so differences cannot be attributed cleanly to the architecture. There are also internal reporting mismatches: the second dataset's text gives a minimum execution time of 3.18 s while its table lists 1.18 s for the proposed model, and one comparison row lists an F score above its own precision and recall. No significance tests or confidence intervals are reported for any difference.

## What the study adds, and what it leaves open

Compared with [[student-modeling]] studies that tune features or parameters separately, the contribution is a joint search, and the ablation is where that claim gets its support. The monitoring framing connects to [[personalized-learning]] and [[adaptive-learning]], where a predicted risk band would need to trigger a support change; the study stops at classification. Both datasets predate routine generative AI use, and the author notes they may not reflect how AI-assisted study changes performance signals. Proposed next steps include SHAP values, attention visualization, class weighting, focal loss and training-fold resampling. As a case in [[limitations-in-aied-research]], it shows how near-perfect benchmark accuracy can coexist with no external cohort, no temporal split and no fairness analysis of demographic inputs.

## What this means for practice

- **Learning analytics designers.** Treat reported accuracies as an upper bound from clean benchmark splits and validate on your own cohorts before setting alert thresholds.
- **Researchers.** Report grouped or temporal splits, test differences between models, and publish calibration beside accuracy when claiming a monitoring capability.
- **Instructors.** A predicted risk band is a prompt for a conversation, not a verdict; the smallest band is also where recall is weakest.
- **Institutions.** Monitoring built on demographic and behavioral features needs a fairness and data-governance review before any pilot, not after.

## Limitations

- Offline single-author study on public Kaggle files, with no external validation cohort, prospective trial or deployment evidence.
- Random 80:20 and 70:30 splits are used; no grouped or temporal split is reported, so accuracy may partly reflect shared students or schools.
- Baselines come from prior publications, with no significance tests or confidence intervals, so rank order is reported rather than established.
- Internal reporting errors (execution time in text versus table, an impossible F score in one comparison row) were not reconciled by review.
- Both datasets predate generative AI tools, and no feature captures AI-assisted study behavior.
- No interpretability, calibration or fairness analysis is provided, although the models consume demographic attributes.

## Citation

Ragab, M. (2026). [The impact of artificial intelligence with multi-head self-attention based deep learning model for students' academic performance monitoring](https://doi.org/10.3389/frai.2026.1904923). Frontiers in Artificial Intelligence, 9, 1904923.
