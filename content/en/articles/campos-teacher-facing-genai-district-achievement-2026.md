---
title: "The Effects of Teacher-Facing Generative AI: National K-12 Evidence"
created: "2026-12-14T08:26:11-05:00"
updated: "2026-12-14T08:26:11-05:00"
type: article
sources: ['raw/papers/campos-teacher-facing-genai-district-achievement-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
audience: [policymakers, administrators, researchers, instructors]
level: [k 12, middle school]
discipline: [math education, english education]
technology: [generative-ai, edtech-platform]
methods: [quantitative-research]
institutions: [educational-policy-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-14"
    agent: hermes-agent
---

> **Synthesis:** Campos, Chyn, Lee and Singleton give the first nationwide estimate of what happens to student achievement when a school district buys [[generative-ai|generative AI]] for its teachers rather than for its students. They link newly collected procurement records to school-level test scores in 36 states, estimate a staggered difference-in-differences on adoption timing, and add an original principal survey plus records from one [[edtech-platform|teacher-facing platform]] to explain the result. Achievement rises by 0.066 standard deviations two years after adoption, and by 0.136 in middle schools, in both math and English language arts. What the design cannot establish is which teacher practice produced the gain: it estimates the effect of a district purchase, and the mechanism evidence stays descriptive.

## Key Findings

1. **A district purchase raised achievement, and the gain arrived slowly.** Two years after adoption, achievement in grades 3–8 was 0.066 standard deviations higher than in comparison schools, with the effect emerging across treated springs rather than at once.
2. **Middle schools carried the result.** The middle-grade effect rose from 0.029 standard deviations in the first treated spring to 0.068 and then 0.136, while elementary grades reached only 0.038 by the third.
3. **Math and reading both improved.** Pooled across grades, the third-spring gain was 0.082 standard deviations in mathematics and 0.052 in English language arts.
4. **Instruction shifted more than workload did.** Principals in adopting districts were 4.9 percentage points more likely to report more differentiated or small-group instruction and 9.1 points less likely to report no meaningful change, while time savings were similar in both groups.

## How the records were built

Most evidence on AI in schools asks teachers how often they open a tool, which cannot say what happened to learning; this paper starts from money. The authors searched GovSpend, a public-sector purchasing database, for district contracts with six providers built around teachers' work: MagicSchool, Diffit, Brisk, SchoolAI, Quizizz/Wayground and Eduaide. A verified district-wide purchase defines a treated district. MagicSchool, Diffit and Brisk account for 91.4 percent of first adoptions.

The sample holds 5,076 districts and 28,313 schools across 36 states. Of those, 353 districts first become treated with the spring 2024, 2025 or 2026 assessment — 29, 151 and 173 by cohort — which is 7.0 percent of districts but roughly 15 percent of schools, because adopters are large. Achievement covers grades 3–8; 24 states report school-level mean scale scores and 12 report only proficiency-category shares, from which the authors reconstruct means.

Identification comes from timing. Each cohort gets its own panel, the panels are stacked, and school-by-cohort and state-by-cohort-by-year fixed effects absorb persistent school differences and state shocks, so a treated school is compared with same-state schools that adopt later or never, net of its own prior level. Adopters differ: treated districts enroll 10,196 students against 3,487 and start at 0.254 standard deviations of baseline achievement against 0.087, so changes, not levels, carry the argument.

Two sources probe the mechanism. A principal survey fielded in late 2026 drew 1,054 responses from 7,151 invited schools, 14.7 percent, with randomized incentives and reminders correcting for selective response. Platform records supply a district-by-quarter panel with 3,655 comparison districts and a descriptive file of 337,826 conversations. The paper's cover states that it has not been peer-reviewed.

## Gains that grew with time

The event study shows nothing before adoption and a positive, widening gap afterward. In the combined grades 3–8 sample the pre-adoption coefficients are small and jointly indistinguishable from zero (p-value = 0.645); by the third treated spring [[learning-gains|achievement]] sits 0.066 standard deviations above comparison schools (p-value < 0.01). The delay is part of the finding: teachers and districts need time to work the tools into instruction.

Pooling grades hides a sharp split. Middle schools show 0.029 standard deviations in the first treated spring, 0.068 in the second and 0.136 in the third (p-value < 0.01); elementary schools stay near zero for two springs and reach 0.038 by the third. Nor is the middle-school result one test: pooled across grades the third-spring effect is 0.052 standard deviations in English language arts (p-value = 0.058) and 0.082 in mathematics (p-value < 0.01), and among middle schools 0.115 and 0.149. Elementary estimates turn positive by the third spring (0.030 and 0.049) but are imprecise alone. The authors explain the middle-grade lead by elementary teachers' greater access to aides and in-class support.

To compare with student-level studies, the authors translate the middle-school effect of 0.13 school-level standard deviations into 0.061σ using an assumed intraclass correlation of 0.20. On that footing the effect is more than four times the average effect of school bond passage, nearly twice that of raising spending by \$1,000 per pupil for four years, and essentially identical to the 0.06σ that Jackson and Makarin report for giving middle school math teachers ready-made lessons.

Heterogeneity is mostly absent. The pooled post-adoption effect in low-poverty schools is 0.019 standard deviations (p-value = 0.030), larger than in high-poverty schools but not significantly so; the one significant gap runs the other way, with low-English-learner schools gaining 0.024 more (p-value = 0.048). Nothing separates schools by special education share, Black and Hispanic share or baseline achievement, or districts by prior iReady purchase or students per teacher.

Three robustness exercises hold. Comparisons restricted to cells defined by 2022 math and ELA medians put the third-spring estimate at 0.052 and local geography at 0.056, with the middle-school estimates at 0.120 and 0.126. Reassigning adoption at random 500 times within state and cohort, the observed 0.066 exceeds 93.0 percent of placebo estimates. School composition does not move: joint post-adoption p-values are 0.976 for free or reduced-price lunch eligibility and 0.173 for Black and Hispanic enrollment, and enrollment per grade rises 0.9 percent at event time 0 (joint p-value = 0.183).

## Differentiation, training and a few dollars per student

Procurement does change what teachers do. Principals in adopting districts put teacher use of at least one leading platform at 79.5 percent against 47.3 percent in comparison districts, a 32.3 percentage point gap, and report district-provided access 46.3 percentage points more often against a comparison mean of 31.8 percent. Platform records move in step: active teacher accounts and materials created both rise by approximately 150 percent in the quarter of adoption, reaching 200 percent for resources the next quarter.

The channel is instruction, not freed time. Principals in adopting districts are 5.8 percentage points more likely to say a majority of teachers use AI for at least one work task, a 19 percent increase on the comparison mean of 30.5 percent, with lesson planning the largest single difference at 8.6 percentage points against 15.6 percent. Yet reports of time saved on administration, preparation and grading are high in both groups and barely differ, so differential time savings get little support. Practice does differ: 9.1 percentage points less likely to report no meaningful change in delivery, 4.9 points more likely to report more differentiated or small-group instruction. The conversation records agree, with 92.5 percent of conversations creating instructional materials, 72.1 percent of teachers differentiating, 52.4 percent individualizing for an identified student or group, and 63.4 percent of conversations containing a recorded customization.

Adoption also arrives bundled with [[institutional-ai-infrastructure|organizational support]]. Principals in treated districts are 16.4 percentage points more likely to report AI-related training is available, a roughly 27 percent increase on the comparison mean of 61.6 percent, 12.5 points more likely to report AI professional development introduced or changed, 13.6 points more likely to report active encouragement, and 6.0 points more likely to report designated coaches. Those differences are cross-sectional, but the school-level association agrees: a one standard deviation increase in the professional development index is associated with a 0.053 standard deviation larger change in math scores, against 0.0300 for the differentiation index, and both survive conditioning on the other.

Competing explanations come up thin. Student access to AI tools rises 6.6 percentage points and student [[educational-policy-ai|AI-use policies]] 10.1 points, but the authors read both as accompanying changes rather than as the cause. Spending does not rise: student services fall about 3.3 percent (p-value = 0.074), a change that would work against gains, and instructional salaries and total per-pupil spending show nothing. School-level teacher turnover falls approximately 1.6 percentage points, 7–9 percent of the pre-adoption rate.

Then the price. The median annual license in the achievement sample is \$3.8 per pupil — \$3.71 median and \$3.70 mean across first adoptions, \$3.82 across all verified adoptions — against the thousands per pupil that class-size reduction and high-dosage tutoring cost, and against \$40 to \$70 per pupil for inexpensive online tutoring.

## What this means for practice

- **District leaders.** The license is the cheap part: districts reporting stronger training, encouragement and coaching saw larger gains, so budget for those complements and expect gains in the second year.
- **Policymakers.** Restrictions aimed at student-facing AI do not transfer to tools built for teachers, which here raised math and English language arts achievement at a few dollars per pupil, without a significant gap by poverty, baseline achievement or region.
- **Platform designers.** The recorded use that matches the achievement story is material adaptation for named students and groups, so features that re-level a worksheet for one learner are the ones to instrument.
- **Researchers.** Procurement timing is a usable lever for [[ai-ed-evaluation|evaluation]] at national scale, but the reduced form mixes incomplete take-up with independent AI use in comparison districts, and only the survey and platform records make the mechanism legible.

## Limitations

- Procurement records show that a district bought a license, not how fully teachers used it; the reduced form mixes incomplete take-up with substantial independent AI use in comparison districts.
- The design rests on parallel trends. Pre-adoption coefficients are small and jointly insignificant (p-value = 0.645), but adoption is chosen: treated districts are larger, more urban and higher-achieving at baseline.
- The mechanism evidence leans on principal self-report at a 14.7 percent response rate, corrected for selection but still one observer's account of classrooms, and the index regressions linking professional development to gains cover 947 schools in 512 districts.
- The pooled 0.066 is not the expected gain for an elementary school: the effect is concentrated in middle grades (0.136), and the paper offers an argument rather than a test for why.
- Outcomes are school mean scores in math and English language arts only, and 12 states' means are imputed from proficiency-category shares; nothing here speaks to untested subjects, student-level distributions or non-cognitive outcomes.
- The platform data come from one unnamed partner, the conversation records are descriptive, and recorded actions inside a platform do not show that the material reached a classroom.

## Citation

Campos, C., Chyn, E., Lee, R., & Singleton, J. (2026). *The Effects of Teacher-Facing Generative AI: National K-12 Evidence* (Discussion Paper #2026.16). MIT Blueprint Labs.
