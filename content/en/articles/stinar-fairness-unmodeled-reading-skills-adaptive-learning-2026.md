---
title: "Fairness Implications of Unmodeled Reading Skills in Adaptive Learning Systems"
created: "2026-11-05T20:00:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [secondary analysis]
audience: [researchers, educational technology developers, curriculum designers]
level: [middle school, secondary]
discipline: [math education, reading education]
technology: [adaptive-learning, knowledge-tracing, intelligent-tutoring, student-modeling]
methods: [quantitative-research]
ethics: [equity-in-ai-education, bias-mitigation, differential-effects-across-learner-groups]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Stinar and colleagues analyze two years of Carnegie Learning MATHia log data from thousands of students to ask whether Bayesian knowledge tracing (BKT) treats emerging and non-emerging readers unfairly when reading ability is left unmodeled. Emerging readers mastered skills at lower rates, and although the aggregate BKT model showed only small bias, specific skills such as "apply exponent" produced large gaps in predicted mastery. An [[differential-effects-across-learner-groups|intersectional analysis]] with gender and race/ethnicity found that emerging-reader status explains differences in mastery within demographic groups, leading the authors to argue that [[adaptive-learning|adaptive learning systems]] should treat [[reading-education|reading]] as a skill worth [[student-modeling|modeling]] for both [[equity-in-ai-education|fairness]] and [[knowledge-tracing|accuracy]].

## Key Findings

1. **Emerging readers master fewer skills.** They reached first-answer mastery in MATHia less often than non-emerging readers, and the gap held at much the same size the following year.
2. **The model mirrors the gap without widening it.** Predicted mastery was lower for emerging readers than others, its prediction error did not differ reliably between the groups, and its calibration differences were significant but trivial.
3. **Aggregate fairness metrics look reassuring.** By every system-level measure the model came close to parity — a small statistical parity difference and a disparate-impact ratio near parity — small enough that the aggregate picture reads as fair.
4. **Skill-level bias is larger and follows reading demand.** The "apply exponent" model predicted mastery far lower for emerging readers, the more graphical "geometric transform" was nearly unbiased, and most of the skills analyzed were biased against them.
5. **Reading status divides every demographic group.** Within each gender and race/ethnicity group, emerging readers mastered less; the largest gap was about a tenth of the mastery scale for female students.
6. **Race/ethnicity patterns shift between years.** In the first year most comparisons were significant among non-emerging readers but only one among emerging readers; a year later differences appeared within emerging groups too, though one such group was too small to calibrate.

## How reading status was measured

The emerging-reader category comes from an existing, validated reading comprehension model (Almoubayyed, Fancsali and Ritter, 2023a) that estimates a student's reading ability from behavior in MATHia's introductory workspace, using only the first few interactions: whether problem steps are correct on the first attempt, the total attempts per step, feedback prompts received, and hints requested per step. The workspace has a Gunning fog index of about seventh-grade reading level. The estimator was trained to predict standardized English Language Arts outcomes, and the lowest quarter of predicted probabilities within each grade level are classified as emerging readers — so the category is behavioral rather than diagnostic, and the authors caution it can conflate English language learner status with struggling-reader status.

The two datasets cover consecutive school years from several schools in one Northeastern United States school district, with students at the same grade level each year. The first dataset held thousands of students, roughly three-quarters non-emerging and a quarter emerging; the second held a smaller total with a similar split. BKT models were trained with the pyBKT package on the skills with the most interactions per dataset under cross-validation, with a range of slip and guess options. Fairness was assessed with statistical parity (difference in mastery rates), disparate impact (ratio of selection rates), average odds (mean false- and true-positive rate difference) and model calibration, and significance was tested by bootstrapping thousands of iterations of differences in means at the conventional confidence level.

## Aggregates hide skill-level bias

