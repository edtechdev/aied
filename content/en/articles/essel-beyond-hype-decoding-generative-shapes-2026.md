---
title: "Beyond the hype: Decoding how generative AI shapes academic achievement in higher education"
created: "2026-12-21T05:27:19-05:00"
updated: "2026-12-21T05:27:19-05:00"
published: "2026-07-05"
type: article
authors: ["Harry Barton Essel", "Esi Eduafua Johnson", "Francis Kofi Nimo Nunoo", "Beatrice Sarpong-Danquah", "Aras Bozkurt"]
venue: "Australasian Journal of Educational Technology"
doi: "10.14742/ajet.10395"
source_url: "https://doi.org/10.14742/ajet.10395"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [administrators, instructors, policymakers, researchers]
foundations: [ai-literacy]
pedagogy: [self-efficacy]
technology: [generative-ai, technology-acceptance-model]
ethics: [equity-in-ai-education]
institutions: [educational-policy-ai]
sources: ["raw/papers/essel-beyond-hype-decoding-generative-shapes-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, conversational-ai, differential-effects-across-learner-groups, digital-divide, educational-policy-ai, equity-in-ai-education, generative-ai, self-efficacy, self-report-measures, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Essel, Johnson, Nunoo, Sarpong-Danquah, and Bozkurt (2026) ask how [[higher-ed|university students]]' adoption of [[generative-ai|generative AI]] relates to academic achievement, extending the [[technology-acceptance-model|technology acceptance model]] with ChatGPT literacy and ChatGPT self-efficacy. In a cross-sectional online survey of 461 [[undergraduate-education|undergraduates]] at a Ghanaian public university, they fitted a path model in which [[self-efficacy]] and behavioral intention mediate the road from [[ai-literacy|ChatGPT literacy]] to achievement, then compared gender and STEM/non-STEM groups. Literacy strongly predicted self-efficacy and intention, and self-efficacy predicted achievement, yet the direct path from intention to achievement was weak and not statistically supported in the pooled model. Female students scored higher than male students on every construct, and STEM students showed a significant indirect route from literacy to achievement through intention while non-STEM students worked through self-efficacy. The authors read these differences as a warning that access alone will not deliver [[equity-in-ai-education|equitable]] benefits, and argue for targeted support and discipline-sensitive [[educational-policy-ai|policy]].

## Key Findings
1. ChatGPT literacy was strongly associated with students' confidence in using the tool for academic work.
2. Students with higher ChatGPT literacy were more likely to intend to use it for learning.
3. ChatGPT self-efficacy predicted academic achievement in the pooled model.
4. Behavioral intention showed no reliable direct path to achievement in the pooled model.
5. Female students averaged higher than male students on literacy, self-efficacy, intention and achievement.
6. Field of study changed the routes to achievement, with STEM students working through intention and non-STEM students through self-efficacy.

## A model linking literacy, confidence and intention

The study extends the technology acceptance model with Bandura's account of self-efficacy, treating literacy, self-efficacy and intention as antecedents of achievement. Literacy meant knowing the tool's capabilities, limits and ethical implications, as in work on [[conversational-ai|conversational AI]]. Self-efficacy meant confidence in using ChatGPT; achievement was the self-reported cumulative weighted average. Measures were a 22-item scale from the Meta AI Literacy Scale, a six-item AI self-efficacy scale and a three-item intention scale. In January 2024, 800 students were invited, 498 returned questionnaires (62.25%), and 461 who had used ChatGPT for at least 3 months were retained; 57.3% (n = 264) were male, 62.0% (n = 286) outside STEM. Path analysis in Jamovi (version 2.6.13) followed confirmatory factor analysis; fit was good (CFI = 0.96, RMSEA = 0.05, SRMR = 0.07).

## Reading the path estimates

Literacy carried a strong standardized path to self-efficacy (β = 0.690, p < .001) and to behavioral intention (β = 0.718, p < .001); with self-efficacy (β = 0.002, p = .922) the predictors explained 51.2% of the variance in intention. Literacy also reached achievement directly (β = 0.708, p < .001), and self-efficacy added a small direct effect (β = 0.085, p = .023), while intention did not (β = 0.058, p = .134); the model explained 65.9% of the variance in achievement. The authors report support for literacy paths to self-efficacy, intention and achievement, and for self-efficacy to achievement, but none for self-efficacy to intention or intention to achievement. That null conflicts with the abstract, which says intention positively affects achievement more strongly for STEM students, so the mediation story is contested within the paper.

## Gender and field of study

Female students averaged higher than male students on literacy (75.67 vs 65.28), self-efficacy (18.59 vs 16.41), intention (10.96 vs 9.98) and achievement (69.92 vs 66.41), with significant differences on every construct (p < .001). STEM students outscored non-STEM peers on literacy (73.70 vs 67.3), self-efficacy (18.1 vs 16.9) and intention (10.7 vs 10.2), but not significantly on achievement (68.4 vs 67.6; F = 1.17, p = 0.28). Multigroup models fit adequately for gender (CFI = 0.975, RMSEA = 0.059) and field of study (CFI = 0.95, RMSEA = 0.07). Reported indirect routes were significant through self-efficacy for female and non-STEM students, and through intention for male and STEM students. Such [[differential-effects-across-learner-groups|differential effects]] mean the same tool can widen gaps when support is uneven, relating to the [[digital-divide|digital divide]].

## What the study adds

Earlier work linked AI literacy to acceptance, but the route from familiarity through confidence to achievement was underspecified and rarely tested in low-income settings. The authors argue that timing matters: build familiarity before tying ChatGPT to graded, assessment-driven tasks, rather than treating exploratory use as equivalent. They offer this distinction as a conceptual extension, and caution that availability does not guarantee gains, since benefits track how a tool is introduced and supported.

## What this means for practice

- **Instructors.** Teach capabilities, limits and ethical use before assigning work that depends on the tool: literacy was the strongest predictor of confidence and intention.
- **Curriculum designers.** Embed discipline-specific AI tasks into non-STEM core courses instead of leaving adoption to students' initiative, since those students reported lower literacy, confidence and intention.
- **Administrators.** Run AI literacy training at orientation and monitor adoption gaps by gender and discipline, so students who start behind are not left to catch up alone.
- **Policymakers.** Pair AI-assisted learning with explicit [[academic-integrity|academic integrity]] frameworks and assessment rules that state permitted uses.
- **Researchers.** Test the model longitudinally with usage logs and actual grades rather than [[self-report-measures|self-report measures]], and check whether literacy training narrows the gaps.

## Limitations

- The cross-sectional correlational design establishes no causal order among the four constructs.
- The sample is one Ghanaian public university, purposively recruited across six colleges with a response rate of 62.25%, limiting generalization.
- Achievement was a self-reported cumulative weighted average, and every construct came from self-report, leaving social desirability and shared-method variance as threats.
- Only academic uses of ChatGPT were examined; misuse, over-reliance and their effects on achievement were not measured.
- Reported hypothesis labels and coefficients do not fully agree: the narrative describes a significant direct effect of intention on achievement while the path table reports that path as not supported (β = 0.058, p = .134), and the text gives a literacy-to-achievement coefficient of 0.002 where the table gives 0.708.

## Citation

Essel, H. B., Johnson, E. E., Nunoo, F. K. N., Sarpong-Danquah, B., & Bozkurt, A. (2026). [Beyond the hype: Decoding how generative AI shapes academic achievement in higher education](https://doi.org/10.14742/ajet.10395). Australasian Journal of Educational Technology, 42(3), 83-99.
