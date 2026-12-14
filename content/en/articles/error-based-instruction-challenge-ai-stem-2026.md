---
title: "Learning to Challenge AI: Error-Based Instruction, Scientific Reasoning, and Independent Problem-Solving in STEM Education"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
source_url: "https://doi.org/10.21203/rs.3.rs-11558894/v1"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Agastine and Badhri Narayanaa (2026) compared twelve intact classrooms, never randomly assigned, that taught undergraduates to find, repair, and defend against the errors in AI-written physics explanations. The error-based classes showed stronger [[critical-ai-literacy|critical AI literacy]], stronger physics understanding, and better problem solving on a later test taken with the AI switched off; comparison classes studied accurate AI-written [[worked-examples|worked examples]] on the same topics. Because classes were not randomly assigned and students entered with different baselines, the authors present their estimates as adjusted differences rather than causal effects.

## Key Findings

1. **Error critique beat accurate worked examples on both post-tests.** After adjustment for baseline, the error-based classes scored higher on the 60-point [[ai-literacy|AI literacy]] scale and on the 120-point physics scale.
2. **The comparison group started ahead, so adjustment carried the result.** Comparison students entered higher on both pre-tests, and the authors describe their estimates as adjusted between-group differences rather than causal effects.
3. **The delayed AI-free transfer test favored the error-based classes.** On a 60-point test of unfamiliar problems taken with the AI switched off, the classroom-level model found a positive adjusted advantage.
4. **All five rubric components pointed the same way, but only verification survived correction.** Verification produced the clearest evidence; judgment, error localization, correction, and justification were also positive but sat just past the corrected threshold.
5. **The transfer estimate did not depend on any single classroom.** Excluding one classroom at a time left the advantage positive.
6. **Adverse assumptions about missing delayed scores did not flip the sign.** All three deterministic scenarios kept the advantage positive.

## Twelve intact classes, four sessions, one test with the AI removed

The study ran at two campuses of one institution in a stated May–August 2026 window, with 480 undergraduates in 12 intact classes of 40. Six classes received the error-based condition and six comparison instruction. Neither students nor classrooms were randomly allocated, and the authors describe their estimates as adjusted between-condition differences rather than causal effects.

Instruction was four 60-minute sessions over two weeks, taught by two physics instructors, with materials prepared using ChatGPT. The error-based classes evaluated inaccurate AI explanations of Ohm's law, equivalent resistance, conservation of current and voltage, instrument connections, and electrical power: students judged the claim, traced the faulty step, repaired the solution, and justified the repair against an independent principle. The comparison classes studied scientifically accurate [[worked-examples|worked examples]] on the same topics. Both conditions saw AI-generated text; they differed in whether that text was wrong.

Assessment separated three outcomes. [[ai-literacy|AI literacy]] used six tasks scored 0–2 on each of five criteria — scientific judgment, error localization, correction, justification, and independent verification — for 60 points. Physics used 12 ten-point questions weighted across concept, mathematics, explanation, and checking, for 120 points. The delayed test used six unfamiliar problems scored 0–60. Two raters scored 120 scripts, and expert relevance ratings for the six AI literacy items were high.

## Two levels of estimate, and why both are reported

Student-level models adjusted each post-test for its own baseline and returned positive coefficients for both outcomes. A mixed model with classroom random intercepts returned the same coefficients and put classroom variance at roughly 1.9% of total model variance.

Because the classroom was the unit of assignment, the more conservative analysis aggregates to 12 classroom means. Those models gave 5.439 points for AI literacy and 10.567 for physics after adjustment for the corresponding classroom baseline. The student models are precise because they treat 480 observations as independent; the classroom models are honest about having six clusters per arm. Only the second respects how the conditions were formed, which is why [[assessment-validity|validity]] here turns on the unit of analysis.

## Five components, one survivor

Each rubric domain was modeled separately at the classroom level with its own baseline as covariate, and each was positive. Verification produced the clearest evidence: it was the one component to survive the correction applied for testing five domains. Judgment, error localization, correction and justification were all positive but sat just past the corrected threshold.

That pattern needs careful reading. Verification is the component closest to what the error-based classes practiced: check whether the AI's claim holds up. The other four add demands — deciding what kind of error it is, finding the exact step, constructing a defensible alternative — and the study cannot distinguish weaker effects there from less precise measurement of harder constructs. Treat these as [[evaluative-judgment|evaluative judgment]] indicators of uneven precision, not five confirmed instructional effects.

## What the transfer gap does and does not show

The delayed assessment is the study's real contribution. Completers averaged about 31 points in the comparison condition and about 34 in the error-based condition, an unadjusted gap of roughly 2.62 points; adjusting for baseline physics raised it to 4.012 at the student level and 4.507 at the classroom level.

What that supports is bounded. Removing [[generative-ai|generative AI]] at testing removes the tool as a source of the observed performance; it does not remove differences in how much the classes practiced, how their instructors taught, or what they had covered. The [[generative-ai-guardrails-harm-learning|Bastani et al. field experiment]] makes the same point: assistance during practice can inflate performance without building [[transfer-of-learning|transferable skill]], so the unaided occasion is where to look. Here that occasion favored the error-based classes by about 4.5 points of the 60-point scale, with an interval that stops short of zero and a design that stops short of causation. See also the [[joung-math-error-genai-literacy-2026|mathematics error-analysis study]] and the [[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn physics comparison]].

## What this means for practice

- **Instructors.** Make verification a required, graded step. Ask students to name the principle a generated explanation violates, not just to say it is wrong.
- **Curriculum designers.** Pair AI-supported practice with at least one unaided problem set that counts. A well-scored AI-assisted assignment measures collaboration with a system, not independent competence.
- **Assessment designers.** Score judgment, localization, correction, justification, and verification separately. The components behaved differently under correction, and a single total would hide that.
- **Instructors working with underprepared students.** Supply a reference solution and scaffold the critique. Error exposure without adequate [[prior-knowledge|prior knowledge]] or [[scaffolding|scaffolding]] can produce confusion rather than learning.

## Limitations

- **Non-randomized classroom assignment.** Twelve preassigned intact classes, six per condition, with no random allocation of students or classrooms. Baseline adjustment narrows but cannot close the gap between this and an experiment.
- **Six clusters per arm.** Classroom models rest on 12 means and nine residual degrees of freedom; intervals are wide enough that a smaller true effect would not be detected reliably.
- **One institution, one topic, one short delay.** Introductory circuits at two campuses, tested 17–21 days after instruction. This is near transfer within a curriculum, not durable retention or general STEM reasoning.
- **Incomplete delayed data.** Twenty-one students had no delayed score. The three stress tests are deterministic scenarios, not multiple imputation.
- **Documentation gaps.** Agreement and validity indices were supplied rather than independently reconstructed, parallel-form equivalence was not tested, and the 17–21 days is inferred from a date-coded workbook.

## Citation

Agastine, A., & Badhri Narayanaa, P. (2026). [*Learning to challenge AI: Error-based instruction, scientific reasoning, and independent problem-solving in STEM education*](https://doi.org/10.21203/rs.3.rs-11558894/v1). Research Square preprint.
