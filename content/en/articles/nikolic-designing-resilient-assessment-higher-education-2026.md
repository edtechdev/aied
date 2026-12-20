---
title: "Designing AI-resilient assessment in higher education: a four-pillar conceptual framework"
created: "2026-12-20T17:39:24-05:00"
updated: "2026-12-20T17:39:24-05:00"
published: "2026-07-16"
type: article
authors: ["Dragan Nikolić", "Marijana Basta Nikolić"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1841682"
source_url: "https://doi.org/10.3389/frai.2026.1841682"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [medical education]
level: [higher ed]
audience: [assessment designers, faculty developers, instructors, medical educators]
technology: [generative-ai]
assessment: [assessment-validity, authentic-assessment, oral-assessment, process-oriented-assessment]
ethics: [ai-use-disclosure]
sources: ["raw/papers/nikolic-designing-resilient-assessment-higher-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-use-disclosure, assessment-validity, authentic-assessment, equity-in-ai-education, generative-ai, higher-ed, oral-assessment, process-oriented-assessment, rubrics]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Nikolić and Basta Nikolić (2026) propose a conceptual framework for [[higher-ed|higher education]] assessment that stays valid when students can use [[generative-ai]]. Rather than relying on detection, they derive four pillars from Messick's unified validity framework: process documentation, oral defense, authentic task design, and transparent AI-use policies tied to intended learning outcomes. The argument rests on an [[assessment-validity]] gap, where polished submissions fail to show the reasoning a program claims to certify. Each pillar answers a specific threat (invisible process, pre-prepared output, generic tasks, ambiguous expectations) through [[process-oriented-assessment]], [[oral-assessment]], [[authentic-assessment]], and [[ai-use-disclosure]]. The authors supply a rubric model, oral defense protocol, graduated AI-use taxonomy, and vulnerability audit tool, illustrated mainly in health sciences education. They stress that these are design instruments, not validated psychometric tools, and that the framework is resilient rather than AI-proof. The contribution is a deductive, operational alternative to inductive lists of good practice, with effectiveness still to be tested.

*This page summarizes a conceptual paper. It reports no new data: the authors derive four assessment pillars from validity theory and propose design tools for future empirical evaluation.*

## Key Findings

1. Detection tools are an unreliable basis for integrity decisions because accuracy varies by writing style and they misclassify non-native English writers.
2. The authors reframe the problem as an assessment validity gap between what a submission measures and what a program expects graduates to demonstrate.
3. The pillars are derived from validity theory, so each answers a named threat to inference rather than a general recommendation.
4. Process documentation and oral defense count as evidence of engagement and ownership, not proof of independent authorship.
5. The framework offers transferable tools, including a rubric model, graduated AI-use taxonomy, and vulnerability audit for local program review.
6. Feasibility is addressed through workload estimates, random sampling, and alternative verification formats for students who cannot complete an oral defense.
7. The authors concede each pillar can be circumvented and rely on the combined architecture, plus second-order safeguards, for resilience.

## From detection to validity

The paper opens by reviewing what detection can and cannot do. In the cited evaluations, false-positive rates exceeded 20% on some samples, and non-native English writing was systematically misflagged. Detection also invites an evasion cycle in which paraphrasing outpaces classifiers, and it leaves the deeper question untouched: whether the assessment measures the construct the program cares about. The authors name this the assessment validity gap and tie it to construct validity, where the test is whether evidence supports the intended inference, not whether a tool has been excluded.

The derivation is deductive: each threat is paired with an evidentiary gap and a response, so an invisible process calls for process documentation, pre-prepared output for oral defense, generic tasks for authentic design, and ambiguous expectations for policy. A comparison with four prior frameworks coded pillar presence, with inter-rater agreement of 87.5% before discussion; the authors note that self-coding their own framework is a potential bias.

## The design instruments

The [[rubrics]] model weights reasoning and oral defense most heavily and product quality least, since the product is the dimension most easily substituted by generated text. Weight ranges are menu options, with a worked example and an accommodation note allowing the oral weight to be redistributed or replaced.

The oral defense protocol has three phases (warm-up, probing from the student's own process record, extension to a novel case) and runs about 10 min per student. For 100 students that is approximately 17 h of assessment time before preparation and moderation. A graduated policy attaches disclosure requirements to prohibited, guided and permitted levels, and a six-question audit tool converts vulnerability ratings into redesign actions. The indicators are described as heuristic design markers for comparative [[assessment-validity]] work rather than validated cutoffs.

## Costs, accessibility and an equity tension

Implementation is not free. The authors weigh oral defense workload against time now spent on misconduct investigations and describe random sampling of a subset as a way to bound cost, conceding that it weakens deterrence and leaves unsampled students assessed on fewer pillars.

Accessibility is the sharpest tension. Oral defense can disadvantage students with speech or hearing impairments, severe anxiety, or a second-language burden, and the paper names an [[equity-in-ai-education|equity paradox]]: replacing [[academic-integrity]] checks based on detector false positives may shift disadvantage onto the same students through oral performance. Three alternatives are proposed (written viva, asynchronous video defense, extended portfolio verification), with equivalent criteria and monitoring for differential outcomes.

The self-critique extends to AI itself: fabricated revision histories, real-time coaching and better multimodal reasoning could erode each pillar. Time-stamped drafting, proctored defense, local unpublished data and policy monitoring are offered, with the admission that no design is permanently invulnerable.

## What this means for practice

- **Assessment designers.** Audit existing tasks with the vulnerability questions, then rebalance weights toward reasoning and process evidence rather than polish.
- **Instructors.** Stage submissions and keep revision logs so probing questions can draw on a student's own record.
- **Medical educators.** Simulated encounters and case defenses suit the framework, provided assessors are trained for consistent probing.
- **Administrators.** Budget assessor time for oral components, plan accommodation routes, and expect examination regulations to need amendment.
- **Faculty developers.** Prepare assessors to run fair oral examinations and to spot strategic compliance in process documents.

## Limitations

- The framework is conceptual and has no empirical validation, reliability data, or outcome comparison against conventional assessment.
- The tools and indicators are heuristic and self-coded, with no evidence of independent inter-rater agreement.
- Examples come mainly from health sciences and engineering; cross-disciplinary validation is untested.
- Equity effects for disabled, multilingual, and online students are acknowledged but not resolved.
- Adoption depends on leadership, regulatory change, and faculty development the paper does not specify.

## Citation

Nikolić, D., & Basta Nikolić, M. (2026). [Designing AI-resilient assessment in higher education: a four-pillar conceptual framework](https://doi.org/10.3389/frai.2026.1841682). Frontiers in Artificial Intelligence, 9, 1841682.
