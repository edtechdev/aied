---
title: "A framework for integrating large language models in secondary physics education: practical design, opportunities, risks, and pedagogical principles"
created: "2026-12-20T16:51:41-05:00"
updated: "2026-12-20T16:51:41-05:00"
published: "2026-08-28"
type: article
authors: ["Hongwei Zhu", "Wei Liu", "Qingfan Shi"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1874510"
source_url: "https://doi.org/10.3389/feduc.2026.1874510"
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [physics education, science education]
level: [secondary, k 12]
audience: [instructors, instructional designers, researchers]
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, tpack, scaffolding]
technology: [llm]
assessment: [assessment]
ethics: [guardrails]
sources: ["raw/papers/zhu-integrating-large-language-secondary-physics-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment, cognitive-load-theory, cognitive-offloading, guardrails, hallucination-risk, k-12, llm, misconceptions, physics-education, prompt-engineering, quantitative-research, scaffolding, secondary-education, teacher-role, tpack]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhu et al. (2026) propose a theory-grounded framework for embedding [[llm|large language models]] in secondary physics instruction, built on constructivism, [[cognitive-load-theory]], [[tpack]], and sociocultural theory. It separates three modalities (teacher-facing design tools, guarded student inquiry, and [[assessment]] augmentation), names domain risks such as [[cognitive-offloading|offloading]] and epistemic opacity, and formalizes six principles, including fading [[scaffolding]], epistemic transparency, and [[guardrails]] that protect disciplinary fidelity. Each modality pairs its affordances with risks, from plausible physics errors to misplaced trust. Their [[quantitative-research|quantitative]] evidence is a one-group pretest-posttest pilot with 36 secondary students learning Newton's Third Law, used to test practicability rather than effectiveness. Within that cohort, conceptual scores rose and most students were observed following the reasoning-first AI rule, but the authors state that teaching quality, novelty, and in-class practice could explain the gain, and that a single lesson without a control group supports no claim about causation. They present the framework as provisionally demonstrated rather than validated.

## Key Findings

1. The framework gives large language models three distinct instructional roles: teacher-facing design, guarded student inquiry, and assessment augmentation.
2. Six pedagogical principles convert the framework into classroom rules covering progressive autonomy, epistemic transparency, cognitive load, disciplinary fidelity, ethical scaffolding, and human-AI complementarity.
3. The student-facing modality requires a written independent reasoning draft before hints unlock and fades support as competence grows.
4. Physics-specific analysis warns that text-oriented models can flatten representation and that plausible output can displace epistemic vigilance.
5. The one-lesson pilot reported a large pretest-posttest gain in conceptual understanding and positive learner perceptions.
6. The authors treat the high observed compliance rate as descriptive evidence, openly noting non-blind observation and social desirability.
7. Teachers are repositioned as orchestrators who calibrate AI output and keep pedagogical judgment rather than delegating diagnosis.

## Three modalities, three risk profiles

Teacher-facing design tools let teachers draft lessons, generate differentiated problems, and target known [[misconceptions]] without exposing students to unvetted output. The risks are plausible-sounding physics errors, overreliance that erodes pedagogical reasoning, and preference for formalism. Worked examples generate layered Newton's Third Law exercises from standardized [[prompt-engineering|prompts]], then proofread every item.

Student-facing tools are constrained: a Socratic tutor gives hints rather than answers, and a fixed guardrail requires a written reasoning draft before any AI reply. Scalable one-to-one support is balanced against cognitive offloading, misplaced trust, and confusion between statistical text generation and scientific reasoning.

Assessment augmentation covers item generation, analysis of open responses, misconception detection, and feedback. Risks include construct-irrelevant variance, surface-level scoring, privacy, and bias against nonstandard reasoning. Because full diagnostic evaluation cannot be delegated to scoring, a Propose-Evaluate-Decide cycle has teachers pre-set rules, inspect scoring deviations, and teach to the misconceptions surfaced.

Behind these modalities, TPACK becomes AITPACK: prompt engineering, output evaluation, orchestration, ethical oversight, and an attitudinal and ethical value dimension covering scientific integrity, fairness, and academic honesty. The teacher designs guardrails, judges deviations, and decides when to intervene, the authors' [[teacher-role|repositioned expertise]]. Constructivism sets the goal of conceptual reconstruction, cognitive load theory caps how much AI text learners receive, and sociocultural theory sets the fading schedule.

## Physics as the test case for disciplinary fidelity

[[physics-education|Physics]] works across verbal, diagrammatic, graphical, mathematical, and simulation-based forms, while current LLMs are text-based and limited in precise multimodal reasoning, so integration must preserve representational fluency. Models generate from statistical patterns rather than causal understanding or experimental data, so students need explicit epistemic vigilance.

Two constraint-based templates target named misconceptions (larger impact force means larger interaction force; stationary objects feel no interaction force), one Socratic and one corrective, neither allowed to print conclusive definitions. During the pilot, three cases of LLM physical hallucinations appeared and were corrected on the spot with a spring scale demonstration, illustrating [[hallucination-risk]] and the teacher's calibration role.

## What the pilot can and cannot show

The trial ran in a single 45-minute lesson with 36 Grade 9 students (19 boys, 17 girls, aged 14 to 16) at a public [[secondary-education|junior high]] school in Baotou, Inner Mongolia; pre-test data showed over 65% held typical misconceptions. A locally deployed Qwen-7B model replaced a commercial chatbot, and the teacher manually revised AI-drafted materials.

Measurement combined a 5-item conceptual test (Cronbach's alpha of 0.78), a 3-item 5-point perception survey (alpha of 0.72), and an observation checklist with interrater agreement of 0.89. Pretest M = 2.11, SD = 1.07 against posttest M = 3.89, SD = 0.90, with t(35) = 6.42, p < 0.001 and d = 1.32. All survey items scored at or above 4.1, and 91.7% of students were observed following the reason-first rule. The authors read these results as feasibility evidence only: the gain cannot be attributed to the LLM alone.

## What this means for practice

- **Instructors.** Require a written reasoning attempt before unlocking AI hints, and keep a demonstration ready for errors the model produces.
- **Instructional designers.** Build the guardrail into the interface, so hints-only interaction and pop-up warnings are enforced.
- **Assessment designers.** Treat AI scoring as a draft a teacher inspects for construct-irrelevant variance, especially on nonstandard explanations.
- **Curriculum designers.** Protect diagrams, graphs, and experimental work from being replaced by text-only AI explanations in physics units.
- **Researchers.** Run controlled, multi-topic, multi-model trials before treating the pretest-posttest gain as an effect.

## Limitations

- The pilot had 36 students in one class with no control group, so the score gain cannot be attributed to the LLM.
- It covered a single 45-minute lesson on Newton's Third Law, with no follow-up to test retention.
- Compliance was judged by the instructor who taught the class, with no blind assessment, leaving social desirability unaddressed.
- The 5-item test and 3-item survey are short, self-compiled instruments that need refinement for formal assessment.
- Only one locally deployed model, Qwen-7B, was tested, so cross-model adaptability is unknown.
- The authors acknowledge that uneven hardware between urban and rural [[k-12|schools]] could widen the resource gap.

## Citation

Zhu, H., Liu, W., & Shi, Q. (2026). [A framework for integrating large language models in secondary physics education: practical design, opportunities, risks, and pedagogical principles](https://doi.org/10.3389/feduc.2026.1874510). Frontiers in Education, 11, 1874510.
