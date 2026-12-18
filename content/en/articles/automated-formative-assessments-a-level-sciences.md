---
title: The Effect of High-Frequency, Automatically-marked Formative Assessments on Student Outcomes in A-Level Sciences
created: "2026-07-28T04:33:04-04:00"
updated: "2026-12-18T15:17:04-05:00"
type: article
technology: [llm, ocr-handwriting-recognition]
assessment: [assessment, automated-assessment, formative-assessment]
methods: [mixed-methods-research]
research_method: [quasi-experiment]
discipline: [stem education]
level: [k 12]
sources: ['raw/papers/2607.23566.md']
confidence: high
audience: [instructors, assessment designers]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
---

> **Synthesis:** Yordanov et al. (2026) report that this quasi-experimental [[mixed-methods-research|mixed-methods]] longitudinal study (N=142) deploys a fully automated marking pipeline for [[ocr-handwriting-recognition|handwritten]] mock examinations in A-Level sciences, removing the human-marking bottleneck that normally caps the frequency of formative mocks. High-frequency, automatically-marked [[formative-assessment|formative assessment]] cycles were associated with improved student outcomes, providing field evidence for the [[pedagogy|pedagogical]] payoff of [[automated-assessment|Automated Grading]] at upper-secondary level. The handwritten-work pipeline links to [[llm-handwritten-math-grading|Levine et al. (2026)]] and [[cong-confidence-asag-2026|Cong et al., 2026]], while the [[human-in-the-loop-ai|human-in-the-loop]] trade-offs echo [[hybrid-e-assessment-semi-automated-grading|Grabowski et al. (2026)]].

## What this means for practice

- **Instructors.** Replace two termly human-graded mocks with weekly or bi-weekly automatically marked practice: the intervention cohort completed 4.1 times the practice volume and scored an adjusted 81.2% on the final mock against 64.4% for the control group.
- **Instructors.** Act on the granular annotations within the two-hour return window, since the study attributes "error-type decay" — students correcting procedural [[misconceptions|misconceptions]] weeks before their peers — to step-by-step marking at the precise point of failure.
- **Assessment designers.** Keep the assessments handwritten and blind-graded even though feedback is automated, as high-stakes conditions and external marking were what preserved [[assessment-validity|assessment validity]] in this design.
- **Assessment designers.** Prioritize error-carried-forward logic and marginalia that locate the specific failing step over blanket comments, because intervention students favored granular annotations to general remarks like "check your working."
- **Administrators.** Log turnaround time, submission frequency, and practice volume as first-class outputs; the reported gains are inseparable from evidence that higher-frequency assessment is actually reaching students.

## Limitations

- Intact classes were assigned to conditions rather than individual students (control N = 70, intervention N = 72, aged 16–18) at one international [[secondary-education|secondary school]] in Europe, so the quasi-experimental design cannot rule out cohort or timetable effects.
- The design cannot separate the quality of [[ai-feedback-quality|automated feedback]] from the 4.1-fold increase in practice volume; the authors state it remains unknown whether high-frequency human feedback would produce identical results.
- Exam confidence, task-specific [[self-efficacy|self-efficacy]], and trust in automated feedback were measured by 5-point Likert [[self-report-measures|self-report]] surveys rather than behavioral measures.
- The automated marking pipeline is a proprietary system supplied free of charge by its developer (Cortex Global) for the study period, so the marking method is not reproducible from the reported details alone.

## Citation

Matey Yordanov, Mikhail Bychkov, Andrei Kuchma (2026). [The Effect of High-Frequency, Automatically-marked Formative Assessments on Student Outcomes in A-Level Sciences](https://arxiv.org/abs/2607.23566).
