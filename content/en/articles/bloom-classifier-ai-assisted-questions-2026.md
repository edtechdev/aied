---
title: "Evaluation of pre-trained models for pedagogical assessment of novel AI-assisted educational questions"
created: "2026-09-24T09:35:19-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026-09-23"
sources: ['raw/papers/bloom-classifier-ai-assisted-questions-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [experiment]
discipline: [cs education]
level: [k 12, higher ed]
audience: [researchers, assessment designers, educational technology developers, instructors]
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [pedagogy]
technology: [educational-nlp, machine-learning, llm]
assessment: [automated-assessment, automated-question-generation, assessment-validity, educational-measurement]
methods: [ai-ed-evaluation, benchmark, quantitative-research]
institutions: []
ethics: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-24"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Castanares et al. (2026) ask whether [[automated-assessment|automated]] [[bloom-taxonomy|Bloom taxonomy]] classifiers trained on human-curated item banks still work on novel [[automated-question-generation|AI-generated educational questions]]. Baseline transfer is poor: feature-based [[machine-learning|machine learning]] models fall sharply out of distribution, DistilBERT does better, and [[llm|LLMs]] are the most robust untrained option — though only on the longer, Bloom-verb-rich Scaria set, where splicing questions into sentences lifts the tree-based and transformer models. On Asyncform splicing does nothing and appending learning objectives is what helps; [[transfer-of-learning|retraining]] on labeled out-of-distribution data is the largest gain of all.

## Key Findings
1. **The out-of-distribution drop is steep and graded.** Feature-based ML falls sharply from its in-distribution score on both generated sets; DistilBERT follows a similar path.
2. **LLMs are the most robust untrained option.** Two frontier models reach strong performance on Scaria under few-shot [[prompt-engineering|prompting]] but much lower on Asyncform, where a majority-class baseline scores near zero.
3. **AI-generated questions differ structurally.** Asyncform questions are much longer than in-distribution questions, and only a small fraction of their Bloom trigger verbs overlap the curated corpus, versus a substantially higher share for Scaria.
4. **Text splicing helps only self-contained items.** It raised XGBoost and BERT noticeably on Scaria by isolating the Bloom-trigger sentence, but changed nothing on Asyncform.
5. **Learning objectives anchor the label.** Concatenating the objective lifted BERT on Asyncform and lifted it further after retraining, while splicing had no effect there.
6. **Retraining beats every feature-level fix.** Retrained XGBoost and BERT reached high scores on Scaria; retrained BERT reached a level on Asyncform at par with the best LLM result.

## The dataset shift behind the failure

The study contrasts one curated corpus with two AI-generated ones. The IID set compiled by Lau (2025) holds short, mostly single-sentence questions with estimated CEFR levels clustered in the intermediate range. The OOD sets are Scaria et al. (2024) and Asyncform, the latter labeled by three [[k-12]] teachers. Both are longer and more complex, with many running past one sentence. Bloom trigger verbs overlap the curated corpus at a median of about a third for Scaria and only a tenth for Asyncform. The authors' hypothesis: generated questions are verbose and lean on context rather than explicit Bloom verbs, diluting the signals [[educational-nlp|educational NLP]] classifiers depend on.

## Baselines collapse out of distribution

Transfer is weak across the board. A naïve majority-class predictor scores near zero out of distribution. TFPOS-IDF features carry every ML model to high in-distribution scores, then fall sharply on Scaria and further on Asyncform. DistilBERT follows the same path. [[llm|LLMs]] are the exception, spanning a wide range out of distribution with no training at all. Gemini over-predicts low-order levels ("remember", "understand") in distribution, while XGBoost and BERT bias toward "understand" out of it. Accuracy also falls with length: BERT holds up on shorter IID questions, and ML and BERT fall sharply on Scaria questions of moderate length.

## What feature engineering and retraining recover

Four configurations were tested: TFPOS-IDF alone, TFPOS-IDF plus NLP metrics and CEFR level, question concatenated with its learning objective, and DistilBERT pooled embeddings; the metric additions moved results little. Splicing into sentences worked where items are self-contained, raising XGBoost and BERT on Scaria by isolating the Bloom-trigger sentence; on Asyncform it is inert. Retraining on labeled OOD data gave the largest gains for every model — on Scaria, logistic regression, XGBoost and BERT all reached high scores; on Asyncform they were lower, rising with learning objectives included. Its three deployment rules: BERT or LLMs with no labeled OOD data, feature engineering with a small labeled sample, retraining with a large labeled sample. LIME explains the residual gap: high-impact nouns, verbs and adjectives drive correct predictions on the curated and Scaria sets but are muted on Asyncform, where dataset domain links to high-impact verbs and nouns, though not adjectives.

## What this means for practice

- **Assessment designers.** Do not reuse a Bloom classifier trained on curated item banks for AI-generated questions without re-validating it: macro F1 falls steeply out of distribution.
- **Instructors.** Keep each generated question's learning objective attached when checking its cognitive level; concatenating it lifted BERT on Asyncform and helped further after retraining.
- **Developers.** With no labeled data, [[educational-technology-developers|educational technology developers]] should use LLM zero- or few-shot classification rather than a fine-tuned classifier, which collapsed out of distribution.
- **Institutions.** Budget for annotation: retraining was the largest single gain on both OOD sets, and the paper sets a threshold of roughly a thousand labeled samples.
- **Researchers.** Report the out-of-distribution condition separately and check accuracy against text length, since dilution is dataset-specific rather than constant.

## Limitations

- Asyncform labels come from three K-12 teachers with a single Bloom label per question; limited staff prevented multiple annotations, so no inter-rater agreement is reported.
- The generator output is reported inconsistently: the number of generated questions differs between the text and the characteristics table, and the total OOD corpus does not match the sum of its parts.
- Each generator contributes one OOD corpus, and retrained models are scored on the same two OOD sets used to report their gains.
- Splicing was tested only on XGBoost and DistilBERT, and on Asyncform the retrained models still show prediction bias, with LIME weights low.

## Citation

Michael Lawrence Castanares, Princess Ventures, Allan Tan (2026). [Evaluation of pre-trained models for pedagogical assessment of novel AI-assisted educational questions](https://arxiv.org/abs/2609.27749). arXiv preprint.