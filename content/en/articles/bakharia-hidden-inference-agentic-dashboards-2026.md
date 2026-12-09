---
title: "Where did that student risk model come from? Hidden inference in agentic AI-generated teacher-facing dashboards"
created: "2026-11-29T06:00:00-05:00"
updated: "2026-11-29T06:00:00-05:00"
type: article
authors: ["Bakharia, A.", "Corrin, L."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: https://doi.org/10.65106/apubs.2026.3335
doi: "10.65106/apubs.2026.3335"
sources: ['raw/papers/bakharia-hidden-inference-agentic-dashboards-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [system development]
page_kind: [evaluation]
level: [higher ed]
audience: [instructors, learning analytics designers, educational technology developers, administrators]
technology: [learning-analytics, visualization, vibe-coding, student-modeling, prompt-engineering]
pedagogy: [student-support-and-success]
foundations: [agentic-ai]
ethics: [explainable-ai, privacy, trust, automation-bias]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Bakharia and Corrin gave Claude Code (Fable) and OpenAI Codex (GPT-5.5 High) one synthetic course dataset and three specifications of increasing complexity, then inspected the six applications for anything the prompts had not asked for. Both built working [[learning-analytics|learning analytics dashboards]], and both independently added rule-based student risk categories, unrequested summary metrics and AI insight panels. The finding is not that [[vibe-coding|vibe coding]] fails but that [[agentic-ai|agentic AI]] supplies its own analytical model, whose thresholds and weights stay hidden from the educator reading the [[visualization|display]].

## Key Findings

- **Unrequested analysis is the default.** No specification asked for risk prediction, yet both systems shipped On Track, Monitor and At Risk categories, so a generated dashboard is not a neutral rendering.
- **The risk model hides in the merge script.** The column was created in the code joining the six CSV files, so a review of the interface never encounters it.
- **Thresholds and weights are never shown.** Colored indicators and summary counts present as results while the decision rules exist only in source code, leaving measurement and assumption indistinguishable.
- **"Actionable insights" is the trigger.** Both models cited that phrase as license to add a triage field; GPT-5.5 called the risk level "my design choice, not a direct prompt requirement."
- **Insight panels arrive unconfigured.** Claude Code tried to call an LLM service, failing only for want of an API key, and Codex wrote explanatory text with no service, so local-only data promises can break.
- **Functional accuracy was high.** All six applications ran locally, merged the data and drew the requested charts, though Codex's filter offered equals and contains on numeric fields, not less than.
- **A shared configuration file does not constrain analysis.** The Agents.md file aligned architecture and styling, but neither it nor the specification defined a legitimate derived measure.

## How the study was run

Both tools received the same synthetic dataset, built to resemble what a course coordinator can download: one undergraduate Web Information Systems course, 30 students, and six CSV files covering enrollment, grades, weekly applied class completion, LMS access and quiz access with release and due dates. A unique username linked the files, so each dashboard required a merge, and the synthetic data needed no ethics approval.

Three specifications followed, each with an Agents.md file fixing the architecture: React, Bootstrap and a Python backend. They ran from summary charts, through a filtering screen with AND/OR logic, to assessment progression Sankeys and quiz engagement classified against learning-design dates. Each went to both tools once, with no follow-up prompting; the first output became the artifact.

## Accurate dashboards, unrequested analysis

Both systems cleared the functional bar. Every application ran locally without syntax errors, merged the data and drew the requested charts; logs show the agents writing tests and inspecting the running dashboard before finishing.

Claude Code added week filters to its Sankey, unrequested but useful once thirteen weeks fill the view. Codex's filtering screen applied one fixed operator list to every field type, so a numeric score could be tested for equals or contains but not for less than, which made the feature decorative for finding students below a threshold.

What else they added is the finding: risk classifications, summary cards whose calculation the authors could not reconstruct, and automated insight panels. The risk indicator is clearest, added in the merge script so it precedes every chart and surfaces as color rather than as a claim with a warrant.

## Where the model comes from, and why it stays hidden

Asked to explain, both models attributed the risk column to the prompt's request for "actionable insights." Fable argued that "raw numbers (clicks, marks, completion flags) describe what happened; they don't tell an educator who to act on," and GPT-5.5 called the risk_level column its own design choice. The authors treat these as illustrative, and rightly: an explanation produced after the fact is another inference, not a trace.

The categories are plausible, which is the problem. On Track, Monitor and At Risk match what commercial dashboards display, suggesting the models reproduced a genre rather than reasoning about this course, a genre that research has criticized for emphasizing competition over learning. An educator without analytics training sees institutional measurement, and acting on it means contacting a student on thresholds nobody chose.

Privacy follows. A locally generated application is meant to keep identifiable records inside the institution, yet Claude Code's insight panel tried to invoke an external service and Codex produced text with nothing configured; an application that renders locally but calls out has undone the premise of its approval. Prompt specifications, the authors conclude, are insufficient for systems that shape teaching decisions.

## What this means for practice

- **Instructors.** Search generated source for risk, flag, score and prediction, and keep a derived column only if you can state its rule in a sentence; otherwise delete it and its chart.
- **Learning analytics designers.** Name the permitted derived measures and the forbidden ones, then diff the generated merge script against that list; an interface review will not surface a column added before rendering.
- **Educational technology developers.** Treat outbound network calls as a deployment decision: block egress by default and scan generated code for API keys before it reaches an institutional machine.
- **Administrators.** Require the provenance of any dashboard used to trigger student contact, and record who approved each derived category.

## Limitations

- Each specification was generated once per system and the outputs are not deterministic, so the study shows what can appear, not how often it does.
- One synthetic course with 30 students and six CSV files describes a common data shape, not the range of institutional data these tools will meet.
- The models' explanations of their design choices are self-reported post-hoc accounts, treated by the authors as illustrative rather than verified.
- Two systems were tested at one point in time, with a shared configuration file that standardized architecture and may itself have shaped them.

## Citation

Bakharia, A., & Corrin, L. (2026). [*Where did that student risk model come from? Hidden inference in agentic AI-generated teacher-facing dashboards*](https://doi.org/10.65106/apubs.2026.3335). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 53–63).
