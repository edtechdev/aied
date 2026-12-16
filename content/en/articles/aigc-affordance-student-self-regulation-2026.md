---
title: "AIGC affordance and student self-regulation in private undergraduate education: a serial mediation model of self-efficacy and learning motivation"
doi: "10.3389/fpsyg.2026.1800950"
type: article
pedagogy: [motivation, self-efficacy, self-regulated-learning]
technology: [generative-ai]
assessment: [feedback]
methods: [mixed-methods-research]
sources: ['raw/papers/aigc-affordance-student-self-regulation-2026.md']
confidence: medium
research_method: [survey, structural equation modeling]
discipline: [business education]
audience: [instructors, researchers, instructional designers]
level: [higher ed]
page_kind: [framework]
created: "2026-09-13T08:04:29-04:00"
updated: "2026-12-16T03:20:22-05:00"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Liang et al. (2026) report that a pragmatic [[mixed-methods-research|mixed-methods]] study of 689 [[undergraduate-education|undergraduates]] in industry-education integration programs at a private Chinese university, plus interviews with 8 instructors, tested how the affordances of AI-generated content (AIGC) tools translate into [[self-regulated-learning|self-regulated learning]]. Using partial least squares structural equation modeling, the authors found that perceived AIGC affordance raised AIGC [[self-efficacy|self-efficacy]] (beta = 0.583) and self-regulated learning directly (beta = 0.316), and that self-efficacy in turn lifted [[motivation|learning motivation]] (beta = 0.565) and self-[[regulation|regulation]] (beta = 0.250). [[ai-feedback-quality|Feedback quality]] strongly predicted satisfaction (beta = 0.712) but did not improve self-efficacy or self-regulation, and satisfaction had no significant effect on self-regulation. The headline claim is that AIGC works as a psychological catalyst rather than a productivity tool: benefits run through confidence and motivation, not through the tool itself.

## Key Findings
1. Students who perceived stronger AIGC affordances reported higher AIGC self-efficacy and, to a lesser degree, stronger self-regulated learning, supporting the affordance-actualisation premise of the model.
2. Self-efficacy was the pivotal mediator: it predicted learning motivation strongly and self-regulated learning moderately, and it carried a reliable indirect share of the path from affordance to both outcomes.
3. Motivation carried the strongest weight on self-regulation of any predictor, and the serial path from affordance through self-efficacy and motivation to self-regulation was reliably present.
4. The quality of AIGC [[feedback|assessment feedback]] predicted satisfaction strongly but not self-efficacy, and satisfaction in turn had no reliable effect on self-regulated learning.
5. [[qualitative-research|Qualitative]] interviews documented systemic implementation gaps in the industry-education programs: [[curriculum-design|curriculum]]-industry misalignment, limited project diversity and weak enterprise engagement.

## Why satisfaction is not self-regulation
The non-significant paths are the analytical core of the paper. Good AI feedback made students happier without making them better self-regulators, and feeling satisfied did not translate into planning, monitoring or adjusting their own learning. The authors read this as a warning against evaluating AIGC integration by [[student-experience|satisfaction]] metrics alone: positive affect is a weak proxy for the cognitive and motivational mechanisms that actually drive [[self-regulated-learning|self-regulation]]. Their proposed design implication is to target activities at building students' confidence with the tool and at making the motivational payoff of using it explicit, rather than assuming that a pleasant, well-functioning assistant will produce [[machine-learning|deep learning]].

Measurement quality was high by conventional standards — factor loadings 0.891 to 0.933, Cronbach's alpha 0.895 to 0.936, composite reliability 0.925 to 0.954, average variance extracted 0.813 to 0.848, SRMR 0.058 for the estimated model, and 10,000 bootstrap resamples. The design remains cross-sectional and single-institution, however, so the directional [[sociocultural-learning|mediation]] claims rest on theory rather than on temporal ordering.

## What this means for practice

- **Instructors.** Structure AIGC tasks so students direct the tool — deciding what to delegate and what to work through themselves — rather than receiving finished output, because perceived affordance worked through AIGC self-efficacy (beta = 0.583, p < 0.001), the strongest lever on motivation and self-regulation in this model.
- **Instructors.** Embed prompt-and-reflect routines and verification [[rubrics|rubrics]] that require students to justify and triangulate AI output, since self-efficacy (beta = 0.565 on motivation) and motivation (beta = 0.527 on self-regulation) carried the regulatory path while good feedback did not.
- **Designers.** Stop treating well-received AI feedback as evidence of [[learning-gains|learning gains]]: feedback quality predicted satisfaction (beta = 0.712) but not self-efficacy (beta = 0.131, n.s.), and satisfaction did not predict self-regulated learning (beta = 0.032, n.s.), so build for confidence and motivation and evaluate against regulation measures instead of satisfaction scores.
- **Designers.** Fix program-level conditions alongside tool-level design — project variety, industry alignment and enterprise involvement — because the instructor interviews show the tool operating inside weak program structures, and the serial path only activates with authentic institutional support.
- **Researchers.** Treat the serial order as a chain to be tested rather than assumed, collecting repeated measures of affordance, self-efficacy, motivation and self-regulation so the sequence can be examined rather than inferred from a cross-sectional survey.

## Limitations

- The [[quantitative-research|quantitative]] data come from one cross-sectional survey collected in October–November 2024 in a single private undergraduate institution in Guangzhou: 1,000 questionnaires distributed through the institution's LMS produced 689 valid responses (68.9%), and the authors state that cross-sectional data preclude strong causal claims about the serial mediation.
- Every construct was [[self-report-measures|self-reported]] on seven-point Likert items, so the affordance, self-efficacy, motivation and self-regulation paths share method variance.
- Reverse causality remains plausible on the authors' own account — high self-regulated learners may selectively perceive AIGC affordances, and self-efficacy and motivation may reciprocally reinforce each other.
- The qualitative strand consists of 8 instructors (enterprise mentors and academic supervisors, interviews of roughly 30 minutes) rather than students, and it documents curriculum–industry misalignment, limited project diversity and weak enterprise engagement rather than student-level mechanisms.

## Citation
Liang, S.-Z., Li, Z.-C., Hsu, Y.-M., & Xu, J.-L. (2026). [AIGC affordance and student self-regulation in private undergraduate education: a serial mediation model of self-efficacy and learning motivation](https://doi.org/10.3389/fpsyg.2026.1800950). *Frontiers in Psychology, 17*, 1800950.
