---
title: "Machine Learning in Educational and Serious Games: A Systematic Review of Techniques, Reported Outcomes, and Open Challenges"
doi: "10.3390/informatics13120212"
created: "2026-12-06T08:17:00-05:00"
updated: "2026-12-06T09:36:13-05:00"
type: article
sources: ['raw/papers/flor-unda-machine-learning-serious-games-review-2026.md']
confidence: high
page_kind: [synthesis]
research_method: [literature review]
level: [k 12, higher ed]
audience: [researchers, educational technology developers, instructors]
pedagogy: [game-based-learning]
technology: [machine-learning, adaptive-learning, learning-analytics, llm]
assessment: [learning-gains]
methods: [meta-analysis-systematic-review, quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-06"
    agent: hermes-agent
evidence_context: educational
source_depth: full text
---

> **Synthesis:** Adaptive educational games are usually sold on a loop that runs from gameplay data to a model to a change in the game, and Flor-Unda and colleagues ask whether that loop has ever been shown to improve learning. Following [[meta-analysis-systematic-review|PRISMA 2020]] across Scopus, Web of Science, IEEE Xplore and ScienceDirect for 2008–2025, they screened 595 records and included 49 studies, coding each by what the learned model does, where it sits in the game loop, and what was measured. Most of the corpus is prediction: of the 31 studies reporting model accuracy, only five validated their model at the learner level, and in-game adaptation usually meant fixed rules applied to model outputs rather than a learned policy. Only four studies measured learning against a control condition, all published in 2025, and in the largest [[rct|randomized trial]] the ML-selected feedback increased game progress (5.60 vs. 4.49 levels) without improving learning gains. The review's verdict is that [[game-based-learning|game-based learning]] research has produced a substantial body of models and very little evidence that those models raise [[learning-gains|learning]].

## Key Findings
1. **Prediction dominates the field.** Of 49 included studies, 19 built learner or player models, and most analytic chains end at model performance with no learner outcome measured.
2. **Learner-level validation is rare.** Thirty-one studies reported model accuracy, but only five validated their models at the level of the learner rather than on a record-level split.
3. **Adaptation was mostly rule-based.** Of the 13 systems used in play with learners, 11 adapted game state or content, but nearly all applied fixed rules to model outputs and only two used a learned policy.
4. **The largest randomized trial found no learning gain.** ML-selected feedback moved players through more levels than a non-adaptive control, yet post-test scores did not differ, which separates engagement from learning.
5. **The evidence is recent and thin.** Most included studies appeared in the last six years, and all four learning comparisons were published in 2025.
6. **School students are the most studied population.** Secondary and primary students formed the largest group, followed by university students, while a sizeable minority of studies did not report the educational level at all.

## What the corpus actually contains
The review's strength is its coding scheme rather than its search. Each study is classified by the function of the learned component (learner model, evaluator, policy, generative model), its integration level (offline, evaluation only, in play) and its most informative outcome, which produces a flow diagram in which most studies begin with a model and end with model performance. That framing makes an otherwise familiar literature legible: [[machine-learning|machine learning]] in [[game-based-learning|educational games]] has mostly been used to describe players, not to adapt to them, and the step from prediction to pedagogical action is where the evidence thins out. Classifiers and neural networks dominate the techniques (19 and 15 studies respectively), with [[reinforcement-learning|reinforcement learning]] in four studies and language models in eight.

## Why the null trial matters more than the positive ones
Three of the four learning comparisons favored the ML-supported game, but all three had weak designs — one had about five children per group, no randomization and no pre-test; another compared against a static-dialogue control that also lacked real-time feedback; a third was coded from its abstract. The single randomized, within-class trial is therefore the most informative result in the review, and it separated engagement from learning: the adaptive feedback moved players through levels faster without moving their scores. That is exactly the distinction the [[adaptive-learning|adaptive learning]] literature needs to keep making, because progress through a game is not a proxy for understanding, and the review's certainty rating for the whole evidence base is very low.

## Design and measurement lessons
For developers, the review names the practical gap: close the loop, validate at the learner level, and compare against a rule-based or static adaptation rather than a non-adaptive straw man. For researchers, it argues that a learning test against a control is the entry price for a claim about learning, and that reporting accuracy without a base-rate comparison is not evidence of anything educational. The reviewers also flag that no trial measuring learning used rule-based adaptation as a comparator, so the field currently cannot say whether a learned model is worth its complexity relative to a well-designed heuristic — which is the question most institutions actually face when deciding what to build.

## What this means for practice
- **Instructors.** Treat claims that an educational game "adapts with AI" as a claim about engagement until you see a learning test against a control; in the one randomized trial here, engagement rose and learning did not.
- **Educational technology developers.** Report your baseline and validate on learners rather than on a record-level split, and compare a learned policy with a rule-based adaptation before claiming the model adds value.
- **Researchers.** Measure learning with a post-test against a control and state the comparator explicitly; four of 49 studies did, and all four appeared in 2025.
- **Administrators.** Procurement questions should ask where the model sits in the loop and what learner-level evidence exists, not how many data points the model was trained on.

## Limitations
- The search was title-only at screening and returned a small number of studies per period, so the temporal counts describe this corpus rather than a field-level trend.
- Only 49 studies met inclusion, and the four learning comparisons are too few and too recent to support a pooled effect.
- Certainty of the evidence is rated very low, with several comparisons at high risk of bias and small samples.
- Six reports could not be retrieved, so some relevant studies may be absent.
- LLM-based work appears only in 2024–2025, which means the review describes a literature that changed shape while it was being written.

## Citation
Flor-Unda, O., Godoy, F., Barragán, M., Arcos-Reina, R., Toaza, V., & Jaramillo, J. (2026). [Machine Learning in Educational and Serious Games: A Systematic Review of Techniques, Reported Outcomes, and Open Challenges](https://doi.org/10.3390/informatics13120212). *Informatics, 13*(12), 212.
