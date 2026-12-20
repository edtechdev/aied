---
title: "Structural model of artificial intelligence, organizational management, and institutional innovation in universities"
created: "2026-12-20T06:44:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-11-30"
type: article
authors: ["Ultreras-Rodríguez, A.", "Hernández-Ramírez, J.", "De-La-Paz-Rosales, M. T. D. J.", "Beltrán-Zazueta, O. A.", "Llacsaguache-Calle, D. M. P.", "Garzón-González, R. E.", "Miranda-López, I.", "Arteaga-Pita, I. G.", "Moreira-Choez, J. S."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2010646"
source_url: "https://doi.org/10.3389/feduc.2026.2010646"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, researchers]
foundations: [ai-literacy, ai-literacy-development]
technology: [generative-ai]
institutions: [institutional-ai-infrastructure, change-management, governance]
sources: ["raw/papers/ultreras-rodriguez-ai-organizational-management-institutional-innovation-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, ai-literacy-development, change-management, ethics, generative-ai, governance, higher-ed, institutional-ai-infrastructure]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ultreras-Rodríguez et al. (2026) test a structural model linking three AI-related capabilities — adoption and use, digital competencies, and [[governance|ethical governance]] — to perceived organizational management and perceived institutional innovation in two Latin American public [[higher-ed|universities]]. The cross-sectional survey analyzed 999 voluntary responses, 500 from the State University of Milagro in Ecuador and 499 from the Autonomous University of Sinaloa in Mexico, using a 45-item questionnaire and structural equation modeling. Six of the seven direct paths were significant. Organizational management had the largest reported coefficient for innovation (0.433), followed by [[ethics|ethical]] governance and AI adoption; digital competencies were associated with management but not directly with innovation. The authors read this as evidence that [[institutional-ai-infrastructure|organizational conditions]] matter beyond technical proficiency, and as a caution against treating [[generative-ai]] adoption, [[ai-literacy-development|digital skill]] and perceived innovation as the same thing. Two limits bound the claim: the design is cross-sectional and voluntary, and the paper itself reports that the correspondence of its fit statistics to the structural specification, and the scaling of its path coefficients, could not be verified from the available AMOS output.

## Key Findings
1. **Organizational management was the strongest reported correlate of perceived innovation.** It had the largest of the seven path coefficients.
2. **Digital competencies were linked to management but not directly to innovation.** Their direct path to innovation was the one non-significant path, though the dimension was significantly associated with management.
3. **Ethical governance was associated with both outcomes.** It had the largest reported coefficient for management and a significant direct association with innovation.
4. **AI adoption and use was associated with both outcomes.** Its coefficients were smaller than governance's on both paths but statistically significant.
5. **Self-rated AI knowledge did not separate assessments.** Respondents reporting basic, intermediate and advanced knowledge gave similar scores on all three constructs; the reported comparisons found no significant differences.

## Who was surveyed and what was modeled

The analyzed dataset comprised 999 complete voluntary responses: 500 (50.1%) from the State University of Milagro and 499 (49.9%) from the Autonomous University of Sinaloa, drawn from a reported population of 9,873. The sample included undergraduate students (40.6%), graduate students (23.0%), faculty (20.2%), researchers (9.8%) and administrators (6.3%). A total of 60.1% reported prior participation in institutional innovation projects; 52.1% rated their [[ai-literacy|AI knowledge]] intermediate and 21.4% advanced; 41.7% said they frequently used AI tools and 19.3% always did.

The 45 five-point items formed nine five-item dimensions: three for AI (adoption and use, digital competencies, ethical governance), three for perceived management (strategic leadership, process and resource management, organizational culture and [[change-management|change management]]), and three for perceived innovation. Voluntary electronic recruitment identified no random selection, invitation count or response rate; a finite-population calculation would give approximately 964 cases rather than 999. The observed count was retained, and seven direct paths were estimated in IBM SPSS AMOS for the higher education sample.

## What the model reported

Internal consistency was high (Cronbach's alpha 0.951; McDonald's omega 0.951), average variance extracted ranged from 0.552 to 0.607, and heterotrait-monotrait ratios from 0.332 to 0.699. The output documented 1,080 sample moments, 171 parameters and 909 degrees of freedom, chi-square 943.379 with probability 0.208, and normed chi-square 1.038; the comparative fit index was 0.999, RMSEA 0.006 and PClose 1.000.

For organizational management, the reported coefficients were 0.208 for ethical governance, 0.197 for AI adoption and 0.151 for digital competencies. For institutional innovation, they were 0.433 for organizational management, 0.128 for ethical governance and 0.098 for AI adoption; digital competencies showed 0.040 with a confidence interval including zero.

Bivariate figures are less consistent. The correlation matrix reports 0.476 between artificial intelligence and organizational management, 0.433 between artificial intelligence and institutional innovation, and 0.548 between management and innovation, later repeated as 0.55. The scatterplot figure, however, reports 0.564 and 0.318 for artificial intelligence and innovation, and 0.649 and 0.421 for management and innovation. The paper does not reconcile the two sets.

## What the paper does not claim

The article is explicit about its own estimation limits. It states that the structural specification represents management and innovation as observed rectangles rather than estimated second-order latent constructs, that their scoring algorithm is not recoverable, and that the nine-factor results cannot establish that a complete higher-order model was estimated. It also reports that correspondence between the reported fit indices and the displayed specification remains unverified, that the archived output identifying the exact model was not supplied, and that the scale of the coefficients could not be independently verified.

The instrument has no documented development record: materials do not identify whether the 45 statements were adapted or newly written, and no expert panel, content-validity index, cognitive interviewing, pilot testing or language adaptation is claimed. There was no measurement-invariance test, multigroup estimation or comprehensive common-method variance assessment. The universities were pooled rather than compared, so nothing speaks to differences between Ecuador and Mexico. No indirect effect was formally tested, so mediation remains a suggestion.

## What this means for practice

- **Administrators.** Look at coordination, resource allocation and governance capability, not only tool provision. The strongest association with perceived innovation runs through organizational management, and digital proficiency alone had no significant direct path to it.
- **Faculty developers.** Continue building digital competencies, but pair that work with process and governance change. Here digital competencies connect to management, which connects to innovation, not directly to innovation.
- **Policymakers.** Treat ethical governance and data management as part of the innovation agenda. Perceived governance was associated with both management and innovation.
- **Researchers.** Read these path estimates as hypotheses for longitudinal and multigroup testing; document model specification, instrument provenance and coefficient scaling before cross-national or causal claims.

## Limitations

- Cross-sectional, non-experimental design: associations are not evidence of causality, and no mediation was formally estimated.
- Voluntary nonprobability sampling, with no reported invitation count, response rate or random-selection mechanism; the finite-population calculation would give approximately 964 cases, while 999 were analyzed.
- All constructs are self-reported perceptions, with no independently verified institutional performance indicators.
- The two universities were pooled rather than compared, with no measurement-invariance testing or multigroup estimation.
- Documentation gaps: fit indices cannot be conclusively matched to the displayed specification, the coefficient scale is unverified, the scoring of the management and innovation composites is not recoverable, and the 45-item instrument's development is undocumented.

## Citation

Ultreras-Rodríguez, A., Hernández-Ramírez, J., De-La-Paz-Rosales, M. T. D. J., Beltrán-Zazueta, O. A., Llacsaguache-Calle, D. M. P., Garzón-González, R. E., Miranda-López, I., Arteaga-Pita, I. G., & Moreira-Choez, J. S. (2026). [Structural model of artificial intelligence, organizational management, and institutional innovation in universities](https://doi.org/10.3389/feduc.2026.2010646). *Frontiers in Education, 11*, 2010646.
