---
title: "Best of both worlds: combining LLMs and traditional ML for automated scoring of an open-response situational judgment test"
created: "2026-12-21T11:05:25-05:00"
updated: "2026-12-21T11:05:25-05:00"
published: "2026-04-28"
type: article
authors: ["Cole Walsh", "Susha Suresh", "Rodica Ivan"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1756673"
source_url: "https://doi.org/10.3389/feduc.2026.1756673"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [assessment designers, assessment professionals, researchers]
technology: [llm, machine-learning]
assessment: [automated-assessment, assessment-validity]
ethics: [explainable-ai]
sources: ["raw/papers/walsh-best-both-worlds-combining-llms-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, automated-essay-scoring, equity-in-ai-education, explainable-ai, llm, machine-learning, prompt-engineering, psychometrically-aware-ai, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Walsh et al. (2026) test whether an [[automated-assessment|automated assessment]] system for the Casper situational judgment test can match trained human raters by dividing the work in two. Large [[llm|language models]] judge one construct-relevant feature at a time for each open response, and a traditional [[machine-learning|machine learning]] regressor aggregates those features into a 1 to 9 score. Both halves rest on human-labeled data, so each carries its own [[assessment-validity|validity evidence]]. In their [[quantitative-research|quantitative evaluation]], judges agreed with humans as well as humans agreed with each other on most features, and the regressors performed comparably to or better than the human benchmark. Separation also buys [[explainable-ai|explainability]]: every score traces to a small set of readable features whose weights can be tuned by question type. The qualification is score compression toward the middle of the scale and a text-only test.

## Key Findings

1. A two-part pipeline separates feature extraction from score prediction, with judges labeling one feature at a time and a regressor combining them.
2. Prompt-optimized judges agreed with human evaluators as well as human evaluators agreed with each other on most features.
3. Ordinal features drew more reliable agreement than binary features, which humans and judges both applied inconsistently.
4. Item analysis removed two features, one redundant with low interpretation and one poorly agreed despite tracking human ratings.
5. Interaction terms and question-context weights improved prediction over plain ordinal encoding.
6. Every regression variant performed comparably to the human benchmark, yet scored slightly harsher and avoided the top of the scale.
7. Fairness comparisons across demographic groups could not be resolved because most groups were too small.

## How the dual architecture divides the work

Casper poses open-ended scenarios about how respondents would act. Each test has 22 questions, each response is scored on a 1 to 9 Likert scale, and raters work without an analytical rubric, relying on their own subjectivity, making the construct measurable but hard to decompose. The authors began with nine features from a mixed-methods content analysis, added six from rater interviews, and asked eight subject matter experts to trim the fifteen to a 12-feature codebook.

Ground truth came in two phases. Eight experts rated 844 responses from 12 scenarios, with 256 (30%) rated twice; ten experienced raters, selected on agreement with those experts, then rated 704 responses from 10 scenarios, with 218 (31%) rated twice. Judges were built per feature, prompted with scenario instructions, exemplars and a feature definition. Rather than hand-tuning [[prompt-engineering|prompt engineering]], the authors optimized each judge with DSPy and carried three pretrained models (Gemini 2.5 Flash, GPT-4o mini, Claude 3.7 Sonnet) into evaluation.

## Where judges match humans and where features collapse

Human agreement was only moderate. Most ordinal features agreed more reliably in the second phase, while all four binary features fell below 0.25. OTHER-ASP exact agreement was so poor that the authors used overlap instead. Two redundancy findings shaped modeling: when a respondent misunderstood the scenario, 92% of those responses also showed limited interpretation, so that feature was dropped; and the count of other aspects demonstrated tracked scores closely, so it was kept as a count rather than one-hot labels.

On the held-out test set, the strongest judge was comparable to humans on four features (justification, perspectives, intended aspect, critical thinking) and superior on four (commitment, vagueness, disrespect, creativity); interpretation, repetition and other aspects fell short. Claude 3.7 Sonnet led on six of eleven features. Agreement is lower than in [[automated-essay-scoring]] because it indexes input features rather than final scores, and the construct is subjective by design.

## From features to scores: weighting and compression

The second component used GPT-4o mini features and an Extra Trees regressor, trained on 675 responses. Three variants were compared: plain ordinal encoding, latent engineering (squared terms, interactions and composite indices), and context-aware weighting that classified each question as recollection, hypothetical action, value judgment or situation adaptation before adjusting weights. Latent engineering improved accuracy (exact agreement 0.29 and mean absolute error 1.29 against 0.24 and 1.33 for plain encoding), while context-aware weighting raised adjacent agreement to 0.70 at a small cost in exact agreement. The human benchmark, from 3,500 double-rated responses, was 0.25 exact, 0.65 adjacent and 1.28 mean absolute error.

The context-aware model averaged slightly lower than humans, placed 65.1% of responses in the middle three score points against 47.3%, and never returned a score above 7. Group-level tables show consistently lower model scores, and the study could not compute effect sizes, leaving differential scoring open for [[equity-in-ai-education|equity]] analysis. Separating the components yields per-feature agreement evidence and makes weights a design choice, the procedural form of [[explainable-ai|explainability]] that suits [[psychometrically-aware-ai]] practice.

## What this means for practice

- **Assessment designers.** Define features as multi-level descriptors where possible; binary labels with fuzzy boundaries produced the weakest agreement.
- **Assessment professionals.** Benchmark against double-rated human pairs on the same items, and report feature-level and score-level agreement separately.
- **Educational technology developers.** Keep extraction and aggregation separate so weights can change by question type without touching judge prompts.
- **Institutions.** Treat scale compression and thin subgroup samples as operational risks; a scorer that never returns the top of the scale shifts borderline decisions.
- **Researchers.** Replicate fairness analyses with larger groups and with responses outside the tuning set before treating these figures as evidence of readiness.

## Limitations

- Only text-based scenarios with typed responses were studied; video formats are untested.
- Judges used pretrained models on the cheapest tier of three providers, with no fine-tuning or comparison against deep learning scorers.
- Judge non-determinism was observed anecdotally rather than measured, and adversarial robustness was not tested.
- The regressor used only the expert-labeled subset, and subgroup sizes were too small for precise fairness estimates.
- The reasoning outputs the authors treat as validity evidence were collected but not inspected.
- The authors are employed by Acuity Insights, the developer of Casper; data are not publicly available.

## Citation

Walsh, C., Suresh, S., & Ivan, R. (2026). [Best of both worlds: combining LLMs and traditional ML for automated scoring of an open-response situational judgment test](https://doi.org/10.3389/feduc.2026.1756673). Frontiers in Education, 11, 1756673.
