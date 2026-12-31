---
title: "Academic stress and AI dependence among university students: a moderated mediation model of cognitive offloading motivation and critical thinking"
created: "2026-12-08T02:14:52-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
foundations: [cognitive-offloading, critical-thinking]
pedagogy: [self-regulated-learning, student-ai-interaction, anxiety-and-stress]
assessment: [process-oriented-assessment, self-report-measures]
methods: [quantitative-research]
ethics: [ai-misuse-learning-harm]
audience: [instructors, assessment designers, administrators, researchers]
level: [higher ed]
research_method: [survey]
page_kind: [evaluation]
evidence_context: educational
sources: ['raw/papers/li-academic-stress-ai-dependence-2026.md']
source_url: "https://doi.org/10.1038/s41598-026-82906-8"
doi: "10.1038/s41598-026-82906-8"
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Li and Xu surveyed 1,178 students at three Chinese universities to ask why some students become dependent on [[generative-ai|generative AI]] while others use it without surrendering control. They find that [[anxiety-and-stress|academic stress]] is associated with greater [[ai-dependence|AI dependence]] both directly and through a motivation to [[cognitive-offloading|offload cognitive work]], and that students who report more [[critical-thinking|critical thinking]] in AI-supported study show a weaker stress-to-offloading association. The pattern is consistent with a buffering account, but its cross-sectional, self-report design leaves the direction of the relationships untested.

## Key Findings

1. **Academic stress was associated with greater AI dependence.** Students who perceived more workload, [[summative-assessment|examination]] pressure, and time pressure reported more reliance on AI, even after accounting for gender, grade level, and daily AI-use duration.
2. **[[motivation|Motivation]] to offload cognitive work carried part of that association.** Stress was positively associated with wanting AI to take over mental effort, and that motivation was in turn positively associated with dependence.
3. **Critical thinking weakened the first link.** The association between academic stress and offloading motivation was smaller among students who reported more questioning, evaluation, and [[reflection|reflection]] in AI-supported academic work.
4. **The indirect path shrank as critical thinking rose.** The estimated association running from stress through offloading to dependence was largest at low critical-thinking scores and smallest at high scores.
5. **Use duration was not the explanation.** Daily AI-use duration did not reach significance in either equation once stress, offloading motivation, and critical thinking were in the model.
6. **The design supports description, not causation.** All measures came from one questionnaire, so the results describe associations among students at one point in time rather than showing that stress causes dependence or that critical-thinking instruction would reduce it.

## How the study was designed

The authors used a cross-sectional online survey of full-time [[undergraduate-education|undergraduate]] and [[graduate-education|postgraduate]] students at three [[higher-ed|universities]] in Guangxi, China, collecting data from March 1 to June 15, 2025. Recruitment ran through class WeChat groups, [[teacher-role|instructors]], and campus forums. Of 1,300 submissions, 122 were excluded for completing too quickly, straightlining, or both, leaving 1,178 students: 564 men (47.9%) and 614 women (52.1%), aged 18 to 28. The three universities contributed 471, 412, and 295 students.

All 21 items were administered in Chinese. Academic stress used five items adapted from the Perception of Academic Stress Scale; offloading motivation, AI dependence, and AI-context critical thinking used five, six, and five study-developed items. Alpha values ranged from 0.846 to 0.880, and a four-factor confirmatory model fit well (robust CFI and TLI of 0.998, RMSEA of 0.010).

The model was a first-stage moderated mediation estimated with regression. Gender, grade level, and daily AI-use duration were categorical covariates. The authors used HC3 robust standard errors and 5,000 bootstrap resamples for the conditional indirect associations, and they checked influence points with Cook's distance.

## Stress, offloading, and dependence

In the mediator equation, academic stress was positively associated with cognitive offloading motivation (b = 0.265, SE = 0.029, p < 0.001), and critical thinking had a negative main association with offloading motivation (b = -0.112, SE = 0.032, p < 0.001). The stress-by-critical-thinking interaction was negative (b = -0.210, SE = 0.044, p < 0.001). The equation explained 10.2% of the variance in offloading motivation.

