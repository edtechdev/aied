---
title: "DiscoAgent: LLM-Based Agents That Discover Context to Operationalize Theory in Trace-Based Learning Analytics"
doi: "10.48550/arXiv.2612.14896"
created: "2026-12-13T07:56:34-05:00"
updated: "2026-12-13T07:56:34-05:00"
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
---

> **Synthesis:** Trace-based [[learning-analytics|learning analytics]] turns logs into indicators of theoretical constructs, but the construct-to-trace mapping depends on the learning context, so every new platform restarts an expert's work. [[agentic-ai|DiscoAgent]] splits that work in two: an agent first browses a digital learning environment and its logs to document task requirements, scaffolds and interface constraints, then uses that documentation to specify and implement per-learner indicators in Python. Across six contexts it answered 92.6% of expert-curated context questions correctly, and experts rated 86% of its indicators as related to the intended construct while flagging evidence-fidelity problems in 58% of those. The interviews locate the division of labor: implementation is delegable, [[theory-development-aied|theory operationalization]] is not.

## Key Findings

1. DiscoAgent answered 92.6% of expert-curated context questions correctly across the six learning contexts — 87.8% in the two development contexts and 95.0% in the four held-out ones, from 270 questions written by researchers who knew each context.
2. The user interface, not the trace table, carried most of the contextual information: removing UI access dropped correctness to 67.8% in development and 79.4% in held-out contexts, while removing trace access left 90.0% and 88.9%.
3. Static baselines and a non-expert human lagged the agent: a static LLM reached 47.8%/60.6%, a single-screenshot VLM 55.6%/57.8%, a random baseline 14.4%/17.8%, and the non-expert human who could inspect the same UI and traces 81.1%/66.1%.
4. Experts rated 86% of DiscoAgent's 72 indicators as related to their intended construct — 53% primarily driven, 33% associated — with held-out contexts higher (90%) than development contexts (77%).
5. The agentic advantage showed up in the strength of the mapping, not in how many indicators were related: the non-agentic LLM given the same framework and trace samples reached a similar 85% related, but only 35% primarily driven against 53%, and it failed the variability criterion in a third of the contexts.
6. Evidence fidelity is the weak point. Among related indicators, 58% drew at least one expert concern (71% development, 53% held-out), most often a trace filter too narrow or too broad at 37%, and 76% of related indicators combined a less-than-primary rating with an issue, against 84% for the non-agentic baseline.
7. Experts trusted the code most and the construct judgments least: trust in implementation rose from 3.6 to 4.2 across the session while trust in context understanding moved 3.0 to 3.2 and in indicator suggestions 3.2 to 3.1, and all ten asked for visible setup and a visible current objective.

## How the agent discovers a context, and the taxonomy that scopes the search

DiscoAgent runs two stages. In context discovery it opens a demo learner account in the browser, works through the interface, and uses Python to inspect logs from a small random sample of learners — five per context, deliberately, so that it reads structure rather than distributions — and writes a documentation file organized around a three-part taxonomy. The taxonomy is as much the paper's contribution as the pipeline: task requirements (what learners are intended to do), scaffolds (what the environment facilitates), and interface constraints (what it forces or forbids). That third category is the one trace-only approaches miss, because a mandatory self-assessment response and an optional one look identical in the log but mean opposite things.

In the second stage the agent receives a list of constructs for the context — self-regulated learning for the linear algebra course, PRIMM for the coding lab, diagnostic reasoning for the pharmacy simulation — and returns two artifacts: `indicators.csv`, giving each indicator's intended construct, name, description and stated reasoning, and `implementation.py`, a self-contained script that emits one value per learner per indicator. The implementation used Claude Code as the harness over an Anthropic Claude Opus model, containerized to restrict its context, with Chrome reached through the Model Context Protocol. A full two-stage run cost roughly \$9–38 per context, consuming 9–47M cached input tokens and 100–395K output tokens — a figure anyone hoping to re-run this per course needs to see.

