---
title: "Designing XR learning scenarios with GenAI for situated judgement"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["James Birt", "Thomas Cochrane"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3102"
source_url: "https://doi.org/10.65106/apubs.2026.3102"
evidence_context: educational
page_kind: [framework]
research_method: [position paper]
methods: [design-based-research]
discipline: [vocational education]
level: [higher ed]
audience: [instructors, instructional designers, curriculum designers, educational technology developers, researchers]
foundations: [learning-design]
pedagogy: [situated-learning, cognitive-apprenticeship, transfer-of-learning]
technology: [generative-ai, virtual-and-augmented-reality, vibe-coding]
sources: ["raw/papers/birt-xr-learning-scenarios-genai-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Birt and Cochrane (2026) turn the Prompt to Practice XR Framework into a working protocol for designing [[virtual-and-augmented-reality|extended reality]] scenarios with [[generative-ai|generative AI]] so that learners practice professional judgment rather than merely experience an immersive setting. The paper is conceptual and uses [[design-based-research|design-based research]] as its organizing logic: each of the framework's eight stages must produce a validated artifact and a context summary before the next stage begins. The authors walk through a construction safety pre-placement scenario in which learners act as junior site supervisors and must notice hazards, prioritize risk, justify action and escalate concerns. They argue that [[learning-design|learning design]] should be judged by whether learners notice cues, interpret context, decide, justify, reflect and carry their reasoning into future practice. The protocol positions generative tools as drafting partners whose outputs remain subject to educator validation, not as substitutes for professional judgment.

*This page summarizes a conceptual paper. It reports no new data: it builds on the authors' earlier framework and illustrates the protocol through a worked construction safety case.*

## Key Findings
1. **Immersive fidelity is not the same as educational quality.** The paper argues that a convincing environment can still be pedagogically weak if learners are not placed in meaningful roles, prompted to interpret cues, required to decide and guided to debrief.
2. **Each design stage must earn its handover.** The protocol requires a validated artifact and context summary at the end of every phase, because conversational systems cannot be assumed to retain prior design information.
3. **The framework is mapped onto design-based research phases.** Analysis and design come first, prototyping and implementation follow, and evaluation, redesign and application close the cycle, with each phase leaving evidence for the next.
4. **The construction case replaces quiz logic with decision quality.** Learners must recognize hazards, prioritize risk, justify action and escalate concerns, while a prototyping prompt asks for cues, consequences, observation prompts, evidence and debrief questions.
5. **The method claims four kinds of output.** It produces design artifacts, workflow continuity, learner judgment and implementation evidence, which the authors say help educators, learning designers, facilitators and technical teams hand over work.

## From immersive exposure to professional judgment
The paper starts from a practical warning: extended reality is easy to justify for dangerous, expensive or hard-to-standardize training, yet that justification says nothing about instructional quality. The authors cite Bailenson's DICE framing for when XR is warranted, then ask what learners should do inside it. [[situated-learning|Situated learning]] supplies the rationale for placing learners in recognizable practice contexts and meaningful roles. The target is what the authors call situated judgment: noticing relevant cues, interpreting their relationships, deciding under uncertainty, justifying the decision and reflecting on consequences. [[cognitive-apprenticeship|Cognitive apprenticeship]] explains why cue maps and decision points should surface expert noticing and reasoning that novices cannot see on their own. The authors also draw on immersive learning research to argue that presence and agency depend on designed motivation, cognitive load and self-regulation.

## A context-managed conversation across design phases
The method does not ask educators to hand design to a chatbot. It treats conversation as a way to externalize, test and refine a scenario before production, an activity the authors call [[vibe-coding|vibe coding]]. The term here means structured scenario prototyping, not informal software generation or a replacement for design expertise. The protocol sits inside a design-based research cycle, from analysis and design through prototyping, platform translation, implementation, evaluation and refinement. Within each phase, educators produce a design artifact, validate it against pedagogical criteria and carry a context summary forward as the authoritative input for the next phase. A validated summary gives the next stage a stable record when a long conversation loses earlier decisions. The protocol also yields an audit trail: prompt logs, assumptions, drafts, cue maps, decision maps, production notes and redesign notes. Generative tools can speed drafting while leaving pedagogical choices visible for review.

## The construction-safety case as a worked example
The case is a pre-placement safety scenario for learners preparing to enter a construction site. They act as junior site supervisors conducting a pre-start walkthrough of a partially completed multi-story building while subcontractors are due within 15 minutes. The task is not to recite safety rules. Learners must notice environmental cues, interpret how hazards relate, choose a response, justify it and consider how the decision might carry to future sites. The protocol moves the educator from rationale to scenario architecture, then to cue mapping, decision architecture, platform translation and production planning. A sample prompt asks generative AI to use the validated brief and cue map to draft three decision points, each with its cue, required judgment, possible actions, consequences, observation prompts and a debrief question. The prompt rejects simple right-or-wrong quiz logic and ends by requesting a validated context summary. The example shows how [[transfer-of-learning|transfer of learning]] is built into design rather than added afterward.

## What this means for practice
- **Instructors.** Ask what learners must notice, decide, justify and debrief; visual realism is not evidence of learning.
- **Instructional designers.** Carry a validated artifact and context summary between phases so generative drafts stay tied to the original rationale.
- **Curriculum designers.** Specify the professional judgment placement requires, then work backward to the cues and decision points.
- **Educational technology developers.** Treat generated scenarios, cue maps and decision maps as drafts for educator review, and keep prompt logs with the build.

## Limitations
- The paper reports no empirical data; the construction safety case is illustrative, not evidence of learning gains.
- The protocol has not been evaluated in authentic XR contexts; effects on design quality, facilitation and learner judgment remain future work.
- The account builds on an earlier framework and one worked case, so transfer to other disciplines, platforms and learner groups is untested.
- No comparison is offered against conventional scenario design or unstructured generative AI use, so claimed workflow benefits remain propositions.

## Citation

Birt, J., & Cochrane, T. (2026). [*Designing XR learning scenarios with GenAI for situated judgement*](https://doi.org/10.65106/apubs.2026.3102). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 498–504).
