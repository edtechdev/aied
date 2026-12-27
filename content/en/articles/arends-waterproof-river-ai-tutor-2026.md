---
title: "Waterproof River: An AI Tutor for Waterproof"
created: "2026-12-27T08:57:32-05:00"
updated: "2026-12-27T08:57:32-05:00"
published: "2026"
type: article
sources: ["raw/papers/arends-waterproof-river-ai-tutor-2026.md"]
authors: ["Dick Arends", "Pim Otte", "Mikołaj Pujanek", "Jim Portegies"]
venue: "Electronic Proceedings in Theoretical Computer Science"
doi: "10.4204/EPTCS.460.7"
source_url: "https://doi.org/10.4204/EPTCS.460.7"
evidence_context: educational
page_kind: [framework]
research_method: [system development]
methods: []
discipline: [math education]
level: [higher ed]
audience: [instructors, educational technology developers, researchers]
foundations: []
pedagogy: [scaffolding]
technology: [llm, intelligent-tutoring, rag, llm-training-and-fine-tuning]
assessment: []
ethics: [hallucination-risk, privacy, equity-in-ai-education]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Arends, Otte, Pujanek, and Portegies (2026) describe Waterproof River, a [[llm|large language model (LLM)]] extension that adds conversational support to Waterproof, the controlled-natural-language proof environment used by almost 300 students in a first-year Analysis 1 course at Eindhoven University of Technology. River answers syntax questions, drafts [[scaffolding|scaffolding]] hints that the proof assistant first verifies, translates informal proofs, and queries lecture notes through a lightweight [[rag|retrieval-augmented generation (RAG)]] index. A local fine-tuned four-billion-parameter model learned Waterproof syntax but not reliable proofs, and the authors weigh [[privacy|privacy]] and [[hallucination-risk|hallucination risk]] against cloud-hosted [[intelligent-tutoring|AI tutoring]].

*This page summarizes a system description with exploratory feasibility tests. It reports no systematic learning-outcome data: classroom use was informal and the local-model trials were qualitative.*

## Key Findings

1. River adds a chat participant and three commands: syntax help, a hint, and proof translation.
2. Hints pass through two stages: the proof assistant verifies a candidate step, then a rewrite prompt phrases it as guidance.
3. The pipeline retries a failed step up to three times, then reports that no verified hint exists.
4. No rigorous safeguard prevents the assistant from revealing the next step; it relies on instruction adherence.
5. In a small replication, the assistant identified the mistake in all fifteen conversations but supplied the fix in seven.
6. The fine-tuned local model produced valid syntax but failed on unseen proofs and exceeded the one-step limit.

## How River is built and what it adds

Waterproof River is a separate Visual Studio Code extension, kept independent so use stays optional. It works through the VS Code Chat Participant API, which provides access to GitHub Copilot's models. Students can invoke commands such as `/syntaxHelp`, `/hint`, and `/translateProof`, or ask a question and let the assistant choose its tools.

Behind the chat is a tool-calling loop. River reads the proof context from the text document and from the proof assistant's state, including goals and hypotheses. It can test a proposed step in an isolated proof environment created with Pétanque, reverting a failure without touching the student's document. For theory questions it queries an index of the lecture notes, where a smaller model matches the question to topic headings. The authors chose this over an embedding database because the extension runs in JavaScript and one course was in scope.

## Verification, translation, and the limits of control

The design treats the proof assistant as the source of truth. A language model may confidently mis-explain a correct step, while the proof assistant checks each inference deterministically. River therefore asks the model for a candidate next step, verifies it, and rewrites the verified step into a hint. That second prompt does the pedagogical work: the hint should guide without disclosing the step, and only instruction adherence enforces this.

Control is imperfect elsewhere. The translation feature should convert an informal proof into Waterproof syntax without repairing its mathematics, but the model added a domain check the student had not written. River has also corrected a valid line while citing a wrong reason. Performance varied by backend: Gemini Pro 3.1 caught earlier mistakes that the default free GPT-4.1 model ignored. Across fifteen replications of one proof dialogue, the assistant found the logical mistake every time but gave the step away in seven.

## Classroom use and the local-model feasibility study

In the 2025-2026 Analysis 1 course, Waterproof was compulsory but River was optional. Between 50 and 100 students used it, and students rated it moderately useful in the final course evaluation. Informal observation during guided study sessions showed students asking for hints and for help fixing syntax.

The authors also tested a smaller model on student laptops. Targeting a four-billion-parameter model on modest hardware, they [[llm-training-and-fine-tuning|fine-tuned]] gemma-3-4b-it with a quantized adapter trained on replayed Analysis 1 homework proofs. The adapter learned Waterproof syntax and most generated steps were valid, but logical correctness was poor on proofs outside the training set. Valid steps appeared only after the model was allowed to overfit, memorizing homework solutions that would break under a different proof strategy. The model also emitted several steps when asked for one. GPU setup was difficult enough that students should not have to configure it themselves; retrieval and reranking, the authors suggest, could still serve larger hosted models.

## What the design does not settle

None of this establishes that River improves proof-writing skill. The course evidence rests on download counts, one evaluation item, and informal observation; the authors say they did not run a systematic educational study while the software was changing. The local trials evaluated feasibility, not learning.

Several tensions remain open. Chat shifts effort from writing the proof to conversing with the assistant, and the authors ask whether feedback should instead appear in the editor or arrive unrequested. River also depends on VS Code and Copilot request allowances, so [[privacy|privacy-minded]] students have fewer options, and paid premium requests could widen [[equity-in-ai-education|equity]] gaps.

## What this means for practice

- **Instructors.** Keep an LLM assistant optional, verify generated steps mechanically before showing them, and watch how students use it before trusting ratings.
- **Educational technology developers.** Budget for the gap between verified code and verified explanation; a proof-assistant check constrains the step, not the surrounding prose.
- **Researchers.** Treat this as a feasibility study; test whether verified hints change proof quality, whether students use them to bypass reasoning, and how backends differ.
- **Administrators.** Decide where inference runs and who pays for it; local deployment shifts cost to student hardware, and cloud tiers create unequal access.

## Limitations

- The paper reports no systematic educational evaluation; course use was tracked through download counts, one evaluation item, and informal observation.
- River was optional and used by only part of a cohort, so users may differ from non-users, and no learning outcomes were measured.
- The local-model trials were qualitative, with one base model, one homework dataset, and no comparison of alternative fine-tuning strategies.
- The context is a single first-year Analysis 1 module at one Dutch university, so transfer is untested.
- Output quality depends on the backend model and Copilot access; the paper documents model differences, not a stable effect.

## Citation

Arends, D., Otte, P., Pujanek, M., & Portegies, J. (2026). [*Waterproof River: An AI Tutor for Waterproof*](https://doi.org/10.4204/EPTCS.460.7). *Electronic Proceedings in Theoretical Computer Science, 460*, 98–118. https://doi.org/10.4204/EPTCS.460.7
