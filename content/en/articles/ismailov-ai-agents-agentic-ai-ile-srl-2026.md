---
title: "AI agents and agentic AI in interactive learning environments: a systematic review of AI autonomy and human self-regulated learning"
created: "2026-12-05T06:25:46-05:00"
updated: "2026-12-05T07:05:00-05:00"
type: article
page_kind: [synthesis]
research_method: [literature review]
evidence_context: educational
level: [higher ed]
audience: [researchers, instructional designers, faculty developers, educational technology developers, administrators]
foundations: [theories-and-frameworks, learning-design]
technology: [generative-ai, pedagogical-agent, conversational-ai, llm]
pedagogy: [self-regulated-learning, metacognition]
ethics: [trust-calibration, ai-use-disclosure]
institutions: [governance]
confidence: medium
sources: ['raw/papers/ismailov-ai-agents-agentic-ai-ile-srl-2026.md']
source_url: "https://doi.org/10.1080/10494820.2026.2767862"
doi: "10.1080/10494820.2026.2767862"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---
> **Synthesis:** Ismailov and colleagues (2026) review 48 studies of AI agents in interactive learning environments and argue that the field's real question is not how autonomous an agent is but who performs the regulatory work once it is. They code systems along six dimensions of autonomy into three regimes, finding 31 of 48 at moderate autonomy, 13 low and only 4 high. Low and moderate systems were consistently associated with [[self-regulated-learning|self-regulatory]] scaffolding, while high-autonomy systems could take over planning, monitoring and evaluation, which the authors call substitution risk rather than substitution: no study met their criterion for observed learner-level substitution. Their theoretical contribution is **regulatory redistribution**, the idea that as autonomy rises, regulatory responsibility is reallocated between learner and system, and that this allocation is a design decision rather than a technical side effect.

## Key Findings

1. **The vocabulary is the first problem.** "AI agents" functions as an umbrella label for chatbots, tutoring systems and virtual agents without any consistent treatment of autonomy as a graded property, so a paper's system type tells the reader less than it appears to.
2. **Autonomy has six dimensions.** Initiative and interaction mode, goal structure and planning depth, memory and persistence, tool use and environmental action, oversight and governance, and social-relational capacity and role design.
3. **Three regimes, unevenly populated.** Thirteen studies (27%) described low-autonomy systems, 31 (65%) moderate, and four (8%) high-autonomy systems with planning, persistence, tool use and environmental action together.
4. **Lower autonomy scaffolds regulation more consistently.** Low and moderate regimes supported forethought, performance and reflection while the learner stayed involved, chiefly during the performance phase through feedback and guidance.
5. **Higher autonomy creates risk, not demonstrated harm.** Systems able to plan, coordinate, monitor and act could assume regulatory functions, but no included source provided primary evidence that learner regulation was reduced, relinquished, deferred or transferred.
6. **Regulatory redistribution is the frame.** The educational question becomes which regulatory functions remain with the learner, which are shared, and which the system executes, rather than how much capability the system has.
7. **Governance scales with autonomy.** When a system evaluates work or coordinates a sequence without continuous learner input, learners and teachers need to know which decisions are human, which are supported and which are delegated, and need a way to reject them.

## What the review did

The design is a systematic conceptual review rather than a meta-analysis: 48 peer-reviewed studies from 2018 to 2025, coded for observable autonomy characteristics and for alignment with self-regulated learning. Agent theory supplies the vocabulary for autonomy, and [[self-regulated-learning|SRL]] supplies the phases that make its educational consequences visible. Figure-level counts describe the corpus, and the authors are explicit that they are not prevalence estimates for the wider field.

That choice of scope matters for how the findings should be read. A conceptual review can classify what systems do and how studies talk about them; it cannot estimate effects. The authors say so in the limitations, which is why the claims here are about the shape of a literature and about a redistribution of responsibility, not about learning gains attributable to autonomy.

## Six dimensions and three regimes

The six dimensions are the paper's most transferable instrument, because each can be checked against a system a reader actually uses. Does the agent initiate, or wait to be asked? Does it decompose a goal or follow a script? Does it remember across sessions? Can it touch an external tool or environment? Who oversees what it does? What social role does it occupy?

Coded this way, most of the corpus sits in the middle. Moderate-autonomy systems, typically intelligent tutoring systems and adaptive platforms, combine partial initiative with multi-step support while keeping the learner in the loop. High-autonomy systems, the LLM agents and autonomous workflows, are rare: four studies of 48. The authors note the regimes are analytical positions on a continuum rather than discrete types, since a single system can sit high on one dimension and low on another.

