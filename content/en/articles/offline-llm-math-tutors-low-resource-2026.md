---
title: "Offline LLM Math Tutors for Low-Resource Students: Reasoning Reliability, Retrieval Grounding, and Quantization"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
sources: ['raw/papers/offline-llm-math-tutors-low-resource-2026.md']
confidence: medium
evidence_context: educational
research_method: [experiment]
discipline: [math education]
audience: [researchers, educational technology developers]
technology: [llm, rag, intelligent-tutoring]
pedagogy: [worked-examples, problem-solving]
assessment: [automated-assessment, assessment-validity]
methods: [benchmark, quantitative-research]
foundations: [limitations-in-aied-research]
connected_concepts: [digital-divide, rag, worked-examples, llm, benchmark, equity-in-ai-education]
connected_articles: [browser-sized-agents-slm-webllm-tutor-2026, beznosko-local-ai-rag-physics-oer-2026, adenuga-rag-pedagogical-ai-2026, access-not-enough-ai-tutoring-2026]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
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

> **Synthesis:** Cervera (2026) tested whether small [[llm|language models]], compressed to 4-bit precision and run without an internet connection, can serve as [[math-education|math tutors]] for students whose schools have [[digital-divide|neither reliable internet nor modern hardware]], and whether feeding the model [[worked-examples|solved examples]] before it answers makes it more reliable. Across a set of [[open-source|open]] models, [[rag|retrieval]] helped some, made little difference to others, and hurt one — a pattern that followed the model rather than its size. The best configuration answered about half of the step-by-step arithmetic tutorials it was given. The thesis concludes that an offline tutor is feasible on ordinary hardware but wrong too often to be left alone with a student, and that a [[teacher-role|teacher]] or student should check its working. The finding is a warning against treating an offline [[intelligent-tutoring|AI tutor]] as a solved problem: a school that buys one still has to choose the model and check its answers. No students or teachers took part, so whether it helps anyone learn is untested.

## Key Findings

1. **A small offline model can run on an ordinary laptop.** During a short deployment check, a compressed model answered problems in usable time without a graphics card or a network connection.
2. **Solved examples helped some models and hurt one.** Supplying retrieved worked examples raised accuracy for models that could use them, did nothing for several others, and lowered accuracy for one.
3. **Size did not predict which models benefited.** A smaller model gained where a larger one did not, so choosing one means testing it with its retrieval setup rather than picking the biggest model.
4. **The best model was still wrong about half the time.** Its accuracy is too low to leave a student unsupervised with the tutor, though it could serve as a worked example to check.
5. **Right answers rarely came with misleading working.** When a model reached the correct answer, its working usually overlapped the reference solution, though the check only looks for numbers in common.
6. **The evaluation caught a flaw in its own test.** Duplicated problems let the retrieval system return the exact problem being asked, inflating early results; the author fixed the pipeline before reporting.
7. **Nobody was taught with it.** The thesis measured model outputs on existing tutoring dialogues; no student or teacher tested whether such a tool improves learning.

## Why offline matters, and what was tested

The thesis starts from a practical gap: most AI tutoring tools assume a reliable connection to a large cloud-hosted model, which leaves out students with bad internet or modest hardware. Small models compressed to 4 bits can run locally, at the cost of some reasoning. The author evaluated eight open models from 1.1 to 7 billion parameters under 4-bit quantization, each with and without a retrieval step that pulled solved examples into the prompt. The test set was a public corpus of tutor-student dialogues built on grade-school arithmetic word problems, in English, split by dialogue length into a short and a long set. Two measures were used: did the final answer match, and how much did the explanation overlap the reference solution.

## What the models did

Retrieval helped three models by a consistent margin on both splits, made little difference to four, and lowered accuracy for one. The averages were misleading: the overall gain was driven almost entirely by the three models that benefited. The strongest model, a 3.8-billion-parameter model with retrieval, answered about half the short-dialogue problems and fewer of the longer ones. Against published results for larger tutoring models on a related [[benchmark|benchmark]], even that best configuration fell below every model reported, including the smallest.

Explanations were a softer target than answers. Because the explanation measure only checked for numbers shared with the reference, scores were far higher than answer accuracy, and the rate at which a model got the answer right through a disconnected explanation was under one in a hundred across all models. The author flags that limit: it shows models were not obviously rejecting their own reasoning, not that the reasoning was sound. The failure analysis shows why answer accuracy alone is not enough. One model's response to a bicycle-and-tire puzzle multiplied the bike count instead of the tire count and compounded the error; the strongest model reasoned correctly through four steps and then ran out of its 256-token generation limit before stating the answer, and was scored wrong. Duplicate problems in the corpus also meant an early version of the retrieval step could serve a problem as its own example; the author found this and reran everything on a de-duplicated corpus.

## What the thesis offers a low-resource classroom

An offline tutor that is wrong half the time is not a tutor. It is closer to a supply of worked examples that a teacher or student has to check. The thesis's more useful contributions for that setting are procedural: test candidate models on your own problems, with and without your retrieval setup, and read the explanations as well as the answers.

## What this means for practice

- **Instructional designers.** Treat an offline model as a worked-example or hint source that a teacher has checked, not a replacement for a tutor; test candidates on local problem sets with and without retrieval.
- **Instructors.** Ask students to compare the model's steps with the textbook solution and to say where it goes wrong; that is the skill the tool can support now.
- **Policymakers.** Offline models lower the hardware and connectivity bar, but procurement should require a local accuracy check in the language and [[curriculum-design|curriculum]] they will be used in.
- **Researchers.** The evaluation needs real [[learners|learners]], a step-level check of reasoning rather than number overlap, and validation on the hardware the tool is meant to run on.

## Limitations

- A master's thesis, not a peer-reviewed journal study; each model was run once per condition with no repeated runs or statistical tests.
- Responses were cut off at a 256-token limit, so some answers scored wrong were truncated rather than mistaken.
- Explanations were scored by how many numbers they shared with the reference solution, not by whether the reasoning was valid.
- The evaluation ran on graphics-card hardware; the fully offline laptop deployment was only spot-checked on two models and a handful of problems.
- Arithmetic word problems from one English-language grade-school source; other mathematics, other languages and classroom use are untested.
- Problem-level duplication was high, and near-duplicate contamination beyond exact matches was not separately ruled out.

## Citation

Cervera, C. (2026). [*Offline LLM math tutors for low-resource students: Reasoning reliability, retrieval grounding, and quantization*](https://doi.org/10.7274/35055805.v1) (Version 1) [Master's thesis, University of Notre Dame].
