---
title: "Development and validation of SARA: an AI-assisted reading assessment tool for primary school children in low-resource Spanish-speaking contexts"
created: "2026-12-20T17:31:33-05:00"
updated: "2026-12-20T17:31:33-05:00"
published: "2026-07-23"
type: article
authors: ["Daniel Cubilla-Bonnetier", "Enzo Casamassima", "Hugo Marte-Santana", "Laura V. Sánchez-Vincitore"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1882718"
source_url: "https://doi.org/10.3389/feduc.2026.1882718"
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development]
methods: [quantitative-research]
discipline: [reading education]
level: [primary education]
audience: [assessment professionals, instructors, researchers]
technology: [speech-and-voice-technologies]
assessment: [assessment-validity, automated-assessment]
ethics: [equity-in-ai-education]
sources: ["raw/papers/cubilla-bonnetier-development-validation-sara-assisted-reading-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, educational-measurement, equity-in-ai-education, machine-learning, primary-education, quantitative-research, reading-education, speech-and-voice-technologies]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Cubilla-Bonnetier and colleagues (2026) report the development and validation of SARA (Self-Applied Reading Assessment), a tablet-based tool that administers a Spanish reading battery to primary school children in the Dominican Republic and scores oral responses automatically. The work combines a [[quantitative-research|large-scale quantitative validation study]] with engineering: two independent human rater teams scored the same recordings, and their labels trained [[speech-and-voice-technologies|speech and voice recognition]] models later benchmarked against human judgment. Evidence for [[assessment-validity|validity]] is both convergent and developmental: decoding dominates reading comprehension in the early grades and oral comprehension dominates in the late grades, as reading theory predicts, and [[automated-assessment|automated scoring]] reaches 91.97% accuracy against consensus human labels. Norms are reported separately for public and private schools, an explicit [[equity-in-ai-education|equity]] decision given the documented performance gap between the two systems. The qualification matters: the sample comes from one metropolitan area, the oral comprehension subtest is weak in upper grades, and the authors position SARA as a screening and monitoring tool pending validation in other regions.

## Key Findings
1. Automated scoring of children's oral reading responses reached accuracy above the agreement observed between the two independent human rater teams.
2. Internal consistency was good to excellent across the decoding subtests and adequate for reading comprehension, while the oral comprehension subtest was weaker in upper grades.
3. Structural equation models replicated the predicted developmental shift from decoding toward oral comprehension as the stronger predictor of reading comprehension.
4. Private school students outscored public school students on every subtest in every grade, which motivated separate norms for the two school systems.
5. Administration was fully autonomous, ran offline on tablets, and took place in ordinary classrooms without a trained examiner.
6. The scoring models were more accurate on correct responses than on incorrect ones, reflecting the natural imbalance of reading assessment data.

## Building a Spanish reading battery for low-resource classrooms

SARA's assessment core, ECLEC (Evaluación Centroamericana de la Lectura), was built for the Dominican context and grounded in the Simple View of Reading and the Dual-Route Model. Six subtest types cover letter identification, syllable, word and pseudoword reading, oral comprehension, and [[reading-education|reading comprehension]]. Decoding words were drawn from Dominican primary textbooks for grades 2 to 6 and paired with twenty pseudowords made by recombining syllables, so lexical and sublexical routes could be contrasted. A pilot with 80 participants and a convergent validity study against the PROLEC-R standard preceded scale-up: coefficients for the decoding subtests and reading comprehension ranged from r = .79 to .93, while oral comprehension reached r = .38. A second pilot with 73 participants confirmed that children in [[primary-education|primary education]] could use the tablet app without an examiner. In the main study, 1,860 students from 34 schools (18 public, 16 private) completed the battery in groups, with sessions averaging 30.8 min (SD = 6.73).

## Scoring oral reading with trained classifiers

Every decoding item produced one audio file, 148,880 in total, each rated by two human teams. The AI development dataset held 1,263 participants and 101,037 recordings, split at participant level into training, validation and held-out test sets so that no child crossed partitions. Two strategies were compared: a per-subtest convolutional network fed a log-Mel spectrogram and an embedded stimulus, and a fine-tuned Spanish Wav2Vec2 representation passed to XGBoost. Because correct responses dominated (approximately 86% versus 14% incorrect), training used synthetic incorrect examples pairing a real recording with a wrong target. The held-out model, a [[machine-learning|machine learning]] system trained on human labels, reached an overall MCC of .689 and accuracy of 91.97%; MCC was highest for pseudowords (.773), then words (.715), letters (.639) and syllables (.571). Accuracy for correct responses ranged from 90.0% to 96.2%, but for incorrect responses from 73.91% for words to 80.14% for pseudowords. Human teams agreed on 86.11% of judgments with a Cohen's Kappa of .550, falling to 73.07% for pseudowords (κ = .344).

## Norms, clustering, and the developmental signature

Grade-specific structural equation models fit a three-factor structure acceptably, and the standardized paths traced the expected trajectory: decoding predicted reading comprehension at β = .70 in 2nd grade and β = .16 in 6th grade, while oral comprehension rose from β = .23 to β = .60. Norms report means, standard deviations, percentiles and standard errors of measurement by grade and school system, a defensible [[educational-measurement|measurement]] choice because a single national reference would misclassify public school students. The gap persisted after accounting for school clustering (ICC = .07 to .22), with reading comprehension differences of b = 12.75 under cluster-robust standard errors and b = 11.91 in a mixed model, so the authors frame it as a difference between educational settings. SEM values ran from 10.90 to 14.13 score points for oral comprehension and from 2.75 to 6.71 for decoding.

## What this means for practice

- **Instructors.** Group administration of a full battery in one class session makes routine screening realistic, though oral comprehension results should not drive individual referrals.
- **Assessment professionals.** Use the grade- and school-system-specific percentiles, and treat the wide oral comprehension intervals as a signal to read that subtest cautiously.
- **Administrators.** Because school-level clustering is non-negligible, compare school systems as settings and budget for retesting when classroom audio is poor.
- **Researchers.** Independent replication is currently blocked because the application and models are not a public repository.

## Limitations

- The normative sample came entirely from the Santo Domingo metropolitan area, leaving rural regions and other countries untested.
- Oral comprehension reliability was insufficient in upper grades, likely reflecting a ceiling effect and few items, which rules out high-stakes individual decisions on that subtest.
- Inter-rater agreement was based only on audio, without visual articulatory information, which probably depressed agreement for pseudowords.
- Data collection took place in noisy classrooms under group administration, adding measurement error that lab conditions would not have produced.
- The application and models are not publicly available, limiting replication and external validation of the automated scoring.

## Citation

Cubilla-Bonnetier, D., Casamassima, E., Marte-Santana, H., & Sánchez-Vincitore, L. V. (2026). [Development and validation of SARA: an AI-assisted reading assessment tool for primary school children in low-resource Spanish-speaking contexts](https://doi.org/10.3389/feduc.2026.1882718). Frontiers in Education, 11, 1882718.
