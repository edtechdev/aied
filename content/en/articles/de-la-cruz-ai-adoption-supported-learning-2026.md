---
title: "From AI adoption to AI-supported learning: perceived usefulness, student engagement, and perceived academic performance in a post-adoption model"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["De La Cruz Mendoza, F. A.", "Talledo Monroy, B.", "Berrios Fernandez, E. P."]
published: "2026"
venue: "Frontiers in Psychology, 17, 2008666"
source_url: "https://doi.org/10.3389/fpsyg.2026.2008666"
doi: "10.3389/fpsyg.2026.2008666"
technology: [generative-ai, technology-acceptance-model]
pedagogy: [student-engagement]
assessment: [self-report-measures]
methods: [quantitative-research]
level: [undergraduate]
audience: [researchers, instructors]
research_method: [survey]
page_kind: [evaluation]
sources: ['raw/papers/de-la-cruz-ai-adoption-supported-learning-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** De La Cruz Mendoza et al. (2026) test a post-adoption model in which established AI use is associated with perceived usefulness, which is in turn associated with engagement and perceived academic performance. A cross-sectional survey of [[undergraduate-education|undergraduate]] [[engineering-education|engineering students]] at a Peruvian [[higher-ed|university]] was analyzed with [[quantitative-research|structural equation modeling]], with frequency of AI use entered as a behavioral-intensity covariate. All six direct paths were positive, and the model explained most of the variance in perceived performance; the specific sequence from use through usefulness and engagement was also supported. The authors are explicit that this is a [[self-report-measures|self-reported]] perceptual outcome measured at the same occasion as its predictors, and that the constructs overlap too closely for the coefficients to carry causal weight. For [[technology-acceptance-model|technology acceptance]] and [[student-engagement]], the contribution is a model of what happens after adoption, not a claim that use improves achievement. The authors present the model as a post-adoption reframing, not a replication of acceptance research.

## Key Findings

1. **AI use and perceived usefulness were nearly the same variable.** The two constructs ran so close together that the authors' own discriminant test flagged the pair, suggesting students rate the tool they use and the tool they find useful as one thing.
2. **Usefulness predicted both engagement and perceived performance.** Students who found AI more useful also reported more engagement and better perceived academic performance, with the usefulness–engagement link the stronger of the two.
3. **Engagement predicted perceived performance independently.** Even allowing for usefulness and frequency of use, engagement still tracked perceived performance, while frequency of use also showed its own association with both engagement and performance.
4. **Frequency carried the largest total association with perceived performance.** How often students used AI mattered more in total than how useful they found it or how deeply they had integrated it into their study.
5. **The proposed sequence was statistically supported.** The path from use through usefulness and engagement to perceived performance held together, though the authors stress it is a theoretical ordering rather than temporal mediation.
6. **All six direct hypotheses were supported in a well-fitting model.** The [[educational-measurement|measurement]] and structural model met the authors' fit criteria, which is why they keep interpreting the paths despite the overlap among constructs.
7. **[[assessment-validity|Discriminant validity]] was not established for several pairs.** Several construct pairs were empirically too close — use with usefulness, usefulness with performance, and frequency with both — so the coefficients travel with that caveat.

## A post-adoption model that runs the acceptance sequence backwards

The theoretical move is worth stating plainly. In the classic technology acceptance sequence, perceived usefulness is an antecedent of intention and then of use. Here the students already use AI for academic work, so the model starts from established use and lets accumulated experience predict the usefulness appraisal. The authors defend this as a post-adoption reframing rather than a replication, and it is defensible: once [[generative-ai|GenAI]] is embedded in study routines, asking why students intend to adopt it explains nothing about what the use is doing.

What the design can support is correspondingly limited. Everything was measured in one questionnaire in the first semester of 2026, so the arrows are theoretical orderings imposed on a single covariance matrix. The paper says this without hedging: the results indicate theory-guided statistical associations rather than causal effects, and the sequential "indirect" association is explicitly not temporal mediation. The bootstrap of the specific pathway and the competing measurement models are competent work inside that boundary.

The practical argument that survives is about what institutions should optimize. Frequency of use had the largest total association with perceived performance, the pattern a naive "more AI is better" policy would produce and one the authors warn against overreading. Their recommendation, that courses require verification, comparison of alternatives, and explanation of reasoning, is a claim about activity design that this study motivates but does not test.

## The measurement problem the authors report against themselves

The discriminant validity results are the most instructive part of the paper, because the authors publish them prominently and then keep interpreting the model with explicit qualifications. A heterotrait–monotrait ratio of 0.908 between AI use and usefulness, 0.913 between usefulness and perceived performance, and 0.930 between perceived performance and frequency means the constructs are empirically close, and the latent correlation of 0.903 between AI use and frequency exceeds both square roots of average variance extracted, failing a strict Fornell–Larcker reading.

Two things follow. First, a coefficient of 0.935 between two constructs that are barely distinguishable is not evidence of a strong causal link; it is closer to evidence that the items measure overlapping evaluations. The authors say as much, noting that the AI use items include the phrase "frequent support," which overlaps the frequency items, and that removing that item in a sensitivity analysis lowered the relevant ratios while leaving the structural pattern intact. That analysis was not prespecified, so the item stays in the primary model.

Second, the competing measurement models do provide some protection: merging any of the proximate pairs fit significantly worse, which the authors read as support for retaining distinct factors. That is a real result, and it is not the same as demonstrating discriminant validity. Path coefficients from this model travel with the ratios.

## What 91.7 percent of explained variance cannot mean

A model that explains 91.7 percent of the variance in an outcome looks impressive until the outcome is examined. Perceived academic performance was three items asking whether the student's performance improved through AI use, whether AI improves understanding, and whether the student achieves better results with AI: [[evaluative-judgment|evaluative judgments]] about AI, measured in the same sitting as perceived usefulness. The paper's own gloss is the right one: the coefficient indicates variance in perceived performance explained within this sample and model, not prediction of objective grades.

The same caution applies to the engagement measure. Three items cover interest, involvement, and motivation when using AI, so engagement here is a unidimensional perceived state rather than the behavioral, cognitive, and emotional construct the literature usually means. The result is a coherent account of how students' appraisals of AI hang together, useful for [[motivation|motivational]] design and useless as evidence about [[learning-gains|learning gains]].

## What this means for practice

- **Instructors.** Do not read frequency of AI use as a proxy for learning; the study's largest total association with perceived performance belongs to the behavioral-intensity covariate, which the authors treat as a warning rather than a target.
- **Administrators.** Resist adoption metrics as quality metrics. A student body that uses GenAI more often and rates it more useful will look successful on this kind of survey regardless of what students can actually do.
- **Educational technology developers.** Build task designs that require students to [[critical-thinking|verify outputs and compare alternatives]], and to explain their reasoning, since the model treats usefulness and engagement as appraisals a task can shape rather than as fixed learner traits.
- **Researchers.** Measure objective performance and use behavior alongside these appraisals, and report discriminant validity ratios next to structural coefficients, because a 0.935 path between empirically overlapping constructs carries little information alone.

## Limitations

- The design is cross-sectional, with every construct measured at one occasion, so the directional paths represent theoretically specified statistical associations rather than temporal or causal effects.
- All measures were self-reported in a single questionnaire, which permits shared-method variance and perceptual consistency; the single-factor diagnostic fit considerably worse but cannot rule those influences out.
- Discriminant validity was not unequivocally established, with heterotrait–monotrait ratios above the adopted threshold for three construct pairs and a latent correlation of 0.903 between AI use and frequency of use.
- Perceived academic performance is a perceptual outcome, so the 91.7 percent explained variance should not be read as prediction of grades or of [[assessment|assessed]] achievement.
- The sample is 467 engineering students recruited by convenience from one Peruvian university, so the pattern cannot be generalized to other disciplines, institutions, or educational systems without replication.

## Citation

De La Cruz Mendoza, F. A., Talledo Monroy, B., & Berrios Fernandez, E. P. (2026). [From AI adoption to AI-supported learning: perceived usefulness, student engagement, and perceived academic performance in a post-adoption model](https://doi.org/10.3389/fpsyg.2026.2008666). Frontiers in Psychology, 17, 2008666.
