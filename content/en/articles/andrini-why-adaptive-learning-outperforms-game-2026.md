---
title: "Why AI-based adaptive learning outperforms game-based strategies in the development of mathematical reasoning"
created: "2026-12-21T08:07:54-05:00"
updated: "2026-12-21T08:07:54-05:00"
published: "2026-05-22"
type: article
authors: ["Vera Septi Andrini", "Umi Hidayati", "Erdyna Dwi Etika", "Irfan Yusuf", "Saida Ulfa"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1812582"
source_url: "https://doi.org/10.3389/feduc.2026.1812582"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [math education]
level: [higher ed]
audience: [instructors, researchers]
pedagogy: [game-based-learning, cognitive-load-theory]
technology: [adaptive-learning]
assessment: [self-report-measures]
sources: ["raw/papers/andrini-why-adaptive-learning-outperforms-game-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, assessment-validity, cognitive-load-theory, game-based-learning, knowledge-tracing, quantitative-research, scaffolding, self-report-measures, student-engagement, teacher-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Andrini et al. (2026) ask whether [[adaptive-learning]] is more strongly associated with mathematical reasoning than [[game-based-learning]] among pre-service [[math-education|mathematics]] teachers in Indonesia. In an explanatory [[quantitative-research]] survey of 110 pre-service teachers at a private [[higher-ed|university]] in East Java, they measured self-reported use of adaptive systems and gamification with Likert items ([[self-report-measures]]) and assessed reasoning with six open-ended tasks scored on an analytic rubric. Partial least squares structural equation modeling showed that adaptive learning was positively and significantly associated with reasoning, while gamification showed no significant relationship. The authors explain the contrast through [[cognitive-load-theory]]: adaptive systems adjust difficulty, sequence, and diagnostic feedback in ways that may free cognitive resources for schema building, whereas game elements often motivate participation without supporting reasoning. They recommend that teacher education programs prioritize adaptive systems and redesign gamification around justification, reflection, and evaluation. The cross-sectional, single-university design, reliance on self-report predictors, and constructed-response scoring embedded in a Likert format limit causal and performance claims.

## Key Findings
1. Self-reported adaptive learning use was positively associated with mathematical reasoning among pre-service mathematics teachers.
2. The adaptive learning association was large in the fitted model and held after discriminant validity checks.
3. Self-reported gamification use showed no statistically significant relationship with mathematical reasoning.
4. The two predictors together explained a moderate share of the variation in reasoning.
5. The authors attribute the advantage of adaptive learning to personalized sequencing, diagnostic feedback, and reduced extraneous cognitive load.
6. They argue that gamification tends to raise engagement and motivation without providing the cognitive support that reasoning demands.
7. The study recommends that teacher education programs prioritize adaptive systems and redesign gamification around justification, reflection, and evaluation.

## Adaptive learning and the reasoning pathway
The structural model gave adaptive learning a path coefficient of 0.613 (t = 10.181, p = 0.000) and an effect size of f2 = 0.554, which the authors classify as large. Gamification's path was non-significant at 0.065 (t = 0.856, p = 0.392; f2 = 0.006). Together the predictors explained 45.61% of the variance in reasoning (R² = 0.4561; adjusted R² = 0.4463), with 54.39% attributed to variables outside the model. Predictive relevance was moderate at Q² = 0.259, and PLS predict RMSE (0.842) was lower than the LM-RMSE (0.860). The HTMT ratio between adaptive learning and reasoning was 0.6822, below the 0.85 threshold, and between gamification and reasoning it was 0.1503, supporting discriminant validity. Composite reliability was 0.798 for adaptive learning and 0.775 for reasoning, with average variance extracted of 0.579 and 0.639.

The proposed mechanism is instructional rather than motivational. Adaptive systems adjust content, difficulty, sequence, and feedback from individual performance data in real time, and they use machine learning and [[knowledge-tracing]] to detect misconceptions and tailor [[scaffolding]]. Within cognitive load theory, responsive adaptation can lower extraneous load while directing working memory toward relation building and argument evaluation. This frames adaptive learning as process support rather than content delivery, consistent with prior evidence on mathematics technologies.

## Why gamification shows no significant association
The path is non-significant rather than significantly negative, and the authors explicitly decline to claim that gamification harms reasoning. They describe the "gamification paradox", in which gamification raises [[student-engagement]] and motivation without advancing higher-order cognition, as a descriptive pattern rather than an established empirical finding. Game elements such as points, badges, and leaderboards can promote behavioral engagement, yet they may add extraneous load or orient learners toward rewards when the task demands sustained argumentation. The literature reviewed also points to design quality, intervention duration, and novelty effects as moderators, which this study did not test. The very low HTMT ratio between gamification and reasoning (0.1503) is consistent with the idea that the constructs barely overlap.

## What the study adds and what remains unresolved
The contribution is a single model comparing both approaches against the same reasoning outcome in a population that educational technology research has often overlooked. Earlier studies examined one approach at a time with heterogeneous outcome measures, making relative contributions hard to compare. Putting both predictors in one structural model with a cognitive task outcome gives the contrast more interpretive force. The sample was drawn from 110 of 200 eligible students at one private university in East Java using stratified random sampling, which supports internal measurement checks but not causal claims. The authors also acknowledge limits in the reasoning measure: constructed-response tasks were scored through an analytic rubric embedded in a Likert-scale format, and the construct rested on two indicators. These choices raise [[assessment-validity]] questions and call for validated performance tasks and longer-term designs in [[teacher-education]] research.

## What this means for practice
- **Instructors.** Prioritize adaptive systems for reasoning tasks and require students to explain connections and justify solutions rather than only collect points.
- **Curriculum designers.** Build gamification around justification, reflection, and evaluation of mathematical solutions so game elements reinforce reasoning instead of competing with it.
- **Instructional designers.** Pair adaptive sequencing with diagnostic feedback that helps learners identify and correct misconceptions.
- **Educational technology developers.** Make adaptive difficulty, relevant material recommendations, and specific feedback visible and usable, since these mechanisms carried the association.
- **Researchers.** Treat the comparison as a hypothesis about mechanisms and test it with experimental or longitudinal designs and objective reasoning measures.

## Limitations
- One private university in East Java supplied the sample of 110 students drawn from 200 eligible respondents, limiting generalization.
- The cross-sectional design cannot establish whether adaptive use improves reasoning or whether stronger reasoners choose adaptive tools.
- Both predictors rely on self-reported measures, and the authors report no formal common method bias test such as Harman's single-factor test or full collinearity VIF assessment.
- Reasoning was assessed with constructed-response tasks embedded in a Likert-scale format and only two indicators; Cronbach's alpha for the reasoning construct was 0.404.
- The study measured reported use and perceptions, not observed dosage, implementation fidelity, or platform design quality.
- No moderation or mediation analyses were conducted, so mechanisms involving feedback quality, cognitive load, and gamification design remain inferred.

## Citation

Andrini, V. S., Hidayati, U., Etika, E. D., Yusuf, I., & Ulfa, S. (2026). [Why AI-based adaptive learning outperforms game-based strategies in the development of mathematical reasoning](https://doi.org/10.3389/feduc.2026.1812582). Frontiers in Education, 11, 1812582.
