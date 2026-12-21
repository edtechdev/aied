---
title: "A cross-cultural study on the adoption intention of generative artificial intelligence among international students in China"
created: "2026-12-20T19:12:38-05:00"
updated: "2026-12-20T19:12:38-05:00"
published: "2026-05-25"
type: article
authors: ["Guijun Fu", "Kai Cao"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1833616"
source_url: "https://doi.org/10.3389/feduc.2026.1833616"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, instructors, researchers]
pedagogy: [theory-of-planned-behavior]
technology: [generative-ai, technology-acceptance-model]
sources: ["raw/papers/fu-cross-cultural-adoption-intention-generative-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [generative-ai, higher-ed, institutional-ai-infrastructure, multilingual-learning, prompt-engineering, quantitative-research, self-efficacy, social-norms-ai-use, technology-acceptance-model, theory-of-planned-behavior]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Fu and Cao (2026) test an integrated adoption model for [[generative-ai]] among international students in China, combining the [[technology-acceptance-model]] with UTAUT2, adding perceived intelligence as an AI-specific construct, and treating disciplinary background and cultural values as moderating variables. The pairing is meant to capture both external drivers and the cognitive and affective evaluation between them and behavior. Drawing on [[theory-of-planned-behavior]] constructs such as subjective norms and perceived behavioral control, they survey 219 international students at [[higher-ed|universities]] in eastern, central and western China and analyze the data with partial least squares structural equation modeling, a [[quantitative-research]] approach. Perceived usefulness and attitude carry the main explanatory work: performance expectancy and perceived intelligence raise perceived usefulness, and perceived usefulness in turn drives adoption intention. Perceived ease of use neither predicted adoption intention nor mediated any external path. Moderation by discipline and cultural values was only marginal. The authors argue that output quality, rather than operational convenience, anchors international students' adoption decisions, while noting that their cross-sectional design supports associations rather than causal claims.

## Key Findings
1. Performance expectancy and perceived intelligence raise perceived usefulness.
2. Effort expectancy and facilitating conditions raise perceived ease of use.
3. Perceived ease of use neither predicts adoption intention nor mediates any other path.
4. Subjective norms and perceived behavioral control shape attitude toward generative AI.
5. Perceived usefulness and attitude are the proximate drivers of adoption intention.
6. Perceived usefulness fully mediates the performance expectancy and perceived intelligence paths, while attitude fully mediates the social and control paths.
7. Disciplinary background and cultural values moderate the core paths only marginally.

## Output quality displaces operational convenience
The model extends classic technology acceptance accounts by separating what users think about the output from what they think about the interface. Performance expectancy was the strongest predictor of perceived usefulness (0.569), while perceived intelligence added a smaller but significant effect (0.128). Both worked through usefulness rather than through ease of use. Effort expectancy strongly predicted perceived ease of use (0.654), and facilitating conditions did so more modestly (0.150), yet perceived ease of use did not predict adoption intention (0.060, p = 0.157) and no indirect path through it reached significance. The authors trace this to the black-box character of generative AI: because evaluation centers on output accuracy and scenario fit, prompt tuning and interface friction become costs students tolerate when usefulness is high. Language barriers also keep [[prompt-engineering]] effort visible and may lower [[self-efficacy]] for non-native speakers, which the authors suggest explains why outcome value failed to offset process costs.

## Two mediation channels
The results identify a cognitive route and an affective route. Perceived usefulness fully mediated the effects of performance expectancy and perceived intelligence on adoption intention, with the performance expectancy path carrying the largest total indirect effect (0.232). Attitude fully mediated the effects of subjective norms and perceived behavioral control, whose paths to attitude were 0.463 and 0.299, with attitude predicting intention at 0.289. Facilitating conditions had no significant total indirect effect (0.030, p = 0.131). The pattern says that social pressure and perceived control do not translate directly into adoption; students first form an affective stance, a reading consistent with work on [[social-norms-ai-use]]. The model explained 0.445 of the variance in adoption intention, with perceived usefulness (0.406) and attitude as the two direct predictors.

## Moderation is weak and hypothesis support is uneven
Nine of the thirteen main hypotheses were supported. Disciplinary background moderated only the perceived ease of use path, and negatively (p = 0.085, value -0.070), which the authors interpret as a weaker ease-of-use effect among STEM than humanities and social science students. Cultural values moderated only the attitude path, again negatively (p = 0.077, value -0.111), with a weaker attitude effect among collectivist-oriented students. The authors speculate that sustained cross-cultural adaptation blurs individualism and collectivism, dampening that boundary. Measurement invariance checks across both groupings were satisfied. Of the survey group, 98 students were classified as individualism-oriented and 121 as collectivism-oriented; the pre-weighting discipline split was 82 humanities and social science students and 137 STEM students.

## What this means for practice
- **Instructors.** Show students what good output looks like for their own academic tasks, teach prompt refinement explicitly, and discuss accuracy limits so that usefulness judgments rest on evidence.
- **Administrators.** Invest first in features that raise perceived usefulness, such as support for non-native writing and Chinese academic norms, instead of assuming a simpler interface will increase adoption.
- **Educational technology developers.** Build modules for multilingual literature analysis and academic norm alignment, and consider how [[multilingual-learning]] needs shape prompt design, feedback and error recovery.
- **Institutions.** Pair network access and licenses with workshops, peer exchanges and technical support, since [[institutional-ai-infrastructure]] alone did not shift usefulness perceptions.
- **Researchers.** Measure actual use rather than intention alone, include digital literacy and technology anxiety in models, and report subgroup comparisons with enough cases to test moderation.

## Limitations
- The design is cross-sectional, self-reported and non-experimental, so paths show associations rather than causal order and intention is not behavior.
- The sample of 219 students from 12 universities excludes Hong Kong, Macao and Taiwan, and the original discipline split was uneven (37.44% humanities and social science), which weakens confidence in moderation findings.
- Cultural values were reduced to individualism and collectivism; power distance, uncertainty avoidance and country-of-origin differences were not tested.
- Facilitating conditions retained only two items, perceived intelligence did not distinguish platforms, and digital literacy, academic pressure and technology anxiety were omitted.
- Both moderation effects were marginal and subgroup differences were inferred rather than tested directly across proficiency or origin groups.

## Citation

Fu, G., & Cao, K. (2026). [A cross-cultural study on the adoption intention of generative artificial intelligence among international students in China](https://doi.org/10.3389/feduc.2026.1833616). Frontiers in Education, 11, 1833616.
