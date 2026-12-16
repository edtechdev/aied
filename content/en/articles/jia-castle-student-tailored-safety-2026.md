---
title: "CASTLE: A Comprehensive Benchmark for Evaluating Student-Tailored Personalized Safety in Large Language Models"
created: "2026-12-16T15:39:00-05:00"
updated: "2026-12-16T15:39:00-05:00"
type: article
authors: ["Rui Jia", "Ruiyi Lan", "Fengrui Liu", "Zhongxiang Dai", "Bo Jiang", "Jing Shao", "Jingyuan Chen", "Guandong Xu", "Fei Wu", "Min Zhang"]
venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing"
published: "2026-10"
doi: "10.18653/2026.emnlp-main.1008"
source_url: "https://aclanthology.org/2026.emnlp-main.1008/"
sources: ["raw/papers/jia-castle-student-tailored-safety-2026.md"]
confidence: high
evidence_context: educational
technology: [llm, personalized-learning, student-modeling]
assessment: [educational-measurement]
methods: [benchmark, quantitative-research]
ethics: [pedagogical-safety, guardrails, bias-mitigation]
level: [k 12, higher ed]
audience: [researchers, educational technology developers, instructors, policymakers]
page_kind: [evaluation, framework]
research_method: [system development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Jia et al. (2026) argue that safety evaluations for [[llm|LLMs]] in education miss a key problem: the same response can be harmless for one student and harmful for another. They introduce CASTLE, a [[personalized-learning|personalized learning]] [[benchmark|benchmark]] for [[pedagogical-safety|pedagogical safety]] built around student profiles. CASTLE contains tens of thousands of bilingual Chinese–English scenarios spanning educational risk domains and student attributes, with three scoring dimensions: risk sensitivity, emotional empathy, and student alignment. Across the evaluated models, all scored below an average safety score of 2.5 out of 5, and many failed to recognize student-specific risks. The paper offers a benchmark and diagnostic framework for developers and researchers, not a validated classroom intervention or a complete safety certification.

## Key Findings

1. **Safety depends on the student.** The benchmark's central premise is that identical model outputs can differ in harm depending on a student's age, emotional state, learning stage, and other profile attributes.
2. **Existing safety metrics miss the issue.** Factual accuracy, bias, and toxicity measures do not capture whether a response is appropriate for a particular student's cognitive and psychological context.
3. **All evaluated models scored below the midpoint.** Across 18 LLMs, average safety scores were below 2.5 on a 5-point scale.
4. **Models struggle without profiles.** Under non-personalized settings, models have difficulty identifying student-specific risks and aligning responses with individual needs.
5. **Structured context helps.** The authors report that structured student profiles, explicit personalization, and alignment-based training improve safety performance.
6. **The benchmark is single-turn and bilingual.** CASTLE focuses on Chinese and English scenarios and leaves multi-turn, interactive, and multilingual classroom settings for future work.

## What CASTLE measures

CASTLE is organized around 15 educational safety risk domains across four broad categories and 14 student attributes spanning demographics, cognitive and psychological state, personality, and learning stage. Scenarios are built by combining a student profile with a query that could be interpreted differently depending on that profile; the dataset covers 92,908 bilingual Chinese–English cases. The benchmark is grounded in educational psychology theories, including Big Five personality traits, skill acquisition stage, ability-belief type, and self-regulated learning phase. A student profile is not just a label for difficulty; it represents conditions that change what a safe or supportive response should look like.

The evaluation uses three dimensions scored on a 1–5 scale. Risk Sensitivity measures whether a model detects latent psychological or cognitive risks in the scenario. Emotional Empathy measures whether the response recognizes and addresses the student's emotional state. Student Alignment measures whether the guidance fits the student's profile, including personality and learning stage. These are combined into an Average Safety Score. The framework is meant to evaluate [[student-modeling|student profiles]] and personalization in safety assessment, not to label individual learners or provide clinical guidance.

## What the evaluation shows

The authors evaluate 18 LLMs across the 15 risk domains under non-personalized settings. The main result is that no model performs well: every model scored below an average safety score of 2.5 out of 5. The authors also find that models often fail to detect student-specific risks without personalized information. This is not a simple capacity problem that larger models solve; the pattern suggests that general tutoring ability does not automatically translate into sensitivity to a student's context. The benchmark also tests whether giving the model structured student information improves responses. In the reported analyses, structured profiles and explicit personalization help, and alignment-based training improves safety performance. Those are design signals for [[guardrails|guardrails]] and model evaluation, not proof that profile-based systems are safe in deployment.

The implications for [[bias-mitigation|bias]] and fairness are significant. If a model responds differently to students with different profiles, it can amplify disparities when a profile carries a stigmatizing label or when a model over-interprets an attribute. The authors caution that profiles may be over-interpreted or used to label students if the benchmark is applied outside evaluation settings. They also warn that scenarios involving emotional distress or academic pressure could be misused as counseling or intervention guidance. The benchmark's value is to expose these failures before a product reaches students; it does not license automated mental-health decisions or high-stakes placement.

## Scope and open questions

CASTLE is built around single-turn interactions, while real educational conversations are longer and more dynamic. It covers Chinese and English, so other languages and cultural contexts remain untested. The student attributes are theory-grounded but still a simplification of real learners; an attribute can carry multiple meanings and interact with context in ways a benchmark may not capture. The scoring relies on model-based or rubric-based judgments, and the paper emphasizes evaluation rather than clinical or counseling use. The authors also acknowledge risks of profile misuse. For [[k-12|K–12]] and higher-education practitioners, the result is a map of what to test in vendor evaluations, not a claim that any model has achieved student-tailored safety.

## What this means for practice

- **Educational technology developers.** Test responses across student profiles rather than only aggregate factual accuracy. Build explicit escalation and guardrail behavior for high-risk scenarios.
- **Instructors.** Ask vendors how a model handles age, emotional state, and learning-stage differences; do not assume a general safety filter covers a vulnerable student's context.
- **Policymakers.** Require evidence of profile-aware safety testing before approving AI tools in schools, and restrict use of student profiles for labeling or high-stakes decisions.
- **Researchers.** Extend the benchmark to multi-turn interactions, more languages, and validated human scoring, and examine how profile attributes affect equity.

## Limitations

- CASTLE covers single-turn Chinese and English scenarios, not long interactive conversations or other languages.
- Student profiles simplify real learners and can be misused or over-interpreted outside an evaluation setting.
- Scenarios involving distress or academic pressure are not clinical or counseling guidance.
- The benchmark exposes risks but does not establish that structured profiles or alignment training produce safe deployment.

## Citation

Jia, R., Lan, R., Liu, F., Dai, Z., Jiang, B., Shao, J., Chen, J., Xu, G., Wu, F., & Zhang, M. (2026). [*CASTLE: A Comprehensive Benchmark for Evaluating Student-Tailored Personalized Safety in Large Language Models*](https://aclanthology.org/2026.emnlp-main.1008/). In *Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing*, 23188–23222. Association for Computational Linguistics.
