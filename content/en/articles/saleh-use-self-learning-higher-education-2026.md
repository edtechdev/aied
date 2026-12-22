---
title: "Generative AI use and self-learning in higher education: the role of learning difficulties"
created: "2026-12-21T19:20:22-05:00"
updated: "2026-12-21T19:20:22-05:00"
published: "2026-01-27"
type: article
authors: ["Dana Saleh", "Areej ElSayary"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2025.1737928"
source_url: "https://doi.org/10.3389/feduc.2025.1737928"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [undergraduate, higher ed]
audience: [instructors, curriculum designers, researchers]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning]
technology: [generative-ai, prompt-engineering]
assessment: [self-report-measures]
ethics: [differential-effects-across-learner-groups]
sources: ["raw/papers/saleh-use-self-learning-higher-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, differential-effects-across-learner-groups, generative-ai, inclusive-learning, learning-gains, prompt-engineering, quantitative-research, self-regulated-learning, self-report-measures, universal-design-for-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Saleh and ElSayary (2026) surveyed 78 [[undergraduate-education|undergraduates]] in General Education courses at a federal [[higher-ed|university]] in the United Arab Emirates to examine how [[ai-literacy|AI literacy]] and [[generative-ai|generative AI]] use relate to perceived self-learning, and whether [[differential-effects-across-learner-groups|learning difficulties]] change the picture. The [[quantitative-research|quantitative survey]] measured familiarity, frequency of use and perceived impact with [[self-report-measures|self-report scales]], treating [[prompt-engineering|prompt engineering]] as a secondary experience item rather than an intervention. Students reported limited familiarity alongside frequent academic use, yet rated the effect on self-learning positively, especially for time efficiency and confidence. Frequency of use was the only significant predictor of perceived benefit in regression. Learning-difficulty status was associated with a difference in reported frequency but not with familiarity, perceived impact or the link between use and benefit. The authors read the pattern as utility-driven adoption, in which students extract value from tools they understand only loosely. The design is a single-institution self-report survey without performance data, so it documents perceptions rather than learning gains.

## Key Findings

1. **Familiarity was modest while academic use was routine.** Many students used GenAI for coursework though formal training was thin, a pattern the authors call utility-driven adoption.
2. **Perceived benefits clustered around efficiency, confidence and communication.** Most participants rated the effect on self-learning positively, while about half were neutral or disagreeing on possible academic harm.
3. **Prompt engineering experience was uneven.** A notable minority reported little experience crafting prompts while others used prompting frequently, an element the study measured but did not test.
4. **Frequency of use predicted perceived benefit, and familiarity did not.** With learning-difficulty status and familiarity controlled, only usage intensity remained a significant positive predictor.
5. **Learning-difficulty status tracked reported frequency but not the other outcomes.** The analysis of variance found a group difference for frequency of use and none for familiarity or perceived impact.
6. **The link between frequent use and benefit did not vary by learning-difficulty status.** The interaction terms were not significant, which the authors read as a shared mechanism.

## What the study did

The sample was 78 undergraduates in General Education courses at a federal university in the United Arab Emirates, aged 17 to 21 (M = 18.5, SD = 0.86). The group was 82.1% female and 96.2% national; 21.79% reported a learning difficulty and 9.0% preferred not to answer. Learning difficulty was self-reported rather than formally verified. The web survey measured familiarity (6 items), frequency of use (3 items) and perceived impact on self-learning (10 items) on five-point scales. Confirmatory composite analysis supported the measurement model, and a sensitivity analysis that excluded the 7 who preferred not to answer, leaving 71, changed nothing substantive.

## What the results show

Familiarity was mixed: previous GenAI use was 25.6% low, 34.6% medium and 39.7% high, but only 35.9% reported high familiarity from formal training. For educational purposes 52.6% reported using GenAI, and prompt engineering use was uneven, with 44.9% using it frequently and 28.2% claiming little experience. On impact, 71.8% agreed or strongly agreed that GenAI improved time efficiency in concept clarification, while 51.3% sat neutral or disagreeing on negative academic impacts.

Analysis of variance found a difference in frequency of use by learning-difficulty status, F(2,75) = 3.810, p = 0.027, and none for perceived impact, F(2,75) = 0.886, p = 0.416, or familiarity, F(2,75) = 1.40, p = 0.253. No post-hoc comparison is reported, so the test says a group differs without saying which. In hierarchical regression, learning-difficulty status alone explained 1.8% of variance (R² = 0.018, p = 0.248); adding familiarity and frequency reached R² = 0.093, a change of 0.075 approaching significance (p = 0.064), with frequency the only significant predictor (β = 0.272, p = 0.024). The interaction model reached R² = 0.100, a change of 0.007 (p = 0.170), and neither interaction term was significant.

## Reading the pattern

The authors frame thin familiarity plus frequent use as utility-driven adoption: students satisfy a competence need by completing tasks efficiently, which explains why they persist without formal preparation. They map the benefit onto [[self-regulated-learning|self-regulated learning]] phases, with GenAI supporting forethought during planning and performance during concept clarification. The null moderation is the finding they press hardest, citing [[universal-design-for-learning|universal design for learning]] to argue that the mechanism is shared and that students with learning difficulties may simply need more frequent use.

The direction of the frequency difference is reported inconsistently: the discussion describes students with learning difficulties as using GenAI significantly more often and reads that as compensatory, while the conclusion reports significantly lower frequency and an equity gap. Neither rests on a reported post-hoc test, and that group held 17 students. The authors also propose a two-branched training framework for students and faculty covering prompt design, critical evaluation and faculty workshops; it is a recommendation, not a tested intervention.

## What this means for practice

- **Instructors.** Treat output evaluation as the taught skill, since frequent users still reported low familiarity. Teach students to check claims and spot bias.
- **Curriculum designers.** Place a short AI literacy module in first-year and general education courses, covering how these systems work and how prompting shapes answers.
- **Faculty developers.** Run workshops on assignment design, so prompt-based work is tied to learning objectives and to building [[inclusive-learning|inclusive practice]].
- **Researchers.** Report post-hoc comparisons and subgroup sizes when claiming learner-group differences, and pair perceived impact with grades or performance tasks.

## Limitations

- One institution, 78 students, 82.1% female and 96.2% national, so generalization beyond this context is limited.
- The paper calls the sample random in one section and a convenience sample in another, and reports no response rate.
- All measures are self-reported with no grades or performance data, so perceived impact is not evidence of [[learning-gains|learning gain]].
- Learning difficulty is one self-reported variable mixing diagnosed and undiagnosed cases, which the authors say masks heterogeneity.
- The direction of the frequency difference is stated inconsistently, and the cross-sectional design supports no causal claim.

## Citation

Saleh, D., & ElSayary, A. (2026). [Generative AI use and self-learning in higher education: the role of learning difficulties](https://doi.org/10.3389/feduc.2025.1737928). Frontiers in Education, 10, 1737928.
