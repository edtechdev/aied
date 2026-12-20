---
title: "Do large language models hallucinate more in Uzbek? A cross-lingual measurement of factual reliability and its implications for non-English higher education"
created: "2026-12-20T10:36:41-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Bekhzod Olimov", "Botirjon Axmedov", "Bakhtiyorjon Kh. Omonov", "Azizbek T. Begmatov", "Dildora S. Aliyeva", "Usmonkhuja T. Tursunkhujaev", "Alisher A. Parmonov", "Nigoraxon M. G’opporova", "Vazira Q. Abdullayeva", "Nilufarxon B. Xalilova"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1929327"
source_url: "https://doi.org/10.3389/feduc.2026.1929327"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [researchers, administrators, instructors]
foundations: [ai-literacy, critical-thinking]
technology: [generative-ai]
ethics: [equity-in-ai-education]
sources: ["raw/papers/olimov-uzbek-llm-hallucination-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, equity-in-ai-education, higher-ed, llm]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Olimov et al. (2026) measure factual reliability across languages by testing eight open-weight [[llm|large language models]] on 100 verifiable factual questions in English, Russian and Uzbek. Responses were scored with a deterministic answer-key procedure. The factual error rate increased monotonically with the resource level of the query language: 3.5% in English, 10.9% in Russian and 15.9% in Uzbek. The gap appeared in nearly every model, though its size varied substantially: smaller models had much higher Uzbek error rates, while language-adapted checkpoints that were continued-pretrained or fine-tuned on Uzbek closed most of the gap. The authors argue that students querying off-the-shelf models in Uzbek are several times more likely to receive an incorrect fact than their English-speaking peers, and they call for auditing per-language reliability before classroom deployment. The authors also show that the language gap is not fixed: models adapted to Uzbek reduced it substantially, which makes language-specific evaluation a practical design requirement.

## Key Findings
1. Factual error rates increased as the resource level of the query language decreased: English, then Russian, then Uzbek.
2. The gap was present in nearly every model, though its size varied across models.
3. Smaller models had much higher Uzbek error rates than larger or language-adapted models.
4. Language-adapted models reduced the Uzbek error rate almost to the level of their English reliability.
5. The authors frame the result as an equity and academic-integrity concern for non-English higher education.
6. Off-the-shelf models should be audited per language before classroom deployment.

## What the study measured
This is a controlled, reproducible benchmark rather than a classroom intervention. The authors selected 100 verifiable factual questions and asked eight open-weight models to answer them in three languages. A deterministic answer key made the scoring consistent across languages and models. That design isolates one aspect of model behavior—the accuracy of factual recall—from other aspects such as reasoning, writing quality or bias. The trade-off is that the results do not directly tell us how students would use the models in a real assignment, or how often they would notice and check an error.

The central finding is a language-resource gradient. Uzbek, an agglutinative and comparatively low-resource Turkic language, produced more factual errors than Russian and English. The paper also shows that the gap is not intrinsic to the language: checkpoints adapted to Uzbek performed much better. That distinction is important for [[ai-literacy]]. A student who learns that "the AI is bad at Uzbek" may conclude that the tool is unusable; a student who learns that "the model has not been trained or adapted for this language, and you should choose a language-adapted model" has a more actionable understanding. For [[equity-in-ai-education]], the finding is that access to a model is not the same as access to a reliable model.

## What it means for non-English higher education
For [[higher-ed]] institutions, the paper suggests a practical audit before deployment: test a sample of factual questions in each language of instruction, compare error rates, and record model version and adaptation. That is a simple quality-assurance step that could be built into procurement or course design. For [[critical-thinking]], the result also supports a classroom rule about verification: when a model answers in a lower-resource language, ask for a source, check the fact and compare with a reference the instructor trusts. The paper's answer-key method is a useful model for a classroom exercise in which students test a model against questions they can verify.

The study's limitations are clear. It measures 100 factual questions, not open-ended reasoning or curriculum-specific knowledge. The models are open-weight models; a proprietary system may have different language coverage. The authors publish their questions, code and outputs, which makes the study unusually transparent, but the results still need replication with other domains and languages. For a university, the responsible conclusion is not that Uzbek students should avoid AI; it is that they need both access to adapted models and the critical ability to check what a model tells them.

## What this means for practice
- **Instructors.** Include a short verification exercise in which students test a model's factual claims in the language of instruction.
- **Institutional technology teams.** Ask vendors for per-language error rates and test a sample of questions before campus deployment.
- **Administrators.** Treat language-adapted models and language-specific auditing as equity requirements, not optional features.
- **Researchers.** Replicate the benchmark with curriculum-specific questions and proprietary models, and test whether verification training improves student detection.

## Limitations
- The study measures 100 factual questions, not complex reasoning, writing or subject-specific knowledge.
- The models are open-weight models, so results may not generalize to proprietary systems.
- The study does not observe student use or learning outcomes; the educational implications are inferred from model performance.
- Language adaptation helps on this benchmark, but the study does not establish how much training data or adaptation is needed for other languages.

## Citation

Olimov, B., Axmedov, B., Omonov, B. K., Begmatov, A. T., Aliyeva, D. S., Tursunkhujaev, U. T., Parmonov, A. A., G’opporova, N. M., Abdullayeva, V. Q., & Xalilova, N. B. (2026). [Do large language models hallucinate more in Uzbek? A cross-lingual measurement of factual reliability and its implications for non-English higher education](https://doi.org/10.3389/feduc.2026.1929327). Frontiers in Education, 11, 1929327.
