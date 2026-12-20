---
title: "How consistent is the algorithm? Examining the intra- and inter-rater reliability of LLM-based writing assessment"
created: "2026-12-20T17:15:14-05:00"
updated: "2026-12-20T17:15:14-05:00"
published: "2026-08-13"
type: article
authors: ["Bayan AlAmir"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1861960"
source_url: "https://doi.org/10.3389/feduc.2026.1861960"
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development]
methods: [quantitative-research]
discipline: [language learning, writing education]
level: [higher ed]
audience: [assessment professionals, instructors, researchers]
technology: [llm, generative-ai]
assessment: [automated-essay-scoring, rubrics]
sources: ["raw/papers/alamir-consistent-algorithm-examining-intra-inter-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [automated-essay-scoring, educational-measurement, generative-ai, human-in-the-loop-ai, language-learning, llm, quantitative-research, rubrics, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** AlAmir (2026) examines whether a [[llm|large language model]] can support [[automated-essay-scoring|automated essay scoring]] consistently, separating a model's stability across repeated evaluations from its agreement with human raters. In this [[quantitative-research|quantitative]] test-retest study, ChatGPT scored 192 essays written by Arab EFL learners against an institutionally mandated analytic [[rubrics|rubric]], then rescored the same essays three weeks later under similar conditions, with both rounds compared against ratings from experienced instructors. Consistency across rounds was high on weighted and continuous indices, highest for task achievement and organization and lowest for mechanics and grammatical accuracy. Agreement with human raters was more modest: exact category match was slight to fair, while agreement that allowed adjacent scores was moderate, and the model scored lower than instructors overall. The author interprets the pattern as evidence that [[generative-ai|generative AI]] scoring is dependable in relative terms while remaining short of interchangeability with human judgment, and links criterion-level variation to how concretely the rubric descriptors are worded.

## Key Findings
1. ChatGPT reproduced its own criterion scores closely across a three-week interval, with weighted kappa values in the substantial to almost perfect range.
2. Task achievement and organization were the most stable criteria, the two descriptors written in concrete, countable terms.
3. Mechanics and grammatical accuracy were the least stable, pointing to rubric wording that left more room for interpretation.
4. Exact agreement between the model and human instructors was slight to fair, though most discrepancies stayed within one score band.
5. The model scored essays lower than human instructors on every criterion and on the total, a severity pattern present in both rounds.
6. A two-pass workflow that corrected surface errors before judging content was offered as a practical route to steadier scoring, though it was not tested against a single-pass baseline.

## Stability across a three-week retest

Six experienced EFL instructors scored 192 essays from intermediate Arab EFL learners with an analytic rubric covering task achievement, grammatical range and accuracy, lexical resources, organization, and mechanics, each on a 0.5 to 2 scale in 0.5-point increments. ChatGPT, accessed through its web interface in August 2025, scored every essay twice, three weeks apart, each in an isolated chat session.

Intra-rater agreement was substantial to almost perfect on quadratic weighted kappa: task achievement reached 0.903, organization 0.871, lexical resources 0.795, grammatical range and accuracy 0.746, and mechanics 0.731. The total score showed a weighted kappa of 0.862 and an intraclass correlation of 0.892. Unweighted kappa for the total was far lower (0.392), which the author attributes to the wider range of total-score categories: exact matches become improbable even when ratings sit close together.

## Where agreement with human raters narrows

Against human scores, agreement fell to moderate on weighted indices. Quadratic weighted kappa was 0.594 for task achievement, between 0.422 and 0.455 for the other four criteria, and 0.555 for the total; intraclass correlations ran from 0.50 to 0.68 and reached 0.679 for the total. Exact agreement was slight to fair, with Cohen's kappa of 0.251 for task achievement and only 0.054 to 0.164 for the remaining criteria.

The disagreement was directional. Human instructors gave a mean total of 7.14, while the model averaged 5.57 in the first round and 6.06 in the second. The model scored lower than instructors in 67.2% of cases and higher in 21.4%, with under-scoring concentrated in lexical resources (72.4%) and organization (68.2%). An off-topic essay that both the model and teachers scored 0 in the first round received 2.50 in the second, when the model read a prompt about a favorite person as a childhood memory. For [[writing-education|writing education]] and [[language-learning|language learning]], the risk is a self-consistent but systematically harsher rater.

## Rubric wording and the two-pass workflow

Two explanatory threads run through the discussion. The mandated rubric used vague quantifiers such as "a few minor mistakes," and a Flesch-Kincaid analysis placed task achievement descriptors at 69 (fairly easy) while mechanics descriptors sat at 2 (very confusing). Criteria easier to read also showed higher consistency, both across rounds and against teachers, though the author flags this as exploratory, resting on five data points.

The two-pass protocol had the model correct spelling, punctuation, capitalization, and grammar errors first, then score content, lexical, and organizational quality on the corrected text. The reliability estimates compare final scores across rounds, not the two passes within a round, and no single-pass baseline was run. The study adds criterion-level reliability, a three-week interval, and a human comparison to a literature dominated by single-session, holistic designs, while leaving [[educational-measurement|educational measurement]] with an assessment-validity question that reliability alone cannot settle.

## What this means for practice

- **Instructors.** Treat model scores as a consistent second opinion rather than a replacement, since the model scored lower than teachers on every criterion, and keep [[human-in-the-loop-ai|human oversight]] on edge cases.
- **Assessment professionals.** Report criterion-level agreement with weighted indices, because a strong total can hide weak agreement on lexical resources or mechanics, and report severity alongside agreement.
- **Assessment designers.** Tighten descriptors where words carry the judgment, converting vague quantifiers into observable thresholds.
- **Educational technology developers.** Pin the model version and generation settings when a scoring procedure will be audited, because a web interface cannot guarantee the same model across sessions.
- **Researchers.** Compare single-pass and two-pass scoring, add other models and proficiency levels, and treat rubric readability as a testable predictor.

## Limitations

- The study used one model (ChatGPT) through a web interface without version locking, so the stability reported belongs to the deployed service rather than a fixed model.
- The sample is 192 short essays from intermediate Arab EFL learners in one institution.
- No single-pass baseline was collected, so the advantage claimed for the error-correction workflow is untested.
- Reliability only: validity, fairness, and bias were not examined.
- Second-pass essays had been corrected before higher-order scoring, adding variance the estimates partly absorb.
- The readability comparison rests on five criteria and is exploratory.

## Citation

AlAmir, B. (2026). [How consistent is the algorithm? Examining the intra- and inter-rater reliability of LLM-based writing assessment](https://doi.org/10.3389/feduc.2026.1861960). Frontiers in Education, 11, 1861960.
