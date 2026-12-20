---
title: "Automated skills orchestration: Teaching agentic AI architecture through deterministic execution frameworks"
created: "2026-12-19T10:21:21-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Marshall, B.", "Cardon, P.", "Fowler, B."]
published: "2026"
venue: "Issues in Information Systems"
source_url: "https://doi.org/10.48009/3_iis_2026_102"
doi: "10.48009/3_iis_2026_102"
sources: ['raw/papers/marshall-automated-skills-orchestration-agentic-ai-2026.md']
confidence: medium
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [information technology]
level: [higher ed]
audience: [instructors, curriculum designers, faculty developers]
foundations: [agentic-ai, ai-literacy, computational-thinking]
pedagogy: [experiential-learning, project-based-learning, professional-training]
technology: [generative-ai, llm]
assessment: [assessment, authentic-assessment, rubrics]
methods: [qualitative-research]
contributors: [editor]
source_depth: full text
verified: [citation, links]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-19"
    agent: hermes-agent
---

> **Synthesis:** Marshall, Cardon, and Fowler (2026) propose a three-layer skills architecture for teaching [[agentic-ai|agentic AI]] in information systems programs: a Directive layer of Markdown standard operating procedures, an Orchestration layer where a [[llm|large language model]] makes decisions, and an Execution layer of deterministic Python that handles computation, API calls, and data processing. Their argument is that agentic AI systems must separate probabilistic reasoning from deterministic operations, because LLMs are stochastic while business processes require reproducibility. They apply the framework across database management, accounting, business intelligence, and project management, and describe a progressive [[curriculum-design|curriculum]] in which students move from using [[teacher-role|instructor]]-built skills to modifying them to architecting new ones. The paper is a conceptual framework informed by practitioner methodology; it reports no empirical evaluation and proposes a quasi-experimental design for future work.

*This is a conceptual pedagogical framework with no empirical data; its claims about learning outcomes await the evaluation design the authors propose.*

## Key Findings

1. **Split probabilistic from deterministic work.** Agentic systems should route reasoning to an LLM and computation, API calls, and data processing to deterministic code.
2. **Errors compound across steps.** A workflow that relies on an LLM at every step becomes markedly less reliable as the number of steps grows.
3. **The architecture has three layers.** Directive files define intent, an orchestration platform such as AWS Bedrock makes decisions, and Python scripts execute.
4. **Teach architecture, not tool operation.** Tool-specific prompting skills age quickly, while decomposing a problem into probabilistic and deterministic components is argued to transfer.
5. **The curriculum scales by ownership.** Introductory students use existing skills, intermediate students modify them, and advanced students architect new skills from scratch.
6. **A working system can be assessed with a rubric.** Because the artifact is an executable skill rather than recalled prose, the authors connect it to [[authentic-assessment|authentic assessment]] as less vulnerable to AI-era integrity problems.
7. **The framework is untested.** The authors describe a quasi-experimental evaluation with decomposition, transfer, and diagnostic tasks as future work.

## The reliability argument

The paper begins from a tension: [[llm|LLMs]] generate variable outputs, while business workflows demand consistent results. The authors illustrate the problem with a compounding-error argument: if a single model call is reliable about 95% of the time, a five-step workflow that routes every operation through the model is reliable roughly 77% of the time, and a ten-step workflow falls below 60%. Their remedy is architectural rather than a demand for more accurate models: remove deterministic operations from the probabilistic path so that end-to-end reliability depends only on the probabilistic steps that remain. They qualify that reproducibility in code does not by itself guarantee correctness, which is why the framework pairs deterministic execution with explicit testing and error handling.

## The three-layer architecture and curriculum

The Directive layer is a Markdown skill file that states purpose, triggers, procedures, references, and safety constraints. The Orchestration layer is the LLM-powered decision-maker, such as an agent on AWS Bedrock, which reads the directive and decides which script to call. The Execution layer holds Python scripts for arithmetic, database queries, API calls, validation, and report generation. The authors describe a self-annealing loop in which failures are diagnosed and written back into the directive. They map the framework onto several information systems domains and propose a progression from using skills, to modifying them, to building new ones. Assessment uses a [[rubrics|rubric]] covering decomposition, directive quality, script correctness, system integration, and error handling.

## What the framework does not establish

The authors state explicitly that the architecture and its pedagogical applications have not been tested through controlled implementation. Claims about learning outcomes, assessment reliability, and graduate readiness remain unvalidated. The implementation guidance also leans on one enterprise platform and a practitioner-developed skill pattern that has not been subjected to formal pedagogical theory. The boundaries between tasks that LLMs handle well and tasks that need deterministic code are moving, although the authors argue the separation principle is durable. Their proposed evaluation is a quasi-experimental comparison of two course sections, with matching on prior GPA and a baseline test, and with three outcome tasks: decomposition, transfer to an unfamiliar domain, and diagnosis of a deterministically wrong script.

## What this means for practice

- **Instructors.** Ask students to justify why each operation belongs in the probabilistic or deterministic layer, and require working scripts and failure handling rather than prose descriptions.
- **Curriculum designers.** Sequence courses from using instructor-built skills to modifying them to architecting new ones, so the progression tracks increasing ownership of the system.
- **Assessment designers.** Grade the running system with a rubric that covers decomposition, script correctness, integrations, and error paths, since a working artifact is harder to fake than an essay.
- **Faculty developers.** Pair architectural instruction with platform-neutral principles, because specific orchestration platforms and tool interfaces will change.

## Limitations

- The paper is conceptual and reports no empirical evaluation of learning outcomes or assessment reliability.
- The implementation guidance relies on a particular enterprise platform and a practitioner skill pattern.
- The proposed quasi-experimental evaluation has not yet been carried out.
- The boundary between reliable model tasks and deterministic tasks is expected to shift as models change.

## Citation

Marshall, B., Cardon, P., & Fowler, B. (2026). [*Automated skills orchestration: Teaching agentic AI architecture through deterministic execution frameworks*](https://doi.org/10.48009/3_iis_2026_102). *Issues in Information Systems, 27*(3), 15–27.
