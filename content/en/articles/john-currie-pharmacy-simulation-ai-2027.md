---
title: "Simulation-enhanced learning in pharmacy in the artificial intelligence era"
source_url: "https://doi.org/10.1016/j.cptl.2026.102836"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
published: "2027"
sources: ['raw/papers/john-currie-pharmacy-simulation-ai-2027.md']
confidence: low
contributors: [editor]
evidence_context: educational
discipline: [professions education]
level: [higher ed]
methods: [qualitative-research]
research_method: [literature review]
audience: [medical educators, instructors]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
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
> **Synthesis:** John and Currie (2027) ask whether AI can strengthen pharmacy [[simulation]] rather than replace it, and answer with a staged design framework rather than a trial. Their conceptual review argues that [[generative-ai|generative]] and [[agentic-ai|agentic]] tools add a layer on top of role-play, standardized patients and virtual patients: they can vary scenarios, produce patient dialogue, summarize feedback and, in combination, run a consultation-training system. Established simulation methods remain the foundation, and [[regulation|regulation]] is the nearer driver: Australia's pharmacist capability framework, due from 2028, requires [[assessment|assessment]] — including simulated and work-integrated learning — that shows readiness for safe, person-centered practice. The paper's caution is that almost every benefit it describes is anticipated rather than demonstrated in pharmacy, that [[transfer-of-learning|transfer]] evidence comes largely from nursing and medicine, and that confidence or satisfaction can rise while capability does not. Its proposed framework, SCAFFOLD, is adapted from nuclear medicine and has not been validated in pharmacy. The authors present it as a way to generate evidence, not a summary of it.

*This is a conceptual narrative review with no new data; its claims are the authors' synthesis of existing literature and pharmacy-specific evidence.*

## Key Findings

1. **AI is an amplifier, not a replacement.** Simulation's established methods stay in place; AI adds scenario variation, patient dialogue, analytics and feedback on top of them.
2. **Most benefits are anticipated, not shown.** Pharmacy evidence is thin and mostly about perceptions; no study followed students into practice to test transfer in pharmacy.
3. **Confidence is the wrong outcome.** Satisfaction, confidence and in-simulation performance can rise while capability does not, and miscalibrated confidence is itself a hazard, the authors argue.
4. **Agentic systems would change the unit of design.** Agents could run patient, safety, feedback and dashboard roles, but the paper treats this as conceptual only.
5. **Simulation optimism is the standing risk.** Confusing fluent performance with skill, and assuming simulation reproduces practice rather than preparing students for it, the review warns.

## What the paper is and is not

The authors ask whether AI can act as an amplifying layer within established pharmacy simulation, and how a staged implementation might support that under [[human-in-the-loop-ai|human oversight]]. Their answer is a conceptual narrative review, not a systematic one: sources were chosen purposively across educational theory, simulation-based learning, [[professions-education|pharmacy education]], immersive technology and AI in health professional education. Searches covered four databases from 2005 to mid-2026 plus hand searching, but there is no [[meta-analysis-systematic-review|PRISMA]] flow, no record count and no analysis of intervention results.

The authors flag each claim as pharmacy-specific evidence, extrapolation from other professions, or conceptual proposition; by their own account most falls in the latter two. They disclose using a [[llm|language model]] for editorial refinement and reference checking, not for deciding what evidence counted.

The practice context is community pharmacy, where encounters are short, opportunistic and consequential. They demand therapeutic knowledge, legal and [[ethics|ethical judgment]], triage and counseling with patients who may have poor health literacy or an urgent problem — dialogic skills that written cases develop poorly and placements standardize unevenly.

## Three layers of AI in simulation

The review distinguishes three forms of AI and a fourth operational layer. Predictive AI classifies and forecasts, and can support analytics, feedback and scenario variation. Generative AI produces content: case variants, patient dialogue, feedback summaries and reflective prompts. Agentic AI plans and coordinates multiple steps toward a goal, which is what would allow a structured consultation-training system that manages patient interaction, safety checks, feedback, debriefing and progression. AI agents are the working parts through which these functions appear in a simulation.

