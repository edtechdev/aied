---
title: "Unraveling Creativity Through Variability: A Comparison of LLMs and Humans in an Educational Q&amp;A Scenario"
created: "2026-12-21T18:45:37-05:00"
updated: "2026-12-21T18:45:37-05:00"
published: "2026-02-10"
type: article
authors: ["Michele Braccini", "Gianluca Aguzzi", "Paolo Baldini"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-09956-9"
source_url: "https://doi.org/10.1007/s10758-026-09956-9"
evidence_context: non_educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [preschool, primary education]
audience: [researchers, educational technology developers, instructors]
pedagogy: [creativity, deskilling]
technology: [llm]
sources: ["raw/papers/braccini-unraveling-creativity-variability-comparison-llms-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [creativity, deskilling, early-childhood-elementary-ai-education, equity-in-ai-education, generative-ai, intelligent-tutoring, llm, prompt-engineering, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Braccini et al. (2026) ask whether [[llm|large language models]] can match the expressive range of human teaching, treating the variability of their replies as a measurable proxy for [[creativity]]. In a [[quantitative-research|quantitative comparison]], they prompted models of several sizes to answer 1,000 questions from the ELI5 subset of the HC3 corpus as if speaking to a five-year-old, then scored the semantic and syntactic similarity of their answers against human replies. Models were more alike than humans when answering the same question, a gap that narrowed when different questions were compared. Models also struggled to vary wording while keeping meaning, the move a teacher makes when re-explaining an idea. One small model produced incoherent replies and was set aside. The authors read the pattern as a risk of linguistic [[deskilling]] and cultural narrowing in early childhood and propose variability measures for model training. The evidence is a text comparison in a simulated educational setting, not a study of children learning.

## Key Findings

1. **Repeated answers are more alike than human answers.** Three replies to the same question resembled one another more closely for models than for humans, in meaning and wording.
2. **Different questions narrow the gap.** Across different questions, models still clustered more than humans, but the distance shrank.
3. **Models rarely reword the same idea.** Replies that kept their meaning also kept their wording, so models rarely re-explained the idea in fresh words.
4. **Larger models are not more varied.** Variability did not rise with model size and sometimes fell.
5. **A small model's human-like scores came from incoherence.** One model produced hallucinatory or unrelated text, so its similarity values were excluded from the conclusions.
6. **The gap is not a relevance failure.** An LLM judge rated model and human answers as similarly relevant, supporting an expressive rather than topical reading.

## How the comparison was built

The study compares [[generative-ai|generative AI]] replies with human answers in a simulated question-answer exchange. It reuses the HC3 corpus, specifically its ELI5 subset of Reddit explanations marked "Explain like I'm five". From 17,000 messages the authors sampled 1,000 questions with at least three human replies, then generated three answers per question from models across large, medium, and small parameter bands. Cosine similarity of text embeddings measured meaning; Jaccard similarity of token sets measured wording. Answers were compared within the same question (3000 similarity values per model), across questions, and against the questions. An LLM judge rated relevance on 30 pairs, and readability formulas compared ELI5 with other HC3 domains on 800 samples. A check on 30 questions confirmed that the [[prompt-engineering|ELI5 prompt]] raises readability.

## What the similarity measures showed

Most models tracked their questions more closely than humans did: median semantic similarity sat near 0.8 against a human median near 0.7. phi3.5 was incoherent, with a median near 0.3. Syntactic similarity was low for everyone (medians around 0.1). A relevance judge scored nearly all models and humans highly (human mean 0.7833), with phi3.5 at 0; the gap is not about off-topic answers.

Human replies to the same question were less similar to one another than model replies on both measures. A Wilcoxon test found the human distribution significantly different from every model on both measures (p < 0.05). In the semantic-syntactic plots, model replies cluster at high wording similarity as meaning similarity rises; for question pairs between 0.6 and 0.9, human replies still reached 0.0 to 0.1 on wording, a region the models left empty.

Size did not buy variability: smaller models were favored, and StableLM 1.6b came closest to the human cloud and scored 0.8500 on relevance. For different questions, pooling model outputs moved distributions closer to the human one, and an ensemble might approximate several human teachers.

## Why variability matters for a young learner

The argument rests on [[early-childhood-elementary-ai-education|early childhood]], where play and creativity matter more than the precision of later schooling. A teacher who explains an idea several ways gives a child multiple routes in. A model that reuses the same words may narrow that route: repeated contact with one low-variability speaker could reduce exposure to other ways of talking. They connect this to [[equity-in-ai-education|equity]], since children who meet one narrow model may lose ways of speaking from other communities, and to deskilling.

They place the result in a dynamical frame where creative systems balance order and chaos; similarity captures only the product side of creativity. They propose scoring variability during training and favoring small open-source models or ensembles when budgets are tight. This is where the paper touches [[intelligent-tutoring]]: a tutor that cannot re-voice an explanation may be accurate but offers fewer ways in.

## What this means for practice

- **Instructors.** Ask for several different reformulations when a student is stuck, and check that the analogy, not just the wording, changes.
- **Educational technology developers.** Sample several replies to the same prompt and flag near-duplicates before a student sees them, so [[educational-technology-developers|teams building educational tools]] can document how they check variability.
- **Institutions.** Model size did not deliver more varied explanations; evaluate small open-source tutors on relevance and variability together.
- **Researchers.** Report semantic and syntactic similarity side by side, include a relevance check, and treat variability as a proxy for creative range.

## Limitations

- **The setting is simulated.** The human comparator is a Reddit forum, not a classroom, and no children were tested, so learning effects remain inferences.
- **Variability is a proxy.** The similarity measures capture only part of language and creativity, and human judgment is still needed.
- **No human counterfactual.** All human replies came from one subreddit, so the authors could not test how the same people answer without the ELI5 instruction.
- **Default settings only.** Models ran out of the box with three replies per question, so the comparison describes default behavior.
- **One model was anomalous.** phi3.5 produced incoherent text with a zero relevance score and was excluded, leaving its human-like variability unexplained.

## Citation

Braccini, M., Aguzzi, G., & Baldini, P. (2026). [Unraveling Creativity Through Variability: A Comparison of LLMs and Humans in an Educational Q&amp;A Scenario](https://doi.org/10.1007/s10758-026-09956-9). Technology, Knowledge and Learning, 31(2), 751-788.
