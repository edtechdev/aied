---
title: "Multi-agent AI Systems in Educational Settings: A Systematic Review of Architectures, Interaction Patterns, and Learning Outcomes"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/abdessamed-multi-agent-ai-education-review-2026.md"]
authors: ["Nour Mohammed Abdessamed"]
venue: "Gulf Education and Social Policy Review"
doi: "10.18502/gespr.v7i3.21105"
source_url: "https://kneopen.com/gespr/article/view/21105/"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [math education, cs education, language learning]
level: [higher ed, k 12]
audience: [administrators, instructional designers, instructors, researchers]
foundations: [agentic-ai, human-ai-collaboration]
pedagogy: [cognitive-apprenticeship, metacognition, sociocultural-learning, scaffolding]
technology: [llm, rag, intelligent-tutoring, pedagogical-agent]
assessment: [assessment]
ethics: [equity-in-ai-education]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Abdessamed (2026) reviews 42 multi-agent artificial intelligence systems built for education, drawn from six databases under [[meta-analysis-systematic-review|PRISMA]] guidelines. Coding architectures, interactions, evaluation methods, and outcomes shows design converging on hierarchical and pipeline coordination around [[llm|large language models]] and retrieval tools, while evidence of learning remains scarce: only 13 systems measured learning outcomes, and those reported moderate effects in short interventions. Abdessamed extracts ten reusable design patterns and argues that architectural sophistication is running ahead of evidence that students learn.

*This page summarizes a systematic review. It reports no new primary data: the findings rest on 42 studies published between 2020 and 2026.*

## Key Findings

1. **Design has converged on two coordination patterns.** Hierarchical systems, where a manager agent assigns work to specialist agents, accounted for 45% of the sample, with fixed pipelines the next most common.
2. **Specialized agents are the norm.** Systems averaged more than four agents each, with execution agents nearly universal and retrieval over course material the most common tool.
3. **Most systems were never tested for learning.** Only 13 systems measured learning outcomes; most others reported no formal evaluation beyond demonstrating that the system ran.
4. **Effects were moderate where measured.** Across studies with calculable effect sizes, the average effect was moderate, stronger in mathematics and in interventions of four weeks or longer.
5. **Pedagogy arrives late.** Just 24% of systems included a mechanism that lets a tutor or designer override the agents, and formal learning theory was rarely cited in design documentation.
6. **Cost and latency bound the design space.** API costs were the most frequently cited implementation challenge, named in 68% of studies.
7. **Multimodal interfaces earned higher ratings.** Systems offering three or more interaction modes were rated more engaging than chat-only designs, with step-by-step walkthroughs rated highest.

## What the 42 systems look like

Multi-agent architectures are a form of [[agentic-ai|agentic AI]] that splits cognitive work across specialized roles: a planner that decomposes the task, an execution agent that solves it, a verification agent that checks the result, and a [[pedagogical-agent|pedagogical agent]] that supplies hints and explanations. [[rag|Retrieval-augmented generation]] grounds 78% of systems in course materials. Searching 351 records from six databases, Abdessamed deduplicated to 298 records, screened 79 in full text, rated 48 against a quality rubric, and kept 42. Hierarchical coordination (45%) and fixed pipelines (36%) dominated; peer-to-peer negotiation was rare (12%), and hybrid designs rarer still (7%).

Tool count showed diminishing returns: one or two tools reached 76% task success at 8 seconds and \$0.12 per query, three or four reached 88% at 15 seconds and \$0.28, and five or more reached 91% at 28 seconds and \$0.52. All 42 systems offered chat, and the 18 offering three or more modalities drew higher user ratings (4.3 versus 3.6 out of 5). Step-by-step walkthroughs scored highest (4.5). From 12 [[open-source|open-source]] systems the author extracted ten reusable design patterns, among them tool–agent separation (64%), verify-before-present (57%), tool result caching (52%), and real-time streaming (38%). The boundary with [[intelligent-tutoring|intelligent tutoring]] stays blurry: walkthroughs, hints, and answer checking repeat that recipe.

## The evidence on learning is thin and short