AI sits on top of an established landscape: role-play, standardized patients, objective structured clinical examinations, dispensing simulators and virtual patients, each with known limits on staff time, cost and adaptability. Generative models could vary symptoms, tone, history and willingness to accept advice across repeated consultations without a proportional rise in teaching labor. Agentic designs could add a patient agent, a safety agent that checks whether red flags were noticed, a debrief agent and a dashboard — though no such pharmacy implementation was located. The nearest evidence, a nursing handover simulation, improved knowledge and [[self-efficacy|self-efficacy]] while rating the agent low on human-likeness.

What does not change is the human work around the tool: educators become designers of systems, validators of output and moderators of [[feedback]]; generated summaries can prompt [[reflection|reflection]] but should not replace it. Consent, data minimization and a route to contest an automated judgment are conditions, not add-ons.

## A staged framework and its weak spots

The paper's practical proposal is SCAFFOLD, an eight-element heuristic adapted from nuclear medicine, covering staged deployment, [[cognitive-load-theory|cognitive load]] calibration, alignment with capabilities and legal scope, fidelity matched to task, feedback-rich amplification, outcome-driven progression, legitimate integration and development toward independence. The authors are explicit that these restate established design features, did not structure the review, and have no validation data in either profession; the contribution is pairing each element with a bounded AI function and its evidence level.

The evidence table is the most honest part of the paper. Most rows are extrapolated or conceptual; only one, fidelity matched to task, is marked pharmacy-specific, and the prose calls pharmacy evidence for generative patient dialogue nascent. The pharmacy studies that exist are mostly perceptions: students finding AI helpful while noting a lack of humanization and accuracy concerns, and educators seeing both scalability and barriers. None tests whether students performed better.

The review also insists on the right outcome: confidence, satisfaction and in-simulation performance can rise while capability does not. Transfer needs outcomes measured beyond the simulated encounter — placement performance, referral accuracy, documentation quality, error rates. The authors found no pharmacy study following cohorts into placement, so claims about practice-ready ability remain plausible but untested. Two cautions remain: "simulation optimism" — mistaking confidence for skill — and uneven access, digital literacy, disability, language and cognitive load.

## What this means for practice

- **Instructors.** Keep the debrief human-led and use generated summaries only to surface decision points. If a student submits an AI-written reflection, the thinking has already been outsourced.
- **Program leaders.** Add AI simulation to a staged [[curriculum-design|curriculum]] rather than leading with it, and require an evidence plan before purchase: which capability the tool addresses, which outcome will be measured, and against what.
- **Assessment leads.** Stop counting confidence and satisfaction as outcomes. Measure referral accuracy, red-flag recognition, documentation quality and error rates, and follow cohorts into placement.
- **Faculty developers.** Build [[ai-literacy|AI literacy]] around model limits, [[prompt-engineering|prompt design]], data [[governance|governance]], [[bias-mitigation|bias]] and assurance, because the educator's role shifts toward validation and curation.

## Limitations

- The review is conceptual, with purposive and interpretive searches; without record counts it shows what the authors chose to cite, not how much exists.
- Every claim about AI's contribution is extrapolation or proposition, and a plausible mechanism repeated often enough starts to read as established.
- SCAFFOLD is unvalidated in nuclear medicine and in pharmacy, and was fitted after the conclusions were reached; coherence with theory is an argument, not a test.
- The regulatory framing is Australian. Scope of practice varies by jurisdiction, and equivalent bodies elsewhere are named but not analyzed.
- The searches favored English-language, peer-reviewed sources, so "no study located" findings are bounded by language, four databases and hand searching.

## Citation

John, G. K., & Currie, G. M. (2027). [*Simulation-enhanced learning in pharmacy in the artificial intelligence era*](https://doi.org/10.1016/j.cptl.2026.102836). *Currents in Pharmacy Teaching and Learning*, 19, 102836.
