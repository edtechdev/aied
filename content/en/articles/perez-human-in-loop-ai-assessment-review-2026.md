---
title: "Human-in-the-Loop AI for Large-Scale Institutional Assessment Review: An Assessment Practice Case Study"
created: "2026-12-07T03:33:51-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Perez, K.", "Doherty-Restrepo, J.", "Sanabria, E."]
published: "2026"
venue: "Research & Practice in Assessment, 21(3)"
foundations: [human-ai-collaboration]
technology: [generative-ai, llm, prompt-engineering, human-in-the-loop-ai]
assessment: [assessment, automated-assessment, rubrics, feedback]
institutions: [governance, institutional-ai-infrastructure]
methods: [qualitative-research]
research_method: [case study]
level: [higher ed]
audience: [assessment professionals, administrators, learning analytics designers]
page_kind: [implementation]
sources: ['raw/papers/perez-human-in-loop-ai-assessment-review-2026.md']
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

> **Synthesis:** Perez et al. (2026) describe a custom [[llm|GPT]] that supported first-tier review of [[assessment|assessment]] reports at Florida International [[higher-ed|University]] across a recent reporting cycle. The workflow formalized four MAP [[rubrics|rubrics]], configured the model to locate evidence and draft rubric-aligned [[feedback|feedback]], and required reviewers to verify every evidence selection, score and comment before release. Every AI-generated evidence selection, score and feedback item passed a human reviewer, and second-tier review was unchanged. First-tier review was completed by two reviewers in two months, against a prior October-to-February cycle, and reviewers estimated per-report review time fell sharply, to about 15 minutes. Calibration surfaced four recurring failure modes and required six prompt revisions. The authors are explicit that this is a **descriptive feasibility case**, not a validation study: there are no agreement statistics, no controlled timing and no comparison group. The value is the workflow design — rubric first, human verification of quoted evidence, and a narrow first-tier scope.

## Key Findings

1. **The workflow covered the full cycle.** Every report submitted in the cycle went through the human-in-the-loop custom GPT workflow, and two first-tier reviewers finished by November rather than February.
2. **The time saving is an estimate, not a measurement.** Three reviewers estimated roughly half an hour to an hour per report for human-only review versus about fifteen minutes with AI support; no timing protocol was used.
3. **Calibration produced documented failure modes.** The team calibrated on 40 reports, ten from each report type, and completed six prompt revisions, rerunning the same reports after each. Four recurring failures emerged: criterion conflation (using Results evidence to support Analysis), evidence over-extraction, boundary-level score instability, and feedback that was accurate but too blunt for [[teacher-role|faculty]] audiences.
4. **The work was redistributed, not removed.** Reviewers spent less time locating evidence, applying rubric indicators one by one and drafting feedback, and more time verifying GPT-selected evidence, judging whether scores were defensible, refining tone and flagging escalations. Every AI-generated evidence selection, score and feedback item was human-reviewed; second-tier review was unchanged.
5. **Rubric formalization constrained the model.** The four MAP rubrics use a three-point scale (Developing, Satisfactory, Exemplary) across seven areas: outcomes, methods, criteria for success, results, analysis, use of results, and follow-up and evidence. Translating each indicator into observable evidence expectations came before prompting, and the authors state plainly that "prompt engineering cannot compensate for unclear scoring logic."
6. **[[governance|Governance]] was thin but explicit.** Reports had to exclude personally identifiable information and contain only aggregate student data; staff screened submissions and removed faculty names; the custom GPT was restricted to the Institutional Effectiveness team under existing policy; chat histories were cleared periodically. The workflow was not separately reviewed by Information Security, Data Governance or Legal, and monitoring is biannual rather than continuous.

## A capacity multiplier inside human review

The case is best read as an argument about task composition. [[human-in-the-loop-ai|Human-in-the-loop AI]] is often framed as a safety cost — a slower process justified by oversight. Here the observed cycle shortened while every output remained human-approved, because the model absorbed the search-and-draft work and reviewers concentrated on verification and judgment. That is a different labor profile, and it depends on the model returning quoted evidence with a page reference rather than a fluent verdict.

The design also shows why [[rubrics|rubrics]] are the specification layer for AI review. The model was not asked to invent standards; it was asked to map report text onto indicators that had already been made observable. The four failure modes are exactly what happens when that mapping is underspecified or when the model over-reads relevant-sounding text. [[prompt-engineering|Prompt engineering]] mattered, but as calibration against the rubric rather than as wording craft.

The governance story is deliberately unheroic. De-identification, an existing [[educational-policy-ai|AI policy]], a restricted tool and biannual review were enough to run a first-tier workflow; they would not be enough for high-stakes scoring or compliance determinations. The authors present this as a feasible baseline, not a model governance program, and they note that model changes can force recalibration. That distinction matters for [[institutional-ai-infrastructure|institutional AI infrastructure]]: a working pilot is not the same as a validated system.

## What this means for practice

- **Assessment professionals.** Start with the rubric, not the platform. Formalize each indicator into observable evidence expectations before configuring a model; unclear scoring logic will produce confident but unreliable review.
- **Administrators.** Define the AI's role narrowly — organize evidence, apply rubric structure and draft feedback — while keeping final decisions, author communication and compliance determinations human. Fund reviewer time for verification, not just licenses.
- **Assessment designers.** Pilot on a stratified historical sample and document prompt versions, calibration decisions and reviewer corrections. Rerun the same reports after each revision so the effect of a prompt change is visible.
- **Institutional researchers.** Keep only de-identified aggregate data in the workflow, clear chat histories, and route ambiguous evidence or hard rubric distinctions to escalation. Where sensitive data may appear, use an approved enterprise or locally hosted environment with access, retention and governance controls.
- **Learning analytics designers.** Build the review table around claim–evidence–judgment: every preliminary score should carry a quoted excerpt, page reference and stated gap, so overriding it is cheap and [[automation-bias|automation bias]] is harder.

## Limitations

- This is a single-institution case tied to FIU's assessment culture, rubrics and reporting structure; cross-institutional applicability is untested.
- There are no human–AI agreement statistics, psychometric [[assessment-validity|validation]] or systematic correction/override frequencies, so the study cannot establish scoring reliability or validated automated performance.
- The 30–60-minute and 15-minute figures are reviewer estimates, not controlled time-on-task measurements; only the shortened review period was directly observed.
- Report-author perceptions of feedback clarity, usability and actionability were not systematically collected.
- The workflow depends on a commercial [[edtech-platform|platform]], and model or configuration changes may alter evidence selection, scoring or feedback and require recalibration.

## Citation

Perez, K., Doherty-Restrepo, J., & Sanabria, E. (2026). *[Human-in-the-Loop AI for Large-Scale Institutional Assessment Review: An Assessment Practice Case Study](https://www.rpajournal.com/rpa-archives/)*. Research & Practice in Assessment, 21(3).
