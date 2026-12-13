---
title: "Learning to Challenge AI: Error-Based Instruction, Scientific Reasoning, and Independent Problem-Solving in STEM Education"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-13T10:55:00-05:00"
type: article
sources: ['raw/papers/error-based-instruction-challenge-ai-stem-2026.md']
confidence: medium
evidence_context: educational
research_method: [quasi-experiment]
discipline: [physics education, stem education]
audience: [instructors, curriculum designers, assessment designers, researchers]
technology: [generative-ai, llm]
pedagogy: [worked-examples, transfer-of-learning, prior-knowledge, scaffolding]
assessment: [evaluative-judgment, assessment-validity, rubrics, learning-gains]
methods: [quantitative-research]
foundations: [critical-ai-literacy, ai-literacy]
connected_concepts: [critical-ai-literacy, ai-literacy, transfer-of-learning, worked-examples, assessment-validity, evaluative-judgment]
connected_articles: [joung-math-error-genai-literacy-2026, hahn-ai-worked-examples-physics-undergraduate-2026, generative-ai-guardrails-harm-learning]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
---
> **Synthesis:** Teaching undergraduates to find, repair, and defend against the errors in AI-written physics explanations was associated with stronger [[critical-ai-literacy|critical AI literacy]], stronger physics understanding, and better problem solving on a later test taken with the AI switched off, in a comparison of twelve intact classrooms that were never randomly assigned.

## Key Findings

1. **Error critique beat accurate worked examples on both post-tests.** The baseline-adjusted advantage was 5.35 points on the 60-point [[ai-literacy|AI literacy]] scale and 10.235 points on the 120-point physics scale, with intervals that excluded zero in both cases.
2. **The comparison group started ahead, so adjustment carried the result.** Comparison students entered at 31.65 against 29.66 on AI literacy and 57.94 against 54.35 on physics, both differences significant before any instruction.
3. **Classroom-level models reproduced the post-test gaps.** Across the 12 classroom means the adjusted difference was 5.439 points for AI literacy and 10.567 points for physics, with robust intervals that excluded zero.
4. **The delayed AI-free transfer test favored the error-based classes.** The classroom model estimated a 4.507-point advantage on the 60-point scale, and the robust interval also excluded zero.
5. **All five rubric components pointed the same way, but only verification survived Holm correction.** Verification gained 1.012 points of 12; judgment, error localization, correction, and justification each landed just past the corrected threshold.
6. **The transfer estimate did not depend on any single classroom.** Excluding one classroom at a time left coefficients between 3.908 and 4.956 points.
7. **Adverse assumptions about the 21 missing delayed scores did not flip the sign.** Three deterministic scenarios returned 4.372, 3.878, and 3.384 points.

## Twelve intact classes, four sessions, one test with the AI removed

The study ran at two campuses of one institution in a stated May–August 2026 window, with 480 undergraduates in 12 intact classes of 40. Six classes (n = 240) received the error-based condition and six (n = 240) comparison instruction. The sample was 313 students (65.21%) in B.E./B.Tech programs, 151 (31.46%) in B.Sc. Physics, and 16 (3.33%) in other programs; 396 (82.50%) were first-year. Neither students nor classrooms were randomly allocated, and the authors describe their estimates as adjusted between-condition differences rather than causal effects.

Instruction was four 60-minute sessions over two weeks, taught by two physics instructors, with materials prepared using ChatGPT (GPT-4o). The error-based classes evaluated inaccurate AI explanations of Ohm's law, equivalent resistance, conservation of current and voltage, instrument connections, and electrical power: students judged the claim, traced the faulty step, repaired the solution, and justified the repair against an independent principle. The comparison classes studied scientifically accurate [[worked-examples|worked examples]] on the same topics. Both conditions saw AI-generated text; they differed in whether that text was wrong.

Assessment separated three outcomes. [[ai-literacy|AI literacy]] used six tasks scored 0–2 on each of five criteria — scientific judgment, error localization, correction, justification, and independent verification — for 60 points. Physics used 12 ten-point questions weighted across concept, mathematics, explanation, and checking, for 120 points. The delayed test used six unfamiliar problems scored 0–60. Internal consistency was α = .758 and .798 for AI literacy at pre-test and post-test, .833 and .886 for physics, and .765 for the delayed form (n = 459). Two raters scored 120 scripts at ICC(2,1) of .89 to .94, and expert relevance ratings for the six AI literacy items gave S-CVI/Ave = .967.

## Two levels of estimate, and why both are reported

Student-level models adjusted each post-test for its own baseline, yielding means of 41.019 against 35.669 for AI literacy and 74.036 against 63.801 for physics. A mixed model with classroom random intercepts returned the same coefficients, 5.349 and 10.234 points, and put classroom variance at roughly 1.9% of total model variance.

