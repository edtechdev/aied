---
title: "Behavioural Cybersecurity in Higher Education: Attitudes, Culture and the Secure Use of Agentic AI Assistants"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/brandt-cybersecurity-agentic-ai-higher-ed-2026.md"]
authors: ["Lukas Brandt", "Alex Maddie Fraser"]
venue: "ResearchGate"
source_url: "https://www.researchgate.net/publication/419727734_Behavioural_Cybersecurity_in_Higher_Education_Attitudes_Culture_and_the_Secure_Use_of_Agentic_AI_Assistants"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
methods: [qualitative-research]
discipline: [information technology]
level: [higher ed]
audience: [administrators, faculty developers, instructors, policymakers, researchers]
foundations: [agentic-ai, human-ai-collaboration]
pedagogy: [professional-training, social-norms-ai-use]
technology: [generative-ai, llm]
assessment: [academic-integrity]
ethics: [privacy, guardrails, trust]
institutions: [governance, educational-policy-ai, shadow-ai, institutional-ai-infrastructure]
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
> **Synthesis:** Brandt and Fraser (2026) argue that the security outcome of [[agentic-ai|agentic AI]] assistants in universities depends less on the model than on how staff and faculty use it. Their behavioral framework links four conditions — attitude, organizational culture, information security policy and tool design — to four outcomes: confidentiality, assessment integrity, personal-data protection and incident reporting. Three propositions link role-specific training, least-privilege defaults and a blame-free reporting route to safer use, offered as testable expectations. A constructed awareness–behavior gap chart spans five domains, and a table applies the framework to four use cases.

*This page summarizes a conceptual paper. It reports no new data: the authors build a behavioral framework from cited literature and constructed illustrative examples, with no sample, instrument, or survey of a named institution.*

## Key Findings
1. **Security is a behavioral outcome.** An assistant that reads records or sends messages fails through everyday staff use, so habits matter as much as model safeguards.
2. **Four conditions feed four outcomes.** Attitude, culture, policy and tool design shape confidentiality, assessment integrity, personal-data protection and incident reporting.
3. **Policy alone is weak.** A rule that culture does not support is worked around or read as a restriction on teaching.
4. **Design choices act as behavior controls.** A broad default scope removes a decision from a tired user, and a hidden reporting button goes unused.
5. **Three propositions await testing.** Role-specific training, least-privilege defaults and a blame-free reporting route are each stated as an expectation convertible into an indicator.
6. **Gaps cluster in the newest tasks.** In the constructed chart, awareness is high everywhere, but the widest gaps sit at AI assistant use and incident reporting.

## Attitudes, culture, policy and the propositions
The behavioral literature explains why awareness is not action. Cited studies show that attitude is a meaningful behavioral variable and that perceived organizational culture shapes what people do at work. Another study reports that policy is a weak predictor of behavior when culture does not support it. The decisive question is not whether staff have heard of prompt injection, but whether a lecturer who receives a strange message has a clear, low-cost route to report it.

Cited research on virtual care adds that a change of channel alters the behavior of patients and providers, because the interaction loses cues that once signaled something was wrong. The framework therefore treats tool design as a behavioral variable: a broad default invites a mistake a narrow scope would prevent, and [[governance|governance]] must supply the check. Each proposition is an expectation, so a team can name the link it doubts.

## Design levers and the four use cases
The paper names five levers: procurement, defaults, role-specific training, assessment design and the reporting route. Procurement should review any assistant that reads institutional records, covering the data it reaches, the actions it takes and vendor terms; a central approved-tool list reduces [[shadow-ai|shadow AI]]. Defaults should start at the narrowest scope that still does the task: a versioned handbook, no shared research drive, no external mail without confirmation. Training should be role-specific: a lecturer, an examinations officer and a researcher each face different leaks. Assessment design is also a security lever: if an assistant answer can pass a course, the security problem is a teaching problem. The reporting route should be one form, a visible link and a reply within a working day.

Oversight places a checkpoint at each transition where data, money or a decision changes hands, capturing who acted, which policy or model version applied, and the evidence. The constructed chart puts awareness high in every domain, behavior close to awareness for passwords and multi-factor authentication, and the widest gaps at AI assistants and incident reporting. The table applies this to assignment feedback (draft, then lecturer edits and signs), a research assistant (scoped repository, source citation, access log), a student Q&A chatbot (versioned handbook, [[guardrails|guardrail]], escalation, chat log) and an administrative workflow (template, recipient check, reversible booking, approval).

## What the wider evidence adds
The paper draws on recruitment research, higher-education governance, behavioral security, health care, service operations and supply chains. It does not pool results, because the studies do not measure the same outcome. Recruitment signaling studies show that an AI-mediated message means different things to different readers, so any signal an agent produces needs an owner, a version and an audit trail. Health care studies show that a fluent chatbot answer can hide an error a clinician would catch. Technical surveys show that security follows from where knowledge, computation, coordination and autonomy sit: a retrieval index needs access control and provenance, while a fine-tuned model needs training-data governance.

A further lesson concerns optimization: an agent that speeds up a payment, a screening or a shipment can also amplify a poisoned record. The common test is four questions: who authorized the action, which data, tool and policy did the agent use, what record proves the sequence of events, and who is accountable when harm occurs.

## What this means for practice
- **Administrators.** Approve assistants, set defaults and review incidents through one standing group, and publish an approved-tool list and data rules.
- **Faculty developers.** Replace generic awareness modules with role-specific training on how records leak through a prompt.
- **Instructors.** Design assessment so an assistant answer cannot pass the course, and treat output as a draft a person edits, signs and stays accountable for.
- **Policymakers.** Require shared templates and anonymized incident reporting across institutions, so one university's mistake becomes a lesson for all.

## Limitations
- Conceptual analysis; no effect size, field trial or product evaluation.
- Chart values are constructed to explain design logic, not measurements of any institution.
- The propositions are untested; the authors call the framework a design aid, not proof of effectiveness.
- Local law and organizational capacity will change which controls are feasible.
- The paper addresses staff and faculty use only and does not cover student use of assistants for coursework, which raises different questions of [[academic-integrity|assessment integrity]] and consent.

## Citation

Brandt, L., & Fraser, A. M. (2026). [*Behavioural Cybersecurity in Higher Education: Attitudes, Culture and the Secure Use of Agentic AI Assistants*](https://www.researchgate.net/publication/419727734_Behavioural_Cybersecurity_in_Higher_Education_Attitudes_Culture_and_the_Secure_Use_of_Agentic_AI_Assistants). *ResearchGate*.
