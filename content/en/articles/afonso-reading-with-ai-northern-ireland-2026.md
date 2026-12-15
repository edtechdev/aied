---
title: "Reading with AI: Final Project Report"
created: "2026-12-05T09:20:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
level: [primary education, k 12, secondary]
audience: [administrators, policymakers, researchers, instructors]
technology: [intelligent-tutoring, adaptive-learning, speech-and-voice-technologies, personalized-learning]
assessment: [assessment, assessment-validity]
confidence: medium
sources: ['raw/papers/afonso-reading-with-ai-northern-ireland-2026.md']
source_url: "https://www.education-ni.gov.uk/publications/reading-ai-final-project-report"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Afonso (2026) reports that Oxford Brookes University evaluated Amira Learning, a US [[reading-education|reading]] tutor built on [[speech-and-voice-technologies|speech recognition]], across Northern Ireland [[k-12|schools]] for the Department of Education. Improvement on the platform's own reading measure rose with recorded use, from near-zero at minimal use to a substantial effect at the intended half hour a week, though the more tightly matched comparison halves that top-tier estimate. Only a small fraction of pupils reached the intended dose. The report states plainly that its outcomes were collected inside Amira, that pupils were grouped by recorded use rather than randomly allocated, and that improvement at Amira's tasks cannot be separated from improvement in reading, which makes it the largest [[assessment-validity|validity-limited]] evaluation of an [[intelligent-tutoring|AI tutor]] available so far rather than a demonstration that the tool raises reading attainment.

## Key Findings

1. **Use, not access, separated the groups.** Pupils who recorded 30 minutes a week or more improved most on the platform's reading measure, with an effect size of 0.45 against minimal use, while the difference below 10 minutes a week was not statistically significant.
2. **Almost nobody reached the intended dose.** Only 352 of 5,004 pupils (7.03%) averaged 30 minutes a week, and in Year 8 just 12 pupils did, so the intended model was tested on a small and unevenly distributed slice of the sample.
3. **The tighter comparison halves the estimate.** Matching 778 pairs on starting scores and pupil characteristics gave a difference of 0.25 on the main reading measure and 0.33 on decoding, smaller than the 0.45 the whole-sample model reports.
4. **The binding constraints were logistical, not pedagogical.** Schools reaching the dose had compatible devices, working headsets, a quiet space for reading aloud, timetable time, an active reading champion and staff capacity; the rest cited device shortages, breakage, noise and competing priorities.
5. **Every outcome came from the vendor's platform.** All seven measures were collected inside Amira with no independent standardized reading test, so familiarity with the platform's own tasks cannot be separated from [[reading-education|wider reading improvement]].
6. **Post-primary delivery needs its own model.** Three sessions a week did not fit secondary timetables, which the report reads as a design problem for [[k-12|post-primary delivery]] rather than a failure of the tool.
7. **Localization was a live problem.** Teachers could not map US norms, year labels and text conventions onto Northern Ireland practice, speech recognition struggled with some accents early on, and Irish-medium schools had no support at all.

## What the evaluation did

The Department of Education rostered 165 schools and 16,073 pupils, of whom 8,444 completed the beginning-of-year assessment across 114 schools and 5,004 completed both that and the mid-year assessment. Pupils in P3, P5, P7 and Year 8 used Amira between October 2025 and April 2026, with the analytical implementation window set at 11 weeks between January and March 2026: a week counted only if more than 30% of pupils who had ever used the program were active.

Two analyses ran on the same data. The whole-sample analysis fitted a hierarchical linear model over all 5,004 pupils with complete scores, comparing four groups formed from recorded use: control or minimal (782 pupils), light at 1 to 9 minutes a week (1,664), moderate at 10 to 29 (2,206) and intended at 30 or more (352). The matched-pair analysis compared 778 pairs drawn from the moderate and intended groups against comparable non-users, matched on prior scores, year group, special educational needs status, free school meal eligibility and English as an additional language. Delivery was managed by Hamilton Brookes and the analysis by a separate Oxford Brookes team that received de-identified data and had no role in implementation.