At the aggregate level the MATHia BKT model looks close to fair: the authors report small absolute statistical parity and average odds in both years, and the three anti-discrimination criteria — independence, separation and sufficiency — are mostly satisfied. Yet the aggregate picture conceals the skills where bias concentrates: the "apply exponent" model predicted substantially lower mastery for emerging than non-emerging readers, and models for "identifying units" showed a notable parity gap. The pattern is interpretable — the more graphical "geometric transform" skill, which demands less reading comprehension, was nearly unbiased, while the most text-dependent skills carried the largest gaps — and it holds across the corpus: most of the skills analyzed were biased against emerging readers. The authors argue that aggregate-level audits alone are insufficient, because fairness at the system level can coexist with substantial unfairness inside individual knowledge components.

The significance of even the small aggregate differences matters because the base rates themselves differ: since emerging readers genuinely master fewer skills, no single model can be fair on every criterion at once. Higher predicted mastery for one group improves independence but worsens calibration or accuracy for the other, a trade-off the authors make explicit rather than resolve, citing parallel findings on mastery thresholds in adaptive learning.

## Reading status at the intersection of demographics

Gender differences appear only among emerging readers: within the emerging group, small male-female base-rate differences in both years were significant, while no gender difference was significant within non-emerging readers. The bigger effect runs the other way: within each gender, emerging-reader status explains large mastery gaps, up to about a tenth of the mastery scale for female students in the first year. Both groups are affected, though unequally.

Race/ethnicity results shift between years. In the first year the emerging-reader groups looked similar across race/ethnicity — only one comparison significant, consistent with the reading requirement dominating other differences — while non-emerging readers showed the usual significant gaps, for example white-versus-African-American and white-versus-Hispanic base-rate differences. In the second year race/ethnicity explained differences within emerging readers as well, with white-versus-African-American, white-versus-Hispanic, and Hispanic-versus-African-American base-rate differences all significant. Across both years, emerging-reader status explained significant base-rate differences within every race/ethnicity group. The authors frame these as exploratory findings: the many comparisons raise type I error risk, and the analysis scripts are available on the Open Science Framework.

## What this means for practice

- **Audit fairness at the skill level.** Aggregate statistical parity hid skills like "apply exponent" with a large parity gap and a large gap in predicted mastery; most skills were biased against emerging readers even though the overall model looked near-fair. Fairness dashboards should report per-knowledge-component metrics alongside aggregate ones.
- **Consider modeling reading as its own skill.** The authors propose adding one or more reading skills to BKT models for steps that demand high reading comprehension, or weighting the slipping parameter by estimated emerging-reader probability, so reading ability is estimated alongside math knowledge instead of being conflated with it.
- **Expect a fairness trade-off, not a single fix.** Because base rates differ, raising predicted mastery for emerging readers improves parity but worsens calibration; designers must choose between equally predicted rates and equally correct predictions, and weigh options such as different mastery thresholds per skill.
- **Estimate reading status early.** The validated estimator uses only introductory-workspace behavior — first-attempt correctness, attempts, feedback prompts and hints — so fairness grouping is feasible at scale (MATHia serves hundreds of thousands of students) without test scores or demographic records, though the label should not be treated as an English-learner or disability diagnosis.

## Limitations

- The data come from several schools in a single Northeastern United States school district over two years, with gender categories limited to male/female and race/ethnicity to white, African-American and Hispanic as defined by the district, so generalization to other districts and regions is untested.
- The emerging-reader estimator is specific to MATHia's introductory workspace and may conflate English language learner status with struggling-reader status; the authors caution against using the estimates beyond low-stakes adaptive support.
- Only the most commonly completed skills were analyzed; less frequent content could be non-random with respect to reading reliance and was excluded.
- The many bootstrapped comparisons are exploratory, raising the risk of type I error, and the authors call for confirmatory research in more contexts before the findings are treated as general.
- The smallest white emerging-reader group was too small for model calibration differences to be calculated at that intersection.

## Citation

Stinar, F., Lee, H., Belitz, C., Nasiar, N., Fancsali, S. E., Ritter, S., Almoubayyed, H., Baker, R. S., Ocumpaugh, J., & Bosch, N. (2026). *Fairness Implications of Unmodeled Reading Skills in Adaptive Learning Systems*. *Journal of Educational Data Mining*, 18(2), 242-268.
