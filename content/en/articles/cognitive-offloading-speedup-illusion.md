---
title: Cognitive offloading and the speedup illusion in human-AI interaction
created: "2026-05-25T04:33:04-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [cognitive-offloading]
pedagogy: [metacognition]
technology: [llm]
research_method: [experiment]
audience: [learners]
sources: ['raw/papers/2605.23177.md']
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Yu et al. (2026) report that this preregistered large-scale study (N = 1,237) investigates whether people are well-calibrated in estimating the time savings from AI assistance on simple cognitive tasks. The key finding is a **speedup illusion**: participants accurately predict how long they'll take independently but significantly *underestimate* how long they'll take with AI assistance — despite actual completion times being equivalent between independent and AI-assisted conditions. Notably, this bias is AI-specific; the same miscalibration does not appear when participants imagine help from another human. A critical dissociation emerges between time and effort: participants report **lower subjective effort** with AI even when completion times are identical, suggesting subjective experience drives AI adoption more than objective efficiency.

The findings complement the companion paper on the [[efficiency-gain-illusion-ai-overreliance|Yu et al. (2026)]] (same authors, arXiv:2605.22687) which found people underestimate their rate of AI usage and overestimate benefits on simple tasks. Together, these studies reveal a **dual miscalibration** that could entrench inefficient [[cognitive-offloading|Over-Reliance]] patterns: users choose AI believing it saves time and effort, when for simple tasks it may do neither. This has direct implications for educational settings — students using AI for simple cognitive work (arithmetic, basic writing, spell-checking) may [[cognitive-offloading|cognitively offload]] without actual efficiency gains, reducing [[transfer-of-learning|learning transfer]] through diminished deliberate practice. Presented at CogSci 2026, the work bridges cognitive science and [[metacognition|metacognition]] [[research-methods-aied|research]] with practical design implications for AI tools in learning environments.

## What this means for practice

- **Learners.** Time yourself on a short task both with and without AI before assuming the tool saves time: participants predicted AI would cut completion times by about a minute, yet their AI-assisted times ran longer than their own predictions while their independent estimates were accurate.
- **Instructors.** Judge a tool on two separate questions — "was it faster?" and "did it feel easier?" — because AI assistance lowered reported effort on every task while speeding up only three of the 24 tasks.
- **Learners.** Budget time for reading and checking model output: on the logic problem, post-response processing took far longer than [[prompt-engineering|prompting]], and AI-assisted completion of that task was slower.
- **Learners.** Write your own prompts rather than pasting the assignment text; nearly one prompt in five was copied directly from the instructions, and copying did not reduce completion time.
- **Instructors.** Compare AI against a competent human peer before delegating: participants expected AI to be about a minute faster than assistance from another participant.

## Limitations

- The study used a between-subjects design with N = 1,237 (401 in the prediction sample and 836 in the completion sample), so calibration was never measured within an individual.
- All 24 tasks were completable in under 5 minutes; the authors identify the complexity level at which AI genuinely saves time and effort as an open question.
- The prediction and completion samples were not completely disjoint — some participants completed both on Prolific.
- AI use was not standardized: participants used the model in very different ways, and the experiment did not control for participant motivation or incentives, with 6.3% of independent-condition and 4.0% of AI-condition responses excluded as low-quality.

## Citation

Sunny Yu, Myra Cheng, Ahmad Jabbar, Ilia Sucholutsky, Katherine M. Collins, Dan Jurafsky, Robert D. Hawkins (2026). [Cognitive offloading and the speedup illusion in human-AI interaction](https://arxiv.org/abs/2605.23177). Proceedings of the 48th Annual Meeting of the Cognitive Science Society (CogSci 2026).
