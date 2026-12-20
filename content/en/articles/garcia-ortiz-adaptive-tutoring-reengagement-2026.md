---
title: "From disengagement to re-engagement: behavioral evidence for AI-driven adaptive tutoring interventions in intelligent tutoring systems"
created: "2026-12-20T10:36:41-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Joselin García-Ortiz", "Juan-Fernando Polanco"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1936771"
source_url: "https://doi.org/10.3389/frai.2026.1936771"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [secondary]
audience: [researchers, instructional designers, instructors]
technology: [learning-analytics, intelligent-tutoring]
pedagogy: [self-regulated-learning]
sources: ["raw/papers/garcia-ortiz-adaptive-tutoring-reengagement-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, explainable-ai, intelligent-tutoring, learning-analytics, secondary-education, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** García-Ortiz and Polanco (2026) analyze behavioral evidence for re-engagement after disengagement in an [[intelligent-tutoring|intelligent tutoring system]]. Using 597,242 interaction records from 799 [[secondary-education|secondary]]-level students in ASSISTments over three academic years, the authors characterize cognitive-affective states and model transitions from negative episodes toward the concentrating state. Response time and hint-seeking behavior jointly accounted for most of the Random Forest [[explainable-ai|feature importance]] in distinguishing states. Boredom was the least frequent negative state but had the lowest correct-response rate, while gaming was the most frequent and most resistant to spontaneous recovery at the item level. Recovery times differed substantially across negative states, and average hint use during a negative episode was the strongest behavioral predictor of fast recovery. The study's recovery analysis is particularly useful for [[adaptive-learning|adaptive systems]] because it treats the exit from a negative state as a design target rather than an afterthought. The authors note that the data predate current generative tutors, so the estimates need replication.

## Key Findings
1. The study analyzed 597,242 interaction records from 799 secondary-level students in an intelligent tutoring system.
2. Response time and hint-seeking behavior were the strongest behavioral signals for distinguishing cognitive-affective states.
3. Boredom was less frequent than gaming but was associated with the lowest correct-response rate.
4. Gaming was the most frequent negative state and the most resistant to spontaneous recovery at the item level.
5. Recovery times varied widely across negative states, with very different time scales for gaming and boredom.
6. Average hint use during a negative episode was the strongest aggregate predictor of fast recovery.

## What the analysis found
The paper treats engagement as a sequence of states rather than a stable trait. A student can move from concentration to confusion, boredom or gaming, and the important question is not only how often each state occurs but how the student exits it. The authors combine a three-stage feature-selection procedure with models of state transitions and recovery time. The behavioral signals they use—response time, hint requests and error patterns—are available in ordinary interaction logs, which makes the analysis attractive for large-scale [[learning-analytics]]. The finding that response time and hint-seeking dominate the state models is intuitive but useful: a student who delays a response and asks for help may be in a different state than one who clicks quickly and repeatedly.

The distinction between prevalence and severity matters. Gaming was the most frequent negative state, but boredom was associated with the lowest correct-response rate. A dashboard that tracks only the frequency of negative states could miss the more damaging state; a dashboard that tracks only accuracy could miss the prevalence of gaming. The recovery-time analysis adds a third perspective: some states resolve quickly once the student exits the item, while others persist. For designers of adaptive tutoring, the practical implication is that interventions should be matched to both the state and the transition. A brief prompt may help a student who is off-task, while a student who is bored may need a different problem or a different representation.

## What it means for tutoring design
For [[intelligent-tutoring]], the paper supports the use of behavioral triggers rather than relying only on quiz scores. A system that notices long response times, repeated hints or a pattern of gaming can offer a scaffold at the moment it is needed. For [[self-regulated-learning]], the recovery analysis is especially relevant: help-seeking is not simply a sign of confusion; during a negative episode, appropriate hint use is associated with faster recovery. That does not mean a system should give hints automatically. The paper's analysis suggests that the relationship between hints and recovery is worth designing for, but it cannot tell us whether a hint causes recovery or whether students who are already recovering ask for more help.

The study has a historical limitation that the authors acknowledge. The data predate contemporary multimodal and generative tutoring systems, so the specific numeric estimates may not transfer to newer interfaces. The behavioral constructs—time, hints and errors—are likely to remain relevant, but a system with a conversational tutor may produce different state patterns. The paper is therefore best used as a template for analyzing transitions and recovery, not as a benchmark for a particular product.

## What this means for practice
- **Instructional designers.** Build interventions around both the negative state and the transition out of it, not only around a single accuracy threshold.
- **Instructors.** Look for patterns of fast clicking, repeated hints and long delays when reviewing engagement, rather than treating one signal as definitive.
- **Researchers.** Replicate the recovery analysis in current systems and test whether hint prompts cause faster re-engagement.
- **Administrators.** Ask vendors whether their analytics report state transitions and recovery, not just session counts and completion rates.

## Limitations
- The dataset comes from an older intelligent tutoring system and may not generalize to generative or multimodal interfaces.
- The analysis is observational, so the relationship between hint use and recovery cannot be interpreted as causal.
- The state labels depend on a sensor-free detector whose measurement properties are not re-estimated in the current dataset.
- The study does not report the effect of a tested intervention; it models naturally occurring states and transitions.

## Citation

García-Ortiz, J., & Polanco, J. (2026). [From disengagement to re-engagement: behavioral evidence for AI-driven adaptive tutoring interventions in intelligent tutoring systems](https://doi.org/10.3389/frai.2026.1936771). Frontiers in Artificial Intelligence, 9, 1936771.
