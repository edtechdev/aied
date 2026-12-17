---
title: "The effect of AI-enhanced personalized feedback on university students’ academic motivation: a quasi-experimental study"
created: "2026-12-17T09:14:00-05:00"
updated: "2026-12-17T09:14:00-05:00"
type: article
authors: ["Yanlei Wang", "Xiaoxia Wei", "Jia Song", "Zhongxiao Liu"]
venue: "Frontiers in Psychology, 17, 1909974"
published: "2026-12-16"
doi: "10.3389/fpsyg.2026.1909974"
source_url: "https://doi.org/10.3389/fpsyg.2026.1909974"
sources: ['raw/papers/wang-ai-personalized-feedback-motivation-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
discipline: [english education]
level: [higher ed]
audience: [instructors, administrators, researchers]
pedagogy: [motivation, self-determination-theory]
technology: [generative-ai, llm, personalized-learning]
assessment: [feedback, ai-feedback-quality]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang et al. (2026) compared [[feedback|feedback]] from an AI writing system with conventional instructor feedback in two sections of a compulsory Academic English Writing course over 16 weeks. The 87 second-year English majors in the AI-feedback section gained more intrinsic [[motivation]] and showed a larger decline in amotivation than the comparison section, with no difference in extrinsic motivation, after adjusting for baseline differences. Their argumentative essays also improved more on a 100-point rubric. The comparison bundles several changes: the AI group received faster feedback and completed more revision cycles, and each section had its own instructor, so the study estimates the effect of two feedback packages rather than of AI personalization alone. Writing performance and motivation both moved in the AI section, but the design cannot isolate which part of the package did the work.

## Key Findings
1. **Intrinsic motivation rose more with AI feedback.** Students in the AI-feedback section gained more intrinsic motivation over the semester than those receiving instructor feedback, after adjusting for baseline scores.
2. **Amotivation fell more in the AI section.** The AI group reported a larger reduction in amotivation, while extrinsic motivation did not differ between the two sections.
3. **Essay scores improved more under AI feedback.** The AI section gained more on the course's argumentative essay rubric than the comparison section, though the package also changed feedback timing and revision cycles.
4. **The feedback packages differed on several fronts.** AI feedback arrived immediately and students submitted more revisions, so personalization was confounded with turnaround time and opportunity to revise.
5. **The compensatory pattern was tentative.** A raw correlation suggesting low-motivation students gained most disappeared after correction for regression to the mean.
6. **Login frequency tracked motivation gains.** Within the AI section, students who logged in more often gained more motivation, but the correlational design cannot establish which came first.

## Two sections, one semester, two feedback packages

The study ran in two parallel sections of [[writing-education|Academic English Writing]] at a provincial Chinese university in 2024–2025. Allocated by section rather than by student, 43 students used WriteMind, a GPT-4 feedback system accessed through its API, while 44 received conventional written comments from their instructors, with a mean turnaround of 10.5 days. Both sections followed the same syllabus and wrote six 800–1,000-word argumentative essays with identical topics and deadlines. AI-section students averaged 13.7 revision submissions across the semester, about 2.3 per assignment, while instructor records showed about 1.8 revisions per assignment in the comparison section. The authors note that feedback timing and revision opportunities therefore moved with the feedback source, and that class, instructor, and cohort effects cannot be fully separated.

## Motivation and writing at the end of the course

[[motivation]] was measured with a 28-item Academic Motivation Scale, scored on a seven-point Likert scale (1–7). Under the baseline-adjusted analyses, the AI section showed higher intrinsic motivation (adjusted B = 5.44, p = 0.010), lower amotivation (B = −2.39, p < 0.001), and higher total motivation (B = 9.07, p < 0.001), with extrinsic motivation unchanged. Raw post-test differences for intrinsic motivation did not reach significance (p = 0.077), so the evidence comes mainly from change-score and adjusted analyses. Writing scores at post-test were 84.06 in the AI section versus 77.19 in the comparison section, with a baseline-adjusted difference of 7.84 points. Within the AI section, login frequency correlated with motivation gain (r = 0.55), while time on the platform, revision submissions, adoption rate, and satisfaction ratings did not.

## Compensatory claims and what the data support

The authors tested whether AI feedback helped struggling students most, a pattern they link to the expertise reversal effect. Raw correlations showed baseline intrinsic motivation correlating negatively with gain in the experimental section (r = −0.60) but not the control section (r = −0.24). After Oldham's correction for regression to the mean, however, that association fell to r = 0.04, an expected statistical artifact that undercuts the tentative claim. The group × baseline interaction on intrinsic motivation was not significant (p = 0.077), although the total-motivation interaction and a tertile analysis still pointed toward a compensatory trend. The authors frame the mechanism through [[self-determination-theory|self-determination theory]] imaginatively but honestly: need satisfaction was not measured, so the pathway from feedback to autonomy and competence remains untested. The study's main contribution is therefore a measured, modest motivation signal alongside a clear caution about overreading baseline-gain correlations.

## What this means for practice

- **Instructors.** Use AI feedback for prompt, revision-oriented comments on early drafts and keep instructor feedback for holistic judgment, complex argumentation, and the relational side of writing instruction.
- **Administrators.** Treat AI feedback as a complement rather than a replacement; check how feedback turnaround and revision opportunities change when a system is adopted, and plan for spot-checking its accuracy.
- **Instructional designers.** Build revision cycles around AI feedback deliberately, since students submitted more drafts in the AI section, and avoid equating frequent logins with learning when interpreting usage data.

## Limitations

- The study used two intact course sections (87 students) at one university; allocation was not randomized and baseline intrinsic motivation was imbalanced, requiring statistical adjustment.
- Each section had its own instructor, and class, instructor, and cohort effects could not be modeled or separated from the feedback condition.
- The AI package also delivered feedback immediately and involved more revisions, so the comparison estimates two feedback packages rather than AI personalization alone.
- Motivation was self-reported with a scale validated mainly on secondary-school students, and follow-up ended with the course; no a priori power analysis was reported.

## Citation

Wang, Y., Wei, X., Song, J., & Liu, Z. (2026). [*The effect of AI-enhanced personalized feedback on university students’ academic motivation: a quasi-experimental study*](https://doi.org/10.3389/fpsyg.2026.1909974). *Frontiers in Psychology, 17*, 1909974.
