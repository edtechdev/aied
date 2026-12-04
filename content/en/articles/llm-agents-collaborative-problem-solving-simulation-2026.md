---
title: "Modelling individual participants as LLM agents in collaborative problem solving simulations"
created: "2026-09-01T12:00:00-04:00"
updated: "2026-09-19T08:33:23-04:00"
type: article
sources: ["raw/papers/llm-agents-collaborative-problem-solving-simulation-2026.md"]
foundations: [agentic-ai]
pedagogy: [problem-solving]
technology: [learning-analytics, llm, simulating-students]
confidence: medium
research_method: [system development]
audience: [researchers, learning analytics designers, instructional designers]
page_kind: [framework]
methods: [benchmark, network-analysis]
---

> **Synthesis:** Fang presents a framework for simulating [[problem-solving|collaborative problem solving]] (CPS) by fine-tuning [[llm|large language model]] (LLM) agents to represent individual human participants. Each agent is personalized on real participant dialogue via [[llm-training-and-fine-tuning|parameter-efficient fine-tuning]] (LoRA/QLoRA) of the [[open-source|open source]] LLaMA 3.2–3B model, capturing individual speaking style and thematic patterns, and the agents then interact in decentralized multi-agent dialogues with a memory mechanism and probabilistic turn-taking. The fidelity of these [[simulating-students|simulations]] is validated with [[network-analysis|Epistemic Network Analysis]] (ENA), a [[learning-analytics|learning analytics]] tool that compares the structural co-occurrence of thematic codes between real and simulated dialogues, demonstrating that participant-specific [[agentic-ai|LLM agents]] can reproduce realistic collaborative discourse.

## Key Findings

- **Statistically indistinguishable simulated dialogue** — the simulated adjacency vectors achieved an ENA distance of **0.17** from the empirical network, well below the 95th percentile threshold (0.30) of the null distribution, and a permutation test placed the gap well within chance, so the two sets of dialogues could not be told apart.
- **Participant-specific PEFT is feasible at scale** — each of 48 participants (3,824 turns, six thematic codes) was modeled with a personalized [[llm|LLM]] agent via QLoRA adapters (rank 16), shrinking per-participant storage from gigabytes to a few megabytes while sharing frozen base weights.
- **Reproduced turn-taking and thematic trajectories** — a decentralized mechanism (each agent scores the past four turns to compete for the next speaker) plus a blended thematic-code selection that weighted the model's classifier at 0.6 and a first-order Markov transition matrix at 0.4 preserved realistic turn-taking and code trajectories.
- **Ablation confirms each component contributes** — removing long-term memory raised the simulated-versus-real distance to 0.24; removing the Markov blending raised it to 0.28; and a Swiecki-style Markov baseline raised it to 0.41, the only variant that differed from the empirical network. The LLM agents therefore add structural fidelity.
- **Reproduced the core reasoning triad** — both real and simulated networks showed strong connections among Technical Constraints, Design, and Data, though the simulation slightly overemphasized Technical Constraints–Design links and underrepresented Data and Performance Parameters.
- **Preliminary linguistic fidelity** — across illustrative turns, paraphrase overlap with real student language averaged about a third with wide variation, and domain-vocabulary retention was complete, with simulated turn length (18.4 words) close to real turns (15.6), confirming naturalistic paraphrase that preserves domain terminology.

## What this means for practice

- **Researchers.** Validate a participant-specific simulation against real dialogue with [[network-analysis|Epistemic Network Analysis]] before using it as evidence; the reported adjacency distance was 0.17 against a 0.30 null threshold.
- **Learning analytics designers.** Generate structurally valid synthetic [[problem-solving|CPS]] dialogue for pre-training and data augmentation where human-annotated corpora are scarce, with recalibration so simulated discourse does not overemphasize Technical Constraints–Design transitions.
- **Designers.** Build simulation environments that expose learners to rare or difficult team compositions (dominant speakers, disengaged participants) without recruiting real teams.
- **Researchers.** Swap individual agent parameters to run counterfactual tests that isolate how one participant's communicative tendency changes team discourse.

## Limitations

- The evidence comes from one de-identified engineering-internship dataset of 48 participants and 3,824 turns across two sessions; the authors call for validation in military command, engineering design, and medical decision-making before generalizing.
- Linguistic fidelity rests on five purposively selected turns (ROUGE-L 0.34 ± 0.14) rather than the full corpus of 1,423 coded turns, and no semantic evaluation such as BERTScore or human rating has been run.
- The simulation overrepresented Technical Constraints–Design links and underrepresented Data and Performance Parameters, a directional bias the authors attribute to the dominance of high-frequency codes.
- It is a secondary analysis of fully de-identified data with the pseudonym mapping key discarded, so no linkage to individual outcomes or to uses beyond the original study is possible.

## Citation

Fang, Z. (2026). [Modelling individual participants as LLM agents in collaborative problem solving simulations](https://www.sciencedirect.com/science/article/pii/S2666920X2600055X). *Computers and Education: Artificial Intelligence*, 10, 100593.
