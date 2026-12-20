---
title: "Assessment of anxiety detection in students using machine learning and wearable sensors during virtual and in-person laboratory sessions"
created: "2026-12-20T16:59:25-05:00"
updated: "2026-12-20T16:59:25-05:00"
published: "2026-08-26"
type: article
authors: ["Adara Pulido-Sánchez", "Carlos Sotelo", "Jessica Alejandra Ruiz-Ramírez", "Sergio Noé Torres-Rodríguez", "David Sotelo"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1892138"
source_url: "https://doi.org/10.3389/feduc.2026.1892138"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [engineering education]
level: [graduate, higher ed]
audience: [researchers, instructors, learning analytics designers]
pedagogy: [anxiety-and-stress]
technology: [machine-learning, sensor-and-gaze-analytics, learning-analytics]
assessment: [self-report-measures]
ethics: [privacy]
sources: ["raw/papers/pulido-sanchez-assessment-anxiety-detection-students-machine-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [anxiety-and-stress, assessment-validity, engineering-education, explainable-ai, learning-analytics, machine-learning, multimodal, privacy, self-report-measures, sensor-and-gaze-analytics]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Pulido-Sánchez et al. (2026) report a pilot feasibility study of [[anxiety-and-stress|anxiety]] screening during authentic graduate [[engineering-education|engineering]] laboratory sessions. Eleven master's students completed virtual and in-person control engineering activities while wearing an EEG headband and a wrist-worn sensor, and their signals were classified against labels from a context-adapted [[self-report-measures|self-report measure]]. Six supervised [[machine-learning|machine learning]] classifiers were evaluated with subject-independent cross-validation. Physiological signals differed between anxiety-labeled and comparison participants, and every classifier identified the labeled cases, with logistic regression posting the highest metrics. Feature importance pointed to frontal and temporal EEG activity, with peripheral temperature and [[sensor-and-gaze-analytics|wearable sensor]] features also contributing. The paper's main claim is methodological: a shared evaluation protocol and a publicly available multimodal dataset for comparing classifiers on authentic laboratory data. The authors frame the result as feasibility evidence for [[learning-analytics|wearable learning analytics]] under [[privacy|student data privacy]] constraints, while warning that one institution with adapted labels cannot support clinical validation.

## Key Findings
1. **Physiological signals separated the label groups**, with electrodermal activity and skin temperature showing larger differences than heart rate or inter-beat interval.
2. **Every classifier caught all of the anxiety-labeled cases**, so the models differed mainly in how many non-anxiety observations they flagged, and logistic regression produced the fewest false alarms.
3. **Logistic regression topped the comparison**, posting perfect discrimination on the reported area under the curve alongside the highest accuracy and balanced precision and recall.
4. **Ensemble models leaned on EEG**, with frontal and temporal gamma power and relative beta power dominating permutation importance for the non-linear classifiers.
5. **The laboratory setting shifted the signals themselves**, with most peripheral measures higher in person than in the virtual condition while heart rate moved slightly in the opposite direction, which is why both settings were retained in the modeling.

## How the pilot was run

Eleven master's students (one female, ten males) at Tecnologico de Monterrey worked on a Qube-Servo 3 inverted pendulum in a virtual stage and an in-person control design stage. They wore a Muse 2 headband (EEG at 256 Hz, four channels) and an Empatica Embrace Plus wristband recording electrodermal activity, blood volume pulse, heart rate, inter-beat interval, heart rate variability, and skin temperature.

Labels came from a context-adapted Generalized Anxiety Disorder 7-item questionnaire, with items and four-point scale kept but the reference period shortened from two weeks to the activity itself. Scores of 5 or above formed the Anxiety group (five students) and lower scores the No Anxiety group (six students), treated as exploratory labels. Labels were fixed at the participant level, so the participant, not the session, was the independent unit. Six classifiers were evaluated with Leave-One-Subject-Out cross-validation across 11 folds, fitting preprocessing, selection of the 60 most informative predictors, and thresholds only on training participants.

## What the classifiers found

In pooled out-of-fold predictions, logistic regression reached an accuracy of 0.909, an F1-score of 0.909, and a ROC AUC of 1.000. The other five models all recorded an accuracy of 0.818 and an F1-score of 0.833, with XGBoost best among them at 0.933 and k-nearest neighbors lowest at 0.733. Every model gave recall of 1.000, so false positives drove the differences: logistic regression misclassified one non-anxiety observation and the others two each, the source of its higher precision. The authors caution that perfect separation can reflect overfitting in so small a sample.

Permutation importance for the ensemble models was dominated by frontal and temporal EEG variables, especially maximum gamma band power and median relative beta power. The linear model gave its largest positive coefficient to maximum peripheral temperature and its largest negative coefficients to minimum inter-beat interval and minimum root mean square of successive differences. The temperature sign runs opposite to canonical sympathetic vasoconstriction; the authors suggest delayed vasodilation or a linear boundary's limits.

## What the study adds

The distinctive contribution is a [[multimodal|multimodal]] dataset from real graduate engineering laboratories, released with a common protocol across six classifiers. The two settings produced different signals: mean electrodermal activity was 0.59 in the virtual session and 2.07 in person, and skin temperature rose from 30.95 to 31.86, with moderate-to-high effects for electrodermal activity and moderate for temperature.

The framing matters for [[assessment-validity|assessment validity]]: the reference standard is a self-report screening score, so the study shows that signals track that score, not that they detect anxiety the questionnaire misses. [[explainable-ai]] features remain an aspiration rather than a deployed system.

## What this means for practice

- **Researchers.** Split by participant, fit preprocessing inside each fold, and treat perfect separation as a hypothesis to replicate.
- **Learning analytics designers.** Expect EEG features to carry much of the weight and signals to shift between virtual and in-person settings, and route any flag to a human first.
- **Instructors.** A physiological flag indicates a demanding session and should prompt a conversation, not a diagnosis; explain the purpose and limits up front.
- **Assessment professionals.** Context-adapted GAD-7 scores with a cutoff of 5 are screening reference points; clinical validation with qualified staff is needed before support decisions.
- **Institutions.** Ethics approval, informed consent, and governance of wearable student data belong in the design stage, as the study's own review and data access model show.

## Limitations

- The sample of 11 master's students (one female, ten males) at one institution and one course limits generalizability, and a ROC AUC of 1.000 from a linear model is as much a warning as a result.
- Labels came from one context-adapted GAD-7 administration with a cutoff of 5, placing five students in the Anxiety group; the authors call them exploratory rather than clinical.
- Participant-level labels cannot capture momentary anxiety, and features such as beta power may partly reflect cognitive workload or effort.
- Only two short sessions were observed, with no longitudinal follow-up or external validation on another cohort or device.
- The commercial wearables offer limited channels, and the paper reports no power analysis or confidence intervals for the classifier metrics.

## Citation

Pulido-Sánchez, A., Sotelo, C., Alejandra Ruiz-Ramírez, J., Noé Torres-Rodríguez, S., & Sotelo, D. (2026). [Assessment of anxiety detection in students using machine learning and wearable sensors during virtual and in-person laboratory sessions](https://doi.org/10.3389/feduc.2026.1892138). Frontiers in Education, 11, 1892138.
