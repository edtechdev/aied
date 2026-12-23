---
title: "Listening at Scale: A Pre-Registered Quasi-Experimental Evaluation of an Automatic Speech Recognition Reading Tool in Kindergarten Through Grade 2"
created: "2026-12-23T09:00:02-05:00"
updated: "2026-12-23T09:00:02-05:00"
published: "2026"
type: article
authors: ["Yun-En Liu", "Melina Uncapher"]
venue: "EdWorkingPaper No. 26-1655"
doi: "10.26300/n43k-cr86"
source_url: "https://doi.org/10.26300/n43k-cr86"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [reading education]
level: [primary education]
audience: [administrators, assessment designers, instructors, policymakers, researchers]
foundations: [learning-design]
pedagogy: [scaffolding]
technology: [speech-and-voice-technologies, educational-nlp, adaptive-learning]
assessment: [assessment-validity, learning-gains, summative-assessment]
ethics: [equity-in-ai-education]
sources: ["raw/papers/liu-asr-reading-tool-listening-at-scale-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-23"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Liu and Uncapher (2026) evaluated LitLab, a supplemental [[reading-education|reading]] tool that uses [[speech-and-voice-technologies|automatic speech recognition]] to transcribe children's oral reading and report accuracy and rate to teachers. In a pre-registered quasi-experiment in a high-poverty Arkansas district, students in the classrooms of volunteer teachers were matched by propensity score, within grade and school, to students in other classrooms. On the spring state literacy test, matched students scored 0.38 standard deviations higher than comparison peers after just under 14 weeks at roughly half the planned dose. The estimate survived an unmeasured confounder that raised the odds of treatment by half. The tool's transcription agreed closely with human raters, while a reading rate derived from its practice data correlated only moderately with the state test. Because teachers chose the tool, the authors caution the estimate may overstate its effect and call for a randomized trial.

## Key Findings
1. **Matched students scored higher on the spring state literacy test.** The adjusted difference was 0.38 standard deviations, and the result held under the pre-registered alternative model and against a moderate unmeasured confounder.
2. **The effect appeared at roughly half the planned dose.** Classrooms ran for just under 14 weeks, disrupted by weather closures.
3. **The speech recognition agreed closely with human raters.** Platform accuracy scores reached an intraclass correlation of 0.953 against the mean of two raters, close to the agreement between the raters themselves.
4. **Practice metrics tracked the state test only moderately.** An accuracy-weighted reading rate from platform data correlated at .52 with the state test, below the pre-registered target and expected for brief, untimed readings.
5. **Teachers rated the tool highly, but they were a self-selected group.** Favorability stayed above commercial benchmarks across the survey waves, though respondents were volunteers surveyed by the developer.

## A phonics-linked listening tool tested at district scale
LitLab, developed by Koalluh, Inc., gives K-2 students short decodable texts to read aloud. The platform transcribes each recording, scores every word against the target text, and reports accuracy and words per minute to teachers, who can override the scoring for individual words. In this district the texts followed Wilson Fundations, the phonics program used in every K-2 classroom, so the comparison was Fundations plus LitLab practice against Fundations alone. Teachers volunteered after an open invitation, and their students were matched by propensity score, within grade and school, to students in other classrooms. The study followed 410 students in 41 classrooms on the spring ATLAS literacy test, a state assessment neither the developer nor the evaluators designed. Independent outcome measures are rare in evaluations of [[speech-and-voice-technologies|speech and voice technologies]] for early [[reading-education|reading]].

## What the state test showed
On the spring ATLAS, matched LitLab students scored 6.38 scale points higher than comparison students, an effect larger than the study's minimum detectable effect and far above the K-12 average. The estimate held under the pre-registered analysis of covariance and against an unmeasured confounder that raised a student's odds of treatment by half, though one that doubled them could overturn it. All nine grade-specific component estimates were positive, but none survived correction for multiple tests. Students logged a median of 256 minutes, about 18 to 20 minutes a week and roughly half the planned schedule. The dose-response curve rose with recording time and then leveled off, reported descriptively. Gains of this size on an independent state test are unusual for [[learning-gains|learning gains]] in early literacy.

## Whether the tool's own numbers track reading
The platform's speech recognition was accurate: human raters who rescored sampled recordings agreed almost as closely with it as with each other. The reading rate the evaluators derived from practice data is a different matter. Recordings are untimed single pages, and texts are matched to each student's phonics skill, so the rate reflects the text as much as the reader. It correlated at .52 with the state test, below the pre-registered target, and the relationship was asymmetric: low practice scores spanned nearly the full range of state test scores. The authors are explicit that these metrics support practice and progress monitoring and do not replace a standardized oral reading fluency assessment. That distinction matters for [[assessment-validity|assessment validity]] in any district tempted to replace a benchmark with a dashboard number.

## Why the estimate describes teachers who chose the tool
The main threat is that teachers chose the tool. No teacher data were available for comparison classrooms, so volunteers may already have listened to children read more or run center routines that make independent practice productive. Parental opt-in adds a student-level layer: treatment students are those whose families returned a consent form. The authors read the evidence as supporting the direction of the effect while possibly overstating its size. Matching also dropped a quarter of LitLab students, mostly Grade 2 and mostly White, so the estimate describes the matched remainder. The district paid nothing for licenses, but teacher time was not measured and is the real cost. Subgroup tests were too underpowered to say whether effects differ across student groups, a question of [[equity-in-ai-education|equity in AI education]] the authors flag for further study.

## What this means for practice
- **Instructors.** Use the accuracy and rate readouts to guide practice and spot students who need a teacher's ear, not as a fluency grade.
- **Administrators.** Count teacher time, from onboarding through dashboard review, as the main cost of adoption.
- **Assessment designers.** Keep a standardized oral reading fluency measure alongside platform metrics; the two are different instruments.
- **Policymakers.** Treat this as moderate evidence from one district and volunteer teachers, and ask for randomized replication before scaling.

## Limitations
- Teachers volunteered and families opted in, and no teacher data existed for comparison classrooms.
- The baseline screener arrived only as a two-level status, so matching could not equalize starting reading levels within a rating.
- Subgroup and dose-response analyses were underpowered, with minimum detectable effects up to 0.83 in the thinnest cells.
- One district, one product, with a mid-sized, high-poverty, majority-Black student body.

## Citation

Liu, Y.-E., & Uncapher, M. (2026). [Listening at Scale: A Pre-Registered Quasi-Experimental Evaluation of an Automatic Speech Recognition Reading Tool in Kindergarten Through Grade 2](https://doi.org/10.26300/n43k-cr86) (EdWorkingPaper No. 26-1655). Annenberg Institute at Brown University.
