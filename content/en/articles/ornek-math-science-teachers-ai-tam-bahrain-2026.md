---
title: "Perspectives of mathematics and science teachers on artificial intelligence through an extended Technology Acceptance Model"
created: "2026-11-30T09:15:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026"
doi: "10.1007/s44217-026-02389-7"
sources: ['raw/papers/ornek-math-science-teachers-ai-tam-bahrain-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: [math education, science education]
level: [k 12]
audience: [instructors, researchers]
pedagogy: [self-efficacy]
technology: [technology-acceptance-model, ai-technologies]
assessment: [self-report-measures]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Örnek and colleagues surveyed 258 in-service [[math-education|mathematics]] and science teachers in Bahraini public schools to test an extended [[technology-acceptance-model|Technology Acceptance Model]] in which [[self-efficacy]] and [[anxiety-and-stress|stress and anxiety]] sit upstream of expected benefits, ease of use, attitudes, and behavioral intention. A 48-item Likert questionnaire was analyzed with exploratory and confirmatory factor analysis and partial least squares structural equation modeling. Every measure is a [[self-report-measures|self-report]] response collected once, during the 2024–2025 academic year, so the path coefficients describe stated intentions inside one national system rather than observed classroom use. The model explained just over three quarters of the variance in behavioral intention, with attitudes the strongest direct predictor and self-efficacy the strongest influence on ease of use. Stress and anxiety showed no detectable association with either expected benefits or ease of use, and intention did not differ by gender or teaching experience.

## Key Findings
1. **Attitudes were the strongest proximal predictor of intention.** The attitude-to-intention path was the largest in the model at 0.769, and the model explained 77.2% of the variance in behavioral intention.
2. **Self-efficacy drove perceived ease of use.** Its effect on ease of use was large (f² = 0.902) and its standardized path of 0.726 was the second largest in the model, which makes confidence the most consequential teacher characteristic tested.
3. **Ease of use fed both perceived benefits and attitudes.** Its effect sizes were medium on expected benefits (f² = 0.316) and on attitudes (f² = 0.272), which is how a usability judgment became a judgment about pedagogical worth.
4. **Stress and anxiety had no detectable effect.** Both paths were effectively zero — 0.004 to ease of use and 0.007 to expected benefits — with effect sizes of 0.000, and the authors report them as non-significant.
5. **The measurement model was strong by conventional cutoffs.** KMO was 0.951, six components explained 77.142% of the variance, every outer loading exceeded 0.708, and every average variance extracted value was above 0.50.
6. **Intention did not differ by gender or experience.** Men and women averaged the same on intention, and the five teaching-experience groups did not differ.
7. **Only eight of the ten hypothesized paths were significant.** The sample of 258 exceeded the size needed to detect a moderate effect and gave adequate power for small ones.

## How the model was built and estimated

The sample was drawn by non-probability voluntary response from public [[k-12|schools]] in Bahrain, spanning primary, primary/intermediate, middle and high schools. Of the 258 respondents, 87 were male (33.7%) and 171 female (66.3%). Each of the six constructs carried eight items on a five-point Likert scale, giving 48 items in total, administered anonymously through Microsoft Forms after institutional approval and consent. The design is a single cross-sectional [[quantitative-research|quantitative survey]] analyzed in three stages: principal axis factoring with varimax rotation to check dimensionality, confirmatory factor analysis for the measurement model, then partial least squares structural equation modeling with bootstrapping over 5000 subsamples for the structural paths. Discriminant validity was assessed with both the Fornell-Larcker criterion and the heterotrait-monotrait ratio, and the authors screened for multicollinearity with variance inflation factors, reporting that all stayed below 5.

## The sequence the coefficients describe

The structural results form a chain rather than a set of competing influences. Self-efficacy raises perceived ease of use (β = 0.726), ease of use raises expected benefits and attitudes, and attitudes carry the effect into intention (β = 0.769). The variance explained at each stage follows the same order: 52.7% for ease of use, 58.6% for expected benefits, 72.7% for attitudes, and 77.2% for behavioral intention. The two anxiety paths were the smallest estimated, at β = 0.004 (p = .998) for ease of use and β = 0.007 (p = .921) for expected benefits. The authors read this as teachers' willingness being bound up with how capable, manageable and worthwhile they perceive AI to be, and note that the pattern converges with studies in Abu Dhabi and Hong Kong. All endogenous constructs had a positive Q² value under the PLSpredict procedure, which the authors read as out-of-sample predictive accuracy. What the chain does not contain is any measure of what teachers actually do with AI in a lesson.

## What the null paths mean

Two results run against the usual story. Stress and anxiety, modeled as antecedents because anxious teachers were expected to find AI harder to use, predicted neither ease of use nor expected benefits. The authors are careful about this: they argue that anxiety may operate conditionally, for teachers who lack experience or guided practice, rather than as a uniform barrier, and they point out that broader reviews still list anxiety, [[trust]] and transparency among the salient issues in teacher adoption. The demographic nulls are similarly narrow. Gender and experience did not predict intention in this sample — men averaged 3.76 (SD = 0.659) and women 3.76 (SD = 0.685), t(256) = 0.030, p = .976, and the five experience groups did not differ, F(4, 253) = 0.681, p = .606 — which the authors contrast with evidence that demographic variables attach to particular acceptance constructs, such as self-efficacy and ease of use, rather than to overall intention. The model itself omits trust, social norms and institutional support, and the authors name those omissions as the reason the remaining variance is unexplained.

## What this means for practice

- **Instructors.** Build AI confidence through authentic mathematics and science tasks — drafting a differentiated problem set, checking a worked solution — because self-efficacy carried the largest effect on ease of use (f² = 0.902), not because tool tours change attitudes.
- **Faculty developers.** Design workshops around the sequence the model estimates: start with hands-on use, then examine whether the tool saved time or improved a task, since perceived benefit was the route into attitude.
- **School leaders.** Treat usability as a procurement criterion. Ease of use had medium effects on both expected benefits and attitudes, so a platform that requires troubleshooting undercuts the value teachers perceive.
- **Policymakers.** Do not expect anxiety-reduction campaigns to move intention in this context; the estimated effect was indistinguishable from zero, and the paper instead recommends curriculum-aligned tools with Arabic-language support.
- **Researchers.** Report the 77.2% as variance in stated intention. Testing whether high-intention teachers actually adopt AI needs observation or longitudinal designs, which this study did not collect.

## Limitations

- **Intentions, not use.** The authors state directly that the study measured behavioral intentions rather than actual AI usage, and that self-reported attitudes may carry social-desirability bias when AI is viewed favorably.
- **One country, one design.** Data came from Bahraini public-school mathematics and science teachers in a single academic year, with no random selection from the population.
- **Voluntary response.** The 258 teachers were recruited through a non-probability voluntary-response approach, so the authors limit claims to the participating teachers rather than to all Bahraini mathematics and science teachers.
- **Construct-level reliability is asserted, not printed.** The paper reports that all outer loadings exceeded 0.708 and all AVE values exceeded 0.50, but the construct-level composite reliability and AVE figures sit in tables that are not reproduced in the text.
- **Null does not mean zero.** With 258 respondents the study had roughly 80% power to detect f² = 0.043, and the authors warn that non-significant paths should not be read as evidence that the population effects are exactly zero.
- **Model scope.** Trust, social norms and institutional support were not modeled, and the authors identify them as plausible sources of the variance the extended TAM leaves unexplained.

## Citation

Örnek, F., Afari, E., Al Mutawah, M. A., Abdel-Hameed, F. S. M., Alaam, S. A., & Örnek, B. N. (2026). [*Perspectives of mathematics and science teachers on artificial intelligence through an extended Technology Acceptance Model*](https://doi.org/10.1007/s44217-026-02389-7). Discover Education. https://doi.org/10.1007/s44217-026-02389-7
