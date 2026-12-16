---
title: "AI Use, Work-Life Balance, and Innovative Work Behavior as Predictors of Teacher Performance: The Mediating Role of Organizational Citizenship Behavior"
created: "2026-10-26T10:37:00-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
published: "2026"
doi: "10.12973/eu-jer.16.1.1"
sources: ['raw/papers/ai-use-teacher-performance-north-sumatra-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [structural equation modeling]
discipline: [vocational education]
audience: [administrators, faculty developers, researchers]
level: [adult learning]
pedagogy: [professional-training]
technology: [ai-technologies]
assessment: [self-report-measures]
methods: [quantitative-research, research-methods-aied]
institutions: [governance, change-management]
ethics: []
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5-preview:free
    role: drafting
    date: "2026-10-26"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Sherly, Efendi, Romy, and Sudirman (2027) surveyed 200 teachers in North Sumatra Province, Indonesia, and found that [[ai-technologies|artificial intelligence]] use had no reliable direct effect on teacher performance, while work-life balance and innovative work behavior both did, with [[teacher-role|organizational citizenship behavior]] carrying the effect of AI indirectly. The result is read through [[learning-environments-as-systems|sociotechnical systems theory]]: a tool changes what teachers do only once it is absorbed into the social and behavioral fabric of a school. The study is correlational and rests on [[self-report-measures|self-report measures]], so it explains the mechanism rather than proving that deploying AI improves instruction.

## Key Findings

1. **AI use did not directly predict performance.** The direct path from AI use to teacher performance was small and not reliably different from zero, so the hypothesis that AI use raises performance on its own was rejected.
2. **The effect ran through citizenship behavior.** AI use predicted organizational citizenship behavior, and citizenship behavior in turn predicted performance, so AI's contribution to performance was entirely indirect.
3. **Work-life balance was the strongest direct predictor.** It had the largest direct effect of the three predictors the model started from, and it also worked partly through citizenship behavior.
4. **Innovative work behavior mattered, but less.** Its direct path to performance was positive and reliable but smaller than work-life balance's, and it too predicted citizenship behavior.
5. **Multicollinearity was checked and ruled out.** Variance inflation factors for both endogenous constructs ranged from 1.111 to 1.692, far below the conventional 3.3 cutoff, so the paths are not artifacts of overlap between the predictors.
6. **The design was PLS-SEM on one sample.** Two hundred teachers were recruited by purposive sampling in a single Indonesian province, and significance was tested by bootstrapping rather than by distributional assumptions.
7. **Self-report was the measurement basis.** Predictors and outcome came from the same questionnaire, which the authors flag as a threat, alongside uneven digital infrastructure across the region.

## What the model says about AI and performance

The paper's most useful result is a null one, and it is the null that carries the mechanism. When AI use was regressed on teacher performance directly, nothing survived; when organizational citizenship behavior was placed between them, the indirect path was significant and the direct one was not, which the authors classify as indirect-only mediation. Read against [[learning-environments-as-systems|sociotechnical systems theory]], the finding is that technology enters performance through the social system around it: teachers who use AI become more helpful, more willing to participate in school activities, and more committed to school goals, and those discretionary behaviors are what show up as performance. The same structure appears for work-life balance, which the authors connect to [[self-efficacy|conservation of resources]]: teachers with a balanced personal and professional life have spare resources to spend on extra-role work. What the model does not do is establish direction. A teacher already performing well may have the standing to adopt AI and to help colleagues, which would produce the same correlations with a different story.

## Context, sampling and measurement

The setting matters as much as the model. North Sumatra is described as uneven in digital literacy, infrastructure support, organizational support, contract type and how new AI is to the teaching field, and the authors argue that these differences may be why the direct effect was null while comparable studies elsewhere reported positive ones. Recruitment was purposive rather than random, so the 200 respondents represent the schools and teachers who were reachable, not the province. The measurement model was validated with SmartPLS 3.3.9: loadings of .70 were treated as acceptable, 0.60 was retained for model construction, average variance extracted had to exceed .50, and the structural paths were bootstrapped with 5,000 subsamples and bias-corrected 95% confidence intervals at the .05 level. Every construct, including teacher performance itself, was [[self-report-measures|self-reported]], so common-method bias is a live concern that the collinearity check addresses only indirectly.

## What this means for practice

- **Instructors.** Treat AI adoption as a team practice before treating it as a personal skill: the behavior that moved performance was helping colleagues and joining school activities, so arrange for that to happen when a tool arrives.
- **Administrators.** Staffing and workload decisions carry more of the performance signal than the tool does. Where work-life balance is poor, expect new software to add to the load rather than to relieve it.
- **Faculty developers.** Build adoption around participation, not competence. A rollout that produces visible collaborative use is the version this study says will register as performance.
- **Researchers.** The null direct effect needs a design with an objective performance measure before it can be read as evidence that AI does not improve teaching.

## Limitations

- **Cross-sectional and correlational.** All paths are estimated from a single questionnaire at one time point, so the mediated structure cannot be read as causal direction.
- **Purposive sampling in one province.** Two hundred teachers in North Sumatra were recruited by convenience, which limits generalization to the province itself and to other systems.
- **Self-reported outcome.** Teacher performance was rated by the teachers themselves, alongside their own AI use, so common-method bias is a standing threat the authors acknowledge.
- **No usage detail.** The AI construct is broad, and the authors note that differences in how frequently teachers use the technology and how broadly they define it may have produced the null direct result.
- **Regional conditions.** The discussion attributes the null result partly to uneven digital literacy, infrastructure and organizational support, so the estimate is specific to that setting.

## Citation

Sherly, Efendi, Romy, E., & Sudirman, A. (2027). [AI Use, Work-Life Balance, and Innovative Work Behavior as Predictors of Teacher Performance: The Mediating Role of Organizational Citizenship Behavior](https://doi.org/10.12973/eu-jer.16.1.1). *European Journal of Educational Research*, *16*(1), 1–22.
