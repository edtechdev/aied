---
title: "Empowered by AI: adaptive learning engagement and its associations with literacy, self-efficacy, and future career choices"
created: "2026-12-04T09:40:00-05:00"
updated: "2026-12-04T09:40:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/ding-adaptive-learning-engagement-literacy-self-efficacy-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study]
discipline: []
level: [secondary, k 12]
audience: [instructors, researchers, instructional designers]
pedagogy: [student-engagement, self-efficacy, motivation]
technology: [adaptive-learning, personalized-learning]
assessment: [learning-gains]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ding followed 312 senior [[secondary-education|secondary]] students in the Republic of Korea through eight weeks of an AI-based [[adaptive-learning|adaptive literacy platform]], with three 30-minute sessions each week. Literacy scores rose from 68.4 to 76.9 on a 100-point scale (d = 1.35), [[self-efficacy|academic self-efficacy]] from 4.43 to 5.15 on a seven-point scale (d = 0.62), and career-choice confidence from 3.38 to 3.76 on a five-point scale (d = 0.47). Platform [[student-engagement|engagement]] was correlated with all three outcomes, but the single-group pre–post design means the gains cannot be credited to the platform rather than to instruction, maturation, or testing.

## Key Findings

1. **Literacy rose substantially over eight weeks.** Mean [[learning-gains|literacy achievement]] increased from 68.4 to 76.9 on a 100-point scale, a gain of 8.5 points with a large effect size.
2. **Motivational beliefs moved in the same direction.** Academic self-efficacy rose from 4.43 to 5.15 on a seven-point scale, and career-choice confidence from 3.38 to 3.76 on a five-point scale.
3. **Engagement tracked every outcome.** Adaptive-learning engagement correlated with literacy gain (r = 0.55), self-efficacy (r = 0.38), and career-choice confidence (r = 0.42).
4. **The associations survived adjustment.** Adjusted regression coefficients for engagement were 0.53 for literacy gain, 0.37 for self-efficacy, and 0.43 for career-choice confidence.
5. **Attrition was low but the sample was narrow.** Of 328 eligible students, 312 completed both assessment points, drawn by cluster sampling from four schools in one region.

## What the eight-week study measured

The platform delivered adaptive literacy practice in twelve total hours across the eight weeks. Literacy was tested at baseline and Week 8 with a 30-item instrument (KR-20 = 0.87); self-efficacy and career-choice confidence were questionnaire scales with Cronbach's alpha of 0.89 and 0.93. Engagement was a standardized composite built from platform usage logs over the eight weeks, with no baseline measure.

The design is a single-group pre–post study, and the analysis reports within-person change plus correlations and hierarchical regressions among the end-of-study measures. That is a reasonable descriptive design for a first look at a platform in a new setting, and the authors present it that way rather than as an effectiveness trial.

## Engagement as the correlate, not the cause

The engagement composite is the most interesting variable and the weakest measured. It records how much students used the platform, not how they used it: time, sessions, or completed activities, but not the quality of interaction or the kind of help students sought. A student who clicks through quickly and one who works through explanations can produce similar log patterns.

The correlations with outcomes are moderate and consistent, and the adjusted coefficients are larger than the raw correlations, which suggests the covariates were suppressing rather than inflating the association. Still, engagement was measured over the same eight weeks as the gains, so a student who improved quickly may have engaged more because the material became easier, not the reverse. The paper treats the association as a signal worth following, not as evidence of a mechanism.

## Why the design cannot credit the platform

Without a comparison group, the observed changes are equally consistent with normal instruction, test practice, maturation, or a [[retrieval-spacing-interleaving|testing effect]]. The authors state this plainly: a single-group design cannot determine whether the shift was attributable to the platform. The literacy gain is large enough to invite a causal reading, which makes the caveat more important, not less.

The career-confidence result has an additional wrinkle. Students were nested in four schools, and the authors report that clustering was negligible for literacy and self-efficacy but more pronounced for career-choice confidence. That makes the career estimate the least stable of the three, even though it is the one most likely to be quoted as a motivational benefit.

## What the motivational results suggest

Taken descriptively, the pattern is coherent: students who used the adaptive platform more also reported greater confidence in their academic capability and in their ability to make career choices. That fits a broader [[motivation]] literature in which mastery experiences feed [[self-efficacy]], and it suggests that adaptive systems should be evaluated on motivational outcomes as well as scores.

The practical value is in the pairing. A platform that raises scores while leaving confidence flat would be a different product from one that moves both, and the study at least shows that both can move together in a real deployment. Whether the platform caused either movement is the question the next design has to answer.

## What this means for practice

- **Instructors.** Use adaptive platforms as practice tools while keeping a teacher-led comparison of what students can do without them; the study cannot show the platform produced the gains.
- **Instructional designers.** Log and report the quality of interaction, not only time on task, so engagement measures distinguish productive use from click-through.
- **Administrators.** Ask for a comparison condition before scaling an adaptive platform on the strength of pre–post gains.
- **Researchers.** Add a control group and a baseline engagement measure; the current design cannot separate platform effects from concurrent instruction.

## Limitations

- The single-group pre–post design rules out causal inference, since maturation, testing, and concurrent instruction cannot be separated from the observed changes.
- Engagement came from behavioral logs that record quantity rather than quality, and no baseline engagement measure was collected.
- Self-efficacy and career-choice confidence were [[self-report-measures|self-reported]], with the usual biases, and missing questionnaire data were imputed by person-mean substitution without tracking how many cases required it.
- The sample was cluster-sampled from four schools in one region of the Republic of Korea, and baseline data for the 16 students lost to attrition were not retained.

## Citation

Ding, X. (2026). [*Empowered by AI: adaptive learning engagement and its associations with literacy, self-efficacy, and future career choices*](https://doi.org/10.3389/fpsyg.2026.1960853). Frontiers in Psychology, 17, 1960853.
