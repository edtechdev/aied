---
title: "Optimizing large language model-driven automated essay scoring: Integrating linguistic features and prompt engineering to enhance scoring accuracy"
created: "2026-11-13T09:15:00-05:00"
updated: "2026-12-10T07:18:37-05:00"
type: article
page_kind: [evaluation]
research_method: [experiment]
evidence_context: educational
discipline: [language learning]
level: [higher ed, adult learning]
audience: [assessment designers, researchers, instructors]
sources: ['raw/papers/llm-automated-essay-scoring-prompt-engineering-2026.md']
source_url: "https://doi.org/10.1016/j.asw.2026.101145"
doi: "10.1016/j.asw.2026.101145"
source_depth: full text
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-13"
    agent: hermes-agent
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
verified: [citation, numbers, links]
foundations: [learning-design]
assessment: [automated-essay-scoring, automated-assessment, assessment-validity, educational-measurement]
technology: [llm, generative-ai, educational-nlp, prompt-engineering]
---

> **Synthesis:** Tao and Min (2026) ask what makes an [[llm|LLM]] agree with human raters when it scores EFL essays, and whether explicit linguistic measures add anything beyond the model's own judgment. Using Qwen 2.5-Max on 750 essays from the EF-Cambridge Open Language Database, graded A1 to C1, they compared five [[prompt-engineering|prompt designs]] on 250 essays, then added 45 automatic linguistic measures to the model's levels for 500 more. Scored calibration examples and a required rationale moved agreement from moderate to substantial, while a detailed [[rubrics|rubric]] on its own scored below the bare prompt. Adding linguistic features improved prediction beyond the model's level, with lexical measures contributing most. The authors treat prompt design as a validity question for [[automated-essay-scoring|automated scoring]], and the features as external evidence rather than an explanation of the model.

## Key Findings

1. A bare instruction produced only moderate agreement with human-assigned levels, and the model avoided both ends of the scale: just over half the essays were placed at level three, and only three reached level five.
2. Adding scored calibration examples was the strongest single-component improvement, raising agreement from 0.488 to 0.752.
3. Requiring a written rationale before the score reached 0.711 on its own, and the full combination of rubric, examples and rationale reached 0.829.
4. A detailed rubric on its own fell to 0.460, below the bare prompt, and under-scored 47.6% of essays.
5. Exact agreement with the benchmark level rose from 30.6% to 60.4% under the combined prompt.
6. Misplacements of two or more levels fell from 19.4% to 5.6%, and over-scoring and under-scoring both shrank rather than one being traded for the other.
7. Adding every linguistic feature to the model's level raised explained variance from 0.728 to 0.803, with lexical measures carrying most of that gain on their own.

## The five prompts and the grades they were measured against

The benchmark is not a fresh panel of raters. Every target label comes from the corpus: essays were submitted through EF Englishtown's online English course, graded by its teachers, and learners could only move up after a passing grade. The course's 16 levels map onto CEFR bands in blocks, so the labels encode one [[curriculum-design|curriculum]]'s progression decisions; a perfect score would mean reproducing those teachers, not matching an independent standard.

Against that target the study ran five prompt conditions on the same 250 essays, fifty per CEFR level across 68 topics. Prompt one asked only for a level. Prompt two added calibration examples from Cambridge ESOL benchmark scripts; prompt three added a detailed rubric built from the CEFR Written Assessment Grid; prompt four required a written rationale before the score; prompt five combined all three. The model was Qwen 2.5-Max, chosen partly for its openly licensed weights, partly for placing first on a Chinese text-understanding leaderboard.

Quadratic weighted kappa and an intraclass correlation describe agreement with the existing labels, which is consistency rather than correctness. A cross-tabulation of predicted against benchmark levels then splits error by size and direction, letting the paper show a prompt did not simply trade one bias for the other.

## Why scored examples beat a more detailed rubric

The counterintuitive result is that more rubric detail made things worse. The rubric-only prompt returned 0.460, under the bare prompt's 0.488, and its error profile was uglier, not merely noisier: exact agreement was 32.0% and under-scoring climbed to 47.6% of essays. The authors' reading is that a human-facing rubric describes criteria in the abstract and leaves interpretive room a model resolves inconsistently without an anchor for where the boundaries sit in real learner text.

