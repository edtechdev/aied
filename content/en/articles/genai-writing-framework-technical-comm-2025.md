---
title: "How to Write With GenAI: A Framework for Using Generative AI to Automate Writing Tasks in Technical Communication"
source_url: "https://doi.org/10.1177/00472816251332208"
created: "2026-12-11T14:35:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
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

---

> **Synthesis:** Getto, Kelley, and Vance (2026) propose a task-based framework for folding generative AI into technical communication work, built on a human-in-the-loop model in which the writer remains the final authority over every output. Four decision points organize it: defining which writing tasks suit automation, choosing prompting strategies, controlling quality, and deciding when to scale. Its central claim is that suitability follows the task rather than the tool — rote, rule-governed work with explicit standards is a good candidate; work requiring current domain expertise or a convincing stand-in for a human expert is not. The article is a framework illustrated with the authors' own examples, not an evaluation.

## Key Findings

1. **The unit of analysis is the task, not the tool.** Writing is broken into discrete tasks that can be listed and sorted, and each is judged separately for whether a model can carry it.
2. **Suitability is settled before any prompt is written.** Four diagnostic questions — is the task measurable and achievable, does it need cutting-edge domain knowledge, must the model play a human role with high fidelity, and can the writer supply specific standards — decide which tasks enter the workflow.
3. **Rule-governed work is the reliable ground.** Grammar and style checking, formatting, templates, metadata, terminology consistency, and boilerplate are named as strong candidates because the standard can be stated in advance and the output checked against it.
4. **Four heuristics replace a fixed pipeline.** Defining tasks, prompting strategies, quality control, and scaling are recurring decision points rather than sequential stages; prompting may begin while tasks are still being sorted.
5. **Quality control means verification outside the model.** The framework calls for cross-checking against reputable sources, style and regulatory guides, and targeted expert review; re-reading the model's own output is insufficient.
6. **Scale is earned by oversight.** The authors argue that heavier reliance on automation is justified where the writer maintains control and oversight of goals, criteria, and validation.

## The framework

The framework rests on the human-in-the-loop model of automation, which treats generative AI as an augmentation of a skilled writer, not a collaborator with independent standing. The authors reject collaboration as a description because it implies autonomy the model lacks: a model generates statistically, within the constraints of the prompt, and a person decides whether to accept the result. Responsibility stays with the writer, who manages the process rather than performing every step.

Operationally, a writer inventories a project's tasks before automating any of them. Using help documentation as a running example, the authors list the constituent work — gathering requirements, auditing existing content for currency, consolidating legacy material, drafting, revising, editing — and judge each item against the four questions. Assembling a short guide from existing documentation passes. Verifying new technical details with a subject matter expert does not: the model is no reliable stand-in for someone holding current, field-specific knowledge.

Four heuristics organize the rest. Defining tasks sets the boundary of what may be delegated. Prompting strategies supply guidance, from a direct ask to few-shot examples and prompt chaining. Quality control validates outputs against sources external to the model. Scaling extends the pattern across large document sets. The framework is tool-agnostic: heuristics, not prescriptions.

## The boundary is a specification problem, not a capability ranking

The framework comes down to one judgment: how much interpretation a task admits. The tasks the authors say models handle poorly are internally consistent — domain-specific jargon, regulatory compliance, usability testing reports, API documentation for obscure systems, localization nuance, emerging technical developments. Each requires knowledge the model cannot keep current, or judgment about conventions that live in a specific field. The tasks it handles well are equally consistent: metadata, formatting, templates, changelogs, boilerplate.

Read closely, though, the line is drawn by the writer's specification work rather than fixed by the model. All four diagnostic questions ask whether the writer can state the standard in advance. A style-guide comparison is automatable because the guide exists as an artifact. Regulatory writing is not, in the authors' account, "without providing the model with specific templates or references" — so the same task can sit on either side of the boundary depending on how it is prepared. That is a more uncomfortable claim than a capability ranking. It puts the burden on the writer's ability to articulate criteria, and it implies the boundary moves when a writer learns to specify, not only when a model improves. It also explains why the framework is not linear: specifying a task well is itself a prompting act, and evaluating an output often shows the task was defined too broadly.

Two consequences follow. Prompting is one heuristic among four: the framework treats [[prompt-engineering]] as necessary but not sufficient, which separates it from guidance that reduces AI-assisted writing to prompt craft. And quality control is verification against sources external to the model rather than a reread, because these systems produce language that imitates human speech rather than language that tracks truth. Knowing which outputs fall on which side of that line is what the paper treats as [[ai-literacy]], and the framework assigns it to the human at every step.

## Connection to the broader knowledge base

The framework sits at the practitioner end of [[technical-and-professional-writing]] scholarship, and its contribution is its level of resolution. Much of the adjacent literature debates whether AI helps or harms writing in general; here the question is malformed until a task is named and its criteria written down. That makes it a counterweight to adoption studies reporting attitudes toward a tool rather than judgments about work. Its four heuristics are also more specific than the literacy frameworks it distinguishes itself from, since each carries a failure mode and a recovery move. For [[writing-education]], the teaching tables are the concrete payoff — syllabi, rubrics, handouts, and assessment materials named as rote work that can be templated — alongside a warning that scholarly venues differ sharply on what AI assistance they permit.

## What this means for practice

- **Technical writers.** Inventory a project's tasks before opening a model, and write the acceptance criterion for each; a task with no stated standard is not ready to delegate.
- **Content strategists.** Target the repetitive layer first — metadata, terminology consistency, template migration, changelogs — where a mismatch is visible and cheap to correct.
- **Editors.** Verify against a source outside the model, using style guides, regulatory documents, and targeted expert review rather than a second read of the same draft.
- **Instructors.** Assign the task inventory as the deliverable, so students practice the judgment the framework depends on instead of the prompt wording alone.
- **Documentation managers.** Treat scale as a reward for oversight: widen automation only where the review step is already reliable and staffed.

## Limitations

- The paper reports no study: no sample, no comparison condition, no measured outcome for accuracy, speed, or quality. The worked examples are the authors' own [[generative-ai|ChatGPT]] sessions from December 2024, and the note names the model as "03-mini," so they illustrate the method rather than test it. The tables of suitable and unsuitable tasks rest on the authors' combined experience and one stated rule — automate what is rote and structured — with no independent check: expert judgment in tabular form.
- Scope is narrower than the title suggests. The analysis is built on technical writing task lists from O*NET and the Bureau of Labor Statistics and sets aside technical editing, content strategy, instructional design, and user experience, so the subfields named in the introduction are not covered by the framework's evidence. The authors also concede that the boundary is unstable: tasks now needing specialist knowledge may soon be automatable, and nothing in the framework predicts which.
- One defect is visible: a tokenization discussion cites "Figure 11" in an article with six figures, so the reference is broken, and the figures themselves survive only as captions in the extracted text.
- The paper does not evidence that writers using the framework produce more accurate or efficient work, that any named task is reliably automatable, or that the four questions predict model performance. Those remain open questions the framework proposes rather than answers.

## Citation

Getto, G., Kelley, S., & Vance, B. (2026). [*How to Write With GenAI: A Framework for Using Generative AI to Automate Writing Tasks in Technical Communication*](https://doi.org/10.1177/00472816251332208). Journal of Technical Writing and Communication, 56(2), 111–144.
