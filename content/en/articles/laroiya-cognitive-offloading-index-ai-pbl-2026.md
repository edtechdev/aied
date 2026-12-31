---
title: "An adaptive cognitive offloading index for measuring student cognition in AI assisted project based learning"
source_url: "https://doi.org/10.56879/ijbm.v5i4.225"
doi: "10.56879/ijbm.v5i4.225"
created: "2026-12-15T02:35:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
sources: ['raw/papers/laroiya-cognitive-offloading-index-ai-pbl-2026.md']
confidence: high
evidence_context: educational
page_kind: [framework]
research_method: [secondary analysis]
audience: [instructors, administrators, learning analytics designers, researchers]
level: [graduate, higher ed]
discipline: [information technology]
technology: [generative-ai, learning-analytics, prompt-engineering]
pedagogy: [project-based-learning, cognitive-load-theory, self-efficacy]
assessment: [educational-measurement, process-oriented-assessment]
methods: [quantitative-research, longitudinal-research]
foundations: [cognitive-offloading, critical-thinking]
ethics: [privacy]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Laroiya (2026) asks whether the interaction logs that [[learning-analytics|learning analytics]] already collects can show when [[generative-ai|generative AI]] helps students think in [[project-based-learning|project-based]] [[cs-education|programming]] work and when it thinks for them. Using five years of records from [[graduate-education|postgraduate]] [[information-technology|information technology]] students at one institution, the paper derives indicators of [[ai-dependence|AI dependency]], [[cognitive-offloading|offloading]], prompt efficiency, learning depth and attention, then proposes an adaptive index that learns dynamic weights instead of fixing them. Higher dependency and offloading went with lower independent thinking and lower learning depth, while moderate offloading was associated with the best outcomes; the amount of AI use was only weakly related to offloading, so how students used the tool counted for more than how much. The adaptive index predicted project completion more accurately than the fixed index. Learning depth is partly calculated from AI dependency, however, so part of that association is mechanical, and the evidence is correlational and drawn from one institution.

## Key Findings

1. **Heavy AI dependence went with weaker independent thinking.** Students who relied more on AI scored lower on independent thinking, a pattern the authors read as a warning sign rather than proof of harm.
2. **More offloading went with shallower learning.** Higher scores on the offloading index tracked with lower learning depth in project work, although the association weakened once the full dataset was examined.
3. **How students used AI mattered more than how much.** Usage volume was only weakly tied to offloading, and its link to the adaptive index curved: use rose with the score and then leveled off.
4. **The adaptive index predicted project completion better.** Across linear, tree and neural models, replacing fixed weights with learned ones raised accuracy for on-time, satisfactory completion.
5. **Predicting learning depth stayed difficult.** Both indices explained little of the variation in held-out learning depth, and the tree model did worse than a simple average.
6. **Moderate use looked best; extremes looked worst.** Outcomes were strongest at moderate offloading and weaker at either extreme, which the authors read as a case for balance rather than bans.

## What the study did

Laroiya analyzed a [[longitudinal-research|longitudinal]] record from a Minor Project course in a postgraduate information technology program, where students build a web or desktop system of their choice with AI coding assistants at hand. It covers five consecutive semesters, January 2024 to January 2026, and 2,783 students at one institute in Delhi, pairing demographic and project details with machine logs — session counts, share of AI use for coding and debugging, tool choice, prompt iterations — and [[rubrics|rubric]], evaluation and code-size scores.

The paper treats this as [[educational-measurement|educational measurement]]. AI Dependency multiplies average AI usage by session intensity; the Cognitive Offloading Index is a fixed-weight sum of AI dependency and prompt iterations; Learning Depth divides [[problem-solving|problem-solving]] and analytical scores by AI dependency; prompt efficiency is the reciprocal of prompt iterations; attention score divides evaluation score by code size. Drawing on [[cognitive-load-theory|cognitive load theory]] and [[self-efficacy|self-efficacy]], it notes that students with equal AI use can delegate very differently.

The Adaptive Cognitive Offloading Index adds solution reliance, independent thinking and cognitive load to those terms, learns weights from the data, and passes the sum through a sigmoid between 0 and 1 that flattens extremes. The study is [[quantitative-research|quantitative]]: linear regression, random forest and neural network models compared both indices on timely completion and learning depth, with a 70/15/15 split and five-fold cross-validation.

