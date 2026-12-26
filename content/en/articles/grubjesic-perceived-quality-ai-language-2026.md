---
title: "Perceived Quality and Source Attribution of AI-Generated and Teacher-Authored English Language Assessment Questions: An Exploratory Study"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/grubjesic-perceived-quality-ai-language-2026.md"]
authors: ["Iva Grubješić", "Vedran Juričić", "Krunoslav Hajdek"]
venue: "Education Sciences"
doi: "10.3390/educsci16122145"
source_url: "https://www.mdpi.com/2227-7102/16/12/2145"
evidence_context: educational
page_kind: [evaluation]
research_method: [user study]
methods: [quantitative-research]
discipline: [english education]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, administrators, researchers]
foundations: [human-ai-collaboration]
pedagogy: []
technology: [llm, generative-ai]
assessment: [automated-question-generation, assessment-validity, item-response-theory, educational-measurement, ai-detection]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Grubješić, Juričić, and Hajdek (2026) compared twenty ChatGPT-generated and twenty teacher-authored English grammar and vocabulary multiple-choice questions, answered and rated by 78 undergraduates in an English for Specific Purposes course at a Croatian university. The 40-item bank crossed source, intended difficulty and item type, and students knew a comparison was running but not which questions came from where. Crossed random-effects models showed higher accuracy on the AI-generated set that was not reliable once item variability was modeled, and rating differences in clarity, unambiguity and difficulty that did not survive correction. Source attributions gave no indication of the true author. The authors conclude that favorable student perceptions and fluent wording are not evidence of measurement quality.

## Key Findings

1. **The accuracy lead did not survive item-level analysis.** AI-generated questions were answered correctly more often, but treating items as a random effect removed the difference.
2. **One corner of the bank carried the whole gap.** The advantage sat in ten basic vocabulary items that named everyday computing terms rather than design terminology.
3. **Objective item statistics gave neither set an edge.** Discrimination, Rasch fit and distractor functioning differed only within sampling noise, and both sets contained weak items.
4. **Students rated the AI questions clearer, less ambiguous and easier.** None of those differences survived Holm correction across the five rating scales.
5. **Clarity ratings followed correctness.** Questions students had just answered correctly were rated clearer, so part of the perceived advantage reflected ease.
6. **Source attributions did not track authorship.** AI-generated questions were credited to a human more often than teacher-authored ones.
7. **Clearer questions went to the teacher in students' minds.** Controlling for perceived clarity erased the difference in attribution between sources.

## The accuracy gap sat in basic vocabulary

Students answered 69.6% of AI-generated questions correctly against 61.0% of teacher-authored ones, a descriptive gap of 8.6 points. The mixed model did not confirm it: with crossed random intercepts for students and items, the source effect was OR = 1.81, 95% CI [0.78, 4.24], p = 0.173. Item intercepts varied far more than student intercepts, so a gap that looks large in raw percentages cannot be separated from item sampling. A chi-square test that treated all 1,560 responses as independent returned p < 0.001, the error the design was meant to avoid.

The gap sat in basic vocabulary. Those items were answered correctly 82.8% of the time when AI-generated and 66.9% when teacher-authored, while advanced items were nearly identical (56.4% and 55.1%) and basic grammar was close. Removing the ten basic vocabulary items left 63.6% against 62.2% (OR = 1.12, p = 0.81), so five items per source carried the effect. Those items also differed in content: the [[llm|model]] tested everyday computing terms such as export and backup, the teacher tested design terms such as contrast and resolution, and difficulty was assigned in advance rather than measured.

## Item statistics showed no clear edge

Classical item analysis covered the criteria that matter for test quality rather than student appeal. Mean discrimination was 0.22 for teacher-authored and 0.25 for AI-generated items (difference 0.04, 95% CI [−0.06, 0.13], p = 0.47), and corrected point-measure correlations that account for which items each student saw gave the same picture. Seven teacher-authored and eight AI-generated items fell below the 0.20 benchmark for weak discrimination; two and one had negative values, and one AI-generated item was answered correctly by all 39 students, leaving its discrimination undefined.

Distractor functioning pointed the same way, imprecisely. The AI set had more non-functional distractors, chosen by fewer than 5% of respondents (40% against 30% of 60 distractors), but the difference was not significant (p = 0.32). It also held more very easy items (five against three) and more very difficult ones (three against two). Rasch fit was acceptable for nearly all items, and test reliability was modest at 0.66. The authors stress the precision limit: with 20 items per source and 39 responses per item, the comparison had 80% power only for differences around d = 0.9, so a null result is not evidence that the sets were equivalent.