## The dosage curve, and what stood between schools and it

The dose-response is the report's most useful result and its most fragile one. Each step up in recorded use is associated with more improvement across all seven measures, and the pattern holds in both analyses. But the fourth group is 7% of the sample, and the report is candid that findings about intended-level implementation rest on a small and unevenly distributed group: 12 Year 8 pupils, for instance.

What kept schools below the threshold was mostly the [[learning-environments-as-systems|environment around the platform]]. Reaching three sessions a week required enough compatible devices and working headsets, somewhere quiet enough for a child to read aloud, protected timetable time, an active reading champion with leadership behind them, and staff capacity to run sessions. Schools that missed the dose named device shortages, broken headsets, timetable pressure, background noise and competing priorities. Post-primary schools found the primary model hardest to fit, and the report recommends a delivery model built for secondary timetables rather than adapted from the primary one.

Teachers rated the training highly and asked for more of it. Their most common request was help interpreting the data Amira produces: they had the reports and lacked the time and guidance to act on them.

## What the measures can and cannot support

The report's own limitations section is unusually direct, and it should govern how the numbers are cited. Because all measures were generated inside Amira, the study "does not establish whether the same pattern of findings would be reproduced using independent standardized reading assessments", and some of the observed improvement may reflect familiarity with the platform's assessment tasks. The norms behind the norm-referenced measures were developed primarily on US populations. The comparison was Amira added to schools' usual reading provision against that provision alone: no alternative literacy intervention, no comparison with alternative uses of the same teaching time or staffing, and no cost-effectiveness analysis, so nothing here establishes value for money against teacher-led reading support.

Attrition was concentrated at the start. Around a third of selected schools never reached the first baseline assessment, and most pupils missing from the final analysis are accounted for by schools that left rather than by individual pupils dropping out. Participation was voluntary, so the schools were self-selecting, though the Department's selection among applicants was randomized and stratified on free school meal eligibility and special educational needs.

## What the report recommends

The report declines to treat AI-supported reading technology as a replacement for teacher-led instruction, and its framing is adoption rather than procurement: define the tool's role inside existing literacy practice, budget for the conditions that make regular sessions possible, and allow a longer mobilization period between selection and launch. It also asks that evaluation be designed alongside implementation, with independent external literacy measures, fidelity measures covering planned and actual use, and comparison against alternative reading approaches. On localization, it lists speech recognition, content, year-group alignment and reporting as the levels at which a US product needs reworking before it fits a UK classroom, with Irish-medium provision requiring separate consideration.

## What this means for practice

- **Instructors.** Plan the session conditions before the license: a quiet space, a charged headset and a protected slot three times a week are what separate 30 minutes from 7, and no amount of platform training substitutes for them.
- **Administrators.** Treat a 30-minute-per-week target as a staffing and timetabling commitment, and pilot in one year group before buying across a school; the report's own failure was that almost no one could sustain the dose the product assumed.
- **Policymakers.** Require an independent reading measure alongside any vendor-internal outcome before treating a platform's gains as attainment gains, and require a cost comparison against existing reading support.
- **Educational technology developers.** Report usage distributions, not just average effect sizes: a product whose intended dose reaches 7% of pupils has an implementation problem that no accuracy improvement fixes.

## Limitations

- Quasi-experimental by design: pupils were grouped by actual recorded use rather than randomly allocated, and the control group was not a completely unexposed comparison.
- All seven outcome measures came from inside the Amira platform, with no independent standardized reading assessment and US-derived norms.
- Only 352 pupils reached the intended dose, and only 12 of them were in Year 8, so the top tier of the curve rests on a small group.
- The analytical window is 11 weeks, too short to say whether differences would be sustained, and around a third of selected schools never reached baseline.
- No alternative-intervention arm and no cost analysis, so the study cannot compare Amira with teacher-led or classroom-assistant-led reading support.

## Citation

Afonso, O., & Alexander, P. (2026). [Reading with AI: Final Project Report](https://www.education-ni.gov.uk/publications/reading-ai-final-project-report). Oxford Brookes University for the Department of Education, Northern Ireland.
