---
title: "DiscoAgent: LLM-Based Agents That Discover Context to Operationalize Theory in Trace-Based Learning Analytics"
doi: "10.48550/arXiv.2612.14896"
created: "2026-12-13T07:56:34-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
sources: ['raw/papers/glandorf-discoagent-context-operationalization-2026.md']
confidence: high
page_kind: [framework, evaluation]
research_method: [system development]
discipline: [learning sciences]
level: [primary education, higher ed]
audience: [learning analytics designers, researchers, educational technology developers]
technology: [llm, learning-analytics, human-in-the-loop-ai]
assessment: [assessment-validity, process-oriented-assessment]
pedagogy: [self-regulated-learning, metacognition, inquiry-based-learning]
methods: [mixed-methods-research, usability-research, ai-ed-evaluation]
contributors: [editor]
evidence_context: educational
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Glandorf et al. (2026) introduce [[agentic-ai|DiscoAgent]], a tool for [[learning-analytics|learning analytics]] that tries to automate the slow part of turning clickstream logs into measures of learning: reading a new [[edtech-platform|platform]], working out what its interface requires, and writing code that produces indicators. In tests across six learning environments, the agent explored each platform and its logs, then answered most expert-written questions about the context correctly, outperforming a static model, a screenshot-based model and a non-expert human with the same access. Experts also judged most of its indicators relevant to the intended construct — but more than half of those drew a concern about whether the traces were the right evidence. The authors conclude that implementation can be delegated, while deciding what counts as evidence of a construct remains expert work. The [[ai-ed-evaluation|evaluation]] combines six learning environments with a study of ten experts who used the tool on a context they knew.

## Key Findings

1. **The agent read the interface, not just the logs.** Most of what it learned about a learning environment came from using the interface; removing trace access changed little, while removing interface access hurt.
2. **It answered expert context questions better than a static model or a non-expert.** A plain model given a description, a vision model given a screenshot, and a non-expert all scored lower.
3. **Experts judged most generated indicators relevant to the intended construct.** Across six contexts, most were rated related to the construct and more often primarily driven by it than a non-agentic model's indicators were.
4. **Evidence fidelity was the weak point.** More than half of the related indicators drew an expert concern, most often a trace filter too narrow or too broad for the behavior being measured.
5. **Implementation was trusted; conceptual judgment was not.** Experts' trust in the generated code rose over the session, while trust in the agent's context understanding and indicator suggestions stayed low.
6. **Experts wanted to steer the concept, not the code.** All wanted visible setup and a visible current objective; most wanted evidence for each claim and a way to challenge or edit the agent's output.
7. **Fidelity problems followed from ignoring situation.** Experts said indicators rarely accounted for condition, task difficulty or course phase — context a log does not encode.

## What the agent does

DiscoAgent runs in two stages. In context discovery it opens a demo learner account, works through the interface, and inspects logs from a handful of [[learners|learners]] — five per context, so it reads structure rather than distributions. The documentation is organized around task requirements, scaffolds and interface constraints. The third is the one trace-only approaches miss: a required [[self-assessment|self-assessment]] and an optional one look identical in a log but mean opposite things.

In the second stage the agent is given constructs to measure and returns two artifacts: a table of indicators with descriptions and stated reasoning, and a self-contained script that computes them. A full run cost roughly \$9–38 per context.

The evaluation covered six browser-based environments and 1,064 learners. Two contexts were used to build the agent; the other four were held out. A researcher familiar with each wrote questions, and an expert later rated each indicator for construct relevance and evidentiary soundness.

## Where it succeeded and where it slipped

On context questions the agent answered 92.6% correctly when it could re-check the interface and logs after seeing a question. Removing interface access dropped correctness to roughly two-thirds in development contexts; removing trace access changed little. Static baselines scored far lower, and a non-expert human reached 81% on development contexts but 66% on held-out ones.

Indicator quality is where the picture darkens. Experts rated 86% of the agent's indicators as related to the intended construct, about the same share as a non-agentic model with the same logs, but more were judged primarily driven by the construct. Still, 58% of the related indicators carried an evidence-fidelity concern, usually a trace filter too narrow or too broad. The authors read this as a [[assessment-validity|validity]] problem, not a context-knowledge one. Convergence with expert-crafted measures was mixed, and no approach was consistently more predictive.

## What the ten experts wanted

Ten experts — six [[learning-sciences|learning scientists]] and four computer scientists — each used the agent on a context they research. Nine praised the generated code, and [[trust|trust]] in implementation rose from 3.6 to 4.2 while trust in context understanding and indicator suggestions barely moved. Six expected time savings; three warned that code is hard to verify by reading alone.

The complaints were consistent. Six said the documentation missed the overarching [[pedagogy|pedagogical]] goal connecting tasks and [[scaffolding|scaffolds]]. Five said indicators ignored the situation a behavior occurred in: experimental condition, task difficulty, course phase. All ten wanted visible setup and a visible current objective; eight wanted high-level summaries with evidence behind each claim. Five warned against over-reliance, and three insisted conceptual work stay with humans. Coding, the authors argue, can be delegated; [[theory-development-aied|theory operationalization]] cannot.

## What this means for practice

- **Learning analytics teams.** Delegate the code and keep the construct decision. The experts trusted the generated script most and trusted the indicator suggestions least; review the indicator table and its reasoning, not only the output.
- **Instructional designers.** Supply the pedagogical goal the agent cannot infer. Experts said the documentation captured tasks and scaffolds but missed the purpose that connects them.
- **Instructors.** When an agent-built indicator reaches you as a dashboard number, ask which events were counted and under which condition. Experts' most common criticism was that indicators ignored the situation a behavior occurred in.
- **Researchers.** Expect evidence-fidelity problems rather than assuming a relevant-sounding indicator is a valid one; check trace filters for over- and under-capture, and publish how a construct was operationalized.

## Limitations

- The context questions covered only part of a learning context: no social context, a limited set of theories and environments, and factual questions that do not test whether the agent grasped the pedagogical goal.
- Several contexts are documented online, so the agent's exploration cannot be fully separated from what the model already knew; the browser could also have reached other sites, though this was never observed.
- Each configuration was run once because of cost, despite the nondeterminism of [[generative-ai|generative models]].
- Each context's indicators were rated by a single expert, chosen because rating needed deep contextual knowledge, so no inter-rater reliability was computed.
- The expert study used ten convenience participants, most of whom knew the interviewer, who inspected a representation for about five minutes in a one-shot session; the collaboration requirements were envisioned rather than tested.
- Predictive comparisons used linear models and some contexts are small, so they are weaker evidence than the ratings.

## Citation

Glandorf, D., Neshaei, S. P., Fawzi, F., Shved, E., Gures, F.-B., Ngoe Kolle, H., Ruffiner, L. V., Pineros-Rodriguez, M., Mejia-Domenzain, P., Hielscher, M., Prasse, D., Sachan, M., & Kaser, T. (2026). [DiscoAgent: LLM-Based Agents That Discover Context to Operationalize Theory in Trace-Based Learning Analytics](https://doi.org/10.48550/arXiv.2612.14896). *arXiv preprint arXiv:2612.14896*. Accepted for publication in the *Journal of Learning Analytics* (LAK27 special issue).
