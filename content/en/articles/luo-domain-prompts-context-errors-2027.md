---
title: "Domain-specific knowledge and examples in the prompt empower ChatGPT to detect context-sensitive errors more effectively"
created: "2027-01-01T06:00:00-05:00"
updated: "2027-01-01T06:00:00-05:00"
published: "2026-03-29"
type: article
authors: ["Luo, N.", "Wang, Y.", "Zhou, Y.", "Zhao, R."]
venue: "Educational Technology & Society"
doi: "10.30191/ETS.202701_30(1).RP08"
source_url: "https://doi.org/10.30191/ETS.202701_30(1).RP08"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [writing education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: []
pedagogy: []
technology: [generative-ai, llm]
assessment: [automated-assessment, feedback]
ethics: []
sources: ["raw/papers/luo-domain-prompts-context-errors-2027.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Luo, Wang, Zhou, and Zhao (2027) test whether prompt structure helps ChatGPT-4 flag context-sensitive errors in [[writing-education|second-language writing]]. They analyzed 30 argumentative essays written by Chinese undergraduates, manually identified 334 language errors, and compared ChatGPT under a general prompt, a zero-shot domain-specific prompt, and a one-shot domain-specific prompt against Grammarly. More specific prompts raised recall and F1 while keeping precision high; the one-shot prompt detected 119 context-sensitive errors, more than double Grammarly's 48. The study is exploratory, with one small corpus and one ChatGPT version, but it shows that [[prompt-engineering|prompt design]] changes the [[ai-feedback-quality|quality of AI writing feedback]] on errors that rule-based tools often miss.

## Key Findings

1. **Context-sensitive errors were the majority.** Of 334 manually identified errors, 194 (58.1%) were context-sensitive and 140 (41.9%) were rule-governed.
2. **The general prompt missed most context-sensitive errors.** ChatGPT with a simple task prompt had high precision but only 7.2% recall and an F1 of 13.4%, below Grammarly's 28.9%.
3. **A zero-shot domain-specific prompt matched Grammarly.** Adding 15 error categories and definitions raised ChatGPT's F1 to 38.8% and its context-sensitive detections to 48, matching Grammarly.
4. **A one-shot domain-specific prompt outperformed Grammarly.** Adding one example per error category raised F1 to 69.7% and recall to 56.2%, with 119 context-sensitive errors detected against Grammarly's 48.
5. **Direct translation was the largest difference.** ChatGPT with the one-shot prompt flagged 37 direct-translation errors without false positives; Grammarly detected one. It also led on word choice, 37 true positives against 16.
6. **The precision–recall trade-off was softened.** Recall generally rose with prompt specificity while precision stayed above 90% for most categories, though preposition and sentence-structure errors still showed trade-offs.
7. **The study tested detection, not correction or learning.** Outcomes were counts of flagged errors in a small corpus, not whether students revised better or learned from the feedback.

## How the study was conducted

The corpus comprised 30 argumentative essays of 150 to 200 words written by undergraduates at a Chinese university. The students had passed CET-4 but not CET-6, placing them roughly at B1 to B2 on the CEFR. The essays were anonymized for analysis. The authors say ethical approval was unnecessary because no students were involved in the research; the essays were course materials. This is an important scope condition: the study did not test feedback with students, and it did not follow a pre-registered protocol.

Two error-coding schemes were used. Scheme 1 had 15 specific error types with definitions and examples. Scheme 2 grouped them into rule-governed and context-sensitive categories. Three [[prompt-engineering|prompts]] progressively added structure: Prompt 1 was a general task instruction; Prompt 2 added the 15 error types and definitions; Prompt 3 added one example for each error category. ChatGPT-4's web interface was run with default settings in January 2024, with no regenerations. Grammarly Premium's grammar-check function processed the same essays. Human coders identified 334 errors; flagged items were classified as true positives, false positives, or correct-but-unnecessary. Interrater reliability was 92.7%.

Because the corpus was small, the authors used Wilcoxon signed-rank tests and rank-biserial correlations for paired comparisons. They analyzed context-sensitive errors and the four most frequent types separately. The authors describe the study as exploratory and caution that the limited corpus restricts generalizability.

## What the results showed

The progression across prompts was large. With Prompt 1, ChatGPT identified only 15 context-sensitive errors and missed most of the corpus. With Prompt 2, it identified 48 context-sensitive errors and matched Grammarly's count, with 97.9% precision, 24.2% recall, and 38.8% F1. With Prompt 3, it identified 119 context-sensitive errors, with 109 true positives, 91.6% precision, 56.2% recall, and 69.7% F1. Grammarly's totals were 35 true positives, 72.9% precision, 18.0% recall, and 28.9% F1.

The gain was not limited to one error type. Direct-translation detection rose from a handful with Prompt 1 to 16 with Prompt 2 and 37 with Prompt 3, while precision stayed at 100%. Word-choice or expression detection rose from four to 15 to 37 true positives. ChatGPT with Prompt 3 outperformed Grammarly on eight of the ten context-sensitive error types; it still trailed on prepositions and neither tool detected connective errors. The authors conclude that structured domain knowledge and examples help the model identify errors that depend on meaning and context, not only grammar rules.

The paper also shows why a single accuracy number can mislead. Prompt 1 looks accurate at 93.3% precision, but it flags almost none of the 194 context-sensitive errors. Prompt 3 has lower precision than Prompt 2 but much higher recall and F1, a better balance for discovering [[feedback|feedback]] targets. The trade-off is visible in the precision–recall pattern and in the per-category counts. It also remains a machine-level result: a flagged error is not the same as a usable explanation for a learner, and the study did not compare the pedagogical quality of [[automated-assessment|automated feedback]] or students' revision choices.

## What this means for practice

- **Instructors.** Give ChatGPT a short error taxonomy with definitions and examples before asking it to flag L2 writing; a generic "check my grammar" prompt misses most context-sensitive problems.
- **Writing centers.** Compare precision and recall on the error types that matter in the course rather than relying on an overall accuracy impression; context-sensitive errors were the majority in this corpus.
- **Instructional designers.** Treat prompt templates as part of the feedback design and document which categories and examples the model was given, because both changed performance.
- **Researchers.** Test error detection separately from feedback quality and learning outcomes, and use more than one corpus, language background, and model version before generalizing.

## Limitations

- The corpus was 30 argumentative essays from one Chinese university with intermediate English proficiency; the authors call the study exploratory.
- ChatGPT-4 was accessed through the web interface in January 2024 with default settings and no regenerations; results may not transfer to other versions, interfaces, or sampling settings.
- The study examined error detection only. It did not evaluate correction quality, whether students understood the feedback, or whether revision improved.
- Human coding had 92.7% interrater reliability, and the authors made some judgments about whether an error was rule-governed or context-sensitive.
- The prompts were not tested across multiple models or languages, and the statistical tests had small numbers per error category.

## Citation

Luo, N., Wang, Y., Zhou, Y., & Zhao, R. (2027). [*Domain-specific knowledge and examples in the prompt empower ChatGPT to detect context-sensitive errors more effectively*](https://doi.org/10.30191/ETS.202701_30(1).RP08). *Educational Technology & Society, 30*(1), 141–158. https://doi.org/10.30191/ETS.202701_30(1).RP08
