---
title: "Affectra: AI-Driven Bayesian Application for Estimating General Anxiety Status in University Students"
created: "2026-11-27T13:14:50-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-11-13"
doi: "10.3390/info17111149"
sources: ['raw/papers/khuda-affectra-anxiety-university-2026.md']
confidence: low
evidence_context: educational
page_kind: [evaluation]
research_method: [system development]
discipline: []
level: [higher ed]
audience: [researchers, institutions]
pedagogy: []
technology: []
assessment: []
methods: []
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: tencent/hy4-flash:free
    role: drafting
    date: "2026-11-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Khuda et al. (2026) describe Affectra, an Android application that combines three biosensor signals with two social-contextual inputs in a Bayesian logistic regression model to estimate questionnaire-defined [[anxiety-and-stress|anxiety]] status among [[higher-ed|university]] students. In a sample of Pakistani undergraduates who completed simulated cognitive and behavioral tasks, the model reported high accuracy, precision and discrimination. Social disconnectedness and passive social media usage were the strongest positive predictors, while higher heart rate variability was protective; skin conductance and breathing rate were inconclusive. Outputs include posterior probabilities with highest density intervals. Because labels came from a retrospective GAD-7 administered after the tasks and there was no independent external validation, the results describe performance inside this simulated study setting, not a diagnostic tool.

## Key Findings
1. **A [[multimodal]] but small predictor set.** The model uses standardized heart rate variability, skin conductance and breathing rate plus social disconnectedness and passive social media usage.
2. **Labels came from a questionnaire.** High anxiety was defined by a GAD-7 score above 10, measured after the experimental tasks rather than during them.
3. **Classification performance was high in this sample.** Reported accuracy, precision and discrimination were strong under the study's ten-fold evaluation.
4. **Social context carried the clearest risk signal.** Disconnectedness and passive social media use both raised the odds of the high-anxiety class.
5. **Heart rate variability was protective.** Higher variability was associated with substantially lower odds of the high-anxiety class in the fitted model.
6. **Two [[sensor-and-gaze-analytics|physiological signals]] were inconclusive.** Skin conductance and breathing rate had intervals spanning no effect and only anecdotal Bayes evidence.
7. **The displayed bands are not severity categories.** Low, moderate and high probability bands were predefined display conventions, not a validated three-class classifier.

## What Affectra measures

The application records SDNN as a time-domain heart rate variability measure, average skin conductance and average breathing rate through eSense biosensors connected to Android. Heart rate variability, skin conductance and breathing rate were sampled at standard physiological rates. Observed values were summarized as means with standard deviations for each signal. Social disconnectedness and passive social media usage were rated on a bounded scale and dichotomized at its midpoint.

[[primary-education|Primary]] data were collected in mid-2025. After exclusions, 252 students remained, roughly evenly split by gender. Participants completed tasks such as letter matching, Go/No-Go tapping, a combined mode and a cognitive flexibility task. Task performance was not a model predictor. GAD-7 defined binary class membership using a conventional threshold, and predicted probabilities were grouped for display into low, moderate and high bands.

## What the model reported

The authors used participant-level ten-fold cross-validation, empirical Bayes priors from maximum-likelihood logistic regression, and NUTS sampling. Convergence was reported as acceptable. Aggregated metrics in the fold table and the narrative agreed: accuracy and precision above 0.9, an AUC near 0.97, and true positive and negative rates close to 0.9.

Higher standardized heart rate variability was protective, with an odds ratio well below one and extreme Bayes evidence. Social disconnectedness and passive social media usage were both risk factors, with odds ratios above one and positive Bayes evidence, stronger for disconnectedness. For skin conductance and breathing rate, the credible intervals spanned no effect and the Bayes evidence was only anecdotal.

Three use cases illustrate the output: the model returned a high probability for one participant, a mid-range probability for another, and a low probability for a third, each with a wide credible interval. The authors stress that the intervals describe uncertainty in the probability estimate, not anxiety severity scores.

## What this means for practice
- **Researchers.** Treat Affectra as a research-oriented application and validate it on independently collected data before considering operational use.
- **Institutions.** Do not use model outputs to make consequential decisions about students; the underlying outcome is a binary questionnaire label from a retrospective period.
- **Instructors.** Interpret physiological arousal cautiously, since skin conductance and breathing changes can accompany task difficulty or effort as well as anxiety.
- **Researchers.** Assess probability calibration and report whether estimates add information beyond existing assessment approaches before integrating them into [[student-support-and-success|student support]].

## Limitations
- The evaluation used a small sample from public and private universities in Pakistan and does not establish generalization to other institutions, cultures or academic populations.
- GAD-7 was administered after the experimental tasks and assesses a retrospective period, so the labels do not capture momentary task-induced anxiety.
- Physiological indicators are not specific to anxiety and may reflect other cognitive, behavioral or environmental influences.
- Probability calibration was not independently assessed; accuracy, precision and AUC do not show that predicted probabilities match observed frequencies.
- The low, moderate and high display bands are not a trained or validated multiclass severity model and should not be read as clinical categories.
- The structured tasks did not reproduce routine classroom conditions, and the system is explicitly not presented as a validated diagnostic tool.

## Citation
Khuda IE, Aftab A, Siddiqui A and Kadri MB (2026). [Affectra: AI-Driven Bayesian Application for Estimating General Anxiety Status in University Students](https://doi.org/10.3390/info17111149). *Information, 17*, article 1149.
