---
title: "Teacher Profiles in AI and Data Literacy: A Person-Centred Analysis"
created: "2026-12-11T09:12:00-05:00"
updated: "2026-12-11T09:12:00-05:00"
type: article
authors: ["López-Costa, M.", "Donate-Beby, B.", "Amo-Filvà, D."]
published: "2026-12-10"
venue: "Education Sciences, 16(12), 2128"
source_url: "https://doi.org/10.3390/educsci16122128"
doi: "10.3390/educsci16122128"
foundations: [ai-literacy, teacher-ai-competency]
technology: [learning-analytics]
methods: [latent-profile-analysis, quantitative-research]
discipline: [teacher education]
level: [secondary]
audience: [faculty developers, administrators, researchers]
research_method: [latent profile analysis]
page_kind: [evaluation]
sources: ['raw/papers/lopez-costa-teacher-ai-data-literacy-profiles-2026.md']
confidence: high
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** López-Costa, Donate-Beby, and Amo-Filvà (2026) ask whether [[secondary-education|secondary teachers]] differ in how [[ai-literacy|AI knowledge]], [[teacher-ai-competency|AI adoption]], concern about AI, and data-use capability combine, not merely in their averages. A [[latent-profile-analysis|latent profile analysis]] of five validated composite indicators from 372 teachers in Catalonia retains a five-profile solution whose largest group, 69.1 percent of the sample, reports moderate data use alongside comparatively low AI knowledge and adoption. AI-related concern barely separated the profiles, with conditional means between 0.517 and 0.600, so the heterogeneity ran through knowledge, adoption, and data capability. One profile pairs strong AI knowledge and adoption with moderate data capability and another the reverse, which the authors read as evidence that competence in one technology domain does not carry over to another. The profiles are an exploratory description: 29.62 percent of item responses were missing and a single mean imputation carried them.

## Key Findings

1. **One profile holds most teachers.** The Emerging Integrators profile contains 257 of 372 teachers (69.09%), with low AI knowledge (0.156) and AI adoption (0.329) on a 0-to-1 metric and moderate general and applied data use (0.408).
2. **Specialized groups are small.** AI-Oriented Adopters account for 4.30%, Data-Intensive Integrators 6.72%, Data-Oriented Users 9.41%, and a Low-Engagement Profile 10.48% of the sample.
3. **Concern was not the axis of difference.** Conditional means for AI perception ranged only from 0.517 to 0.600 across the five profiles, so worry about AI did not sort teachers the way knowledge and adoption did.
4. **AI capability and data capability do not co-move.** AI knowledge correlated 0.48 with AI adoption but only 0.19 with general data use, while the two data indicators correlated 0.77 with each other.
5. **The solution is specification-sensitive.** A freer covariance model improved BIC (−1409.15 against −1305.93) but left its smallest class with 8 teachers, and modal assignments agreed with the retained model 83.06% of the time (adjusted Rand index 0.554).
6. **Missing data constrains the reading.** 2,865 of 9,672 item responses (29.62%) were missing, including every selected response for 46 participants, and item-level mean imputation kept those records.
7. **The instruments measure self-reported task capability.** AI knowledge is self-rated ability on [[generative-ai|generative]] content-creation tasks and adoption is [[self-report-measures|reported use]] frequency, not observed classroom integration.

## What the profiles distinguish

The five groups differ most on data use, AI knowledge, and AI adoption, and least on concern. Data-Intensive Integrators report the highest general and applied data use (0.906 and 0.867) with moderate AI knowledge (0.346) and adoption (0.500); AI-Oriented Adopters invert that pattern (knowledge 0.606, adoption 0.614, applied data use 0.378). The authors treat the asymmetry as the substantive finding: a teacher who is fluent with analytics is not thereby fluent with generative AI, and a teacher experimenting with AI may have little [[learning-analytics|learning analytics]] practice. The largest group sits between the two, which makes it the natural target for basic [[professional-training|professional learning]] rather than advanced data work. What the profiles do not show is pedagogical readiness; the labels summarize self-reported configurations and, as the authors put it, do not establish observed classroom integration.

## Why a person-centered view changes the support question

The same sample had already been analyzed variable by variable. A partial least squares model found AI knowledge (β = 0.482) and general data use (β = 0.288) predicting AI adoption, a small negative association for AI perception (β = −0.105), and 30.5% of variance explained. Those coefficients describe what moves adoption on average; they cannot say whether the teachers who adopt are also the ones who use data, or whether support should be sequenced. The profiles answer that question descriptively, and the answer is that support needs differ in kind. A district that runs one "AI in the classroom" workshop reaches the 4.30% already adopting and leaves the 69.09% where they are, because their constraint is AI knowledge rather than enthusiasm or concern. The authors are careful that the profiles are descriptive starting points, not diagnoses, and that any support strategy built on them needs independent evaluation.

## How stable the five-profile solution is

Four solutions from one to seven profiles were compared under a constrained model (equal variances, zero within-profile covariances), and fit improved to five before flattening; the seven-profile solution contained an empty modal class. Robustness testing then re-estimated five and six profiles under a freer covariance structure across 50 random starts. The freer five-profile model fitted better and classified more sharply (entropy 0.977 against 0.914) but produced a class of eight teachers, and three of the five configurations reproduced closely while AI-Oriented Adopters and Data-Oriented Users moved with the specification. Bootstrap likelihood ratio tests were reported but treated as non-decisive because repeated lower-bound p-values could not separate adjacent solutions. That combination, a defensible five-profile summary plus two provisional peripheries, is a more honest description than a claim of five stable teacher types.

## What this means for practice

- **Faculty developers.** Plan AI training and data-literacy training as separate strands; the largest profile needs basic generative-AI knowledge and hands-on adoption, while a small group needs analytics depth that AI workshops will not supply.
- **School and district administrators.** Screen staff configurations rather than assuming a single readiness level, and expect roughly two-thirds of secondary teachers to sit at low AI knowledge and adoption with moderate data use.
- **Researchers.** Report specification sensitivity alongside fit statistics, including covariance structure, entropy, smallest class size, and missing-data handling, since two of these five profiles changed with the covariance model.
- **Assessment designers.** Prefer instruments that separate AI knowledge, AI adoption, concern, and data capability; a single composite score would average away exactly the asymmetry these profiles found.

## Limitations

- 2,865 of 9,672 item responses (29.62%) were missing, including all selected items for 46 participants, and single mean imputation does not represent uncertainty about them.
- The design is cross-sectional and self-report, so it cannot show whether reported capability translates into enacted classroom practice.
- The 372 teachers were a non-probability sample from Catalonia, so the profile proportions describe this sample rather than the wider teacher population.
- Two profiles, AI-Oriented Adopters and Data-Oriented Users, were sensitive to the covariance specification and are interpreted provisionally.
- Twenty-six ordinal items were compressed into five bounded 0-to-1 composites, a reduction that approximates the within-profile distributions.
- The comparison between constrained and freer models used one imputed dataset, so recovery under alternative missing-data treatments is untested.

## Citation

López-Costa, M., Donate-Beby, B., & Amo-Filvà, D. (2026). [Teacher Profiles in AI and Data Literacy: A Person-Centred Analysis](https://doi.org/10.3390/educsci16122128). Education Sciences, 16(12), 2128.
