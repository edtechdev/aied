---
title: "The Effects of Teacher-Facing Generative AI: National K-12 Evidence"
created: "2026-12-14T08:26:11-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
authors: ["Campos, C.", "Chyn, E.", "Lee, R.", "Singleton, J."]
venue: "MIT Blueprint Labs (Discussion Paper #2026.16)"
source_url: "https://blueprintlabs.mit.edu/research/the-effects-of-teacher-facing-generative-ai-national-k-12-evidence/"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Christopher Campos, Eric Chyn, Ryan Lee and John Singleton give the first nationwide estimate of what happens to student achievement when a school district buys [[generative-ai|generative AI]] for its teachers rather than for its students. They link newly collected procurement records to school-level test scores in 36 states, estimate a staggered difference-in-differences on adoption timing, and add an original principal survey plus records from one [[edtech-platform|teacher-facing platform]] to explain the result. Achievement rises by 0.066 standard deviations two years after adoption, and by 0.136 in middle schools, in both math and English language arts. What the design cannot establish is which teacher practice produced the gain: it estimates the effect of a district purchase, and the mechanism evidence stays descriptive.

## Key Findings

1. **A district purchase raised achievement, and the gain arrived slowly.** Two years after adoption, achievement in grades 3–8 was 0.066 standard deviations higher than in comparison schools, with the effect emerging across treated springs rather than at once.
2. **Middle schools carried the result.** The middle-grade effect grew from 0.029 standard deviations in the first treated spring to 0.068 and then 0.136, while elementary grades reached only 0.038 by the third.
3. **Math and reading both improved, with math ahead.** Pooled across grades, the third-spring gain was 0.082 standard deviations in mathematics and 0.052 in English language arts.
4. **Instruction shifted more than workload did.** Principals in adopting districts were more likely to report differentiated or small-group instruction and less likely to report no meaningful change, while time savings were similar in both groups.
5. **The channel was instructional practice, not extra time or money.** Adoption came with more training, encouragement and coaching; per-pupil spending and teacher turnover did not explain the gain, and the median license cost a few dollars per pupil.

## How the records were built

Most evidence on AI in schools asks teachers how often they open a tool, which cannot say what happened to learning; this paper starts from money. The authors searched GovSpend, a public-sector purchasing database, for district contracts with six providers built around teachers' work: MagicSchool, Diffit, Brisk, SchoolAI, Quizizz/Wayground and Eduaide. A verified district-wide purchase defines a treated district. MagicSchool, Diffit and Brisk account for 91.4 percent of first adoptions.

The sample holds 5,076 districts and 28,313 schools across 36 states. Of those, 353 districts first become treated with the spring 2024, 2025 or 2026 assessment — which is 7.0 percent of districts but roughly 15 percent of schools, because adopters are large. Achievement covers grades 3–8; 24 states report school-level mean scale scores and 12 report only proficiency-category shares, from which the authors reconstruct means.

Identification comes from timing. Each cohort gets its own panel, the panels are stacked, and school-by-cohort and state-by-cohort-by-year fixed effects absorb persistent school differences and state shocks, so a treated school is compared with same-state schools that adopt later or never, net of its own prior level. Adopters differ — they enroll more students and start at a higher baseline — so changes, not levels, carry the argument.

Two sources probe the mechanism. A principal survey fielded in late 2026 drew 1,054 responses from 7,151 invited schools, with randomized incentives and reminders correcting for selective response. Platform records supply a district-by-quarter panel and a descriptive file of 337,826 conversations. The paper's cover states that it has not been peer-reviewed.

## Gains that grew with time

The event study shows nothing before adoption and a positive, widening gap afterward. By the third treated spring [[learning-gains|achievement]] sits 0.066 standard deviations above comparison schools; pre-adoption coefficients are small and jointly indistinguishable from zero. The delay is part of the finding: teachers and districts need time to work the tools into instruction.

Pooling grades hides a sharp split. Middle schools show 0.029 standard deviations in the first treated spring, 0.068 in the second and 0.136 in the third; elementary schools stay near zero for two springs and reach 0.038 by the third. Pooled across grades, the third-spring effect is 0.052 standard deviations in English language arts and 0.082 in mathematics. The authors explain the middle-grade lead by elementary teachers' greater access to aides and in-class support.

