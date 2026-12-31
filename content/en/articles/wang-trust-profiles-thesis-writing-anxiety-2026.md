---
title: "Profiles of trust in generative AI and undergraduate thesis-writing anxiety: the mediating role of learner engagement"
created: "2026-12-01T09:25:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
authors: ["Wang, X.", "Ni, J.", "Shi, X."]
published: "2026"
venue: "Frontiers in Psychology, 17, 1883038"
source_url: "https://doi.org/10.3389/fpsyg.2026.1883038"
doi: "10.3389/fpsyg.2026.1883038"
technology: [generative-ai]
pedagogy: [student-engagement, anxiety-and-stress, self-efficacy]
ethics: [trust, trust-calibration]
methods: [latent-profile-analysis, quantitative-research]
assessment: [self-report-measures]
level: [undergraduate, higher ed]
discipline: [writing education]
audience: [researchers, instructors]
research_method: [survey, latent profile analysis]
page_kind: [evaluation]
sources: ['raw/papers/wang-trust-profiles-thesis-writing-anxiety-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Wang, Ni, and Shi (2026) ask whether [[trust|trust in generative AI]] sorts [[undergraduate-education|undergraduates]] into groups that differ in [[anxiety-and-stress|thesis-writing anxiety]], and whether engagement with the tool carries part of that difference. A [[latent-profile-analysis|latent profile analysis]] of senior students at [[higher-ed|universities]] in Gansu Province, surveyed in the second month of their final spring semester, resolved three profiles: low trust, high trust intention with moderate trust belief, and moderate trust intention with high trust belief. Writing anxiety rose across those profiles, so the group that believed most strongly in GenAI's capabilities while remaining least willing to depend on them reported the most anxiety. A parallel mediation model found indirect associations through emotional and cognitive [[student-engagement|engagement]] in the same direction and through social engagement in the opposite direction, while behavioral engagement carried none. The design is cross-sectional, so the pathways are associations rather than established mechanisms.

## Key Findings

1. **Three trust profiles fit the sample better than two or four.** The selected solution held profiles of low trust, high trust intention with moderate trust belief, and moderate trust intention with high trust belief; the four- and five-profile alternatives each contained a very small class and failed the likelihood-ratio test.
2. **The most trusting profile was not the most anxious.** Mean writing anxiety rose across the profiles, with the low-trust group lowest and the moderate intention-high belief group highest, a substantial gap between the extremes.
3. **Every engagement dimension rose with trust belief.** Emotional, cognitive, social and behavioral engagement all rose across the three profiles, though behavioral engagement rose only slightly.
4. **Cognitive and emotional engagement tracked higher anxiety, social engagement lower.** In the structural model, cognitive engagement carried the largest association with higher writing anxiety, followed by behavioral and emotional engagement, while social engagement was associated with lower anxiety.
5. **Cognitive engagement carried the largest share of the low-trust difference.** Relative to the high intention-moderate belief reference group, most of the low trust profile's total association with anxiety ran through cognitive engagement, with smaller shares through emotional and social engagement, the latter in the opposite direction.
6. **Behavioral engagement did not transmit the profile difference.** Its indirect path from the low trust profile had a confidence interval spanning zero, and its share of the other contrast had an interval that only touched the boundary.
7. **A weighted sensitivity analysis reproduced the pattern.** Re-estimating the model with BCH weights for classification uncertainty kept the direction and significance of the direct and substantive indirect associations, with slightly attenuated magnitudes.

## How trust intention and trust belief came apart

The instrument separates two things that surveys often merge. Trust intention is willingness to rely on GenAI for the thesis; trust belief is the appraisal of functionality, helpfulness, reliability, and trustworthiness. The authors adapted the McKnight measures to five subscales and dropped the competence and kindness subscales before the main survey on the argument that a task-oriented writing aid is not experienced as an [[anthropomorphism|anthropomorphic]] social actor. Confirmatory factor analysis supported the five-factor structure, with chi-square of 222.912 on 80 degrees of freedom, CFI of 0.978, and RMSEA of 0.060.

That separation is what makes the profiles interpretable. The largest group, 53.0 percent of the sample, was willing to lean on GenAI while holding only moderate beliefs about its quality, a configuration the authors read as intention running ahead of evaluation. The smallest group trusted neither. The third group inverted the largest one: strong belief in the tool's capability, moderate willingness to act on it. Because the labels come from the pattern of scores rather than a cut score, they describe configurations within this sample, not fixed student types.

Both the 22-item writing anxiety scale and the 20-item engagement questionnaire were self-reported on the same occasion, which matters for how the mediation results should be read.

## Why the high-belief, moderate-intention profile reported the most anxiety

The authors organize the result with the control-value theory of achievement emotions: anxiety follows appraisals of control and value, and a mismatch between believing a tool is capable and being unwilling to rely on it can produce conflicting control appraisals rather than reassurance. They then offer three candidate explanations and label all three as untested. The first is cognitive dissonance, where students recognize an effective aid they will not use. The second is writing self-efficacy, where students who doubt their own capacity to match GenAI's output feel the gap acutely. The third is contextual pressure, where institutions or peers discourage the tool and students who rate it highly feel the prohibition more, including the worry about being judged for [[academic-integrity|academic misconduct]].

None of those constructs was measured, so the paper presents them as hypotheses for later work. The same caution applies to its account of the low trust profile, which reported the least anxiety and the least engagement, and which the authors describe as a possible loop of low investment, low expectation, and low anxiety.

[[self-efficacy]] enters the argument only as a proposed explanation, not as a measured moderator.

## Engagement that amplifies and engagement that buffers

The dimension-level results are the paper's most portable contribution. Cognitive engagement, which in this context means mental effort, [[self-regulated-learning|self-regulation]] and deciding how to respond to GenAI [[feedback]], was the strongest positive correlate of writing anxiety, and the authors connect it to cognitive load and attentional control accounts in which worry consumes working memory and anxious students compensate with more effort. Emotional engagement behaved similarly: strong affective investment in a high-stakes task accompanied more apprehension. Social engagement ran the other way, which the authors attribute to peer collaboration and feedback exchange buffering stress.

Behavioral engagement is the instructive exception. It had one of the strongest direct associations with anxiety in the structural model, yet almost no indirect association, because the profiles barely differed on it: 2.872, 3.020, and 3.140 on a five-point scale. The authors explain this with the obligatory nature of the undergraduate thesis, which compresses behavioral effort across groups, and they concede that the direction could run either way, with anxious students working harder rather than harder work producing anxiety.

The distinction is a useful corrective to engagement measures that collapse the construct into time on task: the students who spent the most visible effort were not the ones whose trust configuration predicted the most worry.

## What this means for practice

- **Instructors.** Treat a student who praises GenAI's capability but avoids using it as a distinct case, and ask about the gap rather than assuming low interest or low skill.
- **Administrators.** Write thesis-stage AI guidance that resolves the ambiguity between permitted assistance and encouraged reliance, and route anxious writers to [[student-support-and-success|writing support]].
- **Educational technology developers.** Report capability honestly and design for calibrated reliance, because inflating perceived capability without supporting willingness to use it maps onto the profile with the worst anxiety in this study.
- **Researchers.** Test the proposed explanations for the belief-intention gap with measured constructs and longitudinal data before treating the profiles as intervention targets.

## Limitations

- The design is cross-sectional, so the indirect associations cannot establish temporal order or causal mediation, and the authors recommend random-intercept cross-lagged panel models.
- The sample is 502 senior students from five universities in one Chinese province, and the authors note that cultural norms and age may shape both trust and writing anxiety.
- All constructs were self-reported by the same participants at one time point, and the authors concede that Harman's single-factor test has limited diagnostic power against common method variance.
- The profiles are statistical summaries within one sample, and the authors state that their stability, replicability, and generalizability remain to be established.
- The competence and kindness subscales of the trust instrument were not administered, so the measured construct covers technical attributes only.

## Citation

Wang, X., Ni, J., & Shi, X. (2026). [Profiles of trust in generative AI and undergraduate thesis-writing anxiety: the mediating role of learner engagement](https://doi.org/10.3389/fpsyg.2026.1883038). Frontiers in Psychology, 17, 1883038.
