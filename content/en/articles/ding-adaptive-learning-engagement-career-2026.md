---
title: "Empowered by AI: adaptive learning engagement and its associations with literacy, self-efficacy, and future career choices"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-09T12:00:00-05:00"
type: article
authors: ["Ding, X."]
published: "2026"
venue: "Frontiers in Psychology, 17, 1960853"
source_url: "https://doi.org/10.3389/fpsyg.2026.1960853"
doi: "10.3389/fpsyg.2026.1960853"
technology: [adaptive-learning, personalized-learning]
methods: [quantitative-research]
level: [secondary]
audience: [researchers, instructors]
research_method: [longitudinal study]
page_kind: [evaluation]
discipline: [language learning]
pedagogy: [self-efficacy, student-engagement, motivation, career-development-and-readiness]
assessment: [learning-gains]
sources: ['raw/papers/ding-adaptive-learning-engagement-career-2026.md']
confidence: low
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Ding (2026) reports an eight-week single-group pre-post study of 312 senior secondary students (mean age 16.8 years) across four schools, who used an AI-based [[adaptive-learning|adaptive literacy platform]] in three supervised 30-minute sessions a week. Literacy rose from 68.4 to 76.9 on a 0–100 test, [[self-efficacy|academic self-efficacy]] from 4.43 to 5.15 on a seven-point scale, and [[career-development-and-readiness|career-choice confidence]] from 3.38 to 3.76 on a five-point scale, with the literacy change the largest of the three. Engagement logged by the platform was positively associated with all three outcomes, most closely with literacy gain, and stayed so after covariates, with standardized coefficients between 0.37 and 0.53. There was no comparison group, the two literacy forms were never equated, and engagement was recorded over the same weeks as the outcomes, so the paper supports associations rather than effects. Its more interesting move is to treat motivational and career constructs as outcomes of adaptive practice, not only achievement.

## Key Findings

1. **Literacy scores rose 8.5 points across the eight weeks.** Mean literacy achievement moved from 68.4 (SD = 9.9) to 76.9 (SD = 8.8) on a 0–100 scale, a within-participant change the paper reports as d = 1.35, in a group with no comparison condition.
2. **Both motivational measures rose as well.** Academic self-efficacy increased from 4.43 (SD = 0.94) to 5.15 (SD = 0.83) on a seven-point scale, and career-choice confidence from 3.38 (SD = 0.72) to 3.76 (SD = 0.57) on a five-point scale.
3. **Engagement tracked literacy gain most closely.** The platform-log composite correlated r = 0.55 with [[learning-gains|literacy gain]], r = 0.42 with career-choice confidence, and r = 0.38 with academic self-efficacy, judged against a Bonferroni threshold of 0.0083.
4. **Adjusted associations were smaller but still substantial.** With age, gender, baseline literacy, and prior digital-learning experience controlled, engagement was associated with literacy gain at β = 0.53 (ΔR² = 0.27), with self-efficacy at β = 0.37 (ΔR² = 0.13), and with career confidence at β = 0.43 (ΔR² = 0.18), all p < 0.001.
5. **Baseline literacy was negatively associated with gain.** Baseline literacy carried β = −0.44 in the literacy model, which the author reads as consistent with regression to the mean, since students who scored lower at Week 0 had more room to gain.
6. **The three outcomes moved largely independently.** Literacy gain correlated r = 0.23 with self-efficacy and r = 0.20 with career confidence, and self-efficacy correlated r = 0.19 with career confidence, which is why the paper argues for measuring them as separate constructs rather than one achievement index.

## What the single-group design can and cannot support

The study enrolled 312 of 328 eligible students (4.9 percent attrition) from four schools selected by two-stage cluster sampling, and ran the platform for roughly 12 hours of supervised lab time across eight weeks. Literacy was tested at Week 0 and Week 8 with parallel forms, and both motivational measures were self-reported at both points. The analysis is conventional and, in places, careful: Bonferroni correction across the six correlations, intraclass correlations checked for the four schools, and cluster-robust standard errors re-estimated for career-choice confidence, where the ICC of 0.05 implied a design effect of roughly 4.8.

