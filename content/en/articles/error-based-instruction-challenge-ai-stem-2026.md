---
title: "Learning to Challenge AI: Error-Based Instruction, Scientific Reasoning, and Independent Problem-Solving in STEM Education"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Agastine and Badhri Narayanaa (2026) compared twelve intact [[undergraduate-education|undergraduate]] [[physics-education|physics]] classes that either [[critical-ai-literacy|critiqued]] flawed AI explanations or studied accurate AI-written [[worked-examples|worked examples]] on the same topics. The error-based classes scored higher on [[ai-literacy|AI literacy]], on physics understanding and, most importantly, on a later problem set taken with the AI switched off. The critique work asked students to judge a claim, trace the faulty step, repair it and justify the repair against an independent principle. Both conditions read AI-generated text; they differed only in whether the text was wrong, which makes the critique step the distinguishing ingredient. Because whole classes were assigned rather than randomized, and comparison students began ahead, the authors present the differences as adjusted associations rather than causal effects. The delayed AI-free test is the study's real contribution: it asks what students can do without the tool. One institution, one topic and a short delay bound the claim.

## Key Findings

1. **Error critique beat accurate worked examples on both post-tests.** After adjusting for baseline, error-based classes scored higher on AI literacy and on physics understanding.
2. **The delayed test with the AI removed favored the error-based classes.** On unfamiliar problems taken without the tool, they held an advantage that survived classroom-level checks.
3. **Verification was the clearest [[rubrics|rubric]] result.** Error-based students were better at checking whether a claim held up; judgment, localization, correction and justification pointed the same way less firmly.
4. **Comparison classes started ahead.** They entered higher on both pre-tests, which is why the authors describe the estimates as adjusted differences rather than causal effects.
5. **The advantage held under sensitivity checks.** Excluding any single classroom, or assuming worst cases for missing delayed scores, left the error-based advantage in place.
6. **The design cannot establish causation.** Classes were assigned, not randomized, and only a dozen classrooms at one institution were available, split evenly between conditions.

## The classes and the teaching

The study ran at two campuses of one institution in 2026 with 480 undergraduates in 12 intact classes of 40. Six classes received error-based instruction and six comparison instruction, with neither students nor classrooms randomly assigned. Instruction ran for four 60-minute sessions over two weeks, taught by two physics [[teacher-role|instructors]], with materials prepared using [[llm|ChatGPT]]. Both conditions read AI-generated text on the same introductory circuit topics; they differed in whether the text was wrong. Error-based students judged the claim, traced the faulty step, repaired the solution and justified the repair against an independent principle. Comparison students studied accurate [[worked-examples|worked examples]].

[[assessment|Assessment]] separated three outcomes: AI literacy, with six tasks scored on scientific judgment, error localization, correction, justification and independent verification; physics understanding, with twelve questions on concept, mathematics, explanation and checking; and a delayed AI-free test of six unfamiliar problems.

## What the tests showed

Student-level models adjusted each post-test for its baseline and found positive differences. Because the classroom was the unit of assignment, the authors also aggregated to twelve classroom means; those gave adjusted differences of about five points on the 60-point AI literacy scale and about eleven points on the 120-point physics scale. Each rubric component was positive, but verification was the only one to survive correction for testing five components. The others -- judgment, localization, correction and justification -- sat just past the threshold, which the authors read as uneven precision rather than five separate effects.

The delayed test is the most consequential result. Completers in the comparison condition averaged about 31 points on the 60-point scale and error-based completers about 34; adjusting for baseline physics raised the gap to about four points at student level and four and a half at classroom level. Excluding one classroom at a time and three scenario checks for missing scores kept the advantage positive.

## Why an AI-free test matters

Removing [[generative-ai|generative AI]] at testing removes the tool as a source of the performance: what remains is closer to what students can do alone. The [[transfer-of-learning|transfer]] literature warns that assistance during practice can inflate performance without building skill, so the unaided occasion is where to look. Here that occasion favored error-based classes by a small but consistent margin. The design still cannot separate the critique routine from differences in practice time, instructor or coverage, and the [[evaluative-judgment|evaluative judgment]] components were measured with uneven precision.

## What this means for practice

- **Instructors.** Make verification a required, graded step. Ask students to name the principle a generated explanation violates, not just to say it is wrong.
- **Instructional designers.** Pair AI-supported practice with at least one unaided problem set that counts. A well-scored AI-assisted assignment measures collaboration with a system, not independent competence.
- **Assessment designers.** Score judgment, localization, correction, justification and verification separately. The components behaved differently under correction, and a single total would hide that.
- **Instructors.** Working with underprepared students, supply a reference solution and [[scaffolding|scaffold]] the critique. Error exposure without enough [[prior-knowledge|prior knowledge]] can produce confusion rather than learning.
- **Researchers.** Report both student-level and classroom-level estimates when classes are the unit of assignment, and state which one the design supports.

## Limitations

- Classes were assigned, not randomized: a dozen intact classes, half per condition, with no random allocation of students. Baseline adjustment narrows but cannot close the gap with an experiment.
- Classroom-level estimates rest on one mean per class, so intervals are wide enough that a smaller true effect would not be detected reliably.
- One institution, introductory circuits and a delay of a few weeks mean near transfer within a curriculum, not durable retention or general [[stem-education|STEM]] reasoning.
- Some students had no delayed score, and the stress tests are deterministic scenarios rather than full imputation.
- Agreement and [[assessment-validity|validity]] indices were supplied rather than reconstructed, parallel-form equivalence was not tested, and the testing delay is inferred from a date-coded workbook.

## Citation

Agastine, A., & Badhri Narayanaa, P. (2026). [*Learning to challenge AI: Error-based instruction, scientific reasoning, and independent problem-solving in STEM education*](https://doi.org/10.21203/rs.3.rs-11558894/v1). Research Square preprint.
