---
title: "Operationalizing AI as an Assessment Partner: A Practitioner Model for Supporting Review and Coaching Capacity in Administrative and Student Support Services Assessment"
created: "2026-12-07T03:33:51-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Wells, N."]
published: "2026"
venue: "Research & Practice in Assessment, 21(3)"
foundations: [human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [assessment, rubrics, feedback, ai-feedback-quality, evaluative-judgment]
institutions: [governance, institutional-ai-infrastructure]
ethics: [ai-use-disclosure, bias-mitigation]
methods: [qualitative-research]
research_method: [case study]
level: [higher ed]
audience: [assessment professionals, administrators]
page_kind: [framework]
sources: ['raw/papers/wells-ai-assessment-partner-administrative-services-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Wells (2026) describes a governed model for using [[generative-ai|generative AI]] inside a Plan-Do-Check-Act cycle at a multicampus doctoral [[higher-ed|university]] with more than 190 participating units, where administrative and student-support units often have more [[assessment|assessment]] plans to review than staff to coach them. The model separates a **[[agentic-ai|Review and Feedback Agent]]**, which maps a unit plan onto a criterion-based [[rubrics|rubric]] and drafts evidence-based comments, from an optional **Impact Coach Agent** that helps units before submission or after human-approved [[feedback|feedback]]. Five handoffs keep the agent out of the assessment management system and prohibit it from assigning an official score or communicating with a unit without human approval. The paper reports implementation observations, not measured outcomes: shorter active touch time and more consistent feedback are practitioner perceptions, and no reliability, bias or unit-experience study was conducted. The authors offer the model as a practitioner template that other institutions can adapt, not as a tested intervention.

## Key Findings

1. **The rubric is the control artifact.** The review rubric scores a fixed set of criteria from insufficient to exemplary, covering mission alignment, outcomes, strategies, indicators, targets and challenges, and no score becomes official until human approval.
2. **Efficiency is claimed only as practitioner perception.** Implementation records, review calendars and retrospective reviewer estimates suggested shorter active touch time and a shorter review window, but no percentage reduction or plan-level timing figure is printed. The authors explicitly state that the evidence does not support a precise percentage reduction or causal attribution.
3. **Feedback was structured, not proven reliable.** Reviewer calibration and audits used a four-part pattern: name the relevant criterion, point to the submitted evidence or gap, explain why it matters, and offer a feasible next action. No interrater reliability coefficient or repeatability analysis was calculated, so the pattern is a practitioner observation, not established reliability.
4. **Five recurring plan problems became visible.** Practitioners reported that structured draft comments made portfolio patterns easier to categorize: goals or outcomes describing work products rather than results; indicators documenting participation rather than impact; targets without a defensible basis; strategies with weak causal logic; and incomplete challenge or mitigation statements. Frequencies were not quantified.
5. **The workflow has five handoffs and a hard boundary.** The unit leader submits a plan; central staff load it into the Review and Feedback Agent; the agent maps text to criteria and returns draft rationales, comments and possible gaps; staff open source plan, rubric and draft together and edit, reject, approve or escalate; the unit receives only human-approved feedback. The agent cannot connect to the management system, assign an official score or contact the unit.
6. **Coaching and judging are separate roles by design.** The required Review and Feedback Agent and the optional Impact Coach Agent share approved guidance but have different instructions, permissions and outputs. The rationale is that one tool cannot both coach and judge: formal review needs a stable standard, auditable rationale and an accountable decision-maker, while coaching needs [[pedagogical-safety|psychological safety]] and room to explore.
7. **Seven safeguards define the governance, without outcome data.** The model limits scope to rubric-based review support for administrative and student-support artifacts; limits inputs to the submitted artifact and approved guidance; requires human approval before communication; prohibits personnel evaluation, inferred facts, hidden criteria and wholesale rewriting; uses examples and counterexamples for calibration; tracks recurring errors and potential bias; and [[ai-use-disclosure|discloses]] that AI supported but did not decide the review. [[bias-mitigation|Bias review]] examined harsher feedback for less-resourced units, overvaluing polished writing and importing academic-program assumptions, but no statistical disparate-impact analysis was performed.

## Assessment work as rubric-governed judgment

The model's main contribution is architectural. It treats [[assessment|assessment]] review as a chain of decisions, each with a named owner, and inserts the model only where it can organize evidence without owning the decision. That is a more concrete version of [[human-in-the-loop-ai|human-in-the-loop AI]] than a general "human reviews the output" rule: the reviewer must open the source plan, the rubric and the draft together, verify that each observation is supported, and weigh unit function and assessment maturity before approving.

It also reframes rubrics as [[governance|governance]] instruments. If recurring reviewer corrections to AI drafts are read as evidence that the rubric needs clarification, then rubric repair becomes part of implementation rather than a one-time design task. The close link between rubric quality and [[ai-feedback-quality|feedback quality]] is why the model can produce a four-part comment structure without claiming that structure equals reliability. Good [[feedback|feedback]] here means criterion, evidence, significance and next action — a definition that could be audited, even though this paper did not audit it at scale.

The role separation is the most transferable idea. A review agent and a coaching agent can share the same standard while differing in permissions and tone. That prevents the coaching relationship from being contaminated by judgment, and it prevents the review agent from becoming an unofficial advisor whose suggestions units treat as requirements. The cost is more configuration and more human coordination, which is why the paper's readiness checklist matters more than the model architecture alone.

## What this means for practice

- **Assessment professionals.** Diagnose the capacity problem before buying a tool: name the human work the intervention should protect, and confirm that assessment workload materially exceeds capacity for timely, developmental review.
- **Administrators.** Require a source-based human approval gate. Reviewers should open plan, rubric and draft together, verify each observation, and record an approve, edit, reject or escalate decision; human approval is the break in a potential automation loop.
- **Assessment designers.** Separate coaching from formal review into distinct roles with different permissions and outputs. One tool that both helps and scores undermines the psychological safety coaching needs.
- **Faculty developers.** Repair the rubric before automating it. Frequent reviewer corrections to AI drafts may indicate ambiguous criteria, not only a prompt problem, and rubric repair is [[evaluative-judgment|evaluative judgment]] work that should be documented.
- **Institutional researchers.** Start with a narrow pilot and a varied anchor set. Retain the anchor set, prompt and model version, expected decision, repeated outputs, error classification, reviewer disposition and recalibration date so the implementation record can later become a utility study.

## Limitations

- This is a single-institution implementation at one multicampus doctoral university with more than 190 units; transferability to community colleges, regional comprehensives and research systems is described as conjecture.
- Touch-time observations rest on retrospective reviewer estimates, implementation records and calendars rather than system-captured plan-level timestamps, so no precise reduction or causal attribution is claimed.
- Feedback quality was assessed [[qualitative-research|qualitatively]]; no interrater reliability, repeatability analysis or repeated-measures analysis was conducted, and stable agent performance was not independently established.
- Unit experience, Impact Coach use and subsequent plan quality were not independently measured, and no unit [[self-report-measures|surveys]] were fielded; sample counts and selection rules for the feedback audits are not reported.
- The model depends on rubric quality, reviewer expertise and tool stability; exact [[edtech-platform|platform]], model, retrieval and inference settings are withheld, and changes may require recalibration.
- Academic program assessment, classroom assessment and student-facing uses raise separate questions of authorship, [[assessment-validity|validity]], integrity and [[learning-design|learning design]] and should not inherit this architecture without domain-specific work.

## Citation

Wells, N. (2026). *[Operationalizing AI as an Assessment Partner: A Practitioner Model for Supporting Review and Coaching Capacity in Administrative and Student Support Services Assessment](https://www.rpajournal.com/rpa-archives/)*. Research & Practice in Assessment, 21(3).
