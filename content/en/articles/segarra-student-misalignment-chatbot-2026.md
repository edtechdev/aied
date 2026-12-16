---
title: "Detecting Student Misalignment through the Analysis of Interactions with an Educational Chatbot"
created: "2026-12-16T17:38:38-05:00"
updated: "2026-12-16T17:38:38-05:00"
type: article
authors: ["Maria-Teresa Segarra Montesinos", "Grégory Smits"]
venue: "arXiv preprint"
published: "2026-12-03"
doi: "10.48550/arXiv.2612.05532"
source_url: "https://arxiv.org/abs/2612.05532"
sources: ["raw/papers/segarra-student-misalignment-chatbot-2026.md"]
confidence: medium
evidence_context: educational
foundations: [teacher-role]
pedagogy: [student-ai-interaction]
technology: [knowledge-graph, student-modeling, learning-analytics, educational-nlp]
assessment: []
methods: [quantitative-research]
institutions: []
ethics: [explainable-ai]
discipline: [engineering education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, learning analytics designers]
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

> **Synthesis:** Segarra Montesinos and Smits (2026) propose a transparent method for detecting when a student's question to an educational chatbot drifts from the activity the student is supposed to be working on. The approach pairs an LLM-based encoder with a [[knowledge-graph|knowledge graph]] that teachers author from the course's learning materials, objectives as knowledge components, and prerequisite relations. A query is mapped to its knowledge components and compared with those the current material is meant to develop; the resulting score is signed, distinguishing reliance on assumed prerequisites from premature exploration of later content, and it names the components behind each flag. Because the comparison runs over an explicit curriculum structure rather than a model's hidden reasoning, it gives instructors an [[explainable-ai|explainable]] signal for [[teacher-role|teacher-in-the-loop]] follow-up. In a fourth-year engineering unit of 61 students, the graph-based method performed comparably to or better than LLM prompting baselines at lower computational cost on both knowledge-component extraction and misalignment detection. The evidence comes from a small, single-course dataset, and the outcome measured is detection against teacher labels, not learning gains.

## Key Findings

1. **Misalignment is not answer correctness.** It is a mismatch between the knowledge components a student's question activates and those the current material is designed to teach.
2. **Teachers supply the reference structure.** A graph of learning materials, sections, knowledge components, and prerequisites supplies that reference without a large labeled training set or a fine-tuned model.
3. **The score has direction and explanation.** Negative values flag missing prerequisites, positive values flag material introduced later, and an out-of-scope marker catches questions outside the unit's neighborhood.
4. **Graph retrieval beat prompt baselines.** On 49 teacher-annotated queries, the graph-based extractor beat LLM prompting baselines at top-k knowledge-component retrieval without training, with an HIT@4 of 0.5359.
5. **The graph method led on detection.** On misalignment detection it reached an F1 of 0.8583, ahead of every LLM baseline, while chain-of-thought and self-refinement prompting did worse than a plain prompt.
6. **Latency stayed in milliseconds.** Scoring a query took 0.035 seconds, far less than the seconds-scale inference cost of the LLM baselines.
7. **Errors pointed to a missing cognitive dimension.** Most missed cases were on-topic questions whose confusing wording revealed misunderstanding or inappropriate intent, which the authors read as a case for cognitive-level labels.

## How the graph and the encoder work together

Teachers build a minimal graph of learning materials, their sections, and the KCs attached to them, linked by prerequisite relations; assessment sessions were modeled as materials, so a question about earlier content during a test registers as a gap. A decay-aware weighting scheme raises concepts central to a material and down-weights concepts already covered in prerequisites. An [[educational-nlp|NLP]] encoder embeds queries and section descriptions in a shared space, retrieves the closest sections, and takes their KCs as the query's KCs, weighted by similarity and by each KC's importance in its material. The score combines the gap between the current and best-matching material with the distance between them along the prerequisite graph. Only the embedding model is learned; the comparison runs over the explicit curriculum structure, so flags trace to named concepts.

## Evidence from one engineering unit

The study ran in a French engineering school with fourth-year students over three weeks; 61 students on two campuses produced 109 query–material pairs that two teachers labeled aligned, misaligned, or advanced. Real misaligned and advanced cases were few, so the authors added synthetic pairs by re-associating aligned queries with materials several prerequisite hops earlier or later (112 aligned, 211 misaligned, 20 advanced). KC extraction used 49 of the original queries, with 4.65 teacher-listed KCs per query on average (range 1–14), compared against a lexical baseline and three LLM prompting variants. The graph method led on HIT@4 at 0.5359 against 0.1866 for the plain LLM prompt. For detection it reached precision 0.7870, recall 0.9437, and F1 0.8583, against 0.7500 for that baseline, scoring in 0.035 seconds per query versus 1.51. This is an [[engineering-education|engineering education]] study in [[higher-ed|higher education]].

## What the results do and do not establish

The authors note that the small dataset constrains statistical significance and only part of the corpus came from real interactions: synthetic pairs moved along the same prerequisite graph the method scores with, so they may favor graph-based detection, and observed pairs are more reliable. The evaluation measures agreement with teacher labels, not learning, and baselines were prompt-only because fine-tuning and few-shot methods were excluded for dataset size. A qualitative pass found that many missed misalignments were conceptually on-topic but phrased in ways showing misunderstanding, prompting the authors to recommend cognitive-level labels (such as Bloom's taxonomy) that separate introducing a concept from requiring its application.

## What this means for practice

- **Instructors.** Build a minimal graph before relying on chatbot monitoring: materials, sections, the KCs each covers, prerequisite links, and assessments treated as materials.
- **Course teams.** Keep the KC list manageable and check granularity; add a cognitive level (introduce versus apply) so on-topic but confused questions are not scored as aligned.
- **Learning analytics designers.** Use embeddings for query-to-section matching but keep scoring and explanation in the graph, so each flag shows its matched material and concepts.
- **Researchers.** Evaluate on held-out real interactions rather than pairs generated from the graph, report inter-rater agreement, and test whether flags change instructor follow-up.
- **Administrators.** Treat such a dashboard as a low-cost, explainable triage aid, not as evidence of learning gains; the study covers one course at one institution.

## Limitations

- Small, single-course dataset: 109 query–material pairs, 49 with KC annotations, from 61 students in one fourth-year engineering unit; the authors say this limits statistical significance.
- Synthetic pairs followed the same prerequisite graph used to score them, so they are not an independent test set and may favor the method.
- The outcome is agreement with teacher labels, not learning gains or effects of teacher follow-up.
- Baselines were prompt-only because fine-tuning and few-shot approaches were excluded for data size, and retrieval used French content with one embedding model.
- Two teachers annotated the data, but no inter-rater reliability statistic is reported, and KC granularity is acknowledged to limit interpretability.

## Citation

Segarra Montesinos, M.-T., & Smits, G. (2026). [*Detecting Student Misalignment through the Analysis of Interactions with an Educational Chatbot*](https://arxiv.org/abs/2612.05532). arXiv preprint. https://doi.org/10.48550/arXiv.2612.05532
