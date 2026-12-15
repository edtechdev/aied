---
title: "The association between generative AI use and university students' critical thinking: a moderated mediation model of GenAI feedback literacy and reflective thinking"
created: "2026-11-17T06:05:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
sources: ['raw/papers/10.3389_fpsyg.2026.1939286.md']
confidence: high
evidence_context: educational
published: "2026"
doi: "10.3389/fpsyg.2026.1939286"
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
level: [higher ed, undergraduate]
audience: [instructors, faculty developers, researchers]
foundations: [critical-thinking, ai-education, cognitive-offloading, human-ai-collaboration, limitations-in-aied-research]
pedagogy: [metacognition, self-regulated-learning]
technology: [generative-ai, llm, prompt-engineering]
assessment: [feedback-literacy, self-report-measures, feedback]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-30"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Yan, Fang, and Zou surveyed 421 Chinese [[undergraduate-education|undergraduates]] once during the 2024–2025 academic year and asked whether [[generative-ai|generative AI]] use and [[critical-thinking|critical thinking]] are linked through AI [[feedback-literacy|feedback literacy]], and whether reflective thinking changes that link. Use was associated with higher self-rated analytical skill, but the direct association was indistinguishable from zero once feedback literacy entered the model, and the indirect route carried 71.98 per cent of the total. The link was conditional in both directions: the direct route held only for less reflective students, and the [[feedback|feedback]] route was stronger for more reflective ones. Every variable came from one self-report questionnaire at one time, so no ordering is established.

## Key Findings

- **Use was associated with self-rated critical thinking, but not on its own.** The total association was positive, and once feedback literacy entered the model the direct association could no longer be distinguished from zero.
- **Most of the association travelled through feedback literacy.** Use was associated with greater feedback literacy, feedback literacy with stronger critical thinking, and the indirect route carried 71.98 per cent of the total association, which the authors read as near-complete mediation.
- **Reflective thinking moderated both routes, in opposite directions.** It weakened the direct route from use to critical thinking and strengthened the route through feedback literacy.
- **The direct route held only for less reflective students.** For students a standard deviation below the mean on reflective thinking the direct association was positive and distinguishable from zero; for students a standard deviation above it, the association was not.
- **The feedback route was strongest for the most reflective students.** For students above the mean on reflective thinking the feedback-literacy route was clearly positive; for those below it, the route was weaker and no longer distinguishable from zero.
- **The indirect route grew with reflective thinking.** Estimated at low, mean and high reflective thinking, it rose from about five hundredths through seven hundredths to roughly a tenth — a moderated mediation rather than one fixed indirect association.
- **Correlations were positive throughout, and strongest with reflective thinking.** Critical thinking correlated most highly with reflective thinking, then with feedback literacy, then with use; use correlated most highly with feedback literacy. All correlations were positive and statistically distinguishable from zero.
- **The model accounted for a substantial share of the outcome.** It explained about 40 per cent of the variance in critical thinking and about 19 per cent in feedback literacy; the strongest effects were use on feedback literacy and reflective thinking on critical thinking, while the direct effect of use on critical thinking was negligible.

## What the study measured, and how

- **Design.** A cross-sectional survey using convenience sampling and paper-and-pencil [[self-report-measures|questionnaires]], analyzed in SmartPLS 4.1.1.4 with PLS-SEM and 5,000 bias-corrected bootstrap resamples. Of the 421 retained respondents, 128 (30.4%) were male and 293 (69.6%) female; the year distribution was 116 first-year (27.6%), 101 second-year (24.0%), 164 third-year (39.0%) and 40 fourth-year (9.5%), drawn from a range of disciplines.
- **Instruments.** GenAI use: the 17-item [[higher-ed|College Students]]' Generative AI Use Survey (Li et al., 2024), covering course learning, research activities, daily life, and further study and job seeking. Critical thinking: the eight-item Critical Analytical Skills sub-scale of Hou et al.'s (2022) Chinese Critical Thinking Scale, aggregated into three parcels. [[feedback-literacy|GenAI feedback literacy]]: the 39-item Generative AI Student Feedback Literacy Scale (GenAI-SFLS) of Cui et al. (2026), with cognitive, behavioral, affective and ethical dimensions. Reflective thinking: the Reflective Thinking Scale of Kember et al. (2000) in the Chinese-context revision of Fu and Hali (2025), spanning habitual action, understanding, reflection and critical reflection.
- **Measurement quality.** The four-factor model was the best-fitting solution (χ²/df = 2.189; CFI = 0.731; TLI = 0.723; IFI = 0.732; RMSEA = 0.053); the authors attribute the sub-threshold incremental fit indices to model size (80 indicators, 39 from the GenAI-SFLS). Loadings ranged 0.755–0.929, Cronbach's α 0.761–0.894, CR 0.864–0.927, ρA 0.769–0.897 and AVE 0.632–0.761; HTMT ratios were 0.309, 0.514, 0.583, 0.315, 0.715 and 0.546, all below the 0.85 threshold. Harman's single-factor test put the first factor at 21.46% of variance, and adding an unmeasured method factor did not improve fit (CFI 0.699 vs. 0.731; TLI 0.688 vs. 0.723).

