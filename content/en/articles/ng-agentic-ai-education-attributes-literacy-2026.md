---
title: "Agentic AI in education: Key attributes, features, and Agentic AI Literacy"
created: "2026-12-30T05:12:00-05:00"
updated: "2026-12-30T09:46:00-05:00"
published: "2026-12-29"
type: article
authors: ["Davy Tsz Kit Ng", "Shubham Kumar", "Sezer Kizilates", "Ching Nam Hang", "Shengming Chang", "Chee Wei Tan"]
venue: "Computers and Education: Artificial Intelligence, 12, 100707"
doi: "10.1016/j.caeai.2026.100707"
source_url: "https://doi.org/10.1016/j.caeai.2026.100707"
sources: ["raw/papers/ng-agentic-ai-education-attributes-literacy-2026.md"]
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: []
discipline: []
level: [higher ed]
audience: [instructors, curriculum designers, researchers, administrators]
foundations: [ai-literacy, agentic-ai]
pedagogy: []
technology: [llm, generative-ai]
assessment: []
institutions: [governance]
ethics: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ng et al. (2026) present a scoping review of 26 publications on [[agentic-ai|agentic AI]] in education, drawing on six databases and snowballing. They distinguish agentic systems from earlier [[llm|LLM]]-powered and [[generative-ai|generative AI]] tools by their long-horizon goals, persistent memory, planning, tool use, and multi-agent coordination. The review extracts four literacy dimensions — technical-operational, application, evaluation-creation, and critical-ethical — and updates [[ai-literacy|AI literacy]] for systems that act with proxy agency. The framework gives educators a vocabulary for [[governance|governance]] and oversight, but the evidence base is conceptual and heterogeneous: the review reports no controlled learning trials, and the included studies vary in definitions and maturity.

## Key Findings

1. **Agentic AI is defined by autonomy and horizon.** The review treats agentic systems as goal-directed, reflective, planning systems operating with limited direct supervision, distinct from single-turn LLM agents.
2. **The literature is small and recent.** Twenty-six publications met the inclusion criteria; most were conceptual or early design reports rather than outcome studies.
3. **Educational functions cluster around support and administration.** Reported uses include scalable feedback, tutoring, academic support, workflow orchestration, and institutional processes.
4. **Literacy needs extend beyond prompting.** The proposed framework adds multi-step autonomy, proxy agency, monitoring, and ethical oversight to familiar AI-literacy dimensions.
5. **Human supervision remains central.** The review emphasizes accountability gaps, brittleness, and emergent behavior, and frames oversight as a literacy and governance requirement.
6. **Effectiveness evidence is missing.** The review does not establish learning gains from agentic versus non-agentic systems; it provides a conceptual map and research agenda.

## From agents to agentic AI

The authors trace a progression from traditional AI agents and single-purpose [[llm|LLM agents]] to [[agentic-ai|agentic AI]]. AI agents are described as reactive systems that respond to prompts or execute bounded tasks; agentic AI systems pursue complex, long-horizon goals through cycles of perception, reasoning, planning, action, and reflection. Persistent memory, tool use, orchestration across sub-agents, and adaptation to feedback are treated as defining features.

This distinction matters for education because a system that plans and acts across steps can take over decisions that students and teachers previously made. The review uses an essay-feedback example to contrast a single-pass LLM agent with an agentic system that stores learner history, coordinates grammar and structure agents, and runs a feedback loop. The latter may be more capable, but it also creates new questions about transparency, authorship, error propagation, and who remains accountable when the system acts on its own.

## What the review found

The scoping review followed a structured search across six academic databases, a snowballing phase, and screening against criteria for agentic and educational relevance. The final corpus contained 26 publications. The authors map publication trends, definitions, comparisons with LLMs, and attributes such as autonomy, goal decomposition, memory, tool use, and multi-agent collaboration.

Reported educational applications include administrative and institutional processes, scalable feedback, academic support, and domain-specific tasks. The review is careful to note that these are reported possibilities and early implementations, not validated effects. Many included papers describe architectures or prototypes without controlled comparisons, and the terminology is still unsettled. The authors therefore offer the review as a conceptual consolidation and a set of design considerations rather than an effectiveness claim.

## Agentic AI Literacy

The proposed Agentic AI Literacy framework extends existing [[ai-literacy|AI literacy]] models along four dimensions. **Technical-operational** literacy covers understanding how agents plan, use tools, maintain memory, and coordinate. **Application** literacy covers selecting and configuring agents for educational purposes. **Evaluation-creation** literacy covers judging outputs, monitoring trajectories, and designing or auditing agentic workflows. **Critical-ethical** literacy covers proxy agency, accountability, bias, privacy, and the limits of [[human-in-the-loop-ai|human oversight]].

The framework is aimed primarily at students, with implications for teacher preparation and institutional policy. Its contribution is to name capabilities that prompt-level literacy frameworks do not reach: recognising when an agent has acted without a direct prompt, checking intermediate steps, and deciding when a task should not be delegated. Because the framework is derived from a small, heterogeneous literature, it should be treated as a design and curriculum hypothesis rather than a validated learning model.

## What this means for practice

- **Instructors.** Teach students to inspect agent plans, intermediate actions, and sources, not only final outputs; design tasks where students can explain when they chose not to delegate.
- **Curriculum designers.** Add agent-specific evaluation and oversight outcomes to AI-literacy courses, including proxy agency and multi-step error detection.
- **Administrators.** Require logging, human review, and clear accountability for agentic tools that touch advising, assessment, or administrative decisions.
- **Researchers.** Conduct controlled comparisons of agentic and non-agentic support, report task-level outcomes, and test whether the four proposed dimensions predict responsible use.

## Limitations

- The review covers 26 publications and is limited by heterogeneous definitions, early-stage reports, and the absence of controlled learning trials.
- The framework is conceptual and derived from the authors' synthesis; its dimensions have not been validated as a measurement instrument.
- Educational applications are concentrated in higher education and specific domains; transfer to K-12 and other contexts is uncertain.
- Rapid changes in agentic products mean the described systems and boundaries may already be outdated.

## Citation

Ng, D. T. K., Kumar, S., Kizilates, S., Hang, C. N., Chang, S., & Tan, C. W. (2026). [*Agentic AI in education: Key attributes, features, and Agentic AI Literacy*](https://doi.org/10.1016/j.caeai.2026.100707). *Computers and Education: Artificial Intelligence, 12*, 100707. https://doi.org/10.1016/j.caeai.2026.100707
