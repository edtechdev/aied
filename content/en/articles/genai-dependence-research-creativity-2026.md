---
title: "GenAI dependence and graduate students' research creativity: the roles of critical thinking and human-AI collaboration quality"
created: "2026-09-30T11:00:37-04:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
sources: ['raw/papers/10.3389_fpsyg.2026.1896963.md']
confidence: high
published: "2026"
doi: "10.3389/fpsyg.2026.1896963"
page_kind: [evaluation]
research_method: [structural equation modeling, survey]
level: [graduate]
audience: [instructors, researchers, faculty developers]
foundations: [critical-thinking, cognitive-offloading, human-ai-collaboration, ai-literacy, limitations-in-aied-research]
pedagogy: [creativity, self-regulated-learning, metacognition, student-ai-interaction]
technology: [generative-ai, llm]
assessment: [self-report-measures]
methods: [quantitative-research]
ethics: [ai-misuse-learning-harm, trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-30"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Yin, Wu, Liu, and Li collected questionnaire data from 1,157 graduate students in China through online convenience sampling and used structural equation modeling plus PROCESS Model 6 with 5,000 bootstrap resamples to relate [[generative-ai|GenAI]] dependence to self-reported research [[creativity|creativity]]. They split dependence into functional (task-oriented, instrumental) and existential (deeper psychological reliance) forms, and tested [[critical-thinking|critical thinking]] and [[human-ai-collaboration|human–AI collaboration]] quality as serial mediators. Both forms were positively associated with research creativity, but the total association was far stronger for functional dependence than for existential dependence, and the pathway through critical thinking carried about 85% of the functional form's indirect effect. The design is cross-sectional, so the authors report every path as a statistical association rather than a causal effect.

## Key Findings

- **Functional dependence was the stronger correlate of research creativity.** Functional dependence tracked creativity far more closely than existential dependence did, and both still showed a direct association once critical thinking and collaboration quality entered the model, indicating partial mediation in each case.
- **Critical thinking was the dominant indirect pathway for functional dependence.** About 85% of functional dependence's total indirect association with creativity ran through critical thinking, with the rest split between collaboration quality and a pathway running through both in sequence.
- **All three indirect pathways were distinguishable from zero for both forms of dependence.** For each form of dependence the association ran partly through critical thinking, partly through human–AI collaboration quality, and partly through the two in sequence.
- **The serial pathway was larger for functional dependence** than for existential dependence, and existential dependence showed a smaller association on every specific indirect pathway.
- **In the overall model, heavier GenAI dependence went with stronger critical thinking, better human–AI collaboration quality and slightly higher research creativity.** Critical thinking was the construct most closely tied to research creativity, and collaboration quality was tied to it only weakly.
- **The model fit the data acceptably** by conventional benchmarks, though the authors note that the discrepancy relative to the model's degrees of freedom was relatively high.
- **In the separate mediation models, the path coefficients diverged by form of dependence.** For functional dependence, the links from dependence to critical thinking and to collaboration quality were moderate and the link from collaboration quality to creativity was weak. For existential dependence, the link to critical thinking was much weaker and the critical-thinking-to-collaboration link much stronger.

## Study Design and Measures

This is a [[quantitative-research|cross-sectional survey]] of graduate students in China, recruited through the Wenjuanxing platform and distributed via university-based WeChat groups and social media; participation was voluntary. Of 1,277 [[self-report-measures|questionnaires]] collected, 1,157 valid cases remained after excluding patterned answering, implausible completion times and failed attention checks, a valid-response rate of 90.60%. The sample was 47.796% male (553) and 52.204% female (604).

Dependence was measured with the 18-item [[ai-dependence|AI Dependence]] Questionnaire (Cronbach's α = 0.913), covering functional and existential dimensions on a 5-point scale; critical thinking with a 5-item scale (α = 0.863); human–AI collaboration quality with an 11-item scale covering outcome quality, comfort and efficiency (α = 0.935); and research creativity with a 6-item scale (α = 0.885). Gender, degree type, grade level and academic discipline were controls in all mediation analyses. Harman's one-factor test extracted five factors with eigenvalues above one, the first accounting for 34.119% of variance, below the 40% threshold; a single-factor CFA fit poorly (χ2/df = 9.812, GFI = 0.633, AGFI = 0.590, CFI = 0.782, RMR = 0.143, NFI = 0.763).

Variable means on the 5-point scale ranged from 3.11 to 3.77, and all study variables correlated positively: functional dependence with existential dependence r = 0.339, critical thinking r = 0.457, human–AI collaboration quality r = 0.620 and research creativity r = 0.456; existential dependence with critical thinking r = 0.094, collaboration quality r = 0.258 and research creativity r = 0.148 (all p < 0.01).

## What this means for practice

- **Instructors.** In teaching and in research supervision alike, treat dependence as differentiated, not as a single dial to turn down: the paper's practical reading is to promote purposeful, task-oriented use while watching for the psychological form. Functional dependence — using GenAI for procedural tasks while staying engaged in problem framing and reasoning — carried the stronger positive association.
- **Program designers.** Build [[critical-thinking|critical thinking]] into [[ai-literacy|AI literacy]] training rather than stopping at prompt technique. Because critical thinking carried most of the indirect association for functional dependence, verification of AI-generated claims, comparison of alternatives, source checking and justification of accept-or-reject decisions are the actionable practices.
- **Instructors.** Encourage reflective [[human-ai-collaboration|collaboration]] and [[trust-calibration|calibrated trust]]: the paper recommends students document how AI-generated content was evaluated and modified, periodically complete important tasks without GenAI, and use [[human-in-the-loop-ai|human review]] for high-stakes decisions.
- **Administrators.** Avoid framing GenAI dependence as uniformly desirable or undesirable; the authors argue the goal is neither unconditional adoption nor categorical avoidance, but human-directed, [[explainable-ai|transparent AI]]-assisted research that preserves [[cognitive-offloading|cognitive agency]].

## Limitations

- The cross-sectional design "prevents strong causal inference and does not establish the temporal ordering" among GenAI dependence, critical thinking, human–AI collaboration quality and research creativity; the authors state the indirect effects should be read as statistical associations, not causal mediation, and note reverse causality is possible — students with stronger critical thinking or higher research creativity may be more likely to use GenAI strategically.
- Online convenience sampling via WeChat groups and social media may introduce self-selection bias and limits representativeness across institutions, disciplines, regions and cultures. Unmeasured variables such as prior AI experience, research [[self-efficacy|self-efficacy]], academic ability, supervisory support and previous research productivity may contribute to the observed associations.
- All constructs were self-reported, which may inflate shared-method variance; research creativity in particular reflects participants' perceptions of their own creativity rather than independently evaluated output.
- The authors caution that the positive associations should not be read as "greater dependence is uniformly beneficial"; existential or excessive dependence may carry risks including [[cognitive-offloading|cognitive offloading]], reduced originality, algorithmic conformity, weakened independent reasoning and diminished confidence without AI assistance.

## Citation

Yin, S., Wu, R., Liu, X., & Li, R. (2026). [GenAI dependence and graduate students' research creativity: the roles of critical thinking and human-AI collaboration quality](https://doi.org/10.3389/fpsyg.2026.1896963). *Frontiers in Psychology*, 17, 1896963.