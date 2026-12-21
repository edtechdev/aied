---
title: "Integrating UTAUT-2 and protection motivation theory to explain pre-service teachers’ adoption of AI-supported game-based learning"
created: "2026-12-21T13:45:20-05:00"
updated: "2026-12-21T13:45:20-05:00"
published: "2026-03-30"
type: article
authors: ["Uğur Basarmak", "Hüseyin Ates"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13975-5"
source_url: "https://doi.org/10.1007/s10639-026-13975-5"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [teacher education]
level: [undergraduate]
audience: [instructors, researchers, faculty developers]
pedagogy: [game-based-learning, self-efficacy]
technology: [technology-acceptance-model]
assessment: [self-report-measures]
ethics: [privacy]
sources: ["raw/papers/basarmak-integrating-utaut-protection-motivation-theory-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [game-based-learning, motivation, privacy, quantitative-research, self-efficacy, self-report-measures, teacher-education, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Basarmak and Ates (2026) test whether pre-service teachers' intentions to adopt AI-supported [[game-based-learning]] follow from motivational appeal alone or from a model that adds protective risk and coping appraisals. In a [[quantitative-research|quantitative]] survey of 864 pre-service teachers at public universities in Turkey, they estimated structural equation models for the Unified Theory of Acceptance and Use of Technology 2 (UTAUT-2), for Protection Motivation Theory (PMT), and for an integrated model combining both. The integrated model explained 74% of the variance in behavioral intention and fit better than either standalone framework. Habit, hedonic motivation, performance expectancy, [[self-efficacy]] and response efficacy predicted intention positively; threat appraisal played a smaller supporting role, and response cost reduced intention in the PMT-only model. The authors read adoption as a dual appraisal in which [[technology-acceptance-model|technology acceptance]] motivations and coping confidence operate together. The qualifications are substantial: the data come from a cross-sectional [[self-report-measures|self-report survey]], classroom use was not observed, [[privacy]] and reliability enter only as perceived risk, and response cost was removed from the integrated model because of collinearity with effort expectancy.

## Key Findings

1. **Habit is the strongest predictor of adoption intention**, leading the standalone UTAUT-2 and integrated models ahead of enjoyment, usefulness and efficacy.
2. **Enjoyment and perceived usefulness remain consequential once risk appraisal is included**, keeping medium effects in the combined model.
3. **Coping appraisal outweighs threat appraisal**, with self-efficacy and response efficacy stronger than perceived severity and vulnerability.
4. **Perceived response cost suppresses intention in the PMT-only model**, acting as a barrier tied to time investment, technical complexity and classroom disruption.
5. **The integrated model explains more variance than either theory alone**, improving on the UTAUT-2-only model and showing the lowest information criteria.
6. **Contextual enablers weaken in the combined model**, with social influence, facilitating conditions and price value significant but secondary.

## Two appraisal systems in one model

UTAUT-2 supplies the approach-oriented constructs: performance expectancy, effort expectancy, social influence, facilitating conditions, hedonic motivation, price value and habit. PMT supplies threat appraisal through perceived severity and vulnerability, and coping appraisal through self-efficacy, response efficacy and response cost. The authors argue that the near neighbours measure different things: effort expectancy concerns ease of operating a system, response cost concerns implementation burden and disruption to instruction; facilitating conditions describe external resources, self-efficacy internal capability. The claim is a dual decision logic in which [[motivation]] creates readiness and coping appraisal decides whether readiness becomes intention under uncertainty. Because most respondents had no experience with AI-supported GBL, the authors also suggest that in [[teacher-education|teacher education]] habit may index general digital teaching routines rather than technology-specific automaticity.

## What the structural models showed

The 864 respondents completed a 41-item instrument covering twelve constructs; analysis used two-stage structural equation modeling and 5,000 bootstrap resamples. All three models fit acceptably. Explained variance in behavioral intention was 0.71 for the integrated model, 0.63 for UTAUT-2 alone and 0.41 for PMT alone; the integrated model showed the best fit (CFI = 0.93, TLI = 0.95, RMSEA = 0.054, SRMR = 0.053) and the lowest AIC and BIC, at 1384.72 and 1512.43. In the UTAUT-2-only model every path was significant, led by habit (β = 0.41), hedonic motivation (β = 0.29) and performance expectancy (β = 0.26). In the PMT-only model self-efficacy (β = 0.32) and response efficacy (β = 0.29) led, with response cost at β = −0.18. In the combined model habit stayed largest (β = 0.32) and self-efficacy second (β = 0.22); response efficacy, perceived severity, effort expectancy, social influence, facilitating conditions and price value all remained significant but smaller. Effect sizes agreed: habit (f² = 0.24) and self-efficacy (f² = 0.20) were the largest.

## Where the model strains

Three problems sit inside the results. First, the integrated model was fitted without response cost: shared variance with effort expectancy crossed the conventional threshold, so the construct was dropped. The abstract nonetheless lists response cost as a significant barrier, and the practice section still recommends reducing it, which is defensible from the PMT-only estimate but not from the showcased model. Second, the numbers move between sections: the abstract reports 74% of variance explained, the results table reports 0.71, and the conclusion claims an 11% gain over standalone UTAUT-2 where 0.63 to 0.71 is the comparison. Third, the threat items ask about hacking, data leaks and unauthorized access, so perceived severity is measured as a cybersecurity belief; the discussion interprets it as awareness of pedagogical risk from non-adoption. Habit carries a similar tension, since 87.6% reported no prior AI-related coursework. Because the models are not nested, comparison rests on fit indices and information criteria rather than a chi-square difference test.

## What this means for practice

- **Faculty developers.** Spread low-stakes AI-supported GBL tasks across methods, educational technology and practicum courses rather than one workshop, because routinized exposure carried the largest effect.
- **Instructors.** Build scaffolded microteaching with guided onboarding, peer and instructor feedback, and simulated use, targeting the [[self-efficacy]] belief that ranked second.
- **Curriculum designers.** Pair game elements with explicit curriculum alignment so pre-service teachers see instructional value alongside enjoyment, and supply ready-to-use lesson templates.
- **Educational technology developers.** Reduce preparation burden with short onboarding guides and rapid troubleshooting during practicum, the response costs the PMT-only model flagged.
- **Policymakers.** Legitimize the practice through teacher competency standards, practicum requirements and centralized repositories, while noting that the evidence concerns intention rather than enacted use.

## Limitations

- Intention was self-reported and cross-sectional; no classroom observation or log data linked intention to implementation.
- The sample came from public universities in major Turkish cities and was 79.5% female, limiting transfer to private, rural or in-service settings and other systems.
- No multi-group analysis tested moderation by gender, year of study or prior AI exposure.
- AI-supported [[game-based-learning|GBL]] was treated as one construct, pooling adaptivity, tutoring, generative feedback and dashboards that may activate different appraisals.
- Response cost was excluded from the integrated model on collinearity grounds, and habit may capture general digital routines rather than AI-specific use.

## Citation

Basarmak, U., & Ates, H. (2026). [Integrating UTAUT-2 and protection motivation theory to explain pre-service teachers’ adoption of AI-supported game-based learning](https://doi.org/10.1007/s10639-026-13975-5). Education and Information Technologies, 31(12), 4481-4523.
