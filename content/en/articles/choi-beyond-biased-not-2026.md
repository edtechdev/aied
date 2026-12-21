---
title: "Beyond “Biased or Not”"
created: "2026-12-21T05:27:19-05:00"
updated: "2026-12-21T05:27:19-05:00"
published: "2026-07-08"
type: article
authors: ["Jaeyoon Choi", "Shamya Karumbaiah", "Jeffrey Matayoshi"]
venue: "Journal of Learning Analytics"
doi: "10.18608/jla.2026.9001"
source_url: "https://doi.org/10.18608/jla.2026.9001"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment, secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [institutions, instructors, learning analytics designers, researchers]
foundations: [interpreting-and-applying-aied-research]
technology: [learning-analytics, machine-learning]
assessment: [educational-measurement]
ethics: [differential-effects-across-learner-groups, equity-in-ai-education, privacy]
sources: ["raw/papers/choi-beyond-biased-not-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, bias-mitigation, differential-effects-across-learner-groups, educational-measurement, equity-in-ai-education, interpreting-and-applying-aied-research, learning-analytics, machine-learning, privacy, quantitative-research, simulation, statistics-and-data-science-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Choi et al. (2026) examine why estimates of group bias in predictive [[learning-analytics]] are often unreliable, and how [[quantitative-research|quantitative]] reporting can make them more dependable. The authors run simulations in which a [[machine-learning]] classifier is designed to treat two groups identically, then vary group size, class distribution, error rate, and performance metric to see which factors distort the estimated gap. They pair this with a secondary analysis of a dropout prediction model on an open [[higher-ed|higher education]] dataset to show [[educational-measurement|measurement]] approaches that attach uncertainty to each estimate. The central finding is that small group sizes produce wide swings in bias estimates: the same classifier can appear biased against either group through sampling error alone, an instability most likely to affect students from marginalized communities whose samples are small. The remedy is procedural: confidence intervals from Newcombe's hybrid score method or bootstrapping instead of p-values, at least two metrics, and a move away from declaring bias present or absent. The simulation assumes mutually exclusive groups, leaving [[differential-effects-across-learner-groups|differential effects]] for intersectional groups untested, and the recommendations weigh [[equity-in-ai-education|equity]] against the [[privacy]] costs of collecting more data. For readers [[interpreting-and-applying-aied-research|interpreting and applying]] such audits, a single point estimate cannot support a verdict.

## Key Findings
1. Group sample size is the dominant source of instability in group bias estimates.
2. Small groups produce percentile intervals wide enough to include bias in either direction.
3. The same pattern appears for false positive rate, false negative rate, AUC, precision, and recall.
4. Lower positive class distributions widen AUC bias intervals, particularly for small groups.
5. Higher classification error widens AUC bias intervals while leaving proportion-based metric estimates less consistently affected.
6. Confidence intervals from Newcombe's hybrid score method or bootstrapping give a plausible range around each observed difference.
7. The authors recommend reporting at least two metrics because metrics respond differently to the same statistical conditions.

## Where estimates drift

The simulations apply the same error rate to both groups, so the correct estimate of group bias is zero; any spread around zero reflects estimation noise rather than a property of the classifier. Each combination of factors was repeated 100 times, and the 5th and 95th percentiles summarize the middle of the resulting distribution. At a target group size of 10, the false positive rate difference ranged from −0.115 to 0.188, a span that covers claims of bias against either group. AUC intervals were wider still: with a low class distribution, the estimate ran from −0.561 to 0.404 at a total AUC of 0.6, narrowing to −0.339 to 0.121 at 0.9. Common reporting conventions, in which a single difference such as 0.033 is read as evidence of fairness, cannot distinguish signal from noise; design factors meant to be neutral can dominate measurement in [[simulation]] studies more broadly.

## Confidence intervals in a real model

The illustration uses the Predict Students' Dropout and Academic Success dataset from the UC Irvine Machine Learning Repository, restricted to 3,630 students. A logistic regression on seven predictors reached an AUC of 0.72 and a false positive rate of 0.64 overall; female students had an AUC of 0.722 and an FPR of 0.679, while male students had an AUC of 0.69 and an FPR of 0.616. The observed differences, FPRDiff of 0.063 and AUCDiff of 0.032, were accompanied by 95% intervals computed in two ways. For the proportion-based FPR difference the authors used Newcombe's hybrid score method and obtained (−0.028, 0.153). For AUC they resampled the data with replacement for 10,000 iterations and built a bias-corrected and accelerated bootstrap interval of (−0.004, 0.069). Both intervals include zero, so the data cannot reject the hypothesis that the groups perform equally. The same numbers could be read as evidence of bias or as compatible with no difference once uncertainty is visible.

## From verdict to magnitude

Group fairness definitions such as statistical parity and equalized odds are statements about error rates or positive predictions. The paper works within the [[bias-mitigation|fairness audit]] tradition while challenging its reporting habits. Because no useful educational algorithm is entirely free of bias, asking whether bias is present misstates the problem; the productive question is how large a disparity is, for which groups, and with what uncertainty. An unstable estimate also makes remediation risky: a correction can introduce real harm to the group it misdescribed. The argument connects to [[statistics-and-data-science-education|statistics and data science education]], where interval estimation and resampling are taught as alternatives to significance testing, and to [[assessment-validity|assessment validity]], since a fairness claim is only as trustworthy as its measurement evidence.

## What this means for practice
- **Researchers.** Report confidence intervals with every group difference, use Newcombe's hybrid score for proportion-based metrics and BCa bootstrapping for AUC, and state uncertainty instead of a verdict.
- **Learning analytics designers.** Check group size and class balance before publishing fairness claims, and compute at least two metrics so one estimator's quirks do not stand in for the whole picture.
- **Instructors.** Read a reported performance gap between student groups as an estimate with a range, and ask whether the group had enough observations to support the claim.
- **Institutions.** Require bias audits to document group sizes and interval estimates, and treat requests for more data from marginalized students as a privacy question as well as a technical one.

## Limitations
- The simulation assumes two mutually exclusive groups, so intersectional identities such as race and gender combined are not modeled.
- The real-world section is illustrative: one logistic regression without hyperparameter tuning or feature selection does not constitute a full bias audit.
- The source dataset treats gender as binary, a limitation the authors attribute to the data rather than their own view.
- Bootstrapping can describe the uncertainty in a small sample without correcting the sampling biases that produced it, such as convenience sampling of WEIRD populations.
- The analysis focuses on estimation rather than on bias introduced during data collection, training, or deployment.

## Citation

Choi, J., Karumbaiah, S., & Matayoshi, J. (2026). [Beyond “Biased or Not”](https://doi.org/10.18608/jla.2026.9001). Journal of Learning Analytics, 13(2), 147-165.