This distribution is the useful corrective to the marketing language around [[agentic-ai|agentic AI]]. In the research literature as of 2025, systems that plan, persist, use tools and act on an environment were a small minority of what was being studied, and the bulk of evidence concerned bounded assistants that support a learner who remains present.

## What happens to self-regulation

Aligned with the phases of SRL, the pattern is consistent across the corpus. Low and moderate systems help with forethought (goal clarification, resource suggestions, planning support), with performance (feedback, monitoring, strategy adjustment), and with reflection (prompts, self-evaluation support), while the learner keeps decision authority. High-autonomy systems can also decompose goals, sequence work, coordinate and synthesize, which shifts the possible distribution of the three phases away from the learner.

The paper is careful here, and the care is the finding. It separates substitution risk from observed substitution and adopts a strict criterion for the latter: primary empirical evidence that learner regulation was reduced, relinquished, deferred or transferred. No included study met it. Higher-autonomy evidence established capability and risk, and the authors treat the difference as an open empirical question rather than a settled harm.

That distinction is what keeps the [[cognitive-offloading|offloading]] literature honest. Offloading research documents real harms where the evaluative step is skipped, and this review shows that in the agent literature the harm is usually inferred from architecture rather than measured in learners. Both statements can be true at once, and the review's is the weaker claim about evidence rather than a weaker claim about risk.

## Regulatory redistribution

The central theoretical move is to stop treating regulation as a property of the learner that a tool may support. Instead, planning, monitoring, evaluation and decision-making are allocated across human and AI actors, and the allocation can take four shapes: learner-controlled, AI-scaffolded, shared, or executable by the system.

On that view, autonomy is a pedagogical design variable. A capable system that leaves the learner choices, verification duties and chances to revise preserves agency; a bounded assistant can still weaken regulation if its output is accepted passively. The educational significance lies in the configuration rather than the maximum level of autonomy, which is a claim about design that a teacher can act on without knowing the architecture.

The authors extend this to social regulation as well, noting that in collaborative settings regulatory functions can concentrate in the system at the expense of peer negotiation, and they bring governance in as the mechanism that keeps the allocation visible: who decided, who can correct, who can reject.

## Where the review is strong and where it stops

The strength is conceptual precision applied to a confused vocabulary. Splitting capability from risk from observed substitution gives researchers a defensible way to describe autonomous systems without overclaiming, and the six dimensions are usable as an audit instrument by people who do not read architecture papers.

The limits are those of the genre. There is no effect size, the evidence base is heterogeneous across contexts and system types, and architectural features were incompletely reported in some studies. The high-autonomy group is four studies, which is too thin to support any conclusion about how learners behave with genuinely autonomous agents. And because the criterion for observed substitution was strict, the null finding is partly a statement about measurement practice: studies rarely measure what learners stopped doing.

## What this means for practice

- **Instructional designers.** Decide which regulatory functions the task still requires and design the agent around that boundary. An agent that plans, sequences and evaluates is not better than one that prompts, monitors and hands judgment back; it distributes responsibility differently.
- **Faculty developers.** Use the four shapes of redistribution (learner-controlled, scaffolded, shared, system-executed) as a conversation tool with instructors, since the choice is pedagogical and usually made by default rather than deliberately.
- **Educational technology developers.** Report autonomy per dimension rather than as a single label, and log which regulatory actions the system took, so that a deployment can be audited later against what learners retained.
- **Administrators.** Governance questions arrive with autonomy: when a system evaluates work or coordinates a sequence, the institution needs a record of which decisions remained human and how a learner could contest one.

## Limitations

- A conceptual review of 48 studies, not a meta-analysis: no effect sizes, and heterogeneous designs that the authors say limit direct comparison.
- The corpus is dominated by moderate-autonomy systems, so the four high-autonomy studies carry the paper's most interesting claims on the thinnest evidence.
- Observed substitution required primary evidence of reduced or transferred learner regulation, a strict bar that no study met; the resulting null is partly about what studies measure.
- Architecture was incompletely reported in some sources, which weakens the coding of autonomy dimensions.
- The paper offers no classroom trial of its own; regulatory redistribution is a theoretical frame offered for testing, and the authors set out how that testing should be done.

## Citation

Ismailov, M., Weng, X., Muminova, Z., Soipov, J., Rashidova, F., & Chiu, T. K. F. (2026). [AI agents and agentic AI in interactive learning environments: a systematic review of AI autonomy and human self-regulated learning](https://doi.org/10.1080/10494820.2026.2767862). *Interactive Learning Environments*. https://doi.org/10.1080/10494820.2026.2767862
