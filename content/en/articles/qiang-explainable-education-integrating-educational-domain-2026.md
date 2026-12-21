---
title: "Explainable AI in education: integrating educational domain knowledge into the deep learning model for improved student performance prediction"
created: "2026-12-21T17:16:16-05:00"
updated: "2026-12-21T17:16:16-05:00"
published: "2026-02-18"
type: article
authors: ["Ming Qiang", "Ziyang Liu", "Ru Zhang"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-40538-y"
source_url: "https://doi.org/10.1038/s41598-026-40538-y"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [learning sciences]
level: [secondary]
audience: [researchers, learning analytics designers, instructors]
technology: [machine-learning, student-modeling]
ethics: [explainable-ai, trust]
sources: ["raw/papers/qiang-explainable-education-integrating-educational-domain-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [benchmark, bias-mitigation, explainable-ai, learning-analytics, machine-learning, quantitative-research, secondary-education, student-modeling, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Qiang et al. (2026) ask what happens when an [[explainable-ai|explainable AI]] model's feature rankings contradict what educators already know about achievement. Their [[quantitative-research|quantitative]] study trains an artificial neural network for [[student-modeling|student performance prediction]] on a public Portuguese mathematics dataset, inspects learned feature importance with SHAP, and finds conflicts: school, romantic status, and going out ranked high while maternal occupation, father's education, and study time ranked low. They propose the Student Performance Prediction Explanation (SPPE) algorithm, a [[machine-learning|regularization]] term built on Contextual Decomposition that raises the weight score of literature-supported features and lowers it for weakly supported ones during training. After alignment, rankings moved toward the diagnostic literature and accuracy improved by 26.9% while the F1-score rose sharply, with a McNemar test supporting the gain over the unaligned network. The authors frame results as associations on one small, context-specific dataset, so the [[trust|trustworthy]] framing is a claim about process rather than proof of generalization.

## Key Findings
1. A standard neural network trained on the Portuguese mathematics dataset produced feature rankings that contradict established educational knowledge.
2. SHAP-based global and local explanations exposed the conflicts, with school, romantic status, going out, and family relationships over-weighted and study time, parental education, and higher education expectation under-weighted.
3. SPPE treats domain knowledge as a soft target inside the loss, using Contextual Decomposition to raise or lower aggregated feature weight scores during training.
4. After alignment, study time moved to the top of the ranking and implausible relationships such as a clean negative effect of romantic status were flattened.
5. Alignment improved prediction on every reported metric, and the aligned network outperformed conventional baselines on the same test set.
6. The strategy also improved four published ANN architectures, and a one-hot encoding check produced nearly identical results.

## Knowledge as a training signal
SPPE is a knowledge-infused regularizer, not a post hoc layer. The authors used prior literature and the dataset's distribution to sort features into those to weight more heavily and those to discount, including features with weak, contradictory, or imbalance-prone evidence. In the forward pass, Contextual Decomposition splits the logits into a weight score for each set; the loss then penalizes the distance between the two, so backpropagation raises the score of supported features and lowers the rest. That changes the learned parameters, and therefore the SHAP values computed from them.

The authors stress that SHAP and SPPE describe associations, so the aligned model encodes what the field currently believes; its gain is evidence that the belief is a useful inductive bias on this [[benchmark]]. They note the classification would need re-evaluation elsewhere, and they reject resampling because it could inflate the school feature against domain guidance, a form of [[bias-mitigation|bias mitigation]] that acts through prior knowledge.

## What changes in the feature hierarchy
Study time ranked 13th in the original network and rose to first place after SPPE; school, family relationships, romantic status, going out, sex, and guardian fell; higher education expectation, nursery attendance, father's education, mother's job, and family size rose. Their explanations for the original rankings are the more transferable material. School splits 349 students in Gabriel Pereira against 46 in Mousinho da Silveira, an imbalance an unconstrained network can exploit, and national standardization leaves little between-school difference. Guardian is a legal role that often differs from parenthood, family relationships mix extended kin with parents, and going out records no purpose, so each variable measures less than its label suggests. Local SHAP plots show the same movement: romantic status overlaps across both signs, going out spreads, and nursery attendance moves off the zero line. That last shift reproduces a negative association that runs against common expectation.

## Accuracy gains against weak and strong baselines
On the held-out test set the aligned network cut RMSE from 10.44 to 4.27 and MAE from 9.49 to 3.35. Accuracy moved from 37.8% to 64.7%, precision from 24.8% to 63.1%, and F1-score from 22.8% to 61.2%, a jump described as a 26.9% improvement (a difference in percentage points). McNemar's test on the paired predictions, N = 119, gave p = 0.00072, and misclassifications fell from 74 to 43. However, every traditional model outperformed the original network, with RF and XGBoost reaching 0.563, so the relevant comparison for [[learning-analytics|learning analytics]] teams is the aligned network's 0.647 against those. The strategy generalized across four published ANN architectures, lifting the model from Aslam et al. from 38.7% to 50.4% accuracy and F1-score from 21.6% to 44.5%. The confusion matrix tempers the picture: the aligned model classified 1 excellent case correctly.

## What this means for practice
- **Researchers.** Publish the feature classification and the evidence behind each placement; the method is only as defensible as its prior.
- **Learning analytics designers.** Apply domain-aligned regularization where rankings will be read by advisors, and audit the result against current literature.
- **Instructors.** Read these predictions as correlates that prompt a conversation about study time or attendance, not as an assessment of capability.
- **Educational technology developers.** Constrain the network during training rather than presenting post hoc attribution, since an unaligned model's SHAP view may contradict the evidence a tool cites.

## Limitations
- **One dataset, one split.** Results come from 395 Portuguese [[secondary-education|secondary school]] records split 70%/30%; no cross-validation or external replication is reported, and the authors call the sample small and context-specific.
- **Knowledge targets are judgments.** The high and low importance sets rest on literature synthesis and local context, with no expert panel or sensitivity test of alternative classifications.
- **Loss settings are inconsistent.** One passage says the coefficients were assigned 1 and 0.1, the hyperparameter section reports κ1 = 1.0 and κ2 = 1.0, and the sensitivity analysis names 0.1 as optimal.
- **Weak comparison anchor.** The original network scored below RF and XGBoost, so much of the headline gain reflects an underperforming baseline.
- **Static variables only.** Only demographic and school features are used; temporal and behavioral variables are left to future work.

## Citation

Qiang, M., Liu, Z., & Zhang, R. (2026). [Explainable AI in education: integrating educational domain knowledge into the deep learning model for improved student performance prediction](https://doi.org/10.1038/s41598-026-40538-y). Scientific Reports, 16(1), 9515.
