---
title: "Misconceptions in CS Students’ Mental Models of AI Code Completion Tools"
created: "2026-12-07T09:10:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Nabid et al. (2026) find that students use [[generative-ai|AI code completion]] long before anyone explains how it works, and that their explanations of failure are often wrong in ways that change what they do next. Surveying computing students in an introductory Python course and an upper-level software design course, the authors found that over half held at least one [[misconceptions|misconception]] about why a completion tool produces bad suggestions. The most common errors were attributing failure to the AI's general capability or to problem difficulty, followed by the belief that the prompt was wrong or that their own code had misled the tool. Provenance beliefs formed the second-largest cluster: many thought the tool retrieves other users' stored code, and others thought it looks things up online. Only a small share misunderstood the tool's scope of access. For [[cs-education|computing education]], the findings argue that [[ai-literacy|AI literacy]] for [[student-ai-interaction|student-AI interaction]] has to include a working model of how suggestions are generated, not just rules for when to accept them.

## Key Findings

1. **Misconceptions are the norm, not the exception.** More than half of the students held at least one misconception about why the tool generates bad code, and many about where its knowledge comes from.
2. **Failure attribution was the weakest area.** Students blamed the AI's capability or the problem's difficulty, then their own prompt or code, and rarely pointed to training data or a limited knowledge base.
3. **Provenance beliefs were dominated by one idea.** Many students believed the tool retrieves other users' stored code, others that it searches the internet, and some that it reuses the current user's earlier code or a public repository.
4. **Mechanism explanations were vague rather than absent.** Some students offered a mechanism belief, most commonly pattern recognition or internet browsing, usually without any account of how the process works.
5. **Scope of access was the best-understood aspect.** Only a small share held a misconception; the common error was assuming the tool sees only an explicit prompt, as a chat assistant does.
6. **Experience did not imply understanding.** Many students had never used a completion tool and few used one regularly, yet misconceptions appeared across both courses, including the upper-level design course.
7. **The [[qualitative-research|coding]] was reasonably reliable.** Two researchers open-coded the responses against a codebook and treated correct, partially correct and incorrect as ordinal categories, with substantial but imperfect agreement.

## What students believe about the tool

The mental-model aspects differ in how much instruction seems to reach them. Scope of access is nearly correct in most responses, probably because the interaction itself makes the context visible: students see which file or line the suggestion follows. Provenance is where folk theories flourish, because nothing in the interface shows the training corpus. "It stores other users' code" is a reasonable guess from the outside and is wrong in a way that matters — it implies the tool accumulates and remembers individual submissions.

Failure attribution carries the most instructional consequence. A student who believes a bad suggestion means the model is simply not smart enough learns to retry. A student who believes it means the problem is too hard learns to lower the task. A student who believes the prompt was wrong learns to write longer prompts. Only the last of these is sometimes right, and none of them leads to checking the suggestion against the surrounding code.

## Why accurate models matter

[[misconceptions|Misconceptions]] are not neutral trivia. They shape [[help-seeking|help-seeking]], persistence and [[cognitive-offloading|offloading]] decisions: if the tool is believed to be retrieving peer code, accepting a suggestion feels like consulting a colleague; if it is believed to be pattern-matching from training data, the same suggestion invites verification. Prior work by the same group found that most students accept completions passively, and this study supplies a plausible cognitive reason — students do not have a model that would tell them what to check.

The finding also bears on how [[critical-thinking|critical thinking]] is taught in programming courses. [[teacher-role|Instructors]] often teach evaluation as a habit ("always read the suggestion"), but a habit without a mechanism is fragile. Teaching the mechanism — [[llm|next-token prediction]] over a training corpus, conditioned on the visible context — gives students a reason to expect confident errors and a basis for predicting where they will occur.

## What this means for practice

- **Instructors.** Open a programming course with a short explanation of how completion tools generate suggestions, then have students predict where a suggestion will fail before running it. Prediction turns an invisible mechanism into a testable model.
- **Curriculum designers.** Add failure attribution to debugging instruction. When a suggestion is wrong, ask students to classify the cause — context, model, or task — and check the classification against the evidence.
- **Tool developers.** Surface provenance and context in the interface. Showing which files and lines conditioned a suggestion would correct the "other users' stored code" belief more efficiently than documentation.

## Limitations

- The study covers two courses at one R1 [[higher-ed|university]] (119 introductory Python students, 26 software design students), so the distribution of misconceptions elsewhere is unknown.
- Responses came from four open-ended questions after a single LeetCode task, and the authors note that [[self-explanation|self-explanation]] reflects what students expressed rather than their complete understanding.
- The paper is a two-page SIGCSE poster abstract; the codebook and full item wording are referenced externally rather than reproduced.
- Weighted κ = 0.65 indicates substantial but imperfect agreement, and the ordinal coding may compress disagreement about severity.
- The study measures beliefs only. It does not test whether correcting a misconception changes tool use or learning outcomes.

## Citation

Nabid, R. A., Hospet, M. R., & MacNeil, S. (2026). [*Misconceptions in CS Students’ Mental Models of AI Code Completion Tools*](https://arxiv.org/abs/2612.07827). arXiv:2612.07827; SIGCSE TS 2027.
