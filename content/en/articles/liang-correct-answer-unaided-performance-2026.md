---
title: "What does a correct answer reveal? AI-assisted practice and performance without AI"
created: "2026-12-04T09:13:27-05:00"
updated: "2026-12-04T09:20:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/liang-correct-answer-unaided-performance-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
discipline: [math education]
level: [secondary]
audience: [instructors, researchers, assessment designers]
pedagogy: [problem-solving]
technology: [generative-ai]
assessment: [assessment, assessment-validity, formative-assessment]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: [cognitive-offloading]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Liang re-analyzed the [[math-education|mathematics]] experiment behind Bastani et al. (2025), linking 11,596 practice-test response pairs from 839 secondary students in 44 classes. Correct practice was far more common with general-purpose [[generative-ai|generative AI]] than with textbook and notes (48.3% versus 28.1%), but only 16.2% of those correct answers were followed by full credit on a matched problem solved without AI, against 36.8% in the textbook condition. The paper treats this as a question of [[assessment-validity]]: a correct answer earned with a tool is evidence of performance under those conditions, not of what a student can do when the tool is gone, so [[formative-assessment|formative decisions]] about readiness need direct evidence from comparable [[assessment|unaided tasks]].

## Key Findings

1. **AI raised practice success and lowered its diagnostic value.** Correct practice rose from 28.1% to 48.3% under general-purpose AI, while the share of those correct answers followed by full credit on the matched unaided problem fell from 36.8% to 16.2%.
2. **The practice-test link weakened sharply.** Correct rather than incorrect practice predicted an unaided score 18.83 points higher under textbook support but only 5.89 points higher under general-purpose AI, a difference of 12.94 points.
3. **Tutoring-oriented AI did not close the gap.** It produced the most correct practice (67.0%) and a higher confirmation rate (21.6%), but its 5.43-point advantage over general-purpose AI was not statistically established.
4. **[[learning-gains|Prior achievement]] carried independent information.** Adding previous GPA to the practice response, support condition, and assessment context cut held-out mean absolute error from 26.95 to 24.29 points and raised held-out explained variance from 0.173 to 0.329.
5. **The aggregate pattern replicated the original experiment.** Practice scores were 13.70 points higher with general-purpose AI, while unaided test scores were 5.43 points lower than with textbook and notes.

## How the reanalysis linked practice to unaided performance

The source experiment ran four lessons in grades 9–11 at a Turkish [[secondary-education|high school]], each with [[teacher-role|teacher]] instruction, practice under an assigned condition, teacher review, and a closed-book, closed-laptop test. Classes were assigned to textbook and notes, general-purpose AI (GPT Base), or tutoring-oriented AI (GPT Tutor); the released data covered 943 students in 50 classes, and excluding honors classes left 839 students and 44 classes taught by 18 teachers.

Liang used the study's official one-to-one mapping between 48 of 57 practice templates and corresponding test problems, joining student, class, session, and year identifiers to build 11,596 pairs. Practice answers were binary; unaided tests retained partial credit, so the analysis reports both a full-credit confirmation rate and a continuous-score association. Because the matched problems share mathematical requirements but were not equated for difficulty, the pairing supports a comparison of information value rather than of identical task demand.

## Why a correct answer under AI predicts less about independent work

The paper's explanation draws on [[cognitive-offloading]] and the assistance dilemma: an AI can supply a hint, a step-by-step explanation, or a complete solution, and all three can end in the same correct response while requiring different contributions from the learner. Under this reading, the general-purpose assistant changed which responses were correct without changing what students could reconstruct alone.

The evidence is consistent with that account but does not test it. The data contain no measure of reasoning effort, engagement, or reliance, so offloading, a weaker encoding of the method, and the extra step required by some matched test items remain competing explanations. The authors are explicit that selecting correct practice responses after treatment does not preserve a randomized comparison of a common subgroup, so the confirmation rates describe the information in observed answers rather than a causal effect of AI on learning.

## Tutoring-oriented AI narrowed the gap without establishing an advantage

The tutoring condition was designed to hint rather than answer, using teacher-informed instructions, problem-specific solutions, and common student errors. It produced the highest practice success and a numerically higher confirmation rate, and its continuous-score association with unaided performance was also larger (8.81 versus 5.89 points).

Neither contrast reached significance after Holm adjustment, and the confidence intervals include both no difference and a meaningful gain. With three conditions and 11,596 pairs clustered in 44 classes, the study is better powered to detect the large general-purpose-AI difference than a smaller tutoring advantage; the honest reading is that a well-designed tutor may reduce the damage without yet showing that it builds independent capability.

## What prior achievement adds to the picture

[[prior-knowledge|previous GPA]] improved prediction of unaided scores beyond the practice response itself, and the gain held in a class-held-out evaluation, which is a stricter test than random splits within classes. The improvement was largest for mean absolute error and R², with a smaller but consistent drop in the Brier score for predicting full credit (0.1155 to 0.1013).

That result supports a practical point: when a teacher has prior attainment on record, it remains informative even after seeing whether the student answered correctly with AI. It does not show that GPA-informed decisions improve learning, and the prediction models were validated only within one school's classes, so the authors present them as a demonstration rather than a deployable tool.

## What this means for practice

- **Instructors.** Judge readiness from work students do without the assistant, and treat high accuracy during AI-supported practice as evidence about the supported task rather than about the underlying skill.
- **Assessment designers.** Keep a short unaided check matched to the practiced objective; the gap between supported and unsupported success is the signal a single practice score hides.
- **Tutoring-system developers.** Report practice accuracy and unaided transfer separately when evaluating a tutor, since a hinting design can raise the first while leaving the second flat.
- **Researchers.** Pair response-level reanalysis with measures of reliance or reasoning, because the mechanism behind the weaker association is not identified by outcome data alone.

## Limitations

- The outcome is immediate unaided performance in the same lesson; retention and [[transfer-of-learning|transfer]] to different problems were not measured.
- Matched practice and test items share requirements but were not difficulty-equated, and some test problems required an extra step, so lower confirmation cannot be attributed solely to removing AI.
- Practice scoring was binary while test scoring retained partial credit, and the conversion of practice responses to binary scores was not fully documented in the released data.
- Conditional comparisons of correct responses are post-treatment selections, not randomized contrasts, and 11 of 18 teachers taught in more than one condition.
- The data come from one school and the GPT-4-era configurations used in the original experiment; newer models and settings may behave differently.

## Citation

Liang, M. (2026). [*What does a correct answer reveal? AI-assisted practice and performance without AI*](https://doi.org/10.3389/fpsyg.2026.2024512). Frontiers in Psychology, 17, 2024512.
