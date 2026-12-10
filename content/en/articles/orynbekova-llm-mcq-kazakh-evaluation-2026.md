---
title: "Multi-layer evaluation of LLM-generated multiple-choice questions in Kazakh: instruction-language associations"
created: "2026-12-01T09:25:09-05:00"
updated: "2026-12-01T09:25:09-05:00"
type: article
published: "2026"
doi: "10.3389/feduc.2026.2002860"
sources: ['raw/papers/orynbekova-llm-mcq-kazakh-evaluation-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
discipline: [language learning]
level: [higher ed]
audience: [assessment designers, researchers]
pedagogy: []
technology: [llm, educational-nlp]
assessment: [automated-question-generation, assessment-validity, educational-measurement, self-report-measures]
methods: [quantitative-research]
institutions: []
ethics: [multilingual-learning, equity-in-ai-education]
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Orynbekova and colleagues reanalysed a fixed corpus of 48 Kazakh multiple-choice questions generated under eight configurations that crossed model, instruction language and translation pathway, then rated them twice: 26,880 participant ratings of fluency, clarity and grammar, and three specialists' judgments of semantic accuracy, morphology and distractor quality. The two protocols agreed closely, at item level and within configurations, but were not interchangeable, and the specialist composite separated completely by instruction language — the four Kazakh-prompt configurations scored about a point higher than their matched English-prompt counterparts on a five-point scale, against a far smaller difference on the participants' scale. Distractor quality was the weakest dimension overall, which is the practical finding for [[automated-question-generation|item generation]] in a [[multilingual-learning|low-resource language]]: a fluent Kazakh stem can still carry unusable options. The authors treat the instruction-language gap as descriptive, not causal, because specialists may have seen configuration labels and only four matched contrasts exist.

## Key Findings
1. **The two evaluation protocols diverge in profile.** Participant and specialist composites were strongly associated both overall and within configurations, so they overlap without measuring the same thing.
2. **Specialist agreement was low.** Three specialists rating the same items agreed only poorly, whether a single rater or the panel average was used — the corpus's largest contrast rests on unanchored ratings.
3. **Kazakh-instruction configurations scored higher with specialists.** The four Kazakh configurations scored 3.43 to 3.87 while all four English-instruction configurations scored 2.09 to 2.81, a complete separation.
4. **The participant gap was far smaller.** Matched Kazakh-minus-English differences averaged 1.169 points on the specialist 0–5 scale but only 0.185 on the participant 1–5 scale.
5. **Distractors were the weakest dimension.** Specialist distractor mean was 2.934 against 3.024 for semantics and 3.302 for morphology, and distractor quality showed the largest instruction-language contrast, at 1.576 points.
6. **Participants rated generously.** 67.0% of the 26,880 ratings fell in the top two categories, with a composite range of 3.25 to 4.24 across the 48 questions.
7. **No item-quality evidence from students.** The corpus has no response data, so difficulty, discrimination and distractor functioning remain untested.

## What was rated, and by whom

The 48 questions were generated as six items for each of eight configurations combining two models (GPT and Gemma), the language of the generation prompt (Kazakh or English) and the pathway (direct generation or translation from an English source). Three participant surveys collected 577 submissions from 213 unique email addresses and, after deduplication, 26,880 usable dimension ratings on fluency, clarity and grammatical structure. Three specialists with Kazakh-language and assessment expertise rated the same items on semantic accuracy, morphological correctness and distractor quality. The design is a reanalysis, so generation settings were fixed by the original study and no independent generation runs were recorded — which is why the authors describe every configuration contrast as a property of this corpus rather than an effect.

## The instruction-language result and its rival explanation

The separation is stark: every Kazakh-prompt configuration beat every English-prompt configuration on the specialist composite, and the ordering also held for semantic accuracy and distractor quality. Model and pathway differences were smaller than the instruction-language component in the factorial decomposition. But the paper immediately supplies the objection that keeps this descriptive: the archive cannot establish whether specialists saw configuration labels while rating, so the pattern could reflect output quality, rater expectancy tied to the labels, or both. With four matched pairs and unknown generation-run replication, there is no basis for an inferential claim. The honest summary is that prompt language is the largest observed source of variation in specialist ratings of this corpus, not that Kazakh prompts produce better items.

## Why distractors are the practical bottleneck

Item quality is not one thing. A question can be grammatical, semantically accurate and still fail as an [[assessment|assessment]] item if its distractors are implausible or trivially eliminable, and the generated items here were weakest exactly there. Distractor quality had the lowest specialist mean, the widest instruction-language contrast, and the weakest association with participant judgments of clarity (r = 0.339) — meaning raters reading for fluency would not have noticed the problem. The authors recommend specialist screening of distractor quality as a standing step even when the stem reads well, and distinguish linguistic acceptability, semantic fidelity and assessment-design quality from [[assessment-validity|educational validity]], which needs student response data that this study does not have.

## What this means for practice

- **Assessment designers.** In a low-resource language, prompt in the target language where possible, and treat the language of the prompt, not just the model, as a design variable worth testing.
- **Anyone using generated items.** Screen distractors separately from stems. Fluency-oriented review missed the weakest dimension here by a wide margin.
- **Program leads.** Do not substitute specialist review for student piloting: this corpus has no difficulty or discrimination data, so classroom readiness is unknown.
- **Researchers.** Report agreement, not just means. With ICC(A,1) = 0.241, a three-specialist panel produces a composite that is far less stable than its face validity suggests.

## Limitations

- **No generation-run replication.** Each configuration contributed six items from a single unrecorded generation run, so cells are not independent samples.
- **Three unanchored specialists.** No calibration, training or behavioral anchors, and observed absolute agreement was low.
- **Fixed, small corpus.** 48 items across eight settings limits what any contrast can support, and instruction-language assignment was not documented as randomized.
- **Participant ratings are not item-quality evidence.** Fluent wording was rated generously (67.0% in the top two categories) and no student responses exist.
- **Blinding unverified.** Whether specialists knew configuration labels cannot be established from the archive.

## Citation

Orynbekova, K., Meraliyev, M., Amirkumar, M., Talasbek, A., & Bogdanchikov, A. (2026). [*Multi-layer evaluation of LLM-generated multiple-choice questions in Kazakh: instruction-language associations, evaluation protocols, and specialist-identified failure modes*](https://doi.org/10.3389/feduc.2026.2002860). Frontiers in Education, 11. https://doi.org/10.3389/feduc.2026.2002860