## What they found

On the full dataset, students who depended more on AI and offloaded more tended to show less independent thinking and shallower learning. Correlations on the early 150-record sample were very strong — AI dependency at −.98 with independent thinking and learning depth, COI at −.78 with learning depth — but partly built in: Learning Depth has AI dependency in its denominator, and independent thinking is nearly its complement. On the larger sample the COI–depth scatter was wider and its line declined only modestly; the ACOI plot fell from roughly 82 at the lowest scores to about 60 near .85, then flattened.

AI use was only weakly associated with COI, and its link to ACOI was a curve: usage climbed with the index until about .86, then leveled off. What students ask the tool to do, how many attempts they need and whether they keep working alone say more than a usage total. The paper ties this to [[critical-thinking|critical thinking]]: offloading matters when it displaces the analysis understanding depends on.

ACOI improved classification accuracy in every model: 68% to 74% with linear regression, 81% to 88% with random forest, and 85% to 91% with the neural network. Learning depth was far harder to predict: R² stayed around .05 for COI and rose only to .18 for ACOI under linear regression, while random forest did worse than the mean. ACOI has five terms against COI's two, so some of the gain may come from more information rather than adaptivity.

## What it means

The contribution is a way to read logs a program already keeps. Usage totals are a poor alarm on their own; the harmful pattern is high offloading with low learning depth, while high offloading with high depth looks like efficient use. Offloading is not intrinsically bad; the question is whether the student still does the mental work. That is the case for [[process-oriented-assessment|process-oriented assessment]]: code walkthroughs, reflective logs and oral checks make reasoning inspectable.

Two indicators are thin proxies. Prompt efficiency, the reciprocal of prompt iterations, rewards fewer prompts, which is not better prompting; the paper says [[prompt-engineering|prompt engineering]] quality needs natural language analysis. Attention score, evaluation marks divided by lines of code, is a ratio, not attention.

The indices are meant for [[learning-design|course design]] and formative support, not punitive decisions about individuals. Records use serial numbers only, but the paper acknowledges that logs of identifiable students raise consent and [[privacy|privacy]] issues. It is a measurement proposal with real predictive limits, not evidence that AI causes shallower learning.

## What this means for practice

- **Instructors.** Read AI use as a question about process, not volume. Ask for code walkthroughs, reflective notes or oral checks to see whether students can explain what the tool produced.
- **Instructional designers.** Pair each AI-assisted deliverable with an artifact showing the student's own reasoning, and treat heavy use with a weak explanation as the signal to intervene.
- **Administrators.** If your program keeps [[student-ai-interaction|AI interaction]] logs, use an index like this for course review and formative support, not discipline; the authors warn against punitive use.
- **Learning analytics designers.** Prefer dynamic, bounded indices to fixed-weight sums when one tool serves different tasks, but test whether added terms improve prediction before trusting the score.
- **Researchers.** Replication needs independent measures of learning depth and a design that separates selection from effect; this paper's construct overlap limits its correlations.

## Limitations

- The study is correlational, from one institution's postgraduate information technology program, so it cannot show that AI dependence causes shallower learning; weaker students may lean on AI because the work is hard.
- Learning Depth is partly computed from AI Dependency and independent thinking is nearly its complement, so the strongest correlations are partly mechanical descriptions of constructed measures.
- Learning depth was never measured independently: the records are logs and rubric scores, with no [[sensor-and-gaze-analytics|eye tracking]] or think-aloud data.
- The adaptive index has more terms than the fixed index, so its better accuracy may reflect added information as much as dynamic weighting; a static five-term ablation is needed.
- Regression performance was weak, and negative for random forest, so the index flags completion risk better than it predicts depth.
- Over five semesters the tools changed substantially, and the course's AI-use rules are not documented, so earlier and later cohorts may not be comparable.

## Citation

Laroiya, C. (2026). [*An adaptive cognitive offloading index for measuring student cognition in AI assisted project based learning*](https://doi.org/10.56879/ijbm.v5i4.225). International Journal of Business and Management, 5(4), 2139–2168.
