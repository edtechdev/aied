---
title: "When measurement meets machine learning: interpretability and scalability in modelling item difficulty for language assessment"
created: "2026-12-21T14:27:52-05:00"
updated: "2026-12-21T14:27:52-05:00"
published: "2026-03-12"
type: article
authors: ["Karen J. Dunn", "Lucy Skidmore", "Thomas Rogers"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1740237"
source_url: "https://doi.org/10.3389/feduc.2026.1740237"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
discipline: [learning sciences]
audience: [assessment designers, assessment professionals, researchers]
technology: [machine-learning, educational-nlp]
assessment: [item-response-theory, assessment-validity, educational-measurement]
ethics: [explainable-ai]
sources: ["raw/papers/dunn-measurement-meets-machine-learning-interpretability-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, assessment-validity, educational-measurement, educational-nlp, explainable-ai, item-response-theory, machine-learning, psychometrically-aware-ai]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Dunn, Skidmore and Rogers (2026) map how two traditions for estimating the difficulty of language test items, [[educational-measurement|educational measurement]] and [[machine-learning|machine-learning]], converge and diverge on a single trade-off between interpretability and scalability. The paper is a mini review drawing on applied measurement and computational linguistics rather than reporting new data. It compares [[item-response-theory|item response theory]] and Rasch models, explanatory item response theory, text-based prediction built on [[educational-nlp|natural language processing]], and hybrid ML-IRT models against two criteria: how far a model's parameters can be tied back to the construct, and how far estimation of difficulty can be automated. Traditional measurement supports [[assessment-validity|construct validity]] arguments but needs large amounts of pre-test data, so new items cannot be published at scale; text-based models are the most scalable and the least interpretable, and hybrid models fall between the two. The authors conclude that hybrid approaches are promising yet dependent on indirect, post-hoc explanation, and that high-stakes uses such as migration and university entry raise the burden of proof for [[explainable-ai|explainable AI]].

*This page summarizes a review. It reports no new primary data: the authors synthesize Rasch and IRT models, explanatory IRT, text-based machine learning and hybrid ML-IRT into a heuristic of interpretability and scalability for language assessment.*

## Key Findings
1. Difficulty modeling faces a trade-off between explaining item difficulty in construct terms and predicting it at scale.
2. Rasch and item response theory estimate difficulty precisely but depend on large volumes of authentic responses and pre-test exposure.
3. Explanatory item response theory adds item features as predictors, gaining generalizability while adding complexity and pre-specification burden.
4. Text-based models predict difficulty from item wording and are the most scalable family reviewed, yet also the least interpretable.
5. Hybrid ML-IRT models sit between measurement and text-based approaches on both interpretability and scalability.
6. The authors hold that validation frameworks built for traditional measurement may not be sufficient for ML-enhanced alternatives.

## Two criteria for judging difficulty models
The review organizes the field around two criteria of [[educational-measurement|educational measurement]]. Interpretability is the degree to which transparency is built into the measurement approach: the simplicity and parsimony of the model, and the inferential scaffolding that links the latent trait to the tasks test-takers complete. It supports construct validity arguments, operational trust and fairness, and allows sources of bias to be examined. Scalability is the degree to which production of difficulty parameters can be automated, meaning the response data and processing steps needed to extract expected response patterns.

## Measurement traditions and the explanatory turn
Rasch models and close extensions estimate item and person parameters within a probabilistic model and formally link a single ability dimension to difficulty. Many-facet extensions account for raters, forms and task types, but emphasis stays on estimating rather than explaining difficulty. The authors distinguish a model-oriented philosophy, which preserves the Rasch model and treats departures as distortion of the latent variable, from a fit-oriented philosophy that adapts the model to the data through broader IRT extensions. Those extensions lead toward explanation without supplying it.

Explanatory item response theory makes the move explicit. The linear logistic test model constrains difficulty to linear combinations of item design features under an assumption of zero error; later versions add an error term or treat item features as fixed-effect covariates in a generalized linear mixed model. Such models yield generalizable insight and reduce dependence on pilot data, but require item features to be hypothesized in advance, which is resource intensive.

## Text-based prediction and hybrid ML-IRT
Text-based approaches reframe difficulty as a prediction problem: a model is trained on item text and difficulty labels, then estimates a new item's difficulty from its wording. Features range from interpretable linguistic features to contextual embeddings used with transformer architectures, and embedding-based models achieve the highest predictive accuracy. Scalability is highest of the four families because no pre-testing is required once trained. Interpretability varies with features and architecture, and the most accurate NLP models tend to be the most complex; post-hoc tools such as SHAP give only a small window of insight.

Hybrid ML-IRT models combine the traditions. One strategy aligns a model's function with explanatory IRT assumptions; another trains an unconstrained model and maps its predictions onto an IRT proxy. Hybrids gain interpretability over text-based models because predictions link to latent parameters, and need far less pre-testing than measurement-based models. Yet their embeddings remain hard to connect to construct-specific features, so explanations stay somewhat intangible. The review treats this as the most [[psychometrically-aware-ai|psychometrically aware]] direction and links it to [[adaptive-learning|adaptive testing]].

## Tensions and what the review adds
The heuristic is not a ranking. Each family contains adaptations whose position shifts with parameterisation, feature selection and model complexity, and the scope is only item difficulty. The authors argue that the burden of proof for [[assessment-validity|construct validity]] is higher when interpretability is low, and that validation frameworks designed for traditional measurement may need reconsideration for ML-enhanced alternatives.

## What this means for practice
- **Assessment designers.** Document which construct features a difficulty model can support before it replaces piloting, and plan the validity evidence required.
- **Assessment professionals.** Where pre-testing is reduced, add independent checks such as seeded items, drift monitoring and bias review.
- **Educational technology developers.** Report the interpretability cost of embedding-based predictors alongside accuracy so developers can judge whether the gain is usable.
- **Researchers.** Develop item features that are both predictive and grounded in measurement theory, and test them on language assessment data.
- **Policymakers.** Require construct-level justification before lower-interpretability models inform decisions in migration and citizenship testing.

## Limitations
- The paper is a mini review, so coverage of the four families is illustrative, not exhaustive.
- No empirical comparison or new data is reported; positions on the heuristic are judgments.
- The scope is limited to item difficulty, leaving discrimination, (pseudo-)guessing and other parameters aside.
- The hybrid ML-IRT literature is nascent, with relatively few language assessment studies, so claims about it rest on early work.

## Citation

Dunn, K. J., Skidmore, L., & Rogers, T. (2026). [When measurement meets machine learning: interpretability and scalability in modelling item difficulty for language assessment](https://doi.org/10.3389/feduc.2026.1740237). Frontiers in Education, 11, 1740237.