What the design cannot do is separate the platform from everything else that happened across eight weeks. Maturation, repeated testing, ordinary classroom instruction, and regression to the mean all remain live explanations, and the author says so directly rather than burying it. The sharpest admission concerns measurement: the two literacy forms were used with no common calibration sample or shared anchor items, so form difficulty is an open threat to the reported gain rather than a remote one. A reader who takes 8.5 points as an estimate of learning is trusting an equating assumption the study does not test.

## What the engagement composite actually counts

Engagement was built from platform logs: total active learning time, task completion count, and session frequency, each standardized and averaged (Cronbach's α = 0.88; indicators intercorrelated r = 0.69–0.73). Two candidate indicators were dropped. Task completion rate was excluded because it correlated r = 0.88 with task completion count, and performance across adaptive difficulty levels was excluded on the grounds that it reflected achievement rather than engagement.

That leaves a measure of how much a student did, not how well or how deliberately. There was also no baseline engagement measure, so the composite cannot distinguish a student who was already inclined to work from one the platform drew in. Because logs were collected over the same eight weeks as the outcomes, the causal arrow is unresolved in both directions: [[personalized-learning|individualized practice]] may have produced gains, or students who were already improving may have stayed longer and completed more tasks. The paper's theoretical framing invokes [[mastery-learning|mastery experiences]] as the mechanism, but mastery is inferred from the calibration design, not measured.

## Why career confidence deserves a second look

The correlation between engagement and career-choice confidence (r = 0.42) was numerically larger than the one between engagement and academic self-efficacy (r = 0.38), while the direct correlation between those two motivational constructs was only r = 0.19. That ordering is awkward for a simple story in which literacy gains build efficacy which then shapes career beliefs; the paper does not test mediation and explicitly declines to claim it.

The career measure is also the weakest link psychometrically. The Career Decision Self-Efficacy Scale–Short Form was developed and validated with college students, and its use here with senior secondary students is described as an extension to a younger age group. Career confidence also depends on influences well beyond an eight-week literacy program, and the author notes that clustering by school was non-negligible for this outcome specifically. The [[career-development-and-readiness|career-readiness]] reading is therefore plausible and worth pursuing, but the study gives it one self-report scale and one time point.

## What this means for practice

- **Instructors.** Read platform time and task counts as a signal of exposure, not of learning; pair them with a separately administered measure before concluding that a student has improved.
- **Administrators.** Treat an eight-week single-group gain as a pilot result, and fund a comparison condition before citing the platform as evidence of institutional effectiveness.
- **Educational technology developers.** Log the quality of engagement, not just its volume, and report which indicators were excluded from the composite and why.
- **Researchers.** Pre-equate parallel test forms and measure engagement before the intervention if the question is whether engagement produces gain rather than merely accompanying it.

## Limitations

- The design is single-group pre-post, so maturation, testing, concurrent instruction, and regression to the mean cannot be separated from any platform effect.
- The two literacy forms have no formal equating evidence, and the author calls this a substantive threat to the validity of the reported gain rather than a minor caveat.
- Engagement was recorded concurrently with the outcomes and had no baseline measurement, so direction of association is undetermined.
- The engagement composite captures quantity through platform logs and says nothing about the quality of [[student-engagement|engagement]].
- Self-efficacy and career confidence were [[self-report-measures|self-reported]] single-time-point scales, and the career instrument was validated on college students rather than senior secondary students.
- Baseline data for the 16 students lost to attrition were not retained, so systematic differences between completers and non-completers cannot be ruled out.

## Citation

Ding, X. (2026). [Empowered by AI: adaptive learning engagement and its associations with literacy, self-efficacy, and future career choices](https://doi.org/10.3389/fpsyg.2026.1960853). *Frontiers in Psychology, 17*, 1960853.
