---
title: "Determinants of lecturer readiness to adopt generative AI in higher education: survey evidence from UTAUT and self-determination theory"
created: "2026-12-21T14:27:52-05:00"
updated: "2026-12-21T14:27:52-05:00"
published: "2026-03-12"
type: article
authors: ["Yujuan Luo", "Michael James Day"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13931-3"
source_url: "https://doi.org/10.1007/s10639-026-13931-3"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, faculty developers, administrators, researchers]
foundations: [ai-literacy, teacher-ai-competency]
pedagogy: [self-determination-theory]
technology: [generative-ai, technology-acceptance-model]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/luo-determinants-lecturer-readiness-adopt-generative-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, expectancy-value-theory, generative-ai, higher-ed, institutional-ai-infrastructure, motivation, professional-training, quantitative-research, self-determination-theory, self-report-measures, teacher-ai-competency, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Luo and Day (2026) ask what makes university lecturers ready to teach with [[generative-ai|generative AI]], and answer with a joint model of the [[technology-acceptance-model|Unified Theory of Acceptance and Use of Technology]], [[self-determination-theory|self-determination theory]] and three lecturer attributes: [[ai-literacy|AI literacy]], teaching values and personal innovativeness. Their [[quantitative-research|survey]] of 651 lecturers in mainland China combined confirmatory factor analysis with covariance-based structural equation modeling, then bootstrapped mediation and latent interaction tests. Psychological need fulfillment was the strongest predictor of intention and a direct predictor of reported use, ahead of teaching values and personal innovativeness, while the four acceptance constructs stayed significant. AI literacy predicted intention as well, though its direct effect was among the smallest in the model. The authors read the pattern as an argument for developing [[teacher-ai-competency|lecturer capability]] through autonomy-supportive programs backed by reliable [[institutional-ai-infrastructure|institutional infrastructure]], rather than through mandates. The design is cross-sectional and self-reported, so the paths describe associations rather than demonstrated causes.

## Key Findings

1. **Psychological need fulfillment was the strongest predictor of intention.** Autonomy, competence and relatedness together outweighed every acceptance belief in predicting intention.
2. **Teaching values carried the largest individual attribute effect.** Lecturers' judgment that generative AI serves pedagogical integrity predicted intention more strongly than AI literacy or personal innovativeness.
3. **All four acceptance constructs predicted intention.** Facilitating conditions led the group, followed by effort expectancy, social influence and performance expectancy.
4. **Intention dominated reported use.** Intention was the strongest direct predictor of generative AI use, while facilitating conditions and need fulfillment also linked directly to use.
5. **Need fulfillment amplified every antecedent.** The interaction with each predictor was positive, so the same perception of usefulness converted into stronger intention when psychological needs were met.
6. **AI literacy worked mostly through intention.** Its direct effect on intention was among the smallest in the model, and its route to use ran largely via intention.

## How readiness was measured

Luo and Day recruited classroom-facing lecturers from public and internationalized universities across mainland China through colleagues, mailing lists and WeChat groups, a convenience strategy that reached 651 completers. The sample was predominantly female and already using the technology: 55.30% reported using generative AI daily or several times per week, while 21.51% used it in a limited manner. Items adapted from acceptance, need-fulfillment and attribute scales were reworded for teaching tasks, piloted with 20 lecturers, and rated on five-point Likert scales. Confirmatory factor analysis gave adequate fit (chi-square to degrees of freedom 1.679, CFI 0.963, RMSEA 0.032), with reliabilities from 0.807 to 0.952 and extracted variance from 0.573 to 0.679. Harman's first factor accounted for 30.395% of variance and the highest VIF was 3.086.

## Intention as the pivot, and a correlation that complicates the story

The structural model fit well (RMSEA 0.032), and every hypothesized path was significant. For intention, need fulfillment carried 0.339, teaching values 0.318, personal innovativeness 0.194, facilitating conditions 0.160, effort expectancy 0.115, social influence 0.108, AI literacy 0.088 and performance expectancy 0.076. For use, intention carried 0.457, need fulfillment 0.235 and facilitating conditions 0.154. Bootstrapped indirect effects ran through intention for all eight antecedents, led by need fulfillment at 0.270 and teaching values at 0.131, with the rest between 0.068 and 0.096. One detail deserves attention: in the correlation table need fulfillment was the weakest correlate of intention (0.445) against teaching values (0.645) and facilitating conditions (0.618), and its mean was the lowest (3.48). Its prominence appears only once the antecedents compete for shared variance, and the paper neither comments on the reversal nor reports variance explained. Mean intention (3.99) also sits above mean use (3.61), so some stated readiness is not yet routine practice.

## Why motivation changes the strength of acceptance beliefs

The moderation results carry the study's most distinctive claim. Need fulfillment interacted positively with every antecedent tested, strongest for personal innovativeness (0.218) and facilitating conditions (0.216), weakest for teaching values (0.126). That extends the acceptance tradition, where beliefs are usually treated as sufficient inputs, by making [[motivation|motivational]] conditions part of the mechanism; the argument sits close to [[expectancy-value-theory|expectancy-value accounts]] of effort. The evidence is thinner than the claim: need fulfillment was modeled as one composite of 15 items, so autonomy, competence and relatedness cannot be separated, and the interaction terms are reported without simple slopes, leaving the shape of amplification undetermined. The paper's practical vehicle is [[professional-training|professional development]], where the findings matter most for [[higher-ed|higher education]] leaders.

## What this means for practice

- **Faculty developers.** Build programs around choice, scaffolding and collegial support rather than compliance, since need fulfillment predicted intention above every acceptance belief and amplified the rest.
- **Administrators.** Treat infrastructure, clear policy and reachable pedagogical advice as adoption levers; facilitating conditions related to both intention and reported use.
- **Instructors.** Ask what a tool does for teaching and assessment in your discipline before adopting it; teaching values was the strongest attribute.
- **Educational technology developers.** Cut the effort of integrating generative AI into ordinary teaching workflows; effort expectancy stayed significant.
- **Researchers.** Test need-supportive development against business-as-usual training with longitudinal or mixed-methods designs, and report variance explained and simple slopes.

## Limitations

- The design is a single cross-sectional [[self-report-measures|self-report]] survey, so causal order cannot be established and common method bias is tested statistically rather than designed out.
- Convenience sampling through professional and WeChat networks means the number invited is unknown, no response rate can be computed, and findings sit within mainland China.
- Need fulfillment was entered as one latent composite, which hides any separate contributions of autonomy, competence and relatedness.
- Only quantitative measures were used, and the authors call for interviews and longitudinal work to capture the reasoning behind stated readiness.
- The paper reports model fit and path estimates but no squared multiple correlations, limiting appraisal of explanatory power.

## Citation

Luo, Y., & Day, M. J. (2026). [Determinants of lecturer readiness to adopt generative AI in higher education: survey evidence from UTAUT and self-determination theory](https://doi.org/10.1007/s10639-026-13931-3). Education and Information Technologies, 31(10), 3399-3430.
