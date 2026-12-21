---
title: "Exploring learner–parent–AI interaction patterns in an AI-supported EFL learning game during informal learning: insights from sequence and epistemic network analyses"
created: "2026-12-20T19:48:00-05:00"
updated: "2026-12-20T19:48:00-05:00"
published: "2026-10-01"
type: article
authors: ["Simin Xu", "Chung Kwan Lo"]
venue: "Smart Learning Environments"
doi: "10.1186/s40561-026-00472-y"
source_url: "https://doi.org/10.1186/s40561-026-00472-y"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study, process-outcome modeling]
methods: [mixed-methods-research]
discipline: [language learning]
level: [primary education]
audience: [instructors, parents and families, researchers]
pedagogy: [game-based-learning, student-ai-interaction, scaffolding]
technology: [generative-ai, learning-analytics]
sources: ["raw/papers/xu-exploring-learner-parent-interaction-patterns-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, game-based-learning, generative-ai, learning-analytics, mixed-methods-research, parents-and-families, primary-education, prior-knowledge, scaffolding, student-ai-interaction]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Xu and Lo (2026) examined how [[primary-education|primary school]] learners, their parents, and [[generative-ai|generative AI]] interact in a [[game-based-learning|game-based EFL learning environment]] used at home during the summer holiday. The authors built a small-animal vocabulary game around a low-cost language model, recruited 25 learner-parent pairs, and analyzed gameplay video, tests, and interviews in a [[mixed-methods-research|mixed-methods design]]. [[student-ai-interaction|Learner-AI dialogue]] and [[learning-analytics|learning analytics]] distinguished two profiles differing in time on task, conversational elaboration, and parental support. Both profiles improved from pre-test to post-test, yet they did not differ once pre-test scores were controlled. Prior attainment, engagement in knowledge-learning tasks, and parental cognitive strategies were positively associated with post-test scores, while simple learner-AI interaction types were not. The study is exploratory, with no control group and a small convenience sample, so its associations, its [[scaffolding]] recommendations, and the two identified profiles remain provisional and call for controlled follow-up with larger samples in varied settings.

## Key Findings

1. Learners and parents formed two distinct interaction profiles, defined by gameplay time, dominant states, and heterogeneity of those states.
2. Learners in one profile spent more time conversing with the AI characters and received more varied parental support than learners in the other profile.
3. In the other profile, learners spent most of their time on knowledge-learning tasks and parents offered fewer and less varied engagement strategies.
4. Both profiles made significant score gains, and the lower-starting profile showed a larger median gain, partly a ceiling effect.
5. After controlling for pre-test scores, profile membership was not associated with post-test scores.
6. Pre-test scores, knowledge-learning task engagement, and parental cognitive strategies were positively associated with post-test scores, whereas learner-AI interaction types were not.
7. Learners and parents reported benefits for speaking, vocabulary, and evaluative feedback, and asked for simpler, bilingual feedback.

## Two profiles of home gameplay

Coding gameplay video in 15-second segments produced a two-cluster solution (average silhouette width 0.253) that split 25 learners into groups of 10 and 15. Cluster 1 learners had higher prior attainment (median pre-test 43.00 against 29.00; U = 35.50, z = 2.20, p = 0.028, r = 0.44). Their dominant states were knowledge-learning tasks (mean of 43.4), communicating with AI (mean of 40.6), and AI output (mean of 37.4), with higher entropy (median = 0.53), and their parents used all three forms of support, including cognitive strategies (mean of 6.3). Cluster 2 learners spent most time in knowledge-learning tasks (mean of 60.73) and much less in AI conversation (mean of 13.13), with lower entropy (median = 0.32) and sparse parental support.

Cluster 1 parents supplied 69 verbal instructions against 23 in Cluster 2, covering prompting and questioning, cueing, corrective feedback, and answer provision. Only Cluster 1 parents gave corrective feedback (7 instances) and affirmations (3 instances), and half of them combined multiple strategy types compared with 20% of Cluster 2 parents, three of whom offered no guidance.

## Dialogue elaboration and the proficiency confound

Epistemic network analysis, restricted to the 23 learners who conversed with the characters, showed a large separation along the first dimension (U = 19.00, p < 0.001, r = 0.93). Cluster 1 learners described animal characteristics in full sentences and asked questions, requested help, and voiced uncertainty; Cluster 2 learners relied on one-word answers. Since Cluster 1 entered with significantly higher scores, the authors note that these elaborated dialogue patterns may reflect [[prior-knowledge|prior language proficiency]] or parental support rather than the game itself. This reading fits the finding that learner-AI interaction types were not independently associated with post-test scores.

## Score gains and what the regression can support

Both clusters improved. Cluster 1 rose from a median of 43.00 to 45.25 (z = 2.81, p = 0.005, r = 0.63), while Cluster 2 rose from 29.00 to 38.00 (z = 2.64, p = 0.008, r = 0.48). Median gains were 2.25 and 9 points, and the authors flag a likely ceiling effect for the higher group. The Quade non-parametric ANCOVA found no profile difference after adjusting for pre-test scores, F(1, 23) = 0.276, p = 0.604. The stepwise regression was significant, F(3, 21) = 34.47, p < 0.001, with R² = 0.831, and retained pre-test scores (B = 0.723), knowledge-learning tasks (B = 8.011), and parental cognitive strategies (B = 2.615); profile membership and other interaction types dropped out.

In interviews, children and [[parents-and-families|parents]] valued the characters for speaking practice, vocabulary, and error-focused feedback, but children found long English output hard to follow, prompting requests for simplified prompts, bilingual output, and scaffolding to make [[ai-feedback-quality|feedback]] accessible to beginners.

## What this means for practice

- **Instructors.** Pair open AI chat with guided knowledge-learning tasks, and brief families on cognitive support moves such as prompting recall, cueing, and corrective feedback.
- **Parents and families.** Focus support on questions and cues rather than answers, and expect to handle technical and usage hurdles briefly so children stay in the game.
- **Educational technology developers.** Build for early readers: shorter prompts, bilingual glosses, scaffolded nudges, and adaptive supports keyed to proficiency level.
- **Instructional designers.** Reserve time for knowledge-learning tasks alongside dialogue, and design for several legitimate interaction profiles.
- **Researchers.** Treat profile comparisons as confounded by baseline proficiency unless prior attainment is modeled, and test feedback features experimentally.

## Limitations

- One game scenario, one cultural context, and a convenience sample of 25 learner-parent pairs make the profiles exploratory and not generalizable.
- No control or comparison group was included, so pre-post gains cannot be attributed to the game rather than practice or test familiarity.
- The stepwise regression rests on 25 cases and may produce unstable coefficients, inflated fit, and overfitting.
- Baseline differences between profiles leave dialogue and support patterns open to proficiency and parental-capacity explanations.
- Counts of behavioral and affective strategies were very small, 23 learners entered the network analysis, and coding used fixed 15-second segments.

## Citation

Xu, S., & Lo, C. K. (2026). [Exploring learner–parent–AI interaction patterns in an AI-supported EFL learning game during informal learning: insights from sequence and epistemic network analyses](https://doi.org/10.1186/s40561-026-00472-y). Smart Learning Environments.
