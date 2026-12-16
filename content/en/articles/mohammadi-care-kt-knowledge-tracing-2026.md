---
title: "CaRe-KT: Continuity-Aware Retrieval-Augmented Reasoning for Knowledge Tracing"
doi: "10.48550/arXiv.2611.03744"
created: "2026-12-15T20:37:00-05:00"
updated: "2026-12-15T20:37:00-05:00"
type: article
page_kind: [evaluation]
evidence_context: educational
technology: [adaptive-learning, intelligent-tutoring, knowledge-graph, knowledge-tracing, learning-analytics, recommender-systems-and-learning-paths, student-modeling]
methods: [benchmark]
audience: [researchers, software developers, instructional designers]
sources: ['raw/papers/mohammadi-care-kt-knowledge-tracing-2026.md']
source_url: "https://arxiv.org/abs/2611.03744"
published: "2026-11-02"
source_depth: full text
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Mohammadi et al. (2026) propose CaRe-KT, a retrieval-augmented [[knowledge-tracing|knowledge tracing]] framework for [[adaptive-learning|adaptive learning]] and [[intelligent-tutoring|intelligent tutoring]]. It targets a retrieval–inference alignment gap: existing models use relevance to retrieve other learners' histories, then discard that relevance before prediction, so behavioral similarity can be mistaken for evidence of mastery. CaRe-KT builds a query-specific evidence subgraph from a [[knowledge-graph|knowledge-graph]] cache organized by question compatibility and temporal validity, retrieves the learning trajectories that precede its anchors, and encodes them with the target history in a shared space for [[student-modeling|student modeling]]. A relevance-informed attention layer carries acquisition relevance into reasoning as a prior alongside learned query–evidence compatibility. Across five public [[benchmark|benchmarks]], the model improves AUC over the strongest baseline by 0.36 to 3.11 points, with its largest gains when questions or learner histories are scarce, and its retrieved interactions give [[learning-analytics|learning analytics]] and [[recommender-systems-and-learning-paths|exercise recommendation]] a traceable basis.

## Key Findings

1. **The gap is in the handoff, not the retrieval.** Current retrieval-augmented models select cross-learner evidence with a relevance rule and then let a separate inference layer decide how much each item matters, losing the reason the evidence was admitted.
2. **Evidence is filtered by both question relation and time.** The Evidence-Graph Cache combines persistent semantic and conceptual compatibility between questions with a decay term that discounts older occurrences, producing a query-specific subgraph with adaptive size.
3. **Anchors recover the trajectory before an interaction.** Each selected historical interaction anchors the learner history that preceded it, and retrieved trajectories are encoded in a shared representation space shaped by outcome-supervised contrastive learning and query-consistency regularization.
4. **Acquisition relevance informs attention without dictating it.** Attention combines the retrieval weights with learned query–evidence compatibility, keeping relevance as a prior rather than treating it as the final importance score.
5. **The model leads ranking performance.** CaRe-KT achieves the best AUC and average precision on all five benchmarks against thirteen baselines, with the largest overall AUC gain on XES3G5M, where most test questions are unseen during training.
6. **Scarcity widens the advantage.** Under question-level cold start, its AUC margin over the strongest baseline grows on every dataset, reaching 6.17 points; with only ten interactions, it still beats every baseline using one hundred interactions on two datasets.
7. **Removing retrieval is the largest ablation loss.** Dropping the Evidence-Graph Cache costs more AUC than removing either attention term or the representation regularizers, and the acquisition-relevance term matters more than learned compatibility across the three ablation datasets.

## The retrieval–inference gap

Knowledge tracing predicts a learner's next response from an evolving state, and retrieval-augmented versions borrow evidence from other learners when the target learner or question has little history. In the usual retrieve-then-predict design, the retrieval score decides which interactions enter the context, but a separate attention or aggregation layer decides their influence. The authors call this the retrieval–inference alignment gap. It is consequential in [[adaptive-learning|adaptive learning]] because a peer's behavior can look similar without being informative about the target learner's mastery, and an educator cannot audit a recommendation whose evidence was selected for one reason and weighted for another.

