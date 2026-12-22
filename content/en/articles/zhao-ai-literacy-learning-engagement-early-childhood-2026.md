---
title: "AI literacy and learning engagement among early childhood education undergraduates: a multiple mediation study grounded in social cognitive theory"
created: "2026-12-22T06:03:28-05:00"
updated: "2026-12-22T06:03:28-05:00"
published: "2026-12-18"
type: article
authors: ["Yingying Zhao"]
venue: "Scientific Reports, 16(1), Article 43208"
doi: "10.1038/s41598-026-73472-0"
source_url: "https://doi.org/10.1038/s41598-026-73472-0"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [teacher education]
level: [higher ed]
audience: [instructors, researchers, policymakers]
foundations: [ai-literacy]
pedagogy: [motivation, self-efficacy, self-regulated-learning]
technology: [ai-technologies]
sources: ["raw/papers/zhao-ai-literacy-learning-engagement-early-childhood-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
connected_concepts: [ai-literacy, ai-technologies, curriculum-design, early-childhood-elementary-ai-education, motivation, self-efficacy, self-regulated-learning, self-report-measures, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhao (2026) examined whether [[ai-literacy|AI literacy]], the capacity to understand, evaluate, and apply [[ai-technologies|AI technologies]], is associated with learning engagement among early childhood education undergraduates, and whether [[motivation|learning motivation]], [[self-efficacy|self-efficacy]], and [[self-regulated-learning|self-regulated learning]] carry that association. The study surveyed 565 students at four [[higher-ed|universities]] in Jiangxi Province, China, and analyzed responses with partial least squares structural equation modeling and an artificial neural network. AI literacy showed no significant direct association with engagement, but it was associated with engagement through motivation and self-regulated learning, including sequential paths in which motivation or efficacy beliefs preceded self-regulation. Self-regulated learning was the strongest predictor of engagement in the network model. The author reads the pattern through social cognitive theory, in which capability becomes behavior through motivational and regulatory processes. The design is cross-sectional and self-reported, and the sample comes from one province and one teacher preparation field, so the paths describe associations in this group and not causal mechanisms.

## Key Findings

1. **AI literacy showed no direct link to engagement.** With motivation, self-efficacy, and self-regulated learning in the model, the direct path from AI literacy to learning engagement was not significant.
2. **Self-regulation was the strongest correlate of engagement.** Among the direct predictors, self-regulated learning showed the largest association with learning engagement.
3. **Motivation carried part of the association.** AI literacy was associated with engagement through learning motivation.
4. **Self-regulation carried part of the association.** AI literacy was also associated with engagement through self-regulated learning.
5. **Motivation and self-regulation formed a sequential pathway.** Part of the association ran from AI literacy through motivation and then self-regulation to engagement.
6. **Efficacy beliefs and self-regulation formed a second sequential pathway.** Part of the association ran from AI literacy through self-efficacy and then self-regulation to engagement.
7. **Self-efficacy alone did not mediate.** The indirect path through self-efficacy by itself was not significant, separating efficacy beliefs from the regulatory action that follows.

## How the study was built

Zhao (2026) treats AI literacy as an individual capability within social cognitive theory. The model set AI literacy as the antecedent, motivation, self-efficacy, and self-regulated learning as mediators, and [[student-engagement|learning engagement]] as the outcome across 14 hypotheses. Data came from 603 undergraduates majoring in [[early-childhood-elementary-ai-education|early childhood education]] at four universities in Jiangxi Province, China, surveyed through the Wenjuanxing platform between July 10 and September 17, 2025. Screening removed 38 questionnaires, leaving 565 valid responses; the sample was 16.3% male and 83.7% female. Measures were adapted and back-translated. Cronbach's alpha was 0.789 for the four AI literacy items, 0.900 for self-efficacy, 0.854 for motivation, 0.943 for self-regulated learning, and 0.915 for engagement. Analysis combined PLS-SEM in SmartPLS 4.0 with an artificial neural network in IBM SPSS.

## What the paths show

The measurement model met the usual thresholds: all 32 indicator loadings exceeded 0.70, average variance extracted was above 0.50, and all heterotrait-monotrait ratios fell below the acceptable threshold. In the structural model, self-regulated learning was the strongest direct predictor of engagement (β = 0.610, p < 0.001), followed by motivation (β = 0.171, p = 0.021). AI literacy (β = 0.079, p = 0.107) and self-efficacy (p = 0.321) did not predict engagement directly, although AI literacy was strongly associated with self-efficacy (β = 0.705), motivation (β = 0.643), and self-regulated learning (β = 0.145). The predictors explained 57.2% of the variance in engagement.

Bootstrapped indirect effects were significant through self-regulation (0.089), motivation (0.110), motivation and then self-regulation (0.177), and self-efficacy and then self-regulation (0.115), while the path through self-efficacy alone was not (p = 0.325). With no significant direct effect, the author calls each significant route full mediation. The network produced the same ranking: self-regulated learning at 100.0% normalized importance, motivation at 34.2%, AI literacy at 26.9%, and self-efficacy at 8.5%. Average error was 0.0681 in training and 0.0657 in testing.

## Why the direct path may vanish in this group

Zhao (2026) attributes the missing direct effect to the curriculum. Early childhood teacher preparation centers on child development theory, educational philosophy, and practical teaching skills, and the direct demand for AI application is limited, so AI literacy may act as a background capability rather than a behavioral driver. This differs from the nursing students studied by He et al., where AI literacy both directly raised engagement and worked through AI self-efficacy; the author points to disciplinary orientation and digital resources. The null for self-efficacy alone fits the same logic: efficacy beliefs are not the execution of behavior. Only when efficacy is modeled with self-regulated learning does the indirect path appear, because self-regulation is where beliefs become concrete strategies.

## What this means for practice

- **Instructors.** Treat AI literacy as a starting point and teach the regulation that follows it. Because engagement depended on goals, monitoring, and strategy adjustment, assignments should require planning and reflection, not tool use alone.
- **Curriculum designers.** Pair AI literacy modules with explicit self-regulated learning instruction in early childhood teacher programs, and frame the AI content around [[curriculum-design|curriculum]] tasks such as child development analysis and activity design.
- **Educational technology developers.** Build goal monitoring, progress tracking, and timely feedback into AI learning platforms, since self-regulation carried the largest predictive weight.
- **Researchers.** Test the sequence longitudinally and with performance measures of AI literacy, because the cross-sectional design cannot order the variables.

## Limitations

- The design is cross-sectional, so the pathways could run in either direction; the author calls for longitudinal or experimental work.
- The sample came from four universities in Jiangxi Province and one major, with 16.3% male and 58.6% second-year students; snowball sampling limits generalizability.
- All five constructs were measured with [[self-report-measures|self-reported]] adapted scales, so engagement is what students reported, not observed behavior.
- AI literacy was operationalized as a single overall construct with four items, so the study cannot separate technical knowledge, critical evaluation, and ethical awareness.
- The network used one hidden layer with three hidden neurons and default stopping rules, with no additional hyperparameter tuning, so importance rankings may depend on that specification.

## Citation

Zhao, Y. (2026). [AI literacy and learning engagement among early childhood education undergraduates: a multiple mediation study grounded in social cognitive theory](https://doi.org/10.1038/s41598-026-73472-0). Scientific Reports, 16(1), Article 43208.
