---
title: "Information ethics education and artificial intelligence ethical judgment among university students"
created: "2026-11-04T09:20:30-05:00"
updated: "2026-11-04T12:00:00-05:00"
type: article
ethics: [ethics]
foundations: [ai-literacy, framing-ai-use-for-students]
methods: [rct]
assessment: [academic-integrity]
research_method: [experiment]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, administrators, researchers]
sources: ['raw/papers/qi-information-ethics-ai-judgment-2026.md']
source_url: "https://doi.org/10.3389/fpsyg.2026.2022209"
doi: "10.3389/fpsyg.2026.2022209"
confidence: high
page_kind: [evaluation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-04"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Yan Qi treats [[ethics|AI ethics]] as a [[curriculum-design|curriculum]] object rather than a policy statement, using a [[rct|cluster-randomized trial]] in which sixteen intact classes at three universities in Zhengzhou, China took a four-week information ethics module or unchanged coursework, with [[academic-integrity|academic integrity]] supplying two of six assessed scenarios. Because judgment was scored from open responses by two raters blind to arm and wave, the outcome is performance-based rather than a [[self-report-measures|self-report]] attitude scale, and the module lifted the composite by 0.35 scale points — a large between-arm difference — with 59.9% of that gain still visible four weeks later. The design also asks who benefits: the effect scaled with daily [[generative-ai|generative AI]] use and was largest among the heaviest users, supporting [[framing-ai-use-for-students|framing AI use for students]] as a decision skill rehearsed on real cases and treating [[ai-literacy|AI literacy]] as incomplete without it. The limits are plain: sixteen clusters, a four-week horizon, one city, a study-built measure.

## Key Findings

1. **The module moved judgment; coursework alone did not.** The intervention arm rose from 2.97 to 3.32 on the five-point composite while the control arm did not move — a posttest gap the authors treat as substantial for a four-week module.
2. **The pre-specified interaction held.** Whether the arms converged or diverged across waves was tested as planned, and the resulting interaction was medium-to-large by conventional [[benchmark|benchmarks]], with the gain appearing only in the taught arm.
3. **Retention was partial, not durable.** Four weeks after the module ended, students kept 59.9% of their immediate gain, and the uncertainty around that estimate reaches below half, so the authors decline to call the effect durable.
4. **Frequent users gained most.** The module's benefit grew with self-reported daily AI use — 0.23 scale points at the low end of use against 0.48 at the high end — and that gradient survived cluster-robust tests keyed to the sixteen randomized classes.
5. **The advantage held for nearly all students.** The level of AI use at which the module stops helping sits well inside the observed range, and 216 of the 240 students cleared it, so only a small minority gained nothing.
6. **Behavioral intention moved most and faded most.** Intention responded to the module more strongly than ethical sensitivity did, yet by the delayed posttest the raw difference in intention was no longer reliable.
7. **Every module class improved.** All eight intervention classes gained, from 0.07 to 0.54 points, while control classes ranged from a small loss to a small gain, and the exact within-pair randomization test ruled out chance.

## Summary

Qi starts from a plain gap: ethics education research usually measures self-reported awareness, and designs are mostly cross-sectional, so neither effect size nor durability is established. Her alternative is a four-week module of one 90-minute session per week embedded in an existing course unit, taught by the regular instructors: guideline principles and applicable national rules, then structured dilemma discussion in small groups on authentic academic scenarios, then authorship, attribution and disclosure, then privacy, closing with a whole-class debate. Control classes kept regular content for the same four weeks, and the module replaced an elective taught in neither arm, so contact time was identical.

## Study Design and Method

Sixteen intact classes from three Zhengzhou universities were pair-matched within university on course type and year of study, then randomized by one binary draw per pair, with allocation concealed until after baseline. Of 264 invited [[higher-ed|university]] students, 252 completed the pretest and 240 (120 per arm) had both posttests. Judgment came from a study-built [[assessment|dilemma test]] covering six scenarios and three dimensions, ethical sensitivity, [[evaluative-judgment|evaluative judgment]] and behavioral intention, scored 1–5 by two trained raters, with composite alpha of 0.836, 0.871 and 0.879 across waves. The primary analysis was a multilevel model with random intercepts for students and classes; because only sixteen clusters were randomized, principal contrasts were re-estimated with cluster-robust standard errors at t(15), a wild cluster bootstrap, an exact within-pair randomization test over 256 allocations, and an intention-to-treat model.

## What the module changed, and for whom

Against control, the intervention gained 0.354 scale points from pretest to posttest (cluster-robust SE = 0.065; bootstrap 95% CI [0.140, 0.566]) and stayed 0.225 higher at the delayed posttest (SE = 0.061; CI [0.062, 0.386]). Qi notes the size is modest: about one-third of a [[rubrics|rubric]] level across the 18 scored responses. The moderation matters more for teaching. Use was measured before allocation, so the gradient identifies who arrived ready to benefit, not evidence that more use would improve the module, and added variance explained was only ΔR2 = 0.023. The mechanism offered is exposure: frequent users meet dilemmas more often, so instruction lands where decisions occur.

## Retention, and what four weeks cannot show

The retention ratios are the paper's weakest positive claim and it says so, reporting partial retention because both intervals reach below 50%. The same six scenarios were administered at all three waves with no feedback, so improvement combines better judgment with familiarity with the dilemmas, which caps claims about generalized ethical competence. Two design facts discipline the reading. Control was unchanged coursework, equated for contact time but not attention-matched, so the contrast estimates the whole package against usual teaching, not dilemma discussion alone. And four weeks is not a semester: whether judgment holds is untested, and the dimension that faded most, behavioral intention, is closest to what students do under deadline pressure.

## What this means for practice

- **Instructors.** Four 90-minute sessions on guidelines, dilemma discussion, disclosure and privacy fit an existing course without added contact time. Assess scenarios distinct from those you discuss; otherwise you measure familiarity, not judgment.
- **Faculty developers.** Regular course instructors delivered it after a briefing and a session-by-session guide; all 32 sessions ran as scheduled. Replicate both before assuming it travels.
- **Administrators.** The largest gains landed on the heaviest users, so an open module is not wasted on them; schedule it where those students already are, not as an optional add-on.
- **Researchers.** Pair-matched class randomization with a delayed performance posttest is feasible at modest scale, but budget for blind double rating and re-analysis.

## Limitations

- Only sixteen classes in one Chinese city were randomized, so bootstrap intervals are wide and the effect size is not transportable without replication.
- The dilemma test was built for this study; subscale reliabilities ran 0.622 to 0.756, and validation against an established instrument such as the Defining Issues Test remains undone.
- Judgment was inferred from written responses to hypothetical scenarios, not observed behavior, and the ten students who withdrew cannot be proven inconsequential despite near-identical intention-to-treat estimates.
- Use was self-reported on three frequency items, the study was not prospectively registered, and all three sites sat in one policy context.

## Citation

Qi, Y. (2026). [*Information ethics education and artificial intelligence ethical judgment among university students*](https://doi.org/10.3389/fpsyg.2026.2022209). Frontiers in Psychology, 17.