Only 13 of the 42 systems measured learning outcomes, and six used a controlled comparison; 16 made no formal [[assessment|assessment]] beyond a demonstration. Those 13 studies were small and brief: samples ran from 12 to 156 students with a median of 48, and interventions from 2 to 12 weeks with a median of five. Effect sizes were calculable for nine, averaging d = 0.58 (95% CI [0.42, 0.74]). Randomized trials reported larger effects (d = 0.71) than quasi-experiments (d = 0.54) or pre–post designs (d = 0.49). Mathematics, which supplied 55% of all systems, showed the strongest domain effect (d = 0.64), and interventions of four weeks or more beat shorter ones (d = 0.72 versus 0.42).

No study followed learners past three months or measured [[transfer-of-learning|transfer]] to new problems, and the author notes that publication bias probably inflates these estimates. Heterogeneity prevented a formal meta-analysis, so the synthesis relied on vote counting. Coverage was narrow in other ways: 55% of systems targeted mathematics, only 5% touched the humanities or social sciences, and 62% appeared in conference proceedings.

## Pedagogy is the missing layer

Technical sophistication did not carry pedagogical theory. Only 24% of systems implemented a pedagogical override, which lets a teacher or designer intervene in the agent's plan, and fewer than 15% cited learning theory in design documentation. Abdessamed reads seven traditions as absent or superficial: [[sociocultural-learning|sociocultural theory]] and the zone of proximal development, [[cognitive-apprenticeship|cognitive apprenticeship]], [[self-determination-theory|self-determination theory]], dialogic pedagogy, [[metacognition|metacognition]], expectancy-value motivation, and [[equity-in-ai-education|culturally responsive pedagogy]].

Each absence has a mechanism. Without ZPD-aware [[scaffolding|scaffolding]], a system either over-helps and breeds dependency or under-helps and frustrates; a tutor that always displays the full solution denies the [[productive-failure|productive failure]] that builds transferable reasoning. Without metacognitive prompts, learners finish tasks without learning to monitor their approach. Without attention to autonomy, adaptive difficulty tuning can erode the motivation it exploits. Abdessamed links these gaps to the modest effects observed and to a ceiling near d = 0.60 in mathematics. Pedagogical override is also the sharpest test of [[human-ai-collaboration|human–AI collaboration]], since it decides whether a teacher keeps authority over the plan.

The infrastructure around the field is equally thin: only 29% of systems were open source, evaluation difficulty was cited in 45% of implementation reports, and 29% of studies noted the absence of shared [[benchmark|benchmarks]]. The review itself ran without prospective registration on a single screener. The author's agenda follows from those gaps: outcome trials with samples above 100, follow-ups six to twelve months out, and theory-driven tests of specific scaffolding mechanisms.

## What this means for practice

- **Instructors.** Ask whether a multi-agent tool lets you see and override its plan; a system without that control will mostly optimize for the correct answer.
- **Instructional designers.** Specify the pedagogical layer in advance, including when to hint, when to withhold a full solution, and when to prompt reflection, because agents default to solving the task.
- **Researchers.** Measure learning with validated outcomes and follow learners beyond the immediate post-test; satisfaction ratings and demonstrations dominate this evidence base.
- **Administrators.** Budget for the latency, API cost, and evaluation effort that multi-agent designs add, and treat claims of learning impact as untested until independent evidence exists.

## Limitations

- Single reviewer screened, rated, and extracted every record; inter-rater reliability statistics from an earlier draft were removed as not applicable.
- No prospective registration, and the search strategy changed after an initial version omitted two major databases.
- Outcomes rest on 13 of 42 studies; effect sizes were calculable for nine, heterogeneity blocked meta-analysis, and vote counting replaced it.
- Every measured outcome is short-term (2 to 12 weeks); retention past three months and transfer were not studied.
- English-language sources only, arXiv preprints included as lower-certainty evidence, and likely publication bias toward positive results.

## Citation

Abdessamed, N. M. (2026). [*Multi-agent AI Systems in Educational Settings: A Systematic Review of Architectures, Interaction Patterns, and Learning Outcomes*](https://kneopen.com/gespr/article/view/21105/). *Gulf Education and Social Policy Review, 7*(3), 386–408. https://doi.org/10.18502/gespr.v7i3.21105
