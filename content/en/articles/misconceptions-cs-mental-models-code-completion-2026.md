---
title: "Misconceptions in CS Students’ Mental Models of AI Code Completion Tools"
created: "2026-12-07T09:10:00-05:00"
updated: "2026-12-07T09:10:00-05:00"
type: article
authors: ["Nabid, R. A.", "Hospet, M. R.", "MacNeil, S."]
published: "2026-12-04"
venue: "arXiv preprint (SIGCSE TS 2027)"
source_url: "https://arxiv.org/abs/2612.07827"
foundations: [ai-literacy, misconceptions, critical-thinking]
pedagogy: [student-ai-interaction]
technology: [llm, generative-ai]
discipline: [cs education]
methods: [qualitative-research]
research_method: [survey]
level: [higher ed]
audience: [instructors, researchers, software developers]
page_kind: [evaluation]
sources: ['raw/papers/misconceptions-cs-mental-models-code-completion-2026.md']
confidence: high
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
---

> **Synthesis:** Students use AI code completion long before anyone explains how it works, and their explanations of failure are often wrong in ways that change what they do next. Surveying 145 computing students across an introductory Python course and an upper-level software design course, this study found that 56.6% held at least one [[misconceptions|misconception]] about why a completion tool produces bad suggestions. The most common errors were attributing failure to the AI's general capability or to problem difficulty (15 students each), followed by the belief that the prompt was wrong (12) or their own code misled the tool (11). Provenance beliefs were the second-largest cluster: 29 students thought the tool retrieves other users' stored code, and 18 thought it looks things up online. Only 5.5% misunderstood the tool's scope of access. For [[cs-education|computing education]], the findings argue that [[ai-literacy|AI literacy]] for [[student-ai-interaction|student-AI interaction]] has to include a working model of how suggestions are generated, not just rules for when to accept them.

## Key Findings

1. **Misconceptions are the norm, not the exception.** Over half of the 145 students (56.6%) held at least one misconception about why the tool generates incorrect or irrelevant code, and 40.0% held a misconception about where its knowledge comes from.
2. **Failure attribution was the weakest area.** Students blamed AI capability (n = 15) or problem complexity (n = 15), then their own prompt (n = 12), their own code (n = 11), bad training data (n = 9) or an inadequate knowledge base (n = 8).
3. **Provenance beliefs were dominated by one idea.** Twenty-nine students believed the tool retrieves other users' stored code; 18 believed it searches the internet; 12 thought it reuses the current user's earlier code; 7 named GitHub repositories.
4. **Mechanism explanations were vague rather than absent.** Sixteen students offered a mechanism belief, most commonly pattern recognition (n = 9) or internet browsing (n = 6), usually without any account of how the process works.
5. **Scope of access was the best-understood aspect.** Only 5.5% held a misconception; the common error (n = 6) was assuming the tool sees only an explicit prompt, as a chat assistant does.
6. **Experience did not imply understanding.** Of the sample, 35.2% had never used a completion tool, 46.2% used one occasionally, and only 18.6% used one regularly — yet misconceptions appeared across both courses, including the upper-level design course.
7. **The coding was reasonably reliable.** Two researchers open-coded the responses and applied a codebook with weighted Cohen's κ = 0.65, treating correct, partially correct and incorrect as ordinal categories.

## What students believe about the tool

The mental-model aspects differ in how much instruction seems to reach them. Scope of access is nearly correct in most responses, probably because the interaction itself makes the context visible: students see which file or line the suggestion follows. Provenance is where folk theories flourish, because nothing in the interface shows the training corpus. "It stores other users' code" is a reasonable guess from the outside and is wrong in a way that matters — it implies the tool accumulates and remembers individual submissions.

Failure attribution carries the most instructional consequence. A student who believes a bad suggestion means the model is simply not smart enough learns to retry. A student who believes it means the problem is too hard learns to lower the task. A student who believes the prompt was wrong learns to write longer prompts. Only the last of these is sometimes right, and none of them leads to checking the suggestion against the surrounding code.

## Why accurate models matter

[[misconceptions|Misconceptions]] are not neutral trivia. They shape [[help-seeking|help-seeking]], persistence and [[cognitive-offloading|offloading]] decisions: if the tool is believed to be retrieving peer code, accepting a suggestion feels like consulting a colleague; if it is believed to be pattern-matching from training data, the same suggestion invites verification. Prior work by the same group found that most students accept completions passively, and this study supplies a plausible cognitive reason — students do not have a model that would tell them what to check.

The finding also bears on how [[critical-thinking|critical thinking]] is taught in programming courses. Instructors often teach evaluation as a habit ("always read the suggestion"), but a habit without a mechanism is fragile. Teaching the mechanism — next-token prediction over a training corpus, conditioned on the visible context — gives students a reason to expect confident errors and a basis for predicting where they will occur.

## What this means for practice

- **Instructors.** Open a programming course with a short explanation of how completion tools generate suggestions, then have students predict where a suggestion will fail before running it. Prediction turns an invisible mechanism into a testable model.
- **Curriculum designers.** Add failure attribution to debugging instruction. When a suggestion is wrong, ask students to classify the cause — context, model, or task — and check the classification against the evidence.
- **Tool developers.** Surface provenance and context in the interface. Showing which files and lines conditioned a suggestion would correct the "other users' stored code" belief more efficiently than documentation.

## Limitations

- The study covers two courses at one R1 [[higher-ed|university]] (119 introductory Python students, 26 software design students), so the distribution of misconceptions elsewhere is unknown.
- Responses came from four open-ended questions after a single LeetCode task, and the authors note that self-explanation reflects what students expressed rather than their complete understanding.
- The paper is a two-page SIGCSE poster abstract; the codebook and full item wording are referenced externally rather than reproduced.
- Weighted κ = 0.65 indicates substantial but imperfect agreement, and the ordinal coding may compress disagreement about severity.
- The study measures beliefs only. It does not test whether correcting a misconception changes tool use or learning outcomes.

## Citation

Nabid, R. A., Hospet, M. R., & MacNeil, S. (2026). [*Misconceptions in CS Students’ Mental Models of AI Code Completion Tools*](https://arxiv.org/abs/2612.07827). arXiv:2612.07827; SIGCSE TS 2027.
