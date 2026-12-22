---
title: "Application of artificial intelligence to measure attention levels in university students"
created: "2026-12-21T19:09:55-05:00"
updated: "2026-12-21T19:09:55-05:00"
published: "2026-02-02"
type: article
authors: ["Wilmer Alexander Edquén Barboza", "Roberto Carlos Flores Ramirez", "Jhon Marcos Luna Villanueva", "Yngue Elizabeth Ramirez Pezo", "Danny Lévano", "Nancy Esther Casildo-Bedón"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1753873"
source_url: "https://doi.org/10.3389/feduc.2026.1753873"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, researchers, learning analytics designers]
pedagogy: [student-engagement, self-regulated-learning]
technology: [sensor-and-gaze-analytics]
assessment: [self-report-measures]
ethics: [privacy]
sources: ["raw/papers/edquen-barboza-application-artificial-intelligence-measure-attention-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [formative-assessment, human-in-the-loop-ai, learning-analytics, privacy, quantitative-research, self-regulated-learning, self-report-measures, sensor-and-gaze-analytics, student-engagement, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Edquén Barboza et al. (2026) evaluated AIDA-IA, a computer-vision system that tracks sitting posture, head orientation and gaze and sends instructors real-time feedback on class-wide [[student-engagement|engagement]], in a [[quantitative-research|quantitative]] quasi-experiment with first-cycle [[higher-ed|university]] students in Peru. Two intact sections of a Communication Skills course were compared over an 8-week unit: an experimental group whose teachers received visual alerts when group attention fell below a threshold, and a control group taught conventionally. Attention was measured with a newly written [[self-report-measures|self-report questionnaire]], the AIDA, whose self-assessment dimension taps [[self-regulated-learning|self-regulated learning]], alongside group-level [[sensor-and-gaze-analytics|gaze and posture analytics]] built on pose-estimation models. Results were localized. Only the Environmental Engineering section showed pre-post gains in self-reported attention, and only one dimension differed between experimental and control groups there. Pooled analyses of matched cases found no significant change, and the other two programs showed none. The authors present the system as an aid to teaching judgment rather than a replacement for it, and note that [[privacy|privacy]]-by-design rules out linking AI metrics to individual students.

## Key Findings

1. Pre-post gains in self-reported attention appeared in only one of the three engineering sections, Environmental Engineering.
2. There, significant shifts fell on the attentional self-assessment and teacher-change dimensions as tabulated.
3. Between-group comparison favored the experimental section on a single dimension in that program.
4. Civil and Systems Engineering showed no pre-post or between-group change.
5. Pooled analyses of matched samples found no significant differences.
6. Group-level AI readings moved with student reports, steady where perceptions improved and declining where they did not.

## A monitor built to inform the teacher

The intervention paired a vision system with a questionnaire. The system read sitting posture from a YOLOv8 model, head movement from OpenPose keypoints, and gaze direction from OpenFace facial orientation. Each indicator became a binary state against calibrated thresholds, such as a torso angle below 155°, and the sum produced a score of 0 to 3 mapped to low, medium and high attention. The additive rule protects note-taking: a student looking down to write loses the gaze point but keeps medium attention. Teachers saw a dashboard, a live overlay, and a visual alert with a recommendation when the class average fell below a threshold, for example 42%.

The AIDA instrument (Artificial Intelligence for Dynamic Attention) has 14 items on a five-point Likert scale across perceived dynamism (5 items), attentional self-assessment (5 items) and perception of teacher change (4 items). Its global alpha was 0.970, with dimension values from 0.900 to 0.932, in the instrument's first use.

## Effects that stayed inside one section

The study enrolled 160 students in a Communication Skills course at a private university in Juliaca; intact sections were assigned to condition and the intervention lasted 8 weeks. Analyses were nonparametric: Wilcoxon signed-rank tests within groups and Mann-Whitney U tests between them. Attendance and withdrawal left matched samples of 61 and 122. In the Environmental Engineering section, the pre-post comparison reached p = 0.024 on attentional self-assessment and p = 0.050 on perception of teacher change, with rank-biserial effect sizes of −0.581 and −0.516; the total score was not significant (p = 0.063). The between-group test for that section was significant on one dimension only (p = 0.044). Civil and Systems Engineering were flat, and the pooled tests found nothing, with a general Mann-Whitney p of 0.531.

## Attention as a property of the teaching

The authors read the pattern as the system acting as a pedagogical mediator whose effectiveness depends on the subsequent human intervention. That framing makes the dashboard a [[human-in-the-loop-ai|human-in-the-loop]] device, closer to [[formative-assessment|formative assessment]] than to automated grading: the alert is only an input to an instructor's decision. Program differences point the same way: the Environmental Engineering result is attributed to the instructor's responsiveness to alerts, the Civil Engineering decline in objective attention from 59% to 45% to something outside the technology, and the Systems Engineering stability to an afternoon time block (14:05 to 16:50) where fatigue may blunt perceived dynamism despite a 55.0% measured mean. As a [[learning-analytics|learning analytics]] artifact, it depends on [[teacher-role|teaching judgment]].

## What the study adds, and where its evidence is thin

The study ran a real-time, non-invasive classroom system for a full academic unit. It paired objective group metrics with a psychopedagogically framed questionnaire: the Environmental group's sustained 53.6% attention mean lines up with its self-report gains, while Civil's fall and Systems' 55.0% do not.

The abstract and conclusion outrun the tables. The abstract claims significant gains in dynamism and attentional self-regulation relative to the control group, but the between-group analysis was significant on one dimension in one program and the pooled test was null. Dimension labels drift as well: the tables index perceived dynamism as DIM 1, attentional self-assessment as DIM 2 and perception of teacher change as DIM 3, while the discussion reassigns the numbers.

## What this means for practice

- **Instructors.** Treat an alert as a cue to change activity or pacing, not a verdict on students; the effect here ran through what the teacher did next.
- **Educational technology developers.** Center the interface on group-level signals and short, actionable recommendations, and design for ordinary cameras.
- **Learning analytics designers.** Expect behavioral proxies to misread off-screen work; additive scoring with posture and head thresholds keeps note-taking from counting as disengagement.
- **Researchers.** Report pooled and per-section results together, and settle the dimension mapping before labeling tables.
- **Institutions.** Require anonymized group processing and ethics approval before ceiling cameras enter classrooms.

## Limitations

- Assignment followed existing sections, so selection and instructor differences are confounded with the intervention.
- Attrition was severe: analyzed samples were 61 and 122 rather than the 160 enrolled.
- Attention rested on self-report and behavioral proxies, with no direct measure of cognitive engagement.
- Privacy-by-design blocked student-level correlation; the link rests on group means from a few sessions.
- One academic unit with no follow-up leaves durability unknown, and dimension labels disagree between tables and discussion.

## Citation

Edquén Barboza, W. A., Carlos Flores Ramirez, R., Luna Villanueva, J. M., Ramirez Pezo, Y. E., Lévano, D., & Casildo-Bedón, N. E. (2026). [Application of artificial intelligence to measure attention levels in university students](https://doi.org/10.3389/feduc.2026.1753873). Frontiers in Education, 11, 1753873.