The evaluation covers six browser-based environments and 1,064 learners in total, from 10–11-year-olds on a project-based journalism unit to vocational students in a pharmacy simulation and a Beer–Lambert spectrophotometry lab. Two contexts were used to develop the agent, and its implementation was frozen before the remaining four were touched. For context understanding, a researcher who knew each context wrote 15 questions in each of the three taxonomy categories, 270 pairs in total: 90 questions from the development contexts and 180 from the held-out ones. Answers were scored by an LLM judge, validated against two authors on a stratified sample of 54 answers, where the annotators agreed on 90.7% of judgments (Cohen's κ = 0.78) and the judge matched their consensus on 94.4% (κ = 0.87).

## Why strong context understanding produced only partly valid indicators

The 92.6% is an aggregate, and the decomposition is the interesting part. Giving the agent the chance to re-consult the interface and traces after seeing a question raised correctness from the documentation-only setting (77.8% development, 82.2% held-out) to 87.8% and 95.0%. But skipping documentation altogether still reached 90.0% and 93.3%, which is why the authors conclude that the documentation artifact is not necessary for accuracy — it is necessary for something else, namely letting an expert see and contest what the agent believes about the environment.

Indicator quality is where the agentic pipeline separates from a plain model with the same logs, and where it falls short of the same standard. Experts rated 72 DiscoAgent indicators and 60 from the non-agentic baseline across the six contexts, 7–15 per context, blinded to configuration. Both produced a similar share of construct-related indicators (86% vs 85%), but DiscoAgent's were more often judged primarily driven by the construct rather than merely associated (53% vs 35%, with 33% vs 50% associated). Against that, 58% of its related indicators carried an evidence-fidelity concern, and 76% combined a less-than-primary rating with some issue. The authors read the gap through evidence-centered design: interface access helps the agent understand the learning task, but not to decide which traces constitute valid evidence of a construct — an [[assessment-validity|argument-based validity]] problem, not a context-knowledge one — and they concede their own taxonomy may be too narrow because it stops at tasks, scaffolds and constraints rather than describing how those manifest in traces.

Convergence with expert-crafted indicators is mixed by design. In the three contexts where prior operationalizations existed, DiscoAgent's indicators correlated significantly with their same-construct counterparts for two-thirds of the constructs: all three pairs in the spectrophotometry lab, only Effort and Regularity in the linear algebra course, and Breadth but not Depth in Pensée. The off-diagonal cells are the diagnostic ones — Control of Variables also correlated .41 with the human Range feature, which is exactly what a main-input concern predicts. Predictive utility splits the same way: DiscoAgent produced variable indicators in all six contexts where the non-agentic model failed the variability criteria in two, but no approach was consistently most predictive, expert features were generally less predictive except in the linear algebra course where they matched, and an AutoML baseline with no theoretical constraint did not win either.

## What ten experts want: delegate the code, checkpoint the concept

Ten experts took part — six learning scientists and four computer scientists, each choosing a context they had previously researched, in remote sessions of 42–112 minutes (median 63). The pre-survey confirms the premise: seven rated indicator development very or extremely time-consuming, nine said implementations usually or always need adaptation across platforms, and eight expected only some indicators to remain conceptually meaningful across similar learning contexts. That is the scalability problem stated in the experts' own terms.

Perceptions after use were positive but uneven. Eight would use the agent in their research, eight expected it to improve their effectiveness, and seven found it clear what the agent was doing; perceived control split four in favor and four against, and mental effort was moderate at 4.1 out of 9 (SD = 1.9). The stage-level trust numbers are the sharpest result in the paper: implementation 3.6 to 4.2, context understanding 3.0 to 3.2, indicator suggestions 3.2 to 3.1. Nine of ten commented positively on the generated code, six expected time savings, and three noted the limit — correctness is hard to establish by reading code alone.

The requirements map cleanly onto the levels of [[human-ai-collaboration|human–AI teaming]]. All ten wanted visible setup and instructions and a visible plan and current objective, which is the operational level; eight wanted high-level summaries with details on demand and evidence for each claim, the situational level; six wanted to revise results after feedback and let the agent continue from there, and four wanted co-ideation of constructs — praxical and synergistic. Only one wanted the agent to declare when the evidence for a construct was insufficient. Coding can be delegated transactionally; conceptual work pulls the collaboration upward, which is why five experts warned against overreliance and three insisted conceptual work stay with humans. The transcripts were coded into 102 codes across 647 segments in six themes, with one author coding and a second acting as a critical friend.

## What this means for practice

- **Learning analytics teams.** Delegate the implementation and the ideation, keep the construct decision. Nine of ten experts praised the generated code and trust in implementation rose from 3.6 to 4.2, while the judgment about which traces count as evidence for a construct stayed contested — 76% of related indicators combined a weaker construct rating with an issue.
- **Learning analytics teams.** Schedule review time against the indicator table, not the script. The most frequent evidence-fidelity complaint, at 37% of related indicators, was a trace filter too narrow or too broad, which no amount of code reading reveals; the description and reasoning fields are what experts ranked most useful for spotting mistakes (eight of ten in the second stage).
- **Instructors.** When an agent-built indicator reaches you as a dashboard number, ask which events were counted and under which condition. Five experts' most common criticism was that indicators ignored the situation a behavior occurred in — experimental condition, task difficulty, course phase — which is precisely the knowledge a teacher holds and a log does not.
- **Instructors.** Supply the pedagogical goal the agent cannot infer. Six experts said the documentation missed the overarching purpose connecting tasks and scaffolds, and that is the one input in this study that no amount of interface exploration produced.

## Limitations

- Context understanding was tested on a curated question set covering a subset of what learning context includes: no social context, a limited set of theories and environments, and factual questions that do not probe whether the agent grasped the pedagogical goal — the exact gap six experts raised.
- Several contexts are documented online, so agentic discovery cannot be fully separated from the model's prior knowledge; the browser could in principle reach other sites (never observed), and the logs were taken as given even though their event design already encodes contextual assumptions.
- Each approach was run once because of the cost, despite generative nondeterminism; repeated runs in the supplement do not substitute for systematic repetition across every context and configuration.
- Indicator ratings came from a single expert per context, chosen because rating required deep contextual knowledge, so no interrater reliability exists for RQ2; the automated convergence and predictiveness analyses are the rating-independent counterweight.
- The expert study used ten participants recruited by convenience, most of whom knew the interviewer; each representation was inspected for about five minutes, live runs differed from the artifacts shown, and exposure was one-shot, so the teaming requirements are envisioned rather than tested.
- Predictiveness was restricted to linear ridge models on interpretable indicators, and some contexts are small (the coding lab has 10 learners), so the predictive comparisons are weaker evidence than the expert ratings.

## Citation

Glandorf, D., Neshaei, S. P., Fawzi, F., Shved, E., Gures, F.-B., Ngoe Kolle, H., Ruffiner, L. V., Pineros-Rodriguez, M., Mejia-Domenzain, P., Hielscher, M., Prasse, D., Sachan, M., & Kaser, T. (2026). [DiscoAgent: LLM-Based Agents That Discover Context to Operationalize Theory in Trace-Based Learning Analytics](https://doi.org/10.48550/arXiv.2612.14896). *arXiv preprint arXiv:2612.14896*. Accepted for publication in the *Journal of Learning Analytics* (LAK27 special issue).
