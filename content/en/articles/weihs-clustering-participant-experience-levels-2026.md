---
title: "Unsupervised and semi-supervised clustering methods to identify and refine participant experience levels in educational research"
created: "2026-12-10T09:10:07-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
authors: ["Weihs, J.-P.", "Weihs, A.", "Gjerde, V.", "Drange, H."]
published: "2026"
venue: "arXiv preprint (physics.ed-ph)"
source_url: "https://arxiv.org/abs/2508.03840"
sources: ['raw/papers/weihs-clustering-participant-experience-levels-2026.md']
confidence: medium
page_kind: [framework]
research_method: [secondary analysis]
discipline: [science education]
level: [higher ed]
audience: [researchers]
methods: [quantitative-research, network-analysis]
pedagogy: [prior-knowledge]
technology: [learning-analytics]
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Weihs et al. (2026) ask whether the way educational researchers classify [[learners|learners]] as novices or experts from a [[self-assessment|self-assessment]] matches what a learner's conceptual network actually shows. Their methods study used hand-drawn concept maps of cloud physics from learners at five [[higher-ed|universities]], converted them into graphs, and compared the structural metrics with participants' [[self-report-measures|self-reported experience]]. Experience explained more variance in conceptual understanding than either discipline or academic level, but the clustering did not cleanly separate novices from the merely adept. The authors compared unsupervised spectral clustering with a semi-supervised variant that propagates labels from a known subset. A three-cluster solution was more accurate than a four-cluster one, and semi-supervised label propagation reached similar accuracy when most labels were known. The paper argues for [[network-analysis|node-level network metrics]] over raw concept counts when the goal is to characterize [[prior-knowledge|prior knowledge]] in [[science-education|science education]]. The comparison is a methods demonstration on one dataset, and the clusters were validated against self-reported experience rather than against learning outcomes.

## Key Findings

1. **Self-reported experience explained more variance than discipline or level.** Of the three learner characteristics compared, experience carried the most signal across graph metrics, though the variance it explained was modest.
2. **Many more graph features tracked experience than other groupings.** Far more features were significantly associated with experience than with discipline or academic level after permutation testing and correction for multiple comparisons.
3. **A three-cluster solution fit better than four.** Clustering into three experience levels matched the self-report labels more closely than four clusters did, and the three-cluster grouping is the one the authors recommend.
4. **The Advanced group was clearly separable.** Advanced learners formed a distinct cluster, but Novice and Adept learners appeared in all three clusters, so the data did not support a clean novice-adept boundary.
5. **Semi-supervised propagation did not clearly improve on that.** Label propagation reached comparable accuracy when most labels were known, rather than a clear improvement over unsupervised clustering.
6. **Cluster composition revealed mismatches.** Several novices landed in the Advanced cluster, while adept and advanced learners appeared in the Novice-dominated cluster, showing perceived and predicted experience can diverge.
7. **Node-level metrics distinguished the clusters.** The Advanced cluster was characterized by more nodes and a higher Bergeron-Findeisen degree, the Adept cluster by cloud-formation eigenvector centrality and water-mass in-degree.

## Why experience needs a better measure

The progression from novice to expert is a long-standing question in [[science-education|science education]], and studies often begin by sorting participants using self-assessments or other [[qualitative-research|qualitative]] indicators. The problem is that experience is not the same as conceptual understanding. A learner can have taken courses in a discipline without organizing its concepts the way an expert does. The paper uses concept maps, in which nodes are scientific concepts and edges are the relationships a learner draws between them, then treats each map as a graph. Graph metrics can describe how many concepts a learner included, how central particular concepts are, and how tightly the network is connected. The authors ask whether those metrics track self-reported experience, whether unsupervised clustering finds the same groups, and whether partial knowledge of labels improves the classification.

## The concept maps and the clustering pipeline

The data were 153 hand-drawn conceptual networks collected between November 2022 and later from participants affiliated with five universities in Norway and Switzerland. Self-reported experience with cloud physics was grouped into Novice, Adept, Proficient, and Expert, and a second scheme merged Proficient and Expert into Advanced. The maps were converted to graphs, and 470 distinct graph and node-level features were computed, including degree, betweenness, eigenvector centrality, and in-degree. The analysis used ANOVA to ask which learner characteristic explained the most variance, feature selection to remove redundant metrics, and spectral clustering on the reduced feature set. Thresholds for correlation and variance were tuned through a sensitivity analysis. A semi-supervised condition then labeled a proportion of participants and propagated those labels to the rest.

## What the clusters showed

The ANOVA result was modest but consistent: experience had the highest mean F-statistic and adjusted R-squared of the three grouping variables, and 74 of 470 features were significantly associated with it. The three-cluster solution was the better fit, with 62.1 percent accuracy and an adjusted Rand index of 0.233, while the four-cluster solution reached 45 percent and 0.144. The composition was uneven. One cluster was predominantly Advanced learners; the other two mixed Novice and Adept learners in different proportions, so the algorithm found an Advanced group but not a stable Novice-Adept boundary. The authors interpret this as evidence that experience increases meaningfully beyond introductory exposure, when learners take specialization courses or disciplinary study programs, and that self-reported novice versus adept distinctions may be too fine for concept-map data to recover. The semi-supervised run reached about 58 percent, which was comparable to the unsupervised result rather than a decisive improvement.

## Perceived versus predicted experience

The most useful practical finding is the mismatch between what learners said about their experience and where their maps placed them. Three novices were assigned to the Advanced cluster, and fourteen learners who described themselves as adept or advanced appeared in the Novice-dominated cluster. The authors do not treat the algorithm as ground truth; they treat the mismatch as a signal that self-report and conceptual structure measure different things. For [[research-methods-aied|research design]], that means a study that needs expertise levels should either measure conceptual structure directly or use multiple indicators, not assume that a course count or a self-rating captures disciplinary understanding. The paper also argues for node-level metrics rather than counts of nodes or branches, because the node-level features were what distinguished the experience groups.

## What this means for practice

- **Researchers.** Measure conceptual structure directly when experience level is a variable, and report the mismatch between self-report and structure rather than treating one as a check on the other.
- **Researchers.** Prefer node-level network metrics over concept counts when comparing learners; the structural position of concepts carried more signal in this dataset.
- **Instructors.** Treat a student's self-rated experience as one indicator among several, especially when grouping students for [[scaffolding|scaffolding]] or assigning advanced tasks.
- **Learning analytics designers.** Do not assume that a clustering solution recovers the categories instructors use; validate the cluster labels against an external criterion before acting on them.

## Limitations

- The dataset covers 153 concept maps from one scientific topic, cloud physics, so the pipeline's performance in other domains is untested.
- The self-reported experience categories are the comparison label, not an independent measure of expertise, which limits claims about classification accuracy.
- The clusters were validated against those labels rather than against learning outcomes, so a cluster can be accurate without being instructionally meaningful.
- The paper illustrates a methods pipeline on one dataset and does not test whether the clustering improves later teaching or assessment decisions.
- The best three-cluster accuracy of 62.1 percent leaves substantial misclassification, and the Novice-Adept boundary was not recovered.

## Citation

Weihs, J.-P., Weihs, A., Gjerde, V., & Drange, H. (2026). [*Unsupervised and semi-supervised clustering methods to identify and refine participant experience levels in educational research*](https://arxiv.org/abs/2508.03840). arXiv preprint.
