---
title: "Agentic Artificial Intelligence in Online Examination Proctoring: A Critical Review of Academic Integrity, Algorithmic Fairness and Human Oversight in Higher Education"
created: "2026-12-19T10:21:21-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Chibwinja, A.", "Mtonga, P."]
published: "2026-12"
venue: "JENER Journal of Empirical and Non-Empirical Research"
source_url: "https://doi.org/10.4898/jenerv2i12.a78"
doi: "10.4898/jenerv2i12.a78"
sources: ['raw/papers/chibwinja-agentic-ai-exam-proctoring-2026.md']
confidence: medium
evidence_context: educational
page_kind: [synthesis, framework]
research_method: [literature review]
discipline: []
level: [higher ed]
audience: [administrators, policymakers, assessment designers, researchers]
foundations: [ai-education, critical-ai-literacy, agency]
pedagogy: []
technology: [machine-learning, multimodal, sensor-and-gaze-analytics]
assessment: [assessment, remote-proctoring, academic-integrity, assessment-validity]
methods: [qualitative-research, research-methods-aied]
ethics: [privacy, bias-mitigation, legal-issues-and-risks, equity-in-ai-education, trust, guardrails]
institutions: [educational-policy-ai, governance, regulation]
contributors: [editor]
source_depth: full text
verified: [citation, links]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-19"
    agent: hermes-agent
---

> **Synthesis:** Chibwinja and Mtonga (2026) critically review research, technical evaluations, [[ethics|ethical]] analyses, and [[regulation|regulatory]] developments on AI-based online [[summative-assessment|examination]] proctoring, with particular attention to resource-constrained [[higher-ed|higher education]] in Zambia. The review finds that proctoring can strengthen examination integrity but that automated alerts are unreliable, can misread disability accommodations or connection failures as misconduct, and raise [[privacy]], cybersecurity, and data-protection concerns. It then explores whether [[agentic-ai|agentic AI]] could coordinate specialized monitoring agents, interpret events over time, and organize evidence for human review. The authors propose the Responsible Agentic Examination Invigilation Framework, a four-layer model combining specialized monitoring agents, an [[accessibility|accessibility]] and fairness agent, an orchestrating reasoning agent, and [[human-in-the-loop-ai|human oversight]] with institutional [[governance]]. The framework is conceptual and has not been implemented or empirically validated.

*This is a structured narrative review and conceptual framework with no new data; the proposed framework has not been implemented or validated.*

## Key Findings

1. **Proctoring may deter misconduct but does not prove it.** Lower examination scores after proctoring are consistent with fewer opportunities to cheat, but the review cautions that scores alone do not establish misconduct.
2. **Automated alerts are unreliable.** In one evaluation of 244 students across 14 courses, the automated violation rate of 35.61% fell to 25.95% after human review, suggesting that many alerts did not hold up.
3. **Context matters.** Brief movements, background sounds, connection loss, or behavior related to approved accommodations can be normal yet trigger a flag when a detector reads them in isolation.
4. **Privacy, security, and equity risks are substantial.** Continuous monitoring generates sensitive data, may disadvantage students with weaker devices or connectivity, and requires legal and institutional safeguards.
5. **Agentic AI offers coordination, not a proven fix.** Multi-agent monitoring, temporal reasoning, and student communication are described as potential capabilities that remain empirically untested in real examinations.
6. **The authors propose a four-layer framework.** RAEIF combines monitoring agents, an accessibility and fairness agent, an orchestrator that recommends but cannot penalize, and human invigilators with appeal and governance procedures.
7. **Implementation costs extend beyond software.** Institutions need infrastructure, technical support, staff training, data storage, and human review capacity.

## What existing proctoring systems can and cannot do

The review covers studies of webcam-based proctoring, face recognition, gaze estimation, speech detection, object detection, and screen monitoring. Evidence suggests that introducing monitoring can reduce opportunities for misconduct and lower scores on proctored tests relative to unproctored ones. The authors treat that pattern as a sign of strengthened integrity rather than proof that individual students cheated. Technical evaluations report false positives, disagreement with human proctors, and reduced reliability when systems interpret isolated events without context, raising [[assessment-validity|assessment validity]] concerns for high-stakes decisions. Studies of student experience also raise privacy and technical-barrier concerns.

## The case for and limits of agentic proctoring

Agentic systems can perceive, reason, plan, and act, potentially coordinating specialized agents for identity verification, behavior monitoring, device integrity, accessibility support, and communication. The authors describe how an orchestrator could combine evidence, apply examination rules, consider approved accommodations, and prepare an explanation for a human reviewer. They are explicit that these are proposed capabilities: agentic reasoning has not been shown to improve real examination decisions, and each agent would need defined responsibilities, access controls, and a human review path.

## The RAEIF framework and implementation constraints

RAEIF has four layers. Specialized monitoring agents collect and analyze information about identity, behavior, and device activity. An accessibility and fairness agent considers approved accommodations, connectivity interruptions, and differential flag rates across student groups. An orchestrating and reasoning agent combines outputs, estimates risk, prepares explanations, and refers events for human attention; it cannot impose penalties. Human invigilators and integrity committees make final decisions, supported by institutional policies, data minimization, retention limits, and appeal procedures. The [[educational-policy-ai|policy]] discussion references the European Union AI Act's human-oversight requirements and Zambia's Data Protection Act. Practical constraints include unreliable internet, low-specification devices, limited institutional capacity, and the full cost of maintaining monitoring and review staff.

## What this means for practice

- **Administrators.** Treat automated alerts as evidence for human review, not as findings of misconduct, and budget for review staff, infrastructure, and appeals.
- **Assessment designers.** Provide alternative verification and accessible formats where automated identity or behavior checks fail, and ensure connection loss does not count as a violation.
- **Policymakers.** Require data minimization, retention limits, bias auditing, and clear human-oversight rules before institutions adopt agentic proctoring.
- **Instructors.** Explain monitoring to students in advance and keep assessment designs that do not depend on continuous surveillance where feasible.

## Limitations

- The review is a structured narrative review, so it may miss relevant studies and involves researcher judgment.
- The evidence covers 2017 to 2025 and includes heterogeneous designs, preventing pooled effect estimates.
- The proposed RAEIF framework has not been implemented or empirically validated.
- The context is weighted toward higher education in Zambia, with limited generalizability to well-resourced settings.

## Citation

Chibwinja, A., & Mtonga, P. (2026). [*Agentic Artificial Intelligence in Online Examination Proctoring: A Critical Review of Academic Integrity, Algorithmic Fairness and Human Oversight in Higher Education*](https://doi.org/10.4898/jenerv2i12.a78). *JENER Journal of Empirical and Non-Empirical Research, 2*(12), 724–737.