Relevance is also non-stationary. As a learner's state changes, a historical interaction that matched the target question can become stale, while a newly observed interaction can become useful. Carrying a fixed, time-agnostic score into inference therefore inherits the wrong evidence at exactly the moments when the model has the least information. CaRe-KT's answer is to preserve relevance as a query-specific structure, but let the reasoning layer adjust its influence.

## How CaRe-KT keeps relevance alive

The Evidence-Graph Cache is a dynamic question graph. Its edges combine normalized semantic similarity with Jaccard overlap between concept sets; stronger concept agreement shifts weight toward conceptual overlap, while weaker agreement relies more on semantic similarity. For an incoming interaction, the cache screens a compatible question neighborhood and then filters each historical occurrence by temporal decay, retaining the interactions that form a temporally valid evidence subgraph.

Each retained interaction is an anchor in a global interaction memory. The learner trajectory preceding that anchor is retrieved and encoded alongside the target learner's history, so the evidence includes the behavioral context around the peer's response rather than an isolated correct or incorrect label. Outcome-supervised contrastive learning and a query-consistency regularizer shape that shared space, with the contrastive term contributing the larger ablation gain. Attention then receives two signals: acquisition relevance from the evidence subgraph and learned query–evidence compatibility. The resulting model remains traceable to the earlier interactions, relevance weights, and trajectories that produced a prediction, which matters for [[student-modeling|student modeling]] and [[intelligent-tutoring|intelligent tutoring]] dashboards.

## What the benchmarks and ablations show

The evaluation uses five public benchmarks and thirteen baselines under a chronological split, with an online protocol that makes each observed interaction available to every model afterward. CaRe-KT is the only model ranked in the top two on every dataset for every reported metric; its RMSE is lowest on two datasets overall and within a small margin of the best calibration elsewhere. The advantage is concentrated in XES3G5M, where 11% of test interactions involve questions seen during training, and in question-level cold start, where the margin over the strongest baseline rises to 1.18–6.17 AUC points. Reducing a learner's visible history from 100 to 10 interactions costs CaRe-KT only 0.56–0.99 AUC points, and on XES3G5M and Slepemapy.cz ten interactions beat every baseline at one hundred.

The ablations support the design as a whole. Removing retrieval entirely causes AUC losses of 0.87, 3.94, and 7.72 points on the three ablation datasets, larger than removing either attention component. Removing acquisition relevance costs 1.05–1.95 points on two datasets, compared with 0.70–0.75 for learned compatibility. The results are offline next-response predictions, not evidence that better traces improve teaching decisions, and the authors note that the margin narrows on DBE-KT22's small, fully observed item pool.

## What this means for practice

- **Instructors.** Use a knowledge-tracing prediction as a prompt to inspect the interactions behind it, not as a verdict: CaRe-KT's evidence path identifies the earlier interactions and relevance weights that shaped a mastery estimate.
- **Instructional designers.** Plan for useful personalization early in a learner's history; the model's short-history results suggest that a few interactions can support provisional sequencing, while new questions can be linked through their content and metadata.
- **Software developers.** Keep question representations content-aware and update the evidence cache online. If predictions will drive threshold decisions, calibrate probabilities post hoc rather than relying on ranking metrics alone.
- **Researchers.** Evaluate retrieval and representation choices under sparse-history and unseen-question conditions, and report whether evidence relevance is preserved through inference rather than treating retrieval as a preprocessing step.

## Limitations

- The evaluation is offline and uses logged responses from five benchmark datasets; it does not show whether more reliable early estimates improve classroom decisions or learning outcomes.
- Only two datasets provide question text; the other three use metadata descriptions, and cold-start losses were larger on the two smallest item pools, so richer content encoding remains a requirement for sparse domains.
- The online protocol assumes other learners' interactions become available as they occur; settings with delayed or unshareable cross-learner data would have less evidence, making privacy-preserving retrieval an open problem.
- Gains are stronger in ranking than in probability error; the small, fully observed DBE-KT22 pool narrows the margin, and the authors state that any threshold-based use needs calibration.

## Citation

Mohammadi, M., Berahmand, K., Morsali, M., Sadiq, S., Tomaszewski, W., & Khosravi, H. (2026). [*CaRe-KT: Continuity-Aware Retrieval-Augmented Reasoning for Knowledge Tracing*](https://arxiv.org/abs/2611.03744). arXiv preprint.
