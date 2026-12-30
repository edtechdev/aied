---
title: "Transition Network Analysis: A Novel Framework for Modeling, Visualizing, and Identifying the Temporal Patterns of Learners and Learning Processes"
created: "2026-12-30T09:25:00-05:00"
updated: "2026-12-30T09:46:00-05:00"
published: "2025-02-05"
type: article
authors: ["Mohammed Saqr", "Sonsoles López-Pernas", "Tiina Törmänen", "Rogers Kaliisa", "Kamila Misiejuk", "Santtu Tikka"]
venue: "arXiv (accepted at Learning Analytics & Knowledge, LAK '25)"
doi: "10.48550/arXiv.2411.15486"
source_url: "https://arxiv.org/abs/2411.15486v2"
sources: ["raw/papers/saqr-transition-network-analysis-framework-2025.md"]
evidence_context: educational
page_kind: [framework]
research_method: [secondary analysis]
methods: [network-analysis, quantitative-research]
discipline: []
level: [higher ed]
audience: [researchers, curriculum designers]
foundations: []
pedagogy: [self-regulated-learning]
technology: [learning-analytics]
assessment: []
institutions: []
ethics: []
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Saqr et al. (2025) introduce Transition Network Analysis (TNA), a [[network-analysis|network analysis]] method that combines stochastic process mining with probabilistic graph representation to model how learners move between states over time. TNA estimates initial-state and transition probabilities from event sequences, then adds centralities, community detection, dyad and clique mining, clustering of sessions, covariates, and bootstrap validation. The authors demonstrate the method on small-group collaboration data from 191 students in 24 groups, using [[self-regulated-learning|self-regulated learning]] and co-regulation theory to code chat interactions. The case study maps task enactment, socio-emotional interaction, and group regulation, showing how TNA can identify central events, repeated patterns, and clusters of sessions while filtering unstable edges. The paper frames TNA as a general temporal method for [[learning-analytics|learning analytics]], with explicit assumptions and limits.

## Key Findings

1. **TNA unifies temporal and relational analysis.** It combines stochastic process mining (Markov models of transitions) with graph representation, making transition probabilities visible as a directed network.
2. **The method adds analysis tools beyond description.** Centrality identifies important events, community detection finds pattern groups, clustering identifies session types, and covariates can explain cluster differences.
3. **Bootstrap validation separates stable from spurious edges.** In the case study, bootstrapping eliminated 42 edges, including some with relatively high descriptive probabilities, showing which transitions were unstable.
4. **The case study demonstrates group regulation.** With 191 students in 24 groups and 10,543 coded chat interactions, TNA showed strong links between task enactment and socio-emotional interaction and a more limited role for monitoring and adaptation.
5. **TNA is general-purpose.** The authors argue it can model any discrete event sequence, including attitudes, roles, regulation states, motivations, or other learning processes, not only chat codes.
6. **Assumptions matter.** TNA inherits Markov assumptions about first-order dependence and stationarity, and some network measures from social network analysis are not appropriate for transition networks.

## Why transition networks

[[learning-analytics|Learning analytics]] has used social network analysis to study relationships among people and epistemic network analysis to study co-occurrence of codes, but both can miss the order of events. A [[network-analysis|transition network]] represents each state as a node and each observed transition as a directed edge weighted by its probability. The network is estimated from ordered sequences: the initial probability of starting in each state and the probability of moving from one state to another.

TNA's contribution is to formalize this representation and add a toolkit. Centralities capture which events receive many transitions or bridge different parts of the process; community detection groups events that transition together; clustering groups sessions with similar transition patterns; covariates can link clusters to grades, course, or group size. Bootstrap resampling tests edge stability. The authors describe the method as more than the sum of process mining and network analysis because these functions mutually extend each other.

## The case study

The demonstration uses three offerings of a master-level computer science course in which 191 students worked in 24 online groups on a project. Chat discussions were coded with a scheme informed by socially shared regulation and co-regulation: task enactment (planning, exploring, synthesis), socio-emotional interaction (emotion, understanding, cohesion), and group regulation (monitoring, co-regulation, adaptation). The authors report 10,543 interactions.

The TNA plot showed understanding as the most central node by in-strength and betweenness, followed by exploring and other task-enactment processes. Students frequently moved from exploring to understanding, from cohesion to emotion, and between co-regulation and understanding. Monitoring and adaptation had relatively few transitions, suggesting that deep regulatory moves were less prominent than task and socio-emotional exchange.

TNA also identified dyads, cliques, and communities. Strong dyads included exploring–understanding and understanding–planning; cliques linked co-regulation, exploring, and understanding; and three communities grouped socio-emotional and task processes. Clustering yielded four session types—exploration, consolidation, socio-emotional, and planning—showing that the same course generated qualitatively different [[collaborative-learning|collaborative]] patterns.

## Validation and limits

Bootstrap validation removed 42 edges, including some that looked substantial in the descriptive network. The authors present this as evidence that stable edges should be separated from edges that may not replicate. They also emphasize that transition-network centrality is not interchangeable with social-network centrality: out-strength sums to one in a probability network, and some measures designed for undirected or information networks do not apply.

The paper is candid about assumptions. Markov models assume first-order dependence (the next state depends on the current state) and stationary transition probabilities; state counts can make the transition matrix large and interpretation difficult; mixed Markov models can be computationally intensive; and reliable estimation needs enough events per transition. TNA also produces fully connected networks that may be uninformative when variability is low. The authors note these as boundaries rather than solved problems.

## What this means for practice

- **Researchers.** Use TNA when the question is about sequence and transition, not only co-occurrence or frequency; report initial probabilities, edge stability, and sample size.
- **Learning designers.** Inspect transition patterns to see whether learners move from support into revision and evaluation or stay in repeated request loops.
- **Analysts.** Run bootstrap validation before interpreting edges; do not import social-network centralities without checking whether they are meaningful in a probability network.
- **Educators.** Use TNA outputs as diagnostic leads for course design, not as causal claims about learning without independent outcome measures.

## Limitations

- The case study is one master-level computer science course with 24 groups; the patterns illustrate the method, not a general model of collaboration.
- Transition probabilities assume first-order Markov dependence and stationarity; longer histories or time-varying processes may violate these assumptions.
- Coding chat into discrete states simplifies discourse and may obscure ambiguity or multiple functions in a single message.
- The paper is a methodological demonstration; it does not test learning gains or establish that TNA-derived interventions improve outcomes.

## Citation

Saqr, M., López-Pernas, S., Törmänen, T., Kaliisa, R., Misiejuk, K., & Tikka, S. (2025). [*Transition Network Analysis: A Novel Framework for Modeling, Visualizing, and Identifying the Temporal Patterns of Learners and Learning Processes*](https://arxiv.org/abs/2411.15486v2). *arXiv*. https://doi.org/10.48550/arXiv.2411.15486
