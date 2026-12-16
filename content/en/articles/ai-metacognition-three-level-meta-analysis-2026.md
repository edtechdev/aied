---
title: "Can artificial intelligence promote metacognition? Evidence from a three-level meta-analysis"
created: "2026-09-18T14:40:00-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
pedagogy: [metacognition, self-regulated-learning]
foundations: [cognitive-offloading]
technology: [generative-ai, intelligent-tutoring]
methods: [meta-analysis-systematic-review, quantitative-research]
level: [k 12, higher ed, secondary]
audience: [researchers, instructors]
page_kind: [synthesis]
sources: ['raw/papers/ai-metacognition-three-level-meta-analysis-2026.md']
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Xiuya Li, Xiaowen Liu, Heya Lei, and Haibo Yang (Tianjin Normal University) pool 54 (quasi-)experimental studies (k = 121 effect sizes, N = 7,431 [[learners|learners]]) in a three-level meta-analysis of [[generative-ai|AI]] interventions on [[metacognition|metacognition]]. The pooled effect is large and positive, with 107 of 121 effects pointing the same way. Only three of fifteen tested moderators survive: the control condition (largest against [[teacher-role|teacher]] or peer guidance), duration (effects grow from under a week to 15-20 weeks), and [[self-report-measures|measurement source]] (large for self-report, moderate for behavioral observation, and near zero for accuracy ratings). Boundary conditions matter more than the headline: the effect is real, strengthens with exposure, and thins out as the outcome moves from what learners believe about their [[self-regulated-learning|self-regulation]] toward how accurately they monitor themselves.

## Key Findings

1. **AI raised [[metacognition|metacognition]] by a large margin.** Across 54 studies and 121 effect sizes covering 7,431 learners, AI interventions produced a large positive effect, roughly six-tenths of a standard deviation, with 107 of the 121 effects pointing that way.
2. **The effect varied mostly between studies.** Effects differed far more from one study to another than within studies, which is why the [[meta-analysis-systematic-review|three-level model]] fitted the data better than either two-level alternative.
3. **What AI was compared against, and for how long, both mattered.** Gains were largest against teacher instruction or peer interaction (1.06) and smallest against no-intervention controls (0.37), and they grew steadily as interventions ran from under a week to 15–20 weeks.
4. **How metacognition was measured changed the answer.** Self-report questionnaires showed a large effect, behavioral observation a moderate one and accuracy ratings essentially none — the sharpest moderator in the analysis, and the one that limits how far the headline travels.
5. **Everything else tested made no reliable difference.** Publication type, year, subject, task type, setting, [[research-methods-aied|study design]], pretest, education level, culture, gender, AI role and AI type all failed to moderate the effect.
6. **Publication bias was present, and correcting for it raised the estimate.** The tests indicated missing small or null results; imputing the dozen effects they implied left the pooled estimate somewhat larger, so the effect survives correction rather than dissolving.

## Why a three-level model was needed

Read any single effect size with the nesting in mind: 29 of the 54 studies (53.70%) contributed more than one comparison, so comparisons inside a study are not independent. The [[meta-analysis-systematic-review|three-level random-effects model]] partitions variance into sampling error, within-study variation and between-study variation, and both added levels improved fit. Earlier syntheses disagreed partly because some failed to separate [[metacognition|metacognition]] from broader self-regulation and others bundled it into composite outcomes.

## What counts as metacognition here, and how it was measured

Check what a study measured before accepting a metacognition claim. The construct here is Flavell's cognition about cognition, operationalized through Efklides' three-part model of metacognitive knowledge, experiences, and monitoring and control. Measures split into offline self-report instruments such as metacognitive awareness inventories, and online measures: accuracy ratings, scored as the gap between self-assessed and actual performance, and systematic observation of behavior. The two families correlate weakly, and the inclusion rule excluded studies whose only metacognitive measure was a broad self-regulation scale, which is why the positive effect sits in self-report.

## The overall effect and its moderators

The control-condition result needs careful handling. AI's advantage was largest against human guidance or peer interaction because it sustains continuous [[feedback|feedback]] and adaptive [[scaffolding|scaffolding]] that high student-teacher ratios make hard to deliver; that is also the comparison least like a no-treatment baseline, so part of the effect may reflect stretched human support rather than AI's intrinsic benefit. The duration rise (moderator p = .007) is read as a rebuttal of the novelty effect, with gains accumulating as learners integrate AI into their regulation. Self-report is vulnerable to social desirability, and perceived gains may never become observable behavior, even though AI's proposed mechanisms (planning, monitoring through feedback and progress [[visualization|visualization]], adaptive advice, guided [[reflection|reflection]], reduced extraneous [[cognitive-load-theory|cognitive load]]) are metacognitive processes on paper.

## Where the evidence is weak or inconsistent

Accuracy ratings returned essentially zero (g = 0.035, p = .890); set against Fan et al.'s (2025) finding that ChatGPT-using writers engaged in fewer metacognitive processes than those consulting human experts, the null is the paper's key open question. Low-powered subgroups are unstable: the intelligent-peer role gave a large but non-significant g = 0.764 (95% CI [-0.797, 2.326]). Neither setting nor culture passed an omnibus test, so both are patterns: classroom settings were the only significant setting (g = 0.796), while [[self-directed-learning|self-directed]] settings, [[higher-ed|higher education]] (g = 0.640) and other [[adult-learning|adult learners]] (g = 0.305) were not. Collectivist samples (g = 0.714) raise a risk: deference norms may increase [[trust|trust in AI]] and susceptibility to [[cognitive-offloading|cognitive offloading]] rather than [[self-regulated-learning|self-regulated learning]].

## What this means for practice

- **Instructors.** Schedule it across a full term, not one-off sessions: the pooled effect rose from g = 0.381 under a week to g = 1.638 at 15-20 weeks.
- **Instructors.** Run it inside regular classroom activity, the only setting with a significant effect (g = 0.796), and read the gain against stretched human guidance, not the tool.
- **Researchers.** Measure [[metacognition|metacognition]] with online instruments (accuracy ratings, behavioral observation) alongside self-report: self-report carried the whole effect, accuracy ratings were flat (p = .890).
- **Researchers.** Report results by component; this composite could not separate monitoring, knowledge and experience, and some categories held too few effects.

## Limitations

- 29 of the 54 studies (53.70%) contributed multiple outcomes or conditions, so effects within studies are dependent, and the authors note this pooling may increase exposure to publication bias.
- Egger's regression detected publication bias (t(119) = 4.371, p < .001); trim-and-fill imputed 12 effect sizes and raised the pooled effect to g = 0.777, a direction the paper does not explain.
- Inadequate reporting blocked classification of metacognitive subcomponents and some categories held too few effects (the intelligent-peer role gave g = 0.764, 95% CI [-0.797, 2.326]); quality was sound (MERSQI mean 11.16, SD = 1.50) but mostly quasi-experimental, and the manuscript is a preprint with its OSF link blinded.

## Citation

Li, X., Liu, X., Lei, H., & Yang, H. (2026). [*Can artificial intelligence promote metacognition? Evidence from a three-level meta-analysis*](https://osf.io/preprints/psyarxiv/pa3wj_v1). *PsyArXiv Preprints*.