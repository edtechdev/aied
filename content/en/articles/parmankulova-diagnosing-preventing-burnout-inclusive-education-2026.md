---
title: "A model for diagnosing and preventing burnout in inclusive education teachers with elements of artificial intelligence"
created: "2026-12-20T17:39:24-05:00"
updated: "2026-12-20T17:39:24-05:00"
published: "2026-07-14"
type: article
authors: ["Perizat Parmankulova"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1861982"
source_url: "https://doi.org/10.3389/feduc.2026.1861982"
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [teacher education]
level: [higher ed, secondary, special education]
audience: [instructors, institutions, administrators, researchers]
pedagogy: [well-being, self-regulated-learning]
technology: [conversational-ai]
assessment: [self-report-measures]
ethics: [privacy]
sources: ["raw/papers/parmankulova-diagnosing-preventing-burnout-inclusive-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [conversational-ai, higher-ed, inclusive-learning, learning-analytics, privacy, professional-training, secondary-education, self-regulated-learning, self-report-measures, special-education, teacher-education, well-being]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Parmankulova (2026) develops a structural and substantive model for diagnosing and preventing professional burnout among teachers in inclusive education in Kazakhstan, pairing a cross-sectional survey of 200 teachers with a [[conversational-ai|Telegram chatbot]] architecture and a preventive training course. The survey ran in Shymkent during 2024 and 2025 as part of a grant-funded project, used a short [[self-report-measures|self-report]] burnout scale, and found that 74.0% of teachers scored in the high range, while teachers with and without inclusive classroom experience did not differ significantly. The author reads that null result as evidence that burnout arises from systemic working conditions rather than from direct work with students with disabilities, and proposes screening, [[well-being|well-being]] monitoring, training in [[self-regulated-learning|self-regulated learning]], and [[privacy]] safeguards as preventive infrastructure. The qualification is that the chatbot remains an architecture and the course evidence rests on one repeat measurement, with the survey from one region, one time point, and self-reports.

## Key Findings
1. Burnout clustered at the high end, with roughly three quarters of teachers above the diagnostic threshold.
2. Teachers with inclusive education experience did not differ significantly from teachers without it.
3. Gender did not separate burnout scores, though the male subgroup was small.
4. Every symptom tracked the total score closely, with nervous tension and irritability strongest.
5. Prior burnout models are sorted into factor, process, conceptual, and applied families and built into a five-block model.
6. The model pairs a chatbot architecture and a training course with the diagnostic block, while the chatbot remains an untested design.

## Reading the diagnostic survey

The survey ran in 2024 and 2025 in [[higher-ed|higher education]] institutions, colleges, and general [[secondary-education|secondary]] schools in Shymkent: 200 teachers, 84% women (n = 168), with 48.5% (n = 97) experienced in teaching students with disabilities. Burnout was measured with O. Goncharova's "Express diagnostic of teacher burnout", a 10-item five-point scale on how teachers feel after work and how work affects home and health. The mean total was M = 28.13 (SD = 9.01); 74.0% (n = 148) scored high, 24.5% (n = 49) moderate, and 1.5% (n = 3) low. Reliability was α > 0.80, and item-total correlations ran from r = 0.711 to r = 0.841, with nervous tension and irritability strongest.

Teachers with and without [[inclusive-learning|inclusive education]] experience did not differ (U = 5 261.500, p = 0.516), and neither did women and men (U = 2 206.000, p = 0.108). The author reads this as burnout rooted in organizational conditions rather than the [[special-education|special education]] caseload. The comparison is plausible but thin: 97 versus 103 teachers on a self-report scale has limited power, and half the sample lacks the inclusive experience the inclusion criterion required.

## A five-block model with a chatbot at the diagnostic step

Prior models are sorted into factor, process, conceptual, and applied families, and the new model combines five blocks: target, theoretical and methodological, diagnostic, preventive, and outcome.

The chatbot architecture is the novel piece. A Telegram and web interface handles Kazakh and English dialogue; a data module screens every 1 to 2 months with 10 to 15 questions, anonymized and encrypted; an analytical core uses a pre-trained random forest to compute a risk index, assign one of three profiles, and generate a report; rules route high-risk users to a psychologist, situational stress to online courses, and the sustainable resource group to maintenance content. The paper calls this the first of its kind in Kazakhstan, but reports no weights, training data, or validation, and pilot testing is planned for the second half of the year. The classifier is a proposal, not a tested [[learning-analytics]] pipeline.

## Training, posttest, and the evidence gap

The preventive course runs 45 h over five modules, covering foundations, diagnosis, prevention methods, AI in teacher development, and an individual plan. A repeat measurement after the program is reported as differing at Mann-Whitney U = 3,402.500 with asymptotic significance 0.000. Yet the table gives no group means, baseline, or comparison condition, so the numbers show that two distributions differed, not that the course caused the shift. The discussion also calls inclusive education teachers moderately burned out while the results put three quarters in the high band.

A SWOT analysis adds familiar cautions: dependence on digital literacy, a single-region sample, time costs, disclosure resistance, privacy risk, funding uncertainty, and rapid obsolescence. Oakes et al.'s three-tiered prevention structure already made the case for universal, selective, and intensive support; this study adds AI-mediated screening plus a link to [[teacher-education]] and [[professional-training]] provision.

## What this means for practice

- **Instructors.** Use the screening rather than treating burnout as a private problem, and follow an elevated result with the structured course, counseling, or a workload review.
- **Institutions.** Decide data ownership, retention, and escalation before deploying any chatbot, since the architecture collects stress-related responses and routes high-risk cases to a supervisor.
- **Educational technology developers.** Treat the published architecture as a specification to validate locally: thresholds, profile rules, and recommended actions have not been tested on teacher data.
- **Researchers.** Test whether well-being screening plus targeted training changes burnout relative to usual support, with a comparison group and reported baseline and follow-up means.

## Limitations

- One city and region, 200 teachers, and half the sample without inclusive education experience, so results may not generalize; the author also notes limited statistical power.
- Cross-sectional self-report only; recall and social desirability bias cannot be ruled out, and causal claims about burnout causes are unwarranted.
- The chatbot remains untested and the course evidence is one repeat comparison with no reported baseline or comparison condition; pilot testing of the chatbot is described as planned.
- The scoring description does not reconcile an item-mean index (range, 1 to 5) with point cutoffs at 10 and 21 and a mean of 28.13, and the moderate band is stated as 11 to 21 points in the methods but 11 to 20 points in the results. The sample was also 84% women and skewed toward experienced teachers.

## Citation

Parmankulova, P. (2026). [A model for diagnosing and preventing burnout in inclusive education teachers with elements of artificial intelligence](https://doi.org/10.3389/feduc.2026.1861982). Frontiers in Education, 11, 1861982.
