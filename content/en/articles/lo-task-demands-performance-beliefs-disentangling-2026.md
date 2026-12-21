---
title: "Task demands and performance beliefs: disentangling task importance and complexity in students’ continuance intention toward generative AI"
created: "2026-12-21T03:12:24-05:00"
updated: "2026-12-21T03:54:40-05:00"
published: "2026-09-21"
type: article
authors: ["Jin Lo"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14153-3"
source_url: "https://doi.org/10.1007/s10639-026-14153-3"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, researchers]
technology: [generative-ai, technology-acceptance-model]
sources: ["raw/papers/lo-task-demands-performance-beliefs-disentangling-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [cognitive-load-theory, expectancy-value-theory, generative-ai, higher-ed, quantitative-research, self-report-measures, technology-acceptance-model, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Lo (2026) asks why [[higher-ed|university]] students keep using [[generative-ai|generative AI]] tools for coursework after the novelty fades, and whether task importance and task complexity, which continuance research often lumps together, work the same way. The study pairs a Task-Technology Fit view of task demands with the [[technology-acceptance-model]] as the account of how performance beliefs connect those demands to continuance intention. A cross-sectional [[quantitative-research|quantitative survey]] of [[undergraduate-education|undergraduates]] at a Taiwanese university estimates separate mediation models in which perceived performance links technology characteristics, task importance, or task complexity to continuance intention. Technology characteristics were associated with continuance intention only through perceived performance. Task importance showed an indirect association through performance and a direct association, while task complexity showed no indirect association and a negative direct association only once performance was controlled. In an adopter-only sensitivity analysis, the indirect associations held and the direct effects weakened. Because the design is cross-sectional and the task-demand scales are psychometrically modest, the results are associative and preliminary.

## Key Findings

1. Technology characteristics were associated with continuance intention only indirectly, through students' perceived performance of the tool.
2. Task importance was associated with continuance intention both through perceived performance and through an additional direct pathway.
3. The direct pathway for task importance weakened when students with no prior AI learning experience were excluded from the model.
4. Task complexity showed no detectable association with perceived performance.
5. Task complexity showed no indirect association with continuance intention, and its negative direct association emerged only after performance was controlled and weakened in the adopter-only analysis.
6. Treating task importance and task complexity as separate demands revealed different association patterns that a single task-characteristics measure would conceal.

## A performance pathway for task demands

The framework assigns each theory a job. Task-Technology Fit supplies the antecedents: technology characteristics, task importance, and task complexity may shape how students evaluate a tool. The [[technology-acceptance-model]] supplies the process: perceived performance carries those conditions toward continuance intention. The author does not estimate a multiplicative fit term or test the complete TTF model.

Task importance means a task's perceived relevance to academic goals; task complexity means perceived difficulty, time, and effort. GAI continuance studies model task characteristics as one antecedent of aggregate fit, hiding whether these demands differ. [[cognitive-load-theory]] and technostress suggest why complexity might matter, but neither cognitive load nor technostress was measured. [[expectancy-value-theory|expectancy-value theory]] offers a motivational reading of importance, but the design cannot choose among theories.

## What the survey found

The sample was 199 undergraduates at a Taiwanese university, surveyed in January 2024. Twelve reported no prior AI learning experience and stayed in the main models. Items came from one online, [[self-report-measures|self-reported]] questionnaire; reliability was acceptable for technology characteristics, perceived performance, and continuance intention (alpha 0.807 to 0.869), but lower for the two-item task-importance (0.678) and task-complexity (0.682) scales.

Three mediation models used Hayes' PROCESS Model 4 with 5,000 bootstrap resamples and the same controls: gender, age, Internet experience, education level, and AI learning experience. Technology characteristics predicted perceived performance (a = 0.8978, p < .001), which predicted continuance intention (b = 0.6228, p < .001); the indirect effect was 0.5591, 95% CI [0.4208, 0.7031], and the direct effect was not significant (c′ = 0.1596, n.s.).

For task importance, a = 0.5531, p < .001, b = 0.6302, p < .001, with an indirect effect of 0.3486, 95% CI [0.2381, 0.4697]; the direct effect stayed positive (c′ = 0.1170, p < .05). For task complexity, a = 0.0710 (n.s.), with an indirect effect of 0.0509, 95% CI [− 0.0655, 0.1720]. A negative direct coefficient emerged only with perceived performance included (c′ = −0.0929, p < .05), a suppression-like pattern.

## What changes among adopters, and what remains open

Excluding the 12 non-adopters (N = 187) left the indirect effects for technology characteristics (0.5440, 95% CI [0.4038, 0.6871]) and task importance (0.3178, 95% CI [0.2153, 0.4345]) intact, while direct coefficients weakened: importance fell to c′ = 0.0971, p = .0829 and complexity to c′ = −0.0836, p = .0665, with no indirect effect (0.0563, 95% CI [− 0.0489, 0.1605]).

A negative direct coefficient beside non-significant total and indirect effects is compatible with suppression, heterogeneity, or an unmeasured pathway; without measures of cognitive load, mental effort, or workload, the study cannot claim a burden mechanism. Its contribution is comparative: task importance and technology characteristics share the performance pathway, task complexity does not, and aggregation hides the difference.

## What this means for practice

- **Instructors.** Make the link among the GAI activity, learning objectives, and assessment criteria explicit so the performance value of important tasks is visible; do not claim a separate motivational gain given the unstable direct effect.
- **Instructional designers.** For complex tasks, consider task decomposition, staged workflows, structured prompts, and worked examples as supports for perceived difficulty and effort.
- **Educational technology developers.** Give students guidance and feedback to judge whether the tool improves their work, because technology characteristics operated through perceived performance.
- **Curriculum designers.** Treat task importance and task complexity as distinct design conditions when placing GAI support.
- **Researchers.** Measure workload, mental effort, and cognitive load directly, and use longitudinal or experimental designs before attributing continuance differences to burden.

## Limitations

- One Taiwanese university, undergraduates only; generalization across disciplines, institutions, and learner populations is limited.
- The cross-sectional self-report design cannot establish temporal order or causal direction; common method bias remains possible although Harman's single-factor test explained 42.88% of variance (below the 50% threshold) and VIF values ranged from 1.049 to 3.134.
- Task importance and task complexity each used two items with alphas of 0.678 and 0.682, limiting content coverage and reliability.
- The 12 respondents without prior AI learning experience were included in the main analysis; excluding them weakened the direct effects.
- The task-complexity pattern may reflect suppression or unmeasured pathways rather than a burden mechanism.

## Citation

Lo, J. (2026). [Task demands and performance beliefs: disentangling task importance and complexity in students’ continuance intention toward generative AI](https://doi.org/10.1007/s10639-026-14153-3). Education and Information Technologies, 31(17), 9557-9579.