## Ratings of clarity tracked ease

Perceived quality ran in a different direction from the item statistics. In the source-only cumulative link mixed models, AI-generated questions were rated clearer (OR = 2.50, 95% CI [1.13, 5.53], p = 0.032), less ambiguous (OR = 1.81, 95% CI [1.07, 3.05], p = 0.030) and easier (OR = 0.50, 95% CI [0.29, 0.87], p = 0.017). None of these effects survived Holm correction across the five source effects; adjusted p values were 0.12 for clarity and unambiguity and 0.085 for difficulty. Distractor quality did not differ (OR = 1.13, p = 0.52), and that null is uninformative because the interval permits small differences in either direction.

The ratings also followed item difficulty. Students rated questions they had just answered correctly as clearer (OR = 2.19), less ambiguous (OR = 1.70) and easier (OR = 0.47). When each item's proportion correct was added to the models, the source effects for clarity (OR = 1.95, p = 0.061) and unambiguity (OR = 1.52, p = 0.057) fell below significance, while perceived difficulty remained (OR = 0.61, p = 0.029). The authors read this as evidence that students partly reported ease as clarity. Fluency is not [[assessment-validity|validity]]: an item can feel clear because its context cues the key or its distractors are easy to dismiss, and those features reduce the information it yields.

## Attributions followed clarity, not authorship

Students could not identify the source of the questions. Just over a quarter of ratings (27.1%) were "cannot judge", and the rest leaned toward human authorship: AI-generated questions were attributed to a human 48.1% of the time against 25.5% to AI, while teacher-authored questions split 38.1% human and 34.2% AI. The mixed model put AI-generated items closer to the human end of the scale (OR = 0.60, 95% CI [0.38, 0.95], p = 0.033, Holm p = 0.12). Per-student discrimination sat below chance (mean AUC = 0.435), and a bootstrap that resampled both students and items returned [0.355, 0.507]. A [[ai-detection|source-detection]] task without a forced choice therefore shows attributions pointing the wrong way, but the reversal itself is not firmly established.

Attributions tracked perceived quality closely. At item level, mean clarity and mean attribution correlated ρ = −0.70, and the association held within the teacher-authored (ρ = −0.71) and AI-generated (ρ = −0.65) sets. Adding clarity to the model of attribution removed the source effect (OR = 0.89, p = 0.41), with both within-student and item-mean clarity remaining strong predictors. The authors caution that this is correlational, that both ratings came from the same student at the same moment, and that shared impression may drive the association. The pattern fits earlier work in which readers treated grammatical mastery as a human sign and credited fluent text to people.

## What this means for practice

- **Instructors.** Pilot [[automated-question-generation|AI-drafted items]] on students and compute difficulty, discrimination and distractor uptake before use; do not let a specified difficulty level in the prompt stand in for a check.
- **Assessment designers.** Treat the two questions separately, because a set that reads clearly and scores well can still fail to separate stronger and weaker learners. Agreement with no difference is not agreement of quality.
- **Administrators.** Do not read student approval as a quality signal when approving AI-assisted item banks, and fund the piloting step that [[human-ai-collaboration|human–AI collaboration]] on assessment requires.
- **Researchers.** Model items as random effects and report item statistics beside learner ratings, because treating every response as independent turned this null into a significant difference.

## Limitations

- Two item sets of 20 each, from one teacher and one model with one prompt, used unedited; the sets differed in grammatical targets and vocabulary topics, so source is confounded with content.
- The teacher-authored items came from existing course materials and were adjusted after outside review, while the AI items were generated for the study, so source means the sets as prepared, not authorship alone.
- 78 students from one technology-oriented program at one Croatian university, all non-expert raters, with a short test whose reliability was 0.66.
- Each quality dimension was a single newly written item rated straight after answering, so ratings may reflect a general impression of the question and cannot establish causal direction.
- Students knew the study compared AI and teacher questions, which may have sharpened attention to stylistic cues and shaped both ratings and attributions.

## Citation

Grubješić, I., Juričić, V., & Hajdek, K. (2026). [*Perceived Quality and Source Attribution of AI-Generated and Teacher-Authored English Language Assessment Questions: An Exploratory Study*](https://doi.org/10.3390/educsci16122145). *Education Sciences*, 16(12), 2145.