Because the classroom was the unit of assignment, the more conservative analysis aggregates to 12 classroom means. Those models, with nine residual degrees of freedom, gave 5.439 points for AI literacy and 10.567 for physics after adjustment for the corresponding classroom baseline. The student models are precise because they treat 480 observations as independent; the classroom models are honest about having six clusters per arm. Only the second respects how the conditions were formed, which is why [[assessment-validity|validity]] here turns on the unit of analysis.

## Five components, one survivor

Each rubric domain was modeled separately at the classroom level with its own baseline as covariate, and each was positive. Verification produced the clearest evidence: 1.012 points of 12, HC3 SE = 0.268, raw robust p = .0044, adjusted p = .0219. Judgment came in at 0.633, error localization at 1.028, correction at 0.983, and justification at 1.212. Their raw robust p-values ran from .0126 to .0455, all under the conventional threshold, and all four sat at adjusted p = .0503 once the five tests were treated as one family.

That pattern needs careful reading. Verification is the component closest to what the error-based classes practiced: check whether the AI's claim holds up. The other four add demands — deciding what kind of error it is, finding the exact step, constructing a defensible alternative — and the study cannot distinguish weaker effects there from less precise measurement of harder constructs. A post-test principal component analysis (KMO = .841, one component at eigenvalue 2.793, 55.86% of variance, loadings .713 to .771) is offered as descriptive evidence of shared score structure, not a five-factor model. Treat these as [[evaluative-judgment|evaluative judgment]] indicators of uneven precision, not five confirmed instructional effects.

## What the 4.507-point transfer gap does and does not show

The delayed assessment is the study's real contribution. Completers averaged 31.32 points (SD = 8.15, n = 230) in the comparison condition and 33.94 (SD = 8.08, n = 229) in the error-based condition, an unadjusted gap of roughly 2.62 points. Adjusting for baseline physics at the student level raised it to 4.012, 95% CI [2.955, 5.069], F(1, 456) = 55.656. Aggregating to classrooms raised it to 4.507, with the HC3 interval still clear of zero. Leave-one-classroom-out re-estimation ranged from 3.908 to 4.956, and deterministic substitution for the 21 missing scores — group means, a five-point adverse shift, a ten-point adverse shift — returned 4.372, 3.878, and 3.384.

What that supports is bounded. Removing [[generative-ai|generative AI]] at testing removes the tool as a source of the observed performance; it does not remove differences in how much the classes practiced, how their instructors taught, or what they had covered. The [[generative-ai-guardrails-harm-learning|Bastani et al. field experiment]] makes the same point: assistance during practice can inflate performance without building [[transfer-of-learning|transferable skill]], so the unaided occasion is where to look. Here that occasion favored the error-based classes by about 4.5 points of the 60-point scale, with an interval that stops short of zero and a design that stops short of causation. See also the [[joung-math-error-genai-literacy-2026|mathematics error-analysis study]] and the [[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn physics comparison]].

## What this means for practice

- **Instructors.** Make verification a required, graded step. Ask students to name the principle a generated explanation violates, not just to say it is wrong.
- **Curriculum designers.** Pair AI-supported practice with at least one unaided problem set that counts. A well-scored AI-assisted assignment measures collaboration with a system, not independent competence.
- **Assessment designers.** Score judgment, localization, correction, justification, and verification separately. The components behaved differently under correction, and a single total would hide that.
- **Instructors working with underprepared students.** Supply a reference solution and scaffold the critique. Error exposure without adequate [[prior-knowledge|prior knowledge]] or [[scaffolding|scaffolding]] can produce confusion rather than learning.

## Limitations

- **Non-randomized classroom assignment.** Twelve preassigned intact classes, six per condition, with no random allocation of students or classrooms. Baseline adjustment narrows but cannot close the gap between this and an experiment.
- **Six clusters per arm.** Classroom models rest on 12 means and nine residual degrees of freedom; intervals are wide enough that a smaller true effect would not be detected reliably.
- **One institution, one topic, one short delay.** Introductory circuits at two campuses, tested 17–21 days after instruction (mean = 19.02, n = 459). This is near transfer within a curriculum, not durable retention or general STEM reasoning.
- **Incomplete delayed data.** Twenty-one students (10 comparison, 11 experimental) had no delayed score. The three stress tests are deterministic scenarios, not multiple imputation.
- **Documentation gaps.** Agreement and validity indices were supplied rather than independently reconstructed, parallel-form equivalence was not tested, and the 17–21 days is inferred from a date-coded workbook.

## Citation

Agastine, A., & Badhri Narayanaa, P. (2026). [*Learning to challenge AI: Error-based instruction, scientific reasoning, and independent problem-solving in STEM education*](https://doi.org/10.21203/rs.3.rs-11558894/v1) [Preprint]. Research Square. https://doi.org/10.21203/rs.3.rs-11558894/v1
