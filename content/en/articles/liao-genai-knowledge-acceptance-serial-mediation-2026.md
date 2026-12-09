---
title: "Gen-AI knowledge and students’ acceptance orientation: the serial mediating roles of application competence and ethical awareness"
created: "2026-12-02T13:05:00-05:00"
updated: "2026-12-02T13:05:00-05:00"
type: article
published: "2026"
doi: "10.3389/fpsyg.2026.1854932"
sources: ['raw/papers/liao-genai-knowledge-acceptance-serial-mediation-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
level: [higher ed, undergraduate]
audience: [researchers, instructors, curriculum designers]
pedagogy: [self-efficacy, self-regulated-learning, student-ai-interaction]
technology: [generative-ai, llm, technology-acceptance-model]
assessment: [self-report-measures, educational-measurement]
methods: [quantitative-research]
foundations: [ai-literacy, academic-integrity]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Liao asked 483 university students across three Guangxi [[higher-ed|universities]] how well they understand [[generative-ai|generative AI]]'s limitations, how capable they feel applying it, how alert they are to its ethical risks, and how favorably they regard it. Knowledge of limitations was only weakly related to acceptance, yet its association ran through two routes: a student's felt [[self-efficacy|application competence]] and their ethical awareness, which also chained in sequence. The direct tie between knowledge and acceptance disappeared once both were in the model. Because the data are one cross-section and the reversed orderings fit equally well, the study describes a pattern of association rather than a developmental sequence — a [[educational-measurement|measurement]] and [[curriculum-design|curriculum]] argument more than evidence that teaching one thing produces the next.

## Key Findings

1. **Knowledge of AI's limits was the weakest predictor of acceptance.** Of the six pairwise associations among the four constructs, knowledge and acceptance orientation were the least related; ethical awareness and acceptance were the most.
2. **The association ran through competence and [[ethics]], not directly.** Indirect paths carried 87.3% of knowledge's total association with acceptance, and what remained once both mediators were in the model was not distinguishable from zero.
3. **Felt competence carried the largest share.** The route through application competence accounted for 40.0% of the total association, and the route through ethical awareness for 30.2%.
4. **The serial chain existed but was the smallest of the three.** Knowledge to competence to ethical awareness to acceptance carried 17.1% of the total, while the direct path carried 12.7%.
5. **Ethical awareness, not technical skill, tracked acceptance most closely.** Its association with acceptance orientation was the strongest in the model, ahead of application competence and well ahead of knowledge.
6. **Other orderings fit the data just as well.** Reversing the two mediators produced a significant serial association of its own, and so did a model that put ethical awareness ahead of both knowledge and competence; nothing in a single cross-section ranks the three.
7. **The model explained about a third of acceptance.** It accounted for 36.1% of the variance in acceptance orientation, 22.2% in ethical awareness and 18.7% in application competence.
8. **Experience tracked competence; gender did not.** Prior AI-related education, then usage frequency, then academic year were the covariates associated with application competence; gender was indistinguishable from zero on all three outcomes.

## What acceptance orientation is, and why knowledge does not carry it

The outcome here is deliberately broad: seven items covering perceived importance, usefulness and benefits, ease of use, willingness to learn AI-related technologies, and confidence in learning new tools. Its content echoes the [[technology-acceptance-model|technology acceptance model]] — usefulness, ease of use — plus dispositional items about learning and confidence. It is not a behavioral intention measure and says nothing about whether a student actually uses AI responsibly — a distinction the author keeps visible. That breadth makes the construct evaluative and dispositional, and the pattern follows: students reported high levels on everything (knowledge 4.04, competence 3.99, ethical awareness 4.25, acceptance 4.10 on five-point scales), so the variation of interest lies in how they hang together, not in how much of each students have. Knowing that a [[llm|language model]] fabricates references is declarative knowledge; it tells you nothing about whether you can catch a fabrication in your own draft, and the data show exactly that gap. Knowledge correlated 0.249 with acceptance, the weakest of the six pairs, while ethical awareness correlated 0.495. The author's [[ai-literacy|AI literacy]] framing — knowledge, skills, attitudes, values, ethics — supplies the reason: the dimensions are conceptually distinct, and a curriculum that only moves the knowledge dimension has little purchase on the others.

## The serial chain and its two side doors

The path model estimates six associations among the composite scores, adjusted for gender, academic year, usage frequency and prior [[ai-education|AI education]]. Coefficients are unstandardized. Knowledge was associated with application competence at 0.308 and, separately, with ethical awareness at 0.181. Competence was associated with ethical awareness at 0.332 and with acceptance at 0.266; ethical awareness was associated with acceptance at 0.344. The direct knowledge-to-acceptance path was 0.026 with an interval spanning zero. Decomposed, the total indirect association of 0.179 splits into 0.082 through competence alone, 0.062 through ethical awareness alone, and 0.035 through both in that order. The author is careful about what the competence-to-ethics link means, and offers the obvious counter-reading: frequent, confident use can normalize shortcuts as easily as it can sharpen judgment. The positive sign here is attributed to how competence was operationalized — the seven items include cross-verifying generated content and judging a system's limits, not just [[prompt-engineering|prompting]] fluently. That is a measurement choice doing theoretical work, and it is the most contestable move in the paper: a competence scale built around speed and output quality might well reverse the sign.

## What one cross-section can and cannot separate

The four-factor measurement model fits acceptably (a chi-square to degrees-of-freedom ratio of 2.397, RMSEA 0.054, SRMR 0.051, CFI 0.915, TLI 0.904), and the constructs are empirically distinguishable: the heterotrait-monotrait ratios run from 0.329 to 0.596, comfortably under the 0.85 ceiling. Convergent validity is weaker than that picture suggests. Average variance extracted falls between 0.408 and 0.455 for all four constructs, every one below the conventional 0.50, with standardized loadings from 0.576 to 0.759, so each item shares less than half its variance with its own construct — for a study about separating knowledge from competence from ethics, an awkward place to lose precision. Common-method diagnostics are reported but not decisive: the first unrotated component takes 29.89% of variance and variance inflation factors run 1.184 to 1.504. More fundamental is the design. The path model is saturated over the four [[self-report-measures|self-report]] composites, so global fit cannot rank orderings, and both alternative specifications produce significant serial associations of their own. Statistically, knowledge-first, ethics-first and competence-first are the same model wearing different labels. Two multivariate outliers were flagged and retained, error variance was heterogeneous in the competence and ethical-awareness equations, and no university or classroom identifiers were available, so clustering across the three campuses could not be assessed.

## What a curriculum should sequence

Read as a design argument rather than a causal one, the pattern still says something about order. If the goal is favorable, informed orientation toward generative AI, the leverage sits in the two middle constructs, and both are teachable in ways that a lecture on [[hallucination-risk|hallucination]] is not. Competence here means formulating prompts, choosing tools and verifying outputs: practice with feedback, not exposition. Ethical awareness means norms, legality, privacy, copyright, accountability and shared responsibility, assessed as content rather than left to emerge. The covariate results sharpen this: prior AI-related education was associated with substantially higher perceived competence (0.224) while usage frequency alone was associated with far less (0.094), which is what you would expect if unstructured exposure builds familiarity without building evaluative skill. Academic year moved the other way on ethics, at −0.062, so students further along were not more ethically alert than first-years. That undercuts any assumption that maturity or disciplinary socialization handles the ethical dimension on its own. A defensible sequence is therefore hands-on work with verification built in, explicit ethical framing alongside it, and uptake treated as a downstream outcome rather than a target — while conceding that the study cannot show the sequence is necessary, only that this ordering is coherent with the associations observed.

## What this means for practice

- **Instructors.** Do not count a lecture on model limitations as AI literacy. Knowledge was the weakest link to acceptance in this sample; pair every explanation of a failure mode with a task that requires students to detect that failure in real output.
- **Curriculum designers.** Build ethical awareness as assessed content — privacy, copyright, disclosure, accountability — rather than assuming it follows from technical competence or from students' advancing year.
- **Faculty developers and administrators.** Structured AI education, not raw access, was what tracked perceived competence. Provide guided, disciplined practice rather than simply licensing tools and hoping familiarity accumulates.
- **Assessment designers.** Treat self-reported competence as a perception, not a skill. If a program's claim is that students can verify outputs, it needs a performance task, because this study's competence measure is a belief about oneself.

## Limitations

- **Cross-sectional and single-source.** All four constructs were self-reported by the same students at one time point, so shared method variance and social desirability remain live alternatives to every association reported.
- **Convenience sample.** 483 valid responses from 629 submissions (76.79%) at three universities in Guangxi, recruited through instructors via messaging groups; the invitation denominator is unknown, so no response rate can be computed and self-selection toward AI-interested students is likely.
- **Weak convergent validity.** Average variance extracted was below 0.50 for all four constructs, and two acceptance items showed local dependence, so the constructs are less cleanly separated than the discriminant-validity results imply.
- **Ordering is not identified.** The saturated path model makes the hypothesized sequence observationally equivalent to reversed and reordered alternatives, all of which were significant; the serial mediation language describes covariance, not development.
- **Unmodeled clustering and diagnostics.** No university or classroom identifiers were available, two multivariate outliers were retained rather than excluded, and heteroscedasticity was present in two of the three equations.
- **Power is conditional.** The retrospective simulation estimated 80.7% power for the serial path at the achieved sample under a 50% attenuation scenario, dropping to 44.6% at 300 cases; these figures rest on assumed normal, independent estimation errors rather than the full latent model.

## Citation

Liao, H. (2026). [*Gen-AI knowledge and students’ acceptance orientation: the serial mediating roles of application competence and ethical awareness*](https://doi.org/10.3389/fpsyg.2026.1854932). Frontiers in Psychology, 17. https://doi.org/10.3389/fpsyg.2026.1854932
