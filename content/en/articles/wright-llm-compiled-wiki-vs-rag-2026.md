---
title: "LLM-Compiled Wiki vs. Vector RAG for Classroom Question Answering"
created: "2026-12-16T17:38:38-05:00"
updated: "2026-12-16T17:38:38-05:00"
type: article
authors: ["Brian Wright"]
venue: "arXiv preprint"
published: "2026-12-01"
doi: "10.48550/arXiv.2612.02851"
source_url: "https://arxiv.org/abs/2612.02851"
sources: ["raw/papers/wright-llm-compiled-wiki-vs-rag-2026.md"]
confidence: medium
evidence_context: educational
foundations: []
pedagogy: []
technology: [rag, llm, generative-ai]
assessment: []
methods: [benchmark, quantitative-research]
institutions: []
ethics: []
discipline: [statistics and data science education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, educational technology developers]
page_kind: [evaluation]
research_method: [experiment]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---
> **Synthesis:** Wright (2026) compares two ways to ground a course chatbot in the same materials: [[rag|retrieval-augmented generation]] over raw chunks and an [[llm|LLM]]-compiled wiki of linked concept pages that the answerer navigates. The corpus is the full DS3001 machine learning course and companion text, about 235k tokens, with 100 questions scored by an LLM judge. At a matched token budget the two representations trade places: the wiki is more accurate on questions that link several course topics, vector RAG keeps a small edge on single-topic lookup, and overall they are statistically indistinguishable. Halving the budget widens the wiki's groundedness advantage on cross-topic questions, and navigation matches the whole-wiki condition while reading about 14% of it. With the entire corpus in context the two are indistinguishable, which locates the wiki's edge in selection at ingest rather than better content. This is an empirical system and response evaluation in one course, not a study of student outcomes.

## Key Findings

1. **The representations tie overall but trade places by question type.** Across the 100 questions they are statistically indistinguishable: the wiki leads on multi-topic questions and RAG on single-topic lookup.
2. **Wiki navigation is more accurate on cross-topic questions.** It more often brought every needed source into context, whereas similarity search favored the topic that dominated the wording.
3. **Vector RAG stays slightly ahead on single-topic lookups.** Raw chunks carry details the compiled pages omit, such as a technique the wiki never mentioned.
4. **Halving the token budget widened the wiki's groundedness edge.** Wiki navigation grounded cross-topic answers far more often than retrieval, whose cross-topic coverage fell sharply.
5. **With the whole corpus in context the representations are indistinguishable.** Removing the selection step erased the cross-topic gap, while RAG's full-context arm used nearly four times the tokens.
6. **Grounding, not compilation, separates course answers from closed-book answers.** Every grounded condition beat the closed-book model and none produced an unflagged fabrication, while most closed-book answers made unsupported claims.

## Two ways to represent a course

The study compares two ways to prepare course materials for a chatbot in a machine learning course in [[statistics-and-data-science-education|data science education]]. In the vector RAG arm, 81 raw documents from DS3001 and its companion text are chunked and retrieved at question time. In the wiki arm, an [[llm|LLM]] synthesizes them into 14 linked concept pages citing their sources, and a navigator reads pages from an index.

Five conditions vary representation and context volume: closed book, bounded retrieval, raw corpus in full context, bounded wiki navigation, and full wiki in context. The bounded pair shares a token budget; the full-context pair removes selection. The answerer, prompts, question set, and judge were held constant. The 100 questions include single-topic, cross-topic, and unanswerable items.

## Where each representation wins

At the matched budget the representations trade places. On cross-topic questions wiki navigation scored higher and grounded more answers. Every gold source was in context for 87% of these questions under navigation against 71% under retrieval; a strict claim-level check widened that to 87% against 53%. Similarity search ranks chunks against the whole question, so a question spanning two topics retrieves mostly from one; a navigator can open a page per topic.

On single-topic questions RAG was slightly ahead. It had the gold source in context as often as navigation, so its edge came from detail the compiled pages omitted, not navigation failure.

Halving the budget widened the pattern. Retrieval's cross-topic coverage fell to 44% of questions with every gold source present, and wiki navigation still grounded 93% of its cross-topic answers against 73% for retrieval.

## Long context and the cost of navigation

With no selection step the representations converged: full-wiki and full-raw scored the same within noise, and the cross-topic gap disappeared. The wiki's advantage therefore lies in selection, not compilation. Navigation matched the whole wiki while reading about 3 of 21 pages, 14% of it.

Final-call input averaged 13,937 tokens for navigation against 96,031 for the full wiki and 338,671 for the full raw corpus. Navigation was not free: it averaged 2.35 model calls per question and billed slightly more tokens than retrieval. Ingest cost was not measured, which matters for [[higher-ed|higher education]] teams.

## What the study can and cannot support

The evidence is a system-level evaluation: 100 questions judged for correctness, recall, and groundedness, a [[benchmark|benchmark]] of answer quality rather than student learning. The judge was a different model from the answerer, labels were hidden, and the instructor reviewed 184 responses, agreeing with the judge on nearly all; that is one reviewer's check of an LLM judge. All four grounded conditions scored near the ceiling, so comparisons turn on fractions of a point, and each question ran once per condition, so intervals exclude variation across runs.

The authors suggest a navigator could fall back to the raw files a page cites when a summary omits a detail, but that was not tested.

## What this means for practice

- **Instructors.** If the tutor must connect several topics, consider compiling the course into linked concept pages rather than relying on chunk retrieval alone.
- **Educational technology developers.** Build the navigator so it can fall back to the raw files a page cites when a summary drops a detail, which is where plain retrieval still wins.
- **Administrators.** Budget for the unmeasured cost: compiling and maintaining the wiki at ingest and when materials change.
- **Researchers.** Treat this as a response-quality result on one course with an LLM judge; learning outcomes in a real classroom remain untested.

## Limitations

- The corpus is one course and one instructor's materials, so generalization to other disciplines or larger corpora is untested.
- An LLM judge was checked by a single reviewer; the authors call for broader human validation.
- Each condition ran once per question, so the intervals exclude answerer and judge variability.
- There is no student or learning-outcome data, so the empirical comparison covers answers only; ingest cost, citation alignment, and curriculum updates were not measured.

## Citation

Wright, B. (2026). [*LLM-Compiled Wiki vs. Vector RAG for Classroom Question Answering*](https://arxiv.org/abs/2612.02851). arXiv preprint. https://doi.org/10.48550/arXiv.2612.02851
