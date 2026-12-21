---
title: "Personality traits in female entrepreneurship: AI-based assessment vs. self-perception biases and tailored educational intervention"
created: "2026-12-21T13:45:20-05:00"
updated: "2026-12-21T13:45:20-05:00"
published: "2026-03-25"
type: article
authors: ["Beatriz Abad-Villaverde", "Juan Manuel Tuñas Martín", "María Beunza", "María Cruz Díaz de Terán", "Andrés Mejia-Villa", "Francisco Malavé"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1734541"
source_url: "https://doi.org/10.3389/feduc.2026.1734541"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [business education]
level: [higher ed]
audience: [administrators, assessment designers, instructors, researchers]
pedagogy: [self-efficacy, social-emotional-learning]
technology: [educational-nlp]
assessment: [self-report-measures, assessment-validity]
ethics: [bias-mitigation]
sources: ["raw/papers/abad-villaverde-personality-traits-female-entrepreneurship-assessment-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, bias-mitigation, career-development-and-readiness, educational-nlp, higher-ed, psychometrically-aware-ai, quantitative-research, self-efficacy, self-report-measures, social-emotional-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Abad-Villaverde et al. (2026) examined whether personality facets inferred by artificial intelligence align with self-reported entrepreneurial confidence and self-perception among university students, and whether those patterns differ by sex. In a cross-sectional [[quantitative-research|quantitative study]] of 409 students from a multinational sample, self-confidence on the Entrepreneurial Mindset Profile was correlated with Big Five facets inferred through [[educational-nlp|natural language processing]] from short Spanish narratives, and Random Forest models predicted a single-item entrepreneurial self-perception. Self-confidence was most clearly tied to low Neuroticism, consistent with a broader role for [[self-efficacy]] and [[social-emotional-learning]] in entrepreneurial dispositions. Modesty, Artistic Interests, Neuroticism, Extraversion and Adventurousness carried the most predictive weight, though overall accuracy was modest. Women and men reported similar self-perception levels but different predictor profiles. The authors frame AI-based inference as a complement to [[self-report-measures]] that can reduce self-perception bias and inform [[bias-mitigation]], while acknowledging unresolved [[assessment-validity]]. The sample was mixed. The design is correlational.

## Key Findings

1. Self-confidence was most closely associated with lower Neuroticism, tying emotional stability to entrepreneurial self-belief.
2. Self-confidence also correlated positively with Extraversion, while most other facet correlations were small and not robust.
3. Most participants described themselves as entrepreneurial, and no significant overall sex difference appeared in that self-perception.
4. Random Forest models ranked Modesty, Artistic Interests, Neuroticism, Extraversion and Adventurousness as the most informative predictors.
5. Predictive performance was modest, indicating that personality facets alone account for a small share of the variance.
6. Sex-stratified models pointed to different profiles, with Modesty, Impulsiveness and Self-discipline standing out among men and Artistic interests, Dutifulness and Trust among women.

## How the assessment was built

The study drew on a larger cohort of 727 students assessed between 2021 and 2023; 601 completed all required measures, and screening for incomplete records, duplicates and insufficient texts left 409 cases. Participants came from six WINN Network countries: Argentina, Bolivia, Colombia, Ecuador, Spain and Peru. The design was cross-sectional and correlational, with convenience sampling. Self-confidence was a continuous score on the Entrepreneurial Mindset Profile. Entrepreneurial self-perception was one item, "Would you describe yourself as an entrepreneurial person?", answered yes, no or "maybe, I'm not sure" and coded as ordinal. Each participant then wrote a Spanish text of 800 to 1,000 words without assistance, and an AI system inferred the 35 Big Five facets.

The tool, built by the research team at Human AI Tech, combines Transformer representations, LSTM modeling and supervised regression. It was trained on 1,778 texts labeled with IBM Watson Personality Insights as an instrumental proxy. On the test set it reached a correlation of .93 with those labels, which the authors call evidence of algorithmic consistency, not psychometric validity. Validation with an independent sample of 451 participants is mentioned but not reported. For [[psychometrically-aware-ai]], this is the central caveat: the scores inherit assumptions from a discontinued labeling service. Several authors are employed by the company that commercializes the algorithm.

## What the evidence supports

The clearest result concerned self-confidence. Neuroticism correlated at 0.33 in the inverse direction (p = .004), the only association among the 35 facets to reach significance. Extraversion correlated at 0.16 (p < .05); Conscientiousness and Hostility were positive but nonsignificant. The authors read this as evidence that emotional stability anchors self-belief more than any specific skill.

Descriptively, 63.3 percent said yes to the self-perception item, 24.2 percent maybe, and 12.5 percent no. Women answered yes more often than men (66.8 against 58.1 percent), but the difference was not significant (chi-square 4.12, p = 0.127). Bivariate regressions gave small R2 values for Emotionality (0.10), Neuroticism (0.07) and Adventurousness (0.06), and none survived correction for multiple comparisons (q ≥ 0.05). The simultaneous linear model had an R2 of 0.92 but an adjusted R2 of 0.22 and a nonsignificant F-test (F = 1.31), signs of overfitting and multicollinearity. The Random Forest model reached R2 ≈ 0.11, MAE = 0.13 and RMSE = 0.25, and ranked Modesty, Artistic Interests, Neuroticism, Extraversion and Adventurousness highest.

Sex mattered for which facets carried weight. In sex-stratified Random Forests, Modesty, Impulsiveness and Self-discipline led among men, while Artistic interests, Dutifulness and Trust stood out among women; Modesty and Emotionality remained relevant in both. The authors note that these subgroup models were exploratory and not validated, and the design compared women and men, not women alone.

## What this changes for educational design

The authors read the profile as a shift from a competitive model of the entrepreneur toward emotional stability, cognitive openness and prosocial relational capacity. Low neuroticism supports persistence under uncertainty; Artistic Interests and Adventurousness support creativity and novel solutions; Modesty and Trust support cooperation. Entrepreneurial mindset becomes a cross-cutting competence for sustainable development, which fits [[career-development-and-readiness]] in [[higher-ed]]. Programs should therefore teach socioemotional competencies explicitly and offer differentiated paths rather than one homogeneous approach.

## What this means for practice

- **Instructors.** Use self-reported confidence and AI-inferred traits as different lenses on the same student, to open conversations about strengths and anxieties, not to label potential.
- **Assessment designers.** Do not use language-based personality inference for high-stakes decisions until construct validity is documented; pair it with multi-item scales and check invariance.
- **Administrators.** Support entrepreneurship education that builds emotional regulation, openness and relational skills, and require disclosure of commercial interests from AI vendors.
- **Researchers.** Run multi-group and longitudinal designs with probabilistic samples, validated measures and behavioral outcomes, and publish the model's external validation.

## Limitations

- The cross-sectional convenience sample cannot support causal claims; the 409 cases came from a larger volunteer cohort, so self-selection may shape the patterns.
- Self-perception rested on one ordinal item, which increases measurement error, can attenuate effect sizes and does not capture a multidimensional mindset.
- The tool learned from IBM Watson Personality Insights labels, a discontinued and contested proxy, so test-set agreement reflects consistency rather than validity.
- Several authors are employees of the company that commercializes the tool, and the model's independent validation is not reported.
- Text-based inference may be distorted by length, verbosity, style, external assistance, and discourse conventions.

## Citation

Abad-Villaverde, B., Tuñas Martín, J. M., Beunza, M., Díaz de Terán, M. C., Mejia-Villa, A., & Malavé, F. (2026). [Personality traits in female entrepreneurship: AI-based assessment vs. self-perception biases and tailored educational intervention](https://doi.org/10.3389/feduc.2026.1734541). Frontiers in Education, 11, 1734541.
