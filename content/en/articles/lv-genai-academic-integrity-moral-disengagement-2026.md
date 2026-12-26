---
title: "Generative AI Use and College Students’ Academic Integrity: The Roles of Moral Disengagement and Academic Self-Efficacy"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/lv-genai-academic-integrity-moral-disengagement-2026.md"]
authors: ["Fangyan Lv", "Cheng Lv", "Jingbin Tan", "Yan Guo", "Jianjun Tong", "Dingguo Gao"]
venue: "Behavioral Sciences"
doi: "10.3390/bs16122431"
source_url: "https://www.mdpi.com/2076-328X/16/12/2431"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [psychology education]
level: [higher ed]
audience: [instructors, administrators, researchers, faculty developers]
foundations: [cognitive-offloading]
pedagogy: [self-efficacy]
technology: [generative-ai]
assessment: [academic-integrity]
ethics: [ai-misuse-learning-harm]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Lv et al. (2026) test whether the frequency of [[generative-ai|generative AI]] writing-tool use is associated with Chinese college students' perceptions of [[academic-integrity|academic integrity]], with moral disengagement as mediator and [[self-efficacy|academic self-efficacy]] as candidate moderator. The cross-sectional online survey analyzed 1,213 undergraduates and postgraduates, measuring all four constructs by questionnaire. Use frequency was negatively associated with integrity perceptions at the total-effect level, and the association ran indirectly through moral disengagement, which accounted for 60.05% of the total effect; the direct path was not distinguishable from zero. Conditional indirect estimates weakened as self-efficacy rose, but the index of moderated mediation and every pairwise contrast included zero, so moderation was not supported.

## Key Findings
1. More frequent GenAI writing-tool use was associated with weaker academic-integrity perceptions once age, gender and study level were controlled.
2. The zero-order link was not significant; the negative total effect emerged only after adjusting for educational level.
3. Moral disengagement carried the association, accounting for 60.05% of the total effect.
4. Academic self-efficacy did not reliably moderate the second stage, despite weaker conditional estimates at higher self-efficacy.
5. A one-standard-deviation rise in use corresponded to roughly 0.08 standard deviations lower integrity perceptions.
6. The indirect association held for each of the four writing tasks and after the graduation-thesis item was removed.

## A weak total effect hidden by study level
The bivariate picture was weak. GenAI usage frequency correlated at only −0.055 with integrity perceptions, a value the authors report as non-significant, and correlated positively with educational level. Because more advanced students used the tools more and also held stronger integrity perceptions, the confounding offset the negative linkage. Controlling for age, gender and education produced a negative partial correlation of −0.07, and the mediation model returned a total effect of −0.230 with a confidence interval that excluded zero.

The authors are explicit that this effect is small. A one-standard-deviation increase in usage corresponded to about 0.08 standard deviations lower integrity perceptions, and the significance partly reflects the sample size. They also argue that the divergence between zero-order and partial estimates is substantively important, since ignoring demographic composition can conceal any erosion associated with heavier use.

The model was estimated in PROCESS with 5,000 bootstrap resamples across a formative four-item usage index.

## Moral disengagement as the pathway
Usage frequency predicted moral disengagement strongly, and moral disengagement in turn predicted lower integrity perceptions. The indirect association was negative and its bootstrap interval excluded zero, accounting for 60.05% of the total effect; the direct effect was small and its interval wide, so the authors say the data neither confirm nor exclude a direct pathway. They describe this as consistent with an indirect association rather than as proof of complete mediation, and they caution against reading a non-significant direct path as evidence of absence.

The mechanism is framed through Bandura's social cognitive theory. Frequent users can diffuse accountability between themselves and the model, displace responsibility onto technological convenience, and minimize the consequences of substituting generated text for their own work. Habituation and cognitive adaptation arguments add that repeated [[cognitive-offloading|cognitive offloading]] of literature review and drafting may blunt sensitivity to ethical boundaries. Task-specific models were significant for every usage item, and an opportunity-adjusted composite excluding the thesis item returned an indirect estimate of −0.170, so the result does not depend on one task.

One caveat shapes this pathway: moral disengagement was measured as a general tendency, not AI-specific disengagement, and 44% of all responses were the lowest option.

## Self-efficacy: a pattern, not a moderation
The conditional estimates tell a tidy story that the formal tests do not support. The slope linking moral disengagement to integrity perceptions was steeper at low self-efficacy, −0.0925, and shallower at high self-efficacy, −0.0337, where its interval included zero. The conditional indirect association followed the same pattern, falling from −0.1057 at low self-efficacy to −0.0385 at high self-efficacy, where it was not distinguishable from zero. Johnson–Neyman analysis placed the boundary at a self-efficacy score of 89.11, leaving the upper 15% of the sample in a region of non-significance.

The formal test was the index of moderated mediation, which included zero, as did all three pairwise contrasts between conditional indirect associations. The interaction term added 0.3% of explained variance. Its analytic interval narrowly excluded zero, but the percentile bootstrap interval the authors treat as primary included zero, so they report the interaction as small and not statistically distinguishable from zero. Repeating the model by integrity dimension gave the same conclusion, so the authors treat self-efficacy as a plausible [[self-regulated-learning|self-regulatory]] resource rather than an established moderator.

## What this means for practice
- **Instructors.** Treat high-frequency AI use as a topic for discussion, and ask students to explain what they delegated to the tool.
- **Faculty developers.** Build workshops around the rationalizations the paper names, such as viewing the model as a neutral tool, rather than restating policy.
- **Administrators.** Pair AI guidance with independent writing support and confidence-building, since students who doubt their capability may lean on AI as a coping strategy.
- **Researchers.** Treat self-efficacy as a candidate protective factor, not an established moderator, and develop AI-specific measures of moral disengagement.

## Limitations
- The design is cross-sectional and self-report, with all measures collected at once, so no causal or temporal ordering is established.
- The sample came from local comprehensive universities in one country, with few postgraduates and no cross-cultural comparison group.
- Moral disengagement was measured as a general tendency, not AI-specific disengagement, and the scale showed a strong floor effect.
- The outcome measured perceptions of [[ai-misuse-learning-harm|misuse and its harms]] rather than misconduct behavior, and the integrity scale's three-factor structure fit acceptably but not well, with an RMSEA of 0.098.
- Straight-lining cases were retained rather than excluded, and the usage index is formative and sensitive to task opportunity.

## Citation

Lv, F., Lv, C., Tan, J., Guo, Y., Tong, J., & Gao, D. (2026). [*Generative AI Use and College Students’ Academic Integrity: The Roles of Moral Disengagement and Academic Self-Efficacy*](https://www.mdpi.com/2076-328X/16/12/2431). *Behavioral Sciences, 16*(12), 2431. https://doi.org/10.3390/bs16122431