In the outcome equation, offloading motivation was positively associated with AI dependence (b = 0.349, SE = 0.029, p < 0.001), and academic stress retained a positive direct association (b = 0.145, SE = 0.030, p < 0.001). Critical thinking was negatively associated with dependence (b = -0.083, SE = 0.032, p = 0.009). The outcome equation explained 16.9% of the variance. The authors describe this as partial statistical mediation: stress was associated with dependence through offloading motivation, but not only through that route.

Daily AI-use duration was not significant in either equation, and no covariate reached the 0.05 threshold in the outcome equation. The authors caution that this does not establish that amount and dependence are unrelated. Duration is a broad [[self-report-measures|self-report]] measure, and a student can use AI often for productive work or use it less often while handing over more responsibility.

## Critical thinking as a proposed buffer

The conditional indirect association was 0.138 at low critical thinking, 0.092 at the mean, and 0.046 at high critical thinking. All three bootstrap intervals excluded zero. The high-minus-low difference was -0.092, and the index of moderated mediation was -0.073, with a 95% confidence interval from -0.109 to -0.040. The direction is consistent with the authors' hypothesis that critical thinking weakens the pathway from stress to offloading, but the estimate describes a difference in associations, not a tested mechanism.

The critical-thinking measure is a five-item self-report set written for this study, with conceptual reference to Chinese critical-thinking inventories. It asks students about their tendencies to question AI information and reflect on their reasoning; it does not measure whether they actually check outputs, detect errors, or revise their work. The authors therefore describe the moderator as AI-context critical-thinking tendencies rather than demonstrated verification skill.

The results held under HC3 standard errors, and a Cook's distance sensitivity analysis left the focal coefficients' signs and magnitudes unchanged. University-level clustering was negligible (ICCs from 0.001 to 0.012).

## What the pattern does and does not show

The study's contribution is to put stress, offloading motivation, and critical thinking into one model of AI dependence, separating amount of use from the motive to delegate mental work.

The design cannot establish order. Students who already depend on AI may experience more academic stress, or a third factor such as low academic [[self-efficacy|self-efficacy]] may shape both. The authors also note that other routes from stress to dependence remain plausible, including performance anxiety, avoidance coping, and emotional comfort from a conversational system. The direct association between stress and dependence stayed significant after offloading motivation entered the model, which is consistent with those additional pathways.

The measures are another boundary. The offloading and dependence items were developed by the research team rather than drawn from a validated instrument, and the critical-thinking items capture self-perceived tendencies. The sample was a nonprobability group from three universities in one Chinese region. The authors present the findings as a candidate process to test, not as a completed account of AI dependence.

## What this means for practice

- **Instructors.** Treat heavy AI reliance as a possible response to academic pressure, not only as a policy violation. Check whether deadlines, workload, and [[assessment|assessment design]] are creating the conditions for avoidance-oriented delegation.
- **Assessment designers.** Require [[process-oriented-assessment|process evidence]] that makes the division of cognitive work visible: staged drafts, brief oral explanations, revision memos, and records of which AI suggestions were accepted, rejected, or verified.
- **Administrators.** Coordinate [[student-support-and-success|academic advising]], workload planning, and assessment calendars with [[educational-policy-ai|AI policy]]. A ban addresses access but not the stress that makes immediate delegation attractive.
- **Researchers.** Test the model longitudinally and with behavioral measures of verification. The current evidence cannot show whether critical-thinking instruction changes the stress-to-offloading path or only marks students who already regulate AI differently.

## Limitations

- The cross-sectional design cannot establish temporal order or causality, and students who already depend on AI may also report more academic stress.
- All focal variables were self-reported in one survey, so common-method and response bias remain possible.
- The sample was recruited by convenience from three universities in Guangxi, China. The measures were abbreviated or study-developed item sets with good internal consistency but limited evidence of content and criterion [[assessment-validity|validity]], and the critical-thinking items capture reported tendencies rather than observed verification or [[learning-gains|learning gains]].

## Citation

Li, Z., & Xu, Y. (2026). [*Academic stress and AI dependence among university students: a moderated mediation model of cognitive offloading motivation and critical thinking*](https://doi.org/10.1038/s41598-026-82906-8). Scientific Reports.