To compare with student-level studies, the authors translate the middle-school effect into about 0.06 student-level standard deviations using an assumed intraclass correlation of 0.20 — comparable to giving middle school math teachers ready-made lessons in prior work. Heterogeneity is mostly absent: effects do not differ significantly by poverty, English-learner share, special education share, race or baseline achievement, and the few differences run small and mostly in one direction.

## Differentiation, training and a few dollars per student

Procurement does change what teachers do. Principals in adopting districts put teacher use of at least one leading platform at 79.5% against 47.3% in comparison districts, and report district-provided access far more often. Platform records move in step: active teacher accounts and materials created both rise sharply in the quarter of adoption and further the next quarter.

The channel is instruction, not freed time. Principals in adopting districts are more likely to say a majority of teachers use AI for at least one work task, with lesson planning the largest single difference. Yet reports of time saved on administration, preparation and grading are high in both groups and barely differ. Practice does differ: adopting principals are less likely to report no meaningful change in delivery and more likely to report differentiated or small-group instruction. The conversation records agree, with most conversations creating instructional materials and many involving differentiation or individualizing for a named student or group.

Adoption also arrives bundled with [[institutional-ai-infrastructure|organizational support]]. Principals in treated districts are more likely to report AI-related training is available, professional development introduced or changed, active encouragement, and designated coaches. Those differences are cross-sectional, but the school-level association agrees: schools stronger on the professional-development and differentiation indexes see larger math-score changes.

Competing explanations come up thin. Student access to AI tools rises slightly, but the authors read it as an accompanying change rather than the cause. Spending does not rise, and instructional salaries and total per-pupil spending show nothing; teacher turnover falls somewhat. Then the price: the median annual license in the achievement sample is \$3.8 per pupil — against the thousands per pupil that class-size reduction and high-dosage tutoring cost, and against \$40 to \$70 per pupil for inexpensive online tutoring.

## What this means for practice

- **District leaders.** The license is the cheap part: districts reporting stronger training, encouragement and coaching saw larger gains, so budget for those complements and expect gains in the second year.
- **Policymakers.** Restrictions aimed at student-facing AI do not transfer to tools built for teachers, which here raised math and English language arts achievement at a few dollars per pupil, without a significant gap by poverty, baseline achievement or region.
- **Platform designers.** The recorded use that matches the achievement story is material adaptation for named students and groups, so features that re-level a worksheet for one learner are the ones to instrument.
- **Researchers.** Procurement timing is a usable lever for [[ai-ed-evaluation|evaluation]] at national scale, but the reduced form mixes incomplete take-up with independent AI use in comparison districts, and only the survey and platform records make the mechanism legible.

## Limitations

- Procurement records show that a district bought a license, not how fully teachers used it; the reduced form mixes incomplete take-up with substantial independent AI use in comparison districts.
- The design rests on parallel trends. Pre-adoption coefficients are small and jointly insignificant, but adoption is chosen: treated districts are larger, more urban and higher-achieving at baseline.
- The mechanism evidence leans on principal self-report at a 14.7 percent response rate, corrected for selection but still one observer's account of classrooms, and the index regressions linking professional development to gains cover 947 schools in 512 districts.
- The pooled 0.066 is not the expected gain for an elementary school: the effect is concentrated in middle grades (0.136), and the paper offers an argument rather than a test for why.
- Outcomes are school mean scores in math and English language arts only, and 12 states' means are imputed from proficiency-category shares; nothing here speaks to untested subjects, student-level distributions or non-cognitive outcomes.
- The platform data come from one unnamed partner, the conversation records are descriptive, and recorded actions inside a platform do not show that the material reached a classroom.

## Citation

Campos, C., Chyn, E., Lee, R., & Singleton, J. (2026). [*The Effects of Teacher-Facing Generative AI: National K-12 Evidence*](https://blueprintlabs.mit.edu/research/the-effects-of-teacher-facing-generative-ai-national-k-12-evidence/) (Discussion Paper #2026.16). MIT Blueprint Labs.
