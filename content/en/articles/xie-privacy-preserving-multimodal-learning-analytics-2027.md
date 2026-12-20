---
title: "Privacy-preserving multimodal learning analytics for predicting cognitive engagement and emotional states"
created: "2026-12-20T10:03:00-05:00"
updated: "2026-12-20T10:03:00-05:00"
published: "2027"
type: article
authors: ["Xiaoshan Xie", "Congrong Wang"]
venue: "Computers and Education: Artificial Intelligence"
doi: "10.1016/j.caeai.2026.100704"
source_url: "https://doi.org/10.1016/j.caeai.2026.100704"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [researchers, educational technology developers]
technology: [learning-analytics, multimodal, affective-computing]
ethics: [privacy]
sources: ["raw/papers/xie-privacy-preserving-multimodal-learning-analytics-2027.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [affective-computing, governance, higher-ed, learning-analytics, multimodal, privacy, sensor-and-gaze-analytics, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Xie and Wang (2027) ask whether [[multimodal|multimodal learning analytics]] can predict students' cognitive engagement and [[affective-computing|emotional states]] usefully while keeping the facial, textual and behavioral records that prediction needs out of central hands. Their answer is a bidirectional cross-modal attention model, BiCMA, trained with adaptive differentially private federated learning across three [[higher-ed|universities]] and compared against six baselines. The data came from an eight-week fully online general education course: undergraduates were recruited and retained for analysis, each predicted once by a model whose training and selection excluded that student. BiCMA reached a coefficient of determination of 0.587 for engagement, 78.4% accuracy for emotional valence and an arousal error of 0.237, and a middle [[privacy|privacy]] budget cost little. Ablation put cross-modal attention as the largest single contributor. The authors are explicit that the student-facing feedback component was not built or evaluated: what this establishes is state prediction under controlled release, not evidence of learning improvement.

## Key Findings

1. **Fusing the three sources beat every alternative.** BiCMA outperformed three single-modality models, early concatenation, late decision fusion and a multimodal transformer baseline on all three prediction targets.
2. **The modalities carried different information.** Text-only predicted emotional valence better than video-only, and video-only predicted engagement better than text-only, while behavioral logs did worst alone but added value to a model that already had faces and text.
3. **Cross-modal attention was the single largest contributor.** Replacing it with simple concatenation produced the biggest drop of any ablation, in engagement and valence alike.
4. **Gating and joint training mattered; the Transformer encoder mattered less.** Removing gated fusion or the multi-task loss cost performance; removing the Transformer made a smaller difference, and its arousal contrast did not survive adjustment.
5. **Privacy cost utility gradually.** Prediction declined as the budget tightened, but a middle setting kept most of the centralized engagement and valence performance.
6. **Adaptive noise outperformed fixed noise at every budget.** The advantage widened under the strictest budget, where it reached 4.6 percentage points for valence accuracy.
7. **Performance travelled across institutions.** Leave-one-university-out results stayed within a narrow band, and the between-institution differences in learner errors were not statistically significant.

## The task and the data

The study set a [[learning-analytics]] prediction problem in a shared elective course on academic reasoning, delivered fully online at three universities. The course data were observational, with no random assignment. Of the recruited undergraduates, 74 were excluded for more than 30% missing data, leaving 412 split across the three sites. Video was [[sensor-and-gaze-analytics|webcam facial imaging]] at five frames per second, text was forum posts and submitted assignments, and logs captured page dwell time, click trajectories, video scrubbing and quiz response times, aligned in 30-second windows.

Two educational psychology experts coded every window for [[student-engagement|cognitive engagement]], emotional valence and arousal, with high agreement across the three codes. Evaluation relied on out-of-fold predictions from ten learner-level folds: no student was scored by a model trained on that student. Each university acted as a federated client, with 100 communication rounds, gradient clipping and three privacy budgets.

## How much the fusion bought

BiCMA reached an engagement coefficient of determination of 0.587, valence accuracy of 78.4% with a macro-F1 of 0.768, and arousal mean absolute error of 0.237. The transformer baseline trailed on each measure, and the single-modality models worked less well on engagement. Positive and negative valence were recognized more often than neutral, a gap the authors attribute to weak neutral cues.

Ablation split the components. Removing cross-modal attention produced the largest drop; removing gated fusion or the Transformer cost less. Leave-one-modality-out showed video mattered most for engagement and text for valence. Engagement correlated with course grade; valence and arousal showed weaker associations.

## What the privacy budget cost

Without [[privacy]] protection the centralized model scored 0.587, 78.4% and 0.237. Performance declined steadily as the budget tightened, and the authors say the middle setting retains 94.2% of centralized engagement performance and 95.0% of valence accuracy. Adaptive noise, which shrinks as gradient norms decay, beat fixed noise at every budget, with the gap widening at the strictest setting.

Leave-one-institution-out held up: a model trained on two universities reached comparable values on the third. Within each university BiCMA had the lowest error on every task; between-institution differences were not significant after adjustment. Their protocol treats a middle budget and a stricter setting for sensitive indicators as a [[governance]] matter; the next step is a controlled dashboard study.

## What this means for practice

- **Researchers.** Report privacy cost alongside accuracy: the gap between no protection and a moderate budget is small enough that omitting the protected condition overstates deployment.
- **Educational technology developers.** Invest in cross-modal interaction before context depth: here the attention module bought more than the Transformer, and gating handled conflicting modality evidence.
- **Administrators.** Make privacy budget and retention windows institutional policy, as the authors do: raw frames deleted within 30 days, features held a semester, access logs kept for a year.
- **Instructors.** Keep predicted states out of grades and high-risk profiles; outputs are probabilistic, and the reported accuracy means, in the authors' words, 21.6% incorrect labels.
- **Policymakers.** Require proportionality: the authors reserve a stricter budget for sensitive psychological or mental-health indicators and limit outputs to formative support.

## Limitations

- One convenience-sampled cohort in one course at three universities; 412 students do not establish performance elsewhere.
- Expert ratings are the reference standard, and label error is not separated from prediction error.
- The student-facing feedback component was never implemented or evaluated, so the study tests prediction accuracy, not learning gain.
- Accuracy is moderate by the authors' reading: 78.4% valence accuracy leaves 21.6% incorrect labels, and no per-prediction uncertainty interval is supplied.

## Citation

Xie, X., & Wang, C. (2027). [Privacy-preserving multimodal learning analytics for predicting cognitive engagement and emotional states](https://doi.org/10.1016/j.caeai.2026.100704). *Computers and Education: Artificial Intelligence, 12*, 100704.