## The dual-route reading, and its boundary

The authors frame the pattern as a **dual-route** interpretation: less reflective learners show a small, direct association between GenAI use and self-rated analytical skill that does not pass through systematic feedback engagement, while more reflective learners process AI outputs as material to be inspected, compared and revised, so their GenAI use is tied to feedback literacy instead. They advance this as a theoretically informed reading, not a demonstrated mechanism: the study collected no measure of shallow versus deep engagement and no behavioral trace of how students actually interacted with GenAI. The negative interaction on the direct path is a redistribution of the association, not evidence of harm.

The outcome is also narrower than "critical thinking" as a construct. It is students' perception of their own habitual analytical behavior on a self-report sub-scale, sharing a method with the predictors, so "predicts" throughout the paper means "is associated with higher self-rated analytical skill in a cross-sectional model," not better demonstrated reasoning.

The path estimates themselves, which belong here rather than in the findings list: the total effect of use on critical thinking was β = 0.257 (p < 0.001) and the direct effect with feedback literacy in the model was β = 0.072 (p = 0.227); use predicted feedback literacy at β = 0.438 and feedback literacy predicted critical thinking at β = 0.421 (both p < 0.001). The indirect effect was β = 0.185 with a 95% CI of [0.134, 0.254], a variance accounted for of 71.98%. The interaction terms were β = −0.125 (p = 0.002) for reflective thinking on the direct route and β = 0.069 (p = 0.047) on the feedback route, and the conditional indirect effects were 0.046 [−0.007, 0.100] at one standard deviation below the mean, 0.076 [0.030, 0.128] at the mean and 0.106 [0.047, 0.179] at one above. R² was 0.396 for critical thinking and 0.192 for feedback literacy, with f² of 0.238, 0.263, 0.032 and 0.004 for the four paths, Q²predict of 0.344 and 0.214, and SRMR of 0.073.


## What this means for practice

- **Instructors and faculty developers.** Treat [[feedback-literacy|GenAI feedback literacy]] as the working surface, not access. In this model, use without feedback engagement carried a negligible direct effect (f² = 0.004), while feedback literacy carried the association. The authors suggest [[prompt-engineering|prompt engineering]] instruction, source-checking exercises and structured comparison of multiple AI outputs.
- **Course designers.** Favor multi-stage assignments in which students draft, prompt for feedback, evaluate the response, revise and document their reasoning, rather than one-shot retrieval. The comprehension–evaluation–enaction structure of feedback literacy maps directly onto this loop.
- **Instructors, on reflection.** Because the indirect path strengthened with reflective thinking (index of moderated mediation = 0.030), the authors recommend embedding [[reflection|learning journals]], structured debriefs, [[metacognition|metacognitive]] prompts and explicit "think-before-AI" protocols, particularly in early years when AI-use habits are forming.
- **Policy.** The authors argue that usage-volume or access metrics are unlikely on this evidence to be sufficient for critical-thinking gains, and that institutions should measure feedback-literacy and reflection outcomes instead. They offer these as hypotheses for intervention research, not prescriptions.

## Limitations

- **The cross-sectional design precludes causal inference.** All variables were measured concurrently, and the authors state that reverse or reciprocal orderings — for example, students with stronger analytical skills making heavier or more sophisticated GenAI use, or feedback literacy shaping use rather than the reverse — are equally compatible with the data. Longitudinal panel or randomized designs are needed.
- **All measures were self-reported**, and the outcome in particular is self-reported critical analytical skills rather than demonstrated performance; performance-based or process-tracing measures (think-aloud protocols, interaction logs, expert ratings) would strengthen inference.
- **The sample is Chinese and skewed female (69.6%)**, so cross-cultural and gender-balanced replications are needed, and the study did not measure processing depth directly.
- **The outcome was a single analytical-skills sub-scale** of a Chinese instrument; broader operationalizations covering inference, evaluation, explanation and [[self-regulated-learning|self-regulation]], and comparisons across disciplines, remain untested. **The incremental fit indices of the item-level measurement model fell below conventional thresholds**, as the authors note is common with long instruments such as the 39-item GenAI-SFLS.

## Citation

Yan, Z., Fang, Z., & Zou, W. (2026). [The association between generative AI use and university students' critical thinking: a moderated mediation model of GenAI feedback literacy and reflective thinking](https://doi.org/10.3389/fpsyg.2026.1939286). *Frontiers in Psychology*, 17, 1939286.