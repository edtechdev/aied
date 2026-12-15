---
title: "Perceived AI literacy and learning-related outcomes among higher education students using generative AI"
created: "2026-12-08T04:58:06-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
foundations: [ai-literacy]
assessment: [academic-integrity]
audience: [administrators, instructors, researchers]
level: [higher ed]
research_method: [survey]
page_kind: [evaluation]
evidence_context: educational
sources: ['raw/papers/abola-perceived-ai-literacy-learning-outcomes-2026.md']
source_url: "https://doi.org/10.47408/jldhe.vi41.1931"
doi: "10.47408/jldhe.vi41.1931"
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

> **Synthesis:** Abola surveyed 131 [[higher-ed|higher education]] students and found that [[ai-literacy|perceived AI literacy]] was associated with greater confidence using [[generative-ai|generative AI]], stronger [[self-report-measures|self-reported]] learning behaviors, more [[academic-integrity|academic-integrity]] concern, and lower perceived fairness of [[assessment|assessment]]. GenAI-use frequency was also associated with learning behaviors, but confidence without GenAI did not differ by use group. The design is cross-sectional and all measures are self-report, so the study describes a pattern of beliefs and reported behavior rather than a causal pathway.

## Key Findings

1. **GenAI use was common but not uniform.** Mean use frequency was 3.86 on a 0–6 scale, between once a week and several times a week; 65.7% were moderate users, 22.1% high users, and 12.2% low users.
2. **Perceived AI literacy was high.** Students rated themselves 4.42 out of 5 on evaluating AI information, identifying bias, writing prompts, verifying outputs, and understanding AI's limits.
3. **Perceived AI literacy was associated with confidence using GenAI.** Students who rated their literacy higher also reported greater confidence with the tools, and the model explained about two-fifths of the variance in confidence.
4. **It was also associated with more concern, not less.** Students who rated their AI literacy higher reported greater concern about academic integrity and gave lower fairness ratings for assessment, meaning more worry that GenAI availability advantages some students.
5. **Frequency and literacy both mattered for learning behaviors.** GenAI-use frequency and perceived AI literacy were positive predictors in a model explaining 65% of the variance, with a small negative interaction indicating that the frequency–behavior relationship varies by literacy level.
6. **Confidence without GenAI did not track use.** The low, moderate, and high use groups did not differ in confidence learning without AI, and the overall mean was 4.46 out of 5.
7. **The study cannot establish direction.** All variables were measured at one time by self-report, and the AI literacy scale was not a validated performance measure.

## What the study did

The sample was 131 students enrolled in undergraduate, master's, or doctoral programs, recruited by convenience through academic networks, student forums, and online platforms. Data were collected from November 2025 to February 2026 through Google Forms. The group was 55.7% aged 18–24, 73.3% international students, 51.9% undergraduate, and 55.0% on-campus; the paper notes that these proportions limit representativeness.

The instrument was developed for the study rather than drawn from a validated scale. It measured GenAI-use frequency, weekly time, task-specific use, [[educational-policy-ai|policy]] awareness, confidence with and without GenAI, eight [[self-regulated-learning|self-regulated learning]] behaviors, seven academic-integrity perceptions, four fairness perceptions, and five perceived AI literacy items. Cronbach's alpha ranged from 0.77 to 0.87. The analysis used Pearson correlations, MANOVA across low/moderate/high use groups, Bonferroni post-hoc tests, and multiple regression with study level, mode, load, employment, and international status as covariates.

## What the results show

Students reported relatively high confidence with GenAI (mean 4.30), confidence without it (4.46), learning behaviors (4.51), and perceived AI literacy (4.42), all on five-point scales. Integrity concern was moderate (3.90), while perceived fairness was low (2.39), suggesting that many students saw GenAI as creating unfair advantages.

The regression models are the paper's main evidence. Perceived AI literacy was a significant predictor in all four models, but the direction differed by outcome: positive for confidence, learning behaviors, and integrity concern, negative for fairness. The standardized coefficients were 0.46 (p = .025) for confidence, 0.43 (p < .001) for integrity concern, −0.43 (p = .001) for fairness, and 0.90 (p < .001) for learning behaviors; GenAI-use frequency added 0.44 (p < .001) in the learning-behaviors model, where the interaction was −0.086 (p = .001). The learning-behaviors model was the strongest (R² = 0.65), while the others explained 39%, 55%, and 37% of the variance. The author interprets the interaction as evidence that the relationship between use and learning behavior depends on literacy, though the cross-sectional data cannot show which comes first.

The group comparisons add a descriptive pattern. Moderate and high users reported stronger learning behaviors and more integrity concern than low users, and lower fairness perceptions. Confidence without GenAI did not differ across groups. That null is important: heavier use was not accompanied by lower confidence in learning independently, at least on this self-report measure.

## What this means for practice

- **Administrators.** Treat AI literacy as a [[curriculum-design|curriculum]] and guidance issue, not only a tool-access issue. Students who felt more literate also reported more integrity concern and more fairness worry, which suggests that competence does not produce complacency.
- **Instructors.** Teach evaluation, bias detection, [[prompt-engineering|prompt design]], and verification as assessable skills. The study's literacy items name those capabilities, and they are teachable rather than generic familiarity with a product.
- **Learning developers.** Protect confidence without GenAI alongside confidence with it. The two were only weakly correlated (r = 0.20), and the no-AI confidence mean was high; support should not assume that AI use replaces independent learning.
- **Researchers.** Replace self-rated literacy with performance tasks and follow students longitudinally. The current measure cannot distinguish students who can verify an output from students who believe they can.

## Limitations

- The design is cross-sectional, so the associations may run in either direction; higher literacy could produce more integrity concern, or students who encounter integrity problems could develop more literacy.
- The sample is a convenience sample of 131 students, disproportionately international and young; the author describes the findings as exploratory.
- All measures are self-report, and the AI literacy scale was purpose-built and not formally validated as a standalone instrument.
- The study did not collect discipline, specific tools, prior expertise, or duration of use, so it cannot separate tool-specific effects from general AI experience.
- The integrity measure captures perceptions and concerns, not observed misconduct or [[ethics|ethical behavior]].

## Citation

Abola, P. (2026). [*Perceived AI literacy and learning-related outcomes among higher education students using generative AI*](https://doi.org/10.47408/jldhe.vi41.1931). Journal of Learning Development in Higher Education, 41.
