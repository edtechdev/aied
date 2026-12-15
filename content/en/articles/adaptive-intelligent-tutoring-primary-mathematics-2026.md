---
title: "Effectiveness of adaptive versus non-adaptive intelligent tutoring systems in early primary mathematics"
doi: "10.1016/j.caeo.2026.100420"
created: "2026-09-20T09:23:31-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
pedagogy: [mastery-learning, motivation, prior-knowledge, self-regulated-learning]
technology: [adaptive-learning, intelligent-tutoring, knowledge-tracing, student-modeling]
assessment: [formative-assessment, learning-gains]
methods: [rct]
ethics: [differential-effects-across-learner-groups]
research_method: [experiment]
level: [k 12, primary education]
discipline: [math education]
audience: [instructors, researchers]
confidence: high
sources: ['raw/papers/adaptive-intelligent-tutoring-primary-mathematics-2026.md']
reviewed_by: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Sibley and Berner (2026) report that a field experiment isolates one adaptive mechanism, dynamic task difficulty, by comparing two versions of the same second-grade mathematics tutor. Both were built by the research team on the CTAT+TutorShop platform and were identical in content, interface, feedback, and spoken hints; they differed only in whether task selection followed a [[knowledge-tracing|Bayesian Knowledge Tracing]] mastery estimate. N = 132 second-grade students (mean age 7.66 years) were randomly assigned to the adaptive (n = 65) or non-adaptive (n = 67) version, practiced for 30 min, and completed paper-based pre- and posttests. Against the hypothesis, the adaptive version produced no detectable difference in posttest performance, mental effort, subjective difficulty, or enjoyment. Exploratory log analyses showed non-adaptive students reaching higher average mastery probabilities, the reverse of the expected direction, and conscientiousness moderating perceptions but not achievement.

## Key Findings

1. **Isolated difficulty adaptation gave no learning advantage.** With [[prior-knowledge|prior knowledge]] controlled, posttest scores did not differ detectably between conditions.
2. **Subjective experience was unchanged.** Mental effort, subjective difficulty, and enjoyment showed no condition effects.
3. **Non-adaptive students progressed further.** Log data showed higher mastery probabilities in the non-adaptive condition, roughly two-thirds against three-fifths.
4. **Prior knowledge dominated posttest performance.** Prior knowledge strongly predicted posttest scores, and the interaction between condition and prior knowledge was not significant.
5. **Conscientiousness moderated perceptions only.** Condition effects on subjective difficulty and enjoyment appeared for conscientiousness, not for achievement.
6. **Progression, not adaptivity, tracked performance.** Adding mastery probability as a covariate yielded a condition effect that the authors treat as non-causal.

## What was compared, and how

Both groups used the same tutor, developed by the research team on the CTAT+TutorShop platform, with identical tasks, correctness feedback, and graduated spoken hints across 13 arithmetic skills ordered by complexity. Only task selection differed: a [[knowledge-tracing|Bayesian Knowledge Tracing]] model with default parameters (P(known) = .25, P(learn) = .20, P(guess) = .20, P(slip) = .10) drove a "Sequential [[mastery-learning|Mastery Learning]] – Easier First" algorithm presenting only unmastered skills, while the non-adaptive version followed a fixed, textbook-like order. N = 132 second-grade students (mean age 7.66 years) from 11 Swiss classes were randomly assigned and practiced for 30 min; posttest means were 10.30 (SD = 3.86) adaptive versus 9.98 (SD = 3.99) non-adaptive on a 0–15 scale.

## Why isolated difficulty adaptation may not have helped

Three explanations deserve separating. The first is developmental: younger students possess limited [[self-regulated-learning|self-regulation]] and [[metacognition|metacognitive]] monitoring, while [[adaptive-learning|adaptive systems]] presuppose that learners can engage with feedback, regulate effort, and stay focused. The second is the comparison itself: contrasting the [[intelligent-tutoring|adaptive tutor]] with a structurally equivalent non-adaptive one isolates difficulty adaptation but narrows the expected effect, since the added value of adaptivity shrinks against an equivalent digital environment. The third is exposure: 30 min may be too brief for a [[student-modeling|learner model]] to converge. The authors do not conclude that adaptivity is useless; they argue that lowering task complexity is the wrong lever for young learners and that adjusting instructional support instead — more [[scaffolding|scaffolding]], guidance, or hints — is more promising.

## Progression, measurement, and what the trial cannot show

Two exploratory analyses complicate the null result. Mastery-gated progression kept adaptive students on unsolved skills while the fixed sequence let everyone move on; adding mastery probability as a covariate produced a condition effect on posttest scores (F(1, 122) = 5.42, p = .022, d = 0.46). A five-profile [[latent-profile-analysis|latent profile analysis]] — Disengaged, Motivated Low-, Balanced, Overstraining, and Confident High-Performers — predicted posttest differences (η²p = .27) but found no condition × profile interaction (ps ≥ .198). [[learning-gains|Learning gains]] were measured as posttest performance on a parallel arithmetic test, not as [[transfer-of-learning|transfer]], and no delayed posttest was administered.

## What this means for practice

- **Instructors.** A difficulty-adaptive tutor is not automatically better than a fixed sequence: posttest means were 10.30 (SD = 3.86) versus 9.98 (SD = 3.99), with no condition effect (p = .574).
- **Curriculum designers.** Choose progression logic deliberately: mastery gating held adaptive students at unsolved skills (M = 0.58), while non-adaptive students advanced further (M = 0.67).
- **Program designers.** For young learners, adapt the level of support rather than task difficulty: the authors recommend more [[scaffolding|scaffolding]], guidance, or hints when students struggle.
- **Researchers.** Do not read a condition effect from an intervention-derived covariate as causal; the d = 0.46 ANCOVA result is a signal about progression only.

## Limitations

- The intervention lasted only 30 min; the authors state that the short duration and the field-based design may have constrained observable effects, and no delayed posttest was run.
- The non-adaptive comparison was equivalent in interface, content, and feedback, which isolates difficulty adaptation but likely narrows the expected effect size.
- No data-collection year or preregistration identifier is reported, and the tutor is rule-based (CTAT+TutorShop, default BKT parameters), so the null result may not extend to [[llm|LLM]] tutors.

## Citation

Sibley, L., Berner, T., & Schmalfeldt, T. (2026). [*Effectiveness of adaptive versus non-adaptive intelligent tutoring systems in early primary mathematics*](https://doi.org/10.1016/j.caeo.2026.100420). *Computers and Education Open*, 11, 100420.