Examples supply that anchor. Calibration scripts are real essays already placed at each level, so they show the model what an A1 or a C1 looks like rather than what a descriptor says it should look like. Requiring a rationale works from the inside, forcing the model to commit to criterion-based reasons before naming a level. The bare prompt's failure fits: it assigned 129 of 248 essays to level three, 52.0% of predictions, with six at level one and three at level five. A rubric read literally gives the model more criteria to match but no sense of the scale's endpoints.

The combined prompt fixed the compression. It spread scores across the range and lifted exact agreement at the bottom from 4.0% to 40.0% and at the top from 6.0% to 44.0%, while reaching 88.0% at level two, 72.0% at level three and 58.0% at level four. The headline figure improved by 69.8% over the bare prompt. Prompt design is therefore validity-relevant, not cosmetic: under the bare prompt 96.0% of level-one essays were over-scored and 94.0% of level-five essays under-scored, which in [[writing-education|writing instruction]] means beginners routed upward and advanced students held back.

## What the linguistic measures add, and what they do not

The second experiment asks whether observable properties of text predict the benchmark level without the model's score. Five hundred essays, one hundred per level across 46 topics, were scored and entered into a logistic regression with 45 measures grouped into five families: lexical diversity and sophistication, syntactic complexity, fine-grained dependency, verb-argument constructions, and cohesion. Seven models compared the level alone, the level plus each family, the level plus everything, and features with no level.

The level alone explained 0.728 of the variance. Adding all features took that to 0.803; lexical features alone reached 0.768 and the fine-grained syntactic and verb-argument measures 0.763, while syntactic complexity reached 0.737 and cohesion 0.726, the one family that failed to beat the level-only model. Features without the model's level collapsed to 0.580. The pattern is complementarity rather than substitution: hand-built indices are not made obsolete by an LLM, they add information its holistic judgment does not carry.

In the best-fitting model three measures had positive and significant coefficients — passive nominal subjects per clause, adverbial clauses per clause and mean clause length — while moving-average type-token ratio, concreteness and all-causal cohesion were negative. The negative lexical coefficients are the interesting ones: once the model's level is in the equation, denser and more concrete wording predicts a lower benchmark band, a result that only appears when features are tested against a model score rather than instead of one. The features are external evidence about the text, not a window into why Qwen chose a level, so the gain is interpretability of the prediction, not transparency of the model.

The study also pushes against the assumption that newer models simply score like humans, extending the hybrid design from GPT-family models to another architecture and putting prompt comparison and feature modeling in one design. Its own result is a caution: a strong model under a badly specified prompt was less consistent than the same model with better anchors — the lesson recent EFL studies report when strong models produce lower, unstable scores.

## What this means for practice

- **Instructors.** Run essays you have already graded through the exact prompt you intend to use, and read the level-by-level tally before trusting any output; a scorer that never returns A1 or C1 is compressing your range.
- **Instructional designers.** Build the prompt from scored anchor scripts and a required rationale first, then add rubric text only where it improves agreement on your own calibration set; unanchored rubric detail made agreement worse here.
- **Administrators.** Use a holistic level for placement or triage, and route borderline essays to a human reader; this measures agreement with one curriculum's grades, not course readiness.
- **Faculty developers.** Ask for the calibration scripts and a sample of disagreements alongside the headline figure, and read both with the raters; a single kappa hides which levels the system misses.
- **Researchers.** Report the error profile — how many essays are two or more levels off, and in which direction — next to the aggregate figure; the bare prompt looked moderate only until its errors were counted.

## Limitations

- Only a holistic CEFR level was predicted, so the design cannot show whether the hybrid improves grammar, coherence, content, organization or argumentation — the dimensions a [[teacher-role|teacher]] would act on.
- The benchmark is the corpus's own teacher-assigned level, tied to progression through one online curriculum, and the labels were inherited rather than independently double-scored.
- One corpus and one model version were used. Qwen 2.5-Max scores are a snapshot, and neither cross-model comparison nor version-controlled replication was attempted.
- Topic and learner background were not stratified or modeled, so some variance credited to the features may be task or first-language variation rather than proficiency.
- Repeated scoring was not tested, so test–retest stability on the same prompt is unknown — a real concern for a stochastic scorer.
- Neither teacher nor learner feedback was collected, so statements about classroom usefulness, including any use of rationales for [[feedback|feedback]], are projections rather than demonstrated effects.

## Citation

Tao, R., & Min, S. (2026). [*Optimizing large language model-driven automated essay scoring: Integrating linguistic features and prompt engineering to enhance scoring accuracy*](https://doi.org/10.1016/j.asw.2026.101145). *Assessing Writing, 71*, 101145.
