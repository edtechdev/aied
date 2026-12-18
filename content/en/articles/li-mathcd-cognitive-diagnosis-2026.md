---
title: "MathCD: A Benchmark Dataset for Cognitive Diagnosis with Semantic Information"
created: "2026-12-16T16:18:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Xueyi Li", "Youheng Bai", "Tengteng Cheng", "Mingliang Hou", "Teng Guo", "Jiaqi Zheng", "Yongdong Wu", "Zitao Liu"]
venue: "NeurIPS 2026"
published: "2026-12-09"
source_url: "https://openreview.net/forum?id=XhTjbnmlac"
sources: ["raw/papers/li-mathcd-cognitive-diagnosis-2026.md"]
confidence: high
evidence_context: educational
foundations: [ai-education]
technology: [llm, student-modeling, learning-analytics]
assessment: [educational-measurement]
methods: [benchmark, quantitative-research]
discipline: [math education]
level: [k 12, primary education, middle school]
audience: [researchers, educational technology developers, learning analytics designers, assessment designers]
page_kind: [evaluation]
research_method: [instrument development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Li et al. (2026) release MathCD, a [[math-education|school-mathematics]] [[cognitive-diagnosis|cognitive diagnosis]] dataset that adds natural-language meaning to ordinary student–exercise interaction logs across elementary and middle-school grades. The dataset provides exercise text, knowledge-concept text, answers, selected responses, and difficulty ratings. The authors evaluate conventional cognitive-diagnosis models and foundation [[llm|LLMs]]: semantic information improves several diagnostic models, while LLMs show emerging but unstable response prediction and only coarse difficulty discrimination. MathCD is useful because it makes the text-rich side of [[learning-analytics|learning analytics]] available to models that previously saw only integer IDs.

## Key Findings

1. **Semantic information is the point.** Most cognitive-diagnosis datasets reduce students, exercises, and knowledge concepts to identifiers; MathCD keeps the exercise stem, concept descriptions, answer, student response, and difficulty.
2. **It is a substantial K–12 dataset.** MathCD covers 2,197 students, 46,425 exercises, 3,257 knowledge concepts, and 106,212 student–exercise interactions in three subsets.
3. **It covers multiple grade bands and languages.** Grade3 is third-grade mathematics in English; Math50k covers grades 4–5 in Chinese; and MidMath covers grade 7 in Chinese.
4. **Semantic models improve on ID-only models.** KSCD is the strongest identifier-based model on AUC, reaching 0.7397 on Grade3, 0.7263 on Math50k, and 0.7378 on MidMath; adding semantic embeddings raises KaNCD to 0.7426, 0.7311, and 0.7574.
5. **LLMs show only partial diagnostic skill.** Foundation LLMs show emerging correctness and option-prediction ability, but longer interaction histories do not consistently improve them; option prediction is harder than binary correctness.
6. **Difficulty discrimination is coarse.** LLMs outperform an all-positive baseline when exercise difficulty differs substantially, but their accuracy drops when the difficulty gap is small.

## What is in MathCD

Cognitive diagnosis tries to infer which knowledge concepts a student has mastered from their history of exercise responses. Conventional datasets represent each student, exercise, and knowledge concept as an integer, which makes it hard to test whether a model can use the meaning of the mathematics. MathCD preserves the interaction structure but adds six kinds of semantic information: exercise text, knowledge-concept text, answer text, response text, exercise type, and exercise difficulty. It remains compatible with identifier-based models while also supporting text-aware models and LLM evaluations.

The dataset comes from a K–12 online learning platform in China. Its three subsets have different purposes. Grade3 contains third-grade exercises translated from Chinese into English by the platform, giving a small English-language subset (534 students and 24,862 interactions). Math50k contains fourth- and fifth-grade mathematics in Chinese (962 students and 50,936 interactions). MidMath contains seventh-grade mathematics in Chinese (701 students and 30,414 interactions). Each interaction retains the student's selected answer option, so the data can be used to study not just whether a student was right but which distractor they chose. The authors report that the interaction histories are right-skewed, with many students contributing short histories and a smaller number contributing very long ones. That distribution matters for [[educational-measurement|educational measurement]]: a model that looks strong on average may be relying on a few well-observed students.

The paper also documents data privacy and consent. It says data collection followed the platform's user agreement and privacy policy, the data underwent internal compliance review, and the authors checked textual fields to reduce exposure of names, phone numbers, email addresses, school names, and home addresses. No additional institutional ethics approval was required under the applicable policies. The dataset is released with a CC BY 4.0 license and code/data documentation in the project repository.

## What the experiments show

The benchmark compares nine conventional cognitive-diagnosis models, including DINA, IRT, MIRT, NeuralCDM, RCD, HyperCDM, ORCDF, KSCD, and KaNCD. On the identifier-only setting, neural models generally outperform traditional psychometric models on AUC and accuracy. KSCD achieves the best AUC on all three subsets, while KaNCD is best or second-best on several metrics, a pattern the authors interpret as evidence that explicitly modeling knowledge structure helps estimate student knowledge states.

The semantic-information ablation is the paper's main result. Adding embeddings from exercise and knowledge-concept text improves IRT on AUC and RMSE across all three datasets, and improves KaNCD beyond its already strong identifier baseline. The best semantic KaNCD configurations reach AUC scores of 0.7426, 0.7311, and 0.7574 on Grade3, Math50k, and MidMath. For KSCD, additive fusion helps across all three subsets, while concatenation is less reliable. This is a concrete contribution for [[learning-analytics|learning analytics]]: the gain is not from a new diagnostic architecture alone but from making the educational content legible to the model.

The LLM evaluation is more exploratory. The authors test five foundation models on correctness prediction, option prediction, and relative difficulty discrimination. LLMs show emerging ability on correctness and option prediction, but longer histories do not consistently help; the paper suggests that additional history can introduce noise or make it harder for an LLM to extract the relevant student state. Option prediction is generally harder than correctness because the model must identify the likely distractor. On difficulty discrimination, all five LLMs beat a trivial all-positive baseline, and accuracy rises when the difficulty gap between the two exercises is large, but performance is limited for close pairs. The authors caution that prompt-based inference without fine-tuning is not direct evidence of accurate knowledge-state estimation.

## Scope and limitations

The authors are explicit that MathCD reflects the natural imbalance of real-world educational data: exercise difficulty, interaction length, and correctness rates are unevenly distributed, which can affect training and evaluation for underrepresented knowledge concepts. The experiments follow the conventional interaction-level setting and do not test generalization to unseen students, exercises, or knowledge concepts. Semantic information improves performance in several settings, but the robustness of the gains to noisy annotations and different text encoders remains untested. The foundation-LLM evaluation uses prompt-based inference without task-specific adaptation, and the authors note that they did not include controlled comparisons with exercise-only inputs or shuffled student histories, making it difficult to determine how much LLMs use student-specific information. Consequently, the LLM results should be read as evidence of potential, not as a validated student-diagnosis system.

These limits point to a useful research agenda rather than a flaw in the dataset. Future work can test semantic-enhanced diagnosis under cold-start and unseen-student conditions, compare text encoders, add noisy-annotation stress tests, and adapt foundation models with task-specific training. For practitioners, MathCD does not yet offer a diagnostic tool to deploy; it offers a public testbed for asking whether a model's judgments about student knowledge survive real-world imbalance.

## What this means for practice

- **Learning analytics designers.** Keep the semantic content of exercises and knowledge concepts available when building student models; identifier-only pipelines discard information that can improve diagnosis.
- **Math curriculum leaders.** Use grade-banded datasets like MathCD to test whether a diagnostic model behaves consistently across elementary and middle-school content.
- **Researchers.** Evaluate generalization to unseen students, exercises, and knowledge concepts, and report performance on underrepresented knowledge concepts rather than only aggregate AUC.
- **Educational technology developers.** Treat LLM response prediction as a prompt-based baseline, not a diagnostic conclusion; fine-tuning and controlled ablations are still needed before using LLM predictions to guide instruction.

## Limitations

- MathCD reflects natural imbalance in exercise difficulty, interaction length, and correctness rates, which can affect underrepresented knowledge concepts.
- The experiments use an interaction-level setting and do not evaluate generalization to unseen students, exercises, or knowledge concepts.
- The robustness of semantic gains to noisy annotations and different text encoders remains untested.
- The foundation-LLM evaluation uses prompt-based inference without task-specific adaptation or controlled comparisons with exercise-only inputs and shuffled student histories.

## Citation

Li, X., Bai, Y., Cheng, T., Hou, M., Guo, T., Zheng, J., Wu, Y., & Liu, Z. (2026). [*MathCD: A Benchmark Dataset for Cognitive Diagnosis with Semantic Information*](https://openreview.net/forum?id=XhTjbnmlac). Advances in Neural Information Processing Systems (NeurIPS 2026), Evaluations and Datasets Track.
