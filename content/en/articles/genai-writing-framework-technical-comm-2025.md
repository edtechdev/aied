---
title: "How to Write With GenAI: A Framework for Using Generative AI to Automate Writing Tasks in Technical Communication"
source_url: "https://doi.org/10.1177/00472816251332208"
created: "2026-12-11T14:35:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/genai-writing-framework-technical-comm-2025.md']
confidence: low
contributors: [editor]
evidence_context: educational
discipline: [writing education]
level: [higher ed, adult learning]
research_method: [theoretical analysis]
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

> **Synthesis:** Getto et al. (2026) propose a task-based framework for using [[generative-ai|generative AI]] in [[technical-and-professional-writing|technical communication]] writing, built on a [[human-in-the-loop-ai|human-in-the-loop]] model in which the writer stays the final authority over every output. The writer lists the tasks in a project, tests each against four questions — is it measurable and achievable, does it need current specialist knowledge, must the [[llm|model]] convincingly play a human expert, can the writer state the standard in advance — and automates only what passes. Rule-governed work such as grammar and style, formatting, templates, metadata and boilerplate is the reliable ground; verifying new technical details or speaking as a subject-matter expert is not. Four heuristics — defining tasks, prompting, quality control and scaling — are decision points rather than stages. The authors write from technical communication scholarship and practice, and the examples come from their own writing sessions. It is a framework illustrated with the authors' own examples, not an evaluation.

## Key Findings

1. **The unit of analysis is the task, not the tool.** [[writing-education|Writing]] is broken into discrete tasks that can be listed and sorted, and each is judged separately for whether a model can carry it.
2. **Suitability is settled before any prompt is written.** Four diagnostic questions — measurable and achievable, current domain knowledge, high-fidelity human role, stateable standard — decide which tasks enter the workflow.
3. **Rule-governed work is the reliable ground.** Grammar and style checking, formatting, templates, metadata, terminology consistency and boilerplate are strong candidates because the standard can be stated in advance.
4. **The four heuristics are not a pipeline.** Defining tasks, prompting, quality control and scaling recur across a project; prompting may begin while tasks are still being sorted.
5. **Quality control means verification outside the model.** The framework calls for cross-checking against reputable sources, style and regulatory guides and targeted expert review; rereading the model's output is not enough.
6. **Scale is earned by oversight.** Wider automation is justified only where the writer keeps control of goals, criteria and validation; the authors treat scale as a late step, not the first one.

## The framework

The framework rests on the human-in-the-loop model of automation, which treats generative AI as an augmentation of a skilled writer rather than a collaborator with independent standing. The authors reject collaboration as a description because it implies autonomy the model lacks: it generates statistically within the constraints of the prompt, and a person decides whether to accept the result. Responsibility stays with the writer.

A writer inventories a project's tasks before automating any of them. Using help documentation as an example, they list the constituent work — gathering requirements, auditing existing content for currency, consolidating legacy material, drafting, revising, editing — and judge each item against four questions. Assembling a short guide from existing documentation passes; verifying new technical details with a subject-matter expert does not. Four heuristics then organize the work: defining tasks sets the boundary of what may be delegated; prompting strategies supply guidance; quality control validates outputs against sources outside the model; scaling extends a pattern across large document sets. The framework is tool-agnostic.

## Where the line falls, and why it moves

The line comes down to how much interpretation a task admits. Tasks the authors say models handle poorly are consistent: domain-specific jargon, regulatory compliance, [[usability-research|usability testing]] reports, API documentation for obscure systems, localization nuance, emerging technical developments. The ones it handles well are equally consistent: metadata, formatting, templates, changelogs, boilerplate, style-guide checks.

Read closely, though, the boundary is drawn by the writer's specification work rather than fixed by the model. All four questions ask whether the writer can state the standard in advance. A style-guide comparison is automatable because the guide exists as an artifact; regulatory writing is not, in the authors' account, "without providing the model with specific templates or references" — so the same task can sit on either side depending on how it is prepared. The boundary therefore moves when a writer learns to specify, not only when a model improves, which also explains why the framework is not linear: specifying a task well is itself a prompting act, and evaluating output often shows the task was defined too broadly.

## What the framework does and does not show

Prompting is one heuristic among four: the framework treats [[prompt-engineering|prompt engineering]] as necessary but not sufficient, and it is not a license to treat prompt craft as the whole skill. Quality control is verification against sources external to the model rather than a reread, because these systems produce language that imitates human speech rather than language that tracks truth.

There is no study here: no sample, no comparison condition, no measured outcome for accuracy, speed or quality. The [[worked-examples|worked examples]] are the authors' own ChatGPT sessions from December 2024, and the tables of suitable and unsuitable tasks rest on their combined experience and one stated rule — automate what is rote and structured. The analysis draws on O*NET and Bureau of Labor Statistics task lists for technical writers and sets aside technical editing, content strategy, instructional design and user experience.

## What this means for practice

- **Technical writers.** Inventory a project's tasks before opening a model, and write the acceptance criterion for each; a task with no stated standard is not ready to delegate.
- **Instructional designers.** Assign the task inventory as the deliverable, so students practice the judgment the framework depends on instead of prompt wording alone.
- **Instructors.** Use the teaching tables as a starting list — syllabi, [[rubrics|rubrics]], handouts, activity sheets — but have students verify anything that depends on current subject knowledge outside the model.
- **Editors.** Verify against a source outside the model, using style guides, regulatory documents and targeted expert review rather than a second read of the same draft.
- **Documentation managers.** Treat scale as a reward for oversight: widen automation only where the review step is already reliable and staffed.

## Limitations

- No study: no sample, no comparison condition and no measured outcome for accuracy, speed or quality; the examples are the authors' own ChatGPT sessions and illustrate the method rather than test it.
- The tables of suitable and unsuitable tasks rest on the authors' experience and one rule, automate what is rote and structured, with no independent check.
- Scope is narrower than the title suggests: the analysis is built on technical writer task lists and sets aside technical editing, content strategy, instructional design and user experience.
- The authors concede the boundary is unstable; nothing in the framework predicts which currently specialist tasks will become automatable.
- One internal defect is visible: a discussion cites Figure 11 in an article with six figures, so the reference is broken.

## Citation

Getto, G., Kelley, S., & Vance, B. (2026). [*How to Write With GenAI: A Framework for Using Generative AI to Automate Writing Tasks in Technical Communication*](https://doi.org/10.1177/00472816251332208). Journal of Technical Writing and Communication, 56(2), 111–144.
