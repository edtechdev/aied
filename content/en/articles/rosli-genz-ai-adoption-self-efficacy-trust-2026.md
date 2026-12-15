---
title: "Exploring the Factors Influencing Artificial Intelligence Adoption among Gen Z University Students: the Role of Self-Efficacy and Perceived Trust"
created: "2026-12-08T04:41:49-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
pedagogy: [self-efficacy]
technology: [technology-acceptance-model, generative-ai]
ethics: [trust]
audience: [researchers, administrators, instructors]
level: [higher ed]
research_method: [survey, structural equation modeling]
page_kind: [evaluation, framework]
evidence_context: educational
sources: ['raw/papers/rosli-genz-ai-adoption-self-efficacy-trust-2026.md']
source_url: "https://doi.org/10.1007/s41979-025-00171-2"
doi: "10.1007/s41979-025-00171-2"
confidence: high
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

> **Synthesis:** Rosli and colleagues tested an extended [[technology-acceptance-model|UTAUT]] model on 349 Gen Z university students in Malaysia and found that [[self-efficacy|self-efficacy]], performance expectancy, and [[trust|trust]] predicted intention to use [[generative-ai|AI]], while social influence and ease of use did not. Intention then predicted use, and the model explained three-quarters of the variance in intention. The design is cross-sectional and the sample is experienced AI users, so the results describe an adoption pattern rather than a causal pathway.

## Key Findings

1. **Self-efficacy was the strongest predictor of intention.** Students who believed they could complete AI-related tasks without help were more likely to intend to use AI, with a standardized coefficient of 0.362.
2. **Performance expectancy and trust also mattered.** Performance expectancy predicted intention at 0.292 and perceived trust at 0.141; ease of use and social influence were not significant predictors.
3. **Intention translated strongly into use.** The path from behavioral intention to use was 0.739, and the model explained 75.1% of the variance in intention and 54.5% in use.
4. **Gender did not moderate the model.** Multigroup comparisons found no differences between male and female students on the tested paths.
5. **Course major moderated two paths.** Performance expectancy and trust predicted intention more strongly for non-engineering students than for engineering students; the difference for self-efficacy was not statistically reliable.
6. **Experience-group differences were reported but inconsistently tested.** The paper describes experience as moderating every tested relationship, yet several group-difference p-values in its own table are above conventional thresholds, so that claim should be read cautiously.
7. **The authors recommend reducing the efficacy burden and building trust.** Their implications focus on data security, [[privacy|privacy]], [[inclusive-learning|inclusive support]], and a usable experience rather than on persuasion through peers.

## What the study did

The sample was 349 students from Malaysian [[higher-ed|universities]], recruited through purposive sampling in two cohorts: 203 in the fourth quarter of 2024 and 146 in the second quarter of 2025. All had prior experience using AI; students with no experience were excluded. The group was 59.0% male, 53.6% engineering, and 60.5% had used AI for more than a year.

The instrument adapted 28 items across eight constructs: performance expectancy, effort expectancy, social influence, behavioral intention, use behavior, self-efficacy, and perceived trust. The authors used covariance-based structural equation modeling and multigroup analysis for gender, course major, and experience. Facilitating conditions were dropped because they did not fit the model, leaving an extended UTAUT rather than the full four-construct version.

## What predicted adoption

The structural model fit the data acceptably (χ²/df = 2.392, CFI = 0.940, TLI = 0.932, RMSEA = 0.063, SRMR = 0.056). Performance expectancy predicted intention at 0.292 (p = .001), self-efficacy at 0.362 (p < .001), and perceived trust at 0.141 (p = .006). Effort expectancy (0.163, p = .108) and social influence (0.041, p = .437) did not reach significance. Behavioral intention predicted use at 0.739 (p < .001).

The authors read the social-influence null as a generational shift: Gen Z may weigh personal efficacy and expected performance more than what peers or [[teacher-role|instructors]] think they should do. That interpretation is plausible but not tested against a comparison generation. The trust result is more concrete: students who believed AI was reliable, honest, and safe for learning were more willing to use it, even after accounting for performance expectations and self-efficacy.

The multigroup results were mixed. Gender produced no significant differences on any tested path. Course major moderated performance expectancy and trust: both predicted intention for non-engineering students (0.357 and 0.262) but not for engineering students (0.215 and 0.039). Self-efficacy was significant in both groups (0.251 and 0.424), and the difference was not reliable. For experience, the paper reports larger coefficients for the less-experienced group on performance expectancy (0.338 versus 0.146), self-efficacy (0.212 versus 0.434), and trust (0.237 versus 0.096), but the difference p-values are .383, .060, and .237. Only the self-efficacy difference approaches conventional significance, so the text's claim that experience moderates every relationship outruns its table.

## What this means for practice

- **Administrators.** Adoption support should target capability and trust, not only access. Students who doubt they can use AI, or who doubt the institution's handling of their data, have reasons to stay away even when tools are available.
- **Instructors.** Do not assume that peer encouragement will carry adoption. In this sample, social influence was not a predictor; structured practice that builds competence may be more effective than exhortation.
- **Designers.** Trust is a design property, not a message. Clear data practices, predictable behavior, and honest limits matter more than claims that a tool is reliable.
- **Researchers.** Test the model longitudinally and with students who have no AI experience. A cross-sectional intention survey cannot show whether efficacy and trust cause use or whether use builds them.

## Limitations

- The design is cross-sectional, so the paths are associations, not causal effects; the authors cannot rule out reverse causation or unmeasured confounding.
- The sample is purposive, limited to Malaysian university students with prior AI experience, and overrepresents engineering students and men; the findings may not generalize to beginners or other countries.
- All measures are [[self-report-measures|self-report]], and the model leaves 24.9% of the variance in intention unexplained; facilitating conditions were omitted after fit problems.
- The experience moderation claim is weaker than the narrative: the reported group-difference p-values do not all reach conventional significance.

## Citation

Rosli, M. S., Saleh, N. S., Ali, A. M., & Abu Bakar, S. (2026). [*Exploring the Factors Influencing Artificial Intelligence Adoption among Gen Z University Students: the Role of Self-Efficacy and Perceived Trust*](https://doi.org/10.1007/s41979-025-00171-2). Journal for STEM Education Research, 9, 896–940.
