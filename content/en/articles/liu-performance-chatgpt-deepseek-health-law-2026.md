---
title: "Performance of ChatGPT-o1 and DeepSeek-R1 on the health law related questions in the Chinese national licensing examination: a comparative study"
created: "2026-12-21T16:41:21-05:00"
updated: "2026-12-21T16:41:21-05:00"
published: "2026-03-05"
type: article
authors: ["Jihui Liu", "Qingtian Zhu", "Yadong Fan", "Chenchen Yuan", "Xiaowu Dong", "Chengpeng Li", "Weiwei Chen", "Guotao Lu"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1749606"
source_url: "https://doi.org/10.3389/feduc.2026.1749606"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, benchmark]
discipline: [medical education]
level: [higher ed]
audience: [medical educators, researchers]
technology: [generative-ai, llm]
assessment: [assessment]
ethics: [hallucination-risk, multilingual-learning]
sources: ["raw/papers/liu-performance-chatgpt-deepseek-health-law-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment, benchmark, curriculum-design, generative-ai, hallucination-risk, legal-education, llm, medical-education, multilingual-learning, open-source, professional-training, quantitative-research, rag]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Liu et al. (2026) compared two reasoning-oriented [[generative-ai|generative AI]] [[llm|large language models]], DeepSeek-R1 and ChatGPT-o1, on health law questions from the Chinese National Medical Licensing Examination. The study asked whether [[multilingual-learning|a model developed with strong Chinese-language training data]] would answer jurisdiction-specific legal items more accurately than an English-first model, treating the licensing [[assessment|examination]] as a [[benchmark]] of applied legal knowledge. Each model received the same Chinese multiple-choice items through independent API calls with an identical English system prompt, and responses were scored against official answers with attention to [[hallucination-risk|fabricated or evasive answers]]. In a [[quantitative-research|quantitative comparison]], DeepSeek-R1 reached 93.5% accuracy, ahead of ChatGPT-o1 in most legal categories. The authors interpret the gap as evidence that training exposure to Chinese legal and examination corpora matters more than general reasoning ability, though the design tested recall rather than case interpretation. For [[medical-education|medical education]], the result favors careful validation of any model used to support examination preparation or item review.

## Key Findings
1. DeepSeek-R1 answered health law questions in the Chinese national licensing examination more accurately than ChatGPT-o1 overall.
2. DeepSeek-R1 held a significant lead in medical institutions, infectious disease prevention, malpractice liability and pharmaceutical regulation.
3. ChatGPT-o1 was weakest in pharmaceutical regulation, where it imported thresholds from outside the Chinese regulatory system.
4. The two models performed comparably on blood donation and maternal and child health law.
5. DeepSeek-R1 returned one option for every item and never declined to answer, while ChatGPT-o1 occasionally offered several options or said it did not know.
6. DeepSeek-R1 reached perfect accuracy in several small domains, including public health emergencies and occupational disease control.

## Design and scoring
Liu et al. drew 400 health law questions at random from the official CNMLE guidebook. All were single-choice items with five options (A to E). The largest categories were the legal framework for health professionals, with 72 questions (18.0%), medical institutions, with 60 (15.0%), and infectious disease prevention, with 56 (14.0%). Health law is a small part of the examination, roughly 15 questions, a fact relevant to [[medical-education|medical education]].

Both models were queried on July 19th 2025 through stateless API calls: ChatGPT-o1 used the o1-2024-12-17 snapshot and DeepSeek-R1 the DeepSeek-R1-0528 version. Settings were fixed at Temperature = 0.0, Top-p = 0.95 and Max Tokens = 512. Each item carried the same English prompt asking the model to choose the best answer without explanation and say "I do not know" rather than invent one; the items themselves stayed in Chinese. McNemar's test compared paired accuracy at p < 0.05.

## Where the difference appears
DeepSeek-R1 answered 374 of 400 items correctly (93.5%) and ChatGPT-o1 318 (79.5%), p < 0.001. ChatGPT-o1 gave 82 incorrect responses (20.5%), including more than one option in 2 cases and "I don't know" in 1; DeepSeek-R1 always returned a single option and never declined.

DeepSeek-R1 was significantly more accurate on medical institutions (95.0% against 83.3%, p = 0.039), infectious disease prevention (98.2% against 87.5%, p = 0.031), malpractice liability (92.4% against 77.3%, p = 0.021) and pharmaceutical regulation (93.4% against 63.0%, p < 0.001). Blood donation (76.7% and 90.6%, p = 0.146), maternal and child health (73.0% and 84.6%, p = 0.250) and health professionals (84.7% and 93.0%, p = 0.146) were not significantly different. Categories with fewer than 20 questions were not tested; there DeepSeek-R1 reached perfect accuracy in public health emergencies, occupational disease control and mental health.

## Language, jurisdiction and training data
Health law items reward exact statutory recall: retention periods, percentage thresholds, administrative classifications. Asked how long emergency prescriptions must be kept, ChatGPT-o1 said 2 years and DeepSeek-R1 said 1 year, which matches Chinese prescription measures. Asked for the bacterial resistance threshold above which empirical antimicrobial use needs caution, ChatGPT-o1 said 20% and DeepSeek-R1 said 40%, the Chinese administrative standard; the authors note that US law sets no such fixed threshold.

ChatGPT-o1 also sometimes chose answers aligned with FDA or EMA rules instead of the Chinese National Medical Products Administration system, whereas DeepSeek-R1 matched Chinese statutory wording. The authors read this as a question of fit rather than raw intelligence: DeepSeek-R1, trained in both Chinese and English, likely saw more Chinese legal and examination text, while ChatGPT-o1 leaned on cross-lingual reasoning that can miss local rules. Context supports the reading: on the USMLE, DeepSeek-R1 trailed ChatGPT-o1 (92% against 95%, p = 0.04). DeepSeek is nearly free and [[open-source|open-source]], against subscription pricing reported at up to \$200 per month. This matters for [[legal-education|legal education]] and [[professional-training|professional training]].

## What this means for practice
- **Medical educators.** Treat model choice as a jurisdiction question. The same prompt and item set can favor different models across content domains, so check performance on local law items before recommending a tool.
- **Assessment designers.** Use licensing-style items as a validation benchmark for models entering test preparation, and add case-based and open-ended items so single-choice recall is not the only signal.
- **Curriculum designers.** Because errors cluster on numeric thresholds and administrative rules, direct [[curriculum-design|curriculum design]] toward current statutes and authoritative updates, and teach learners to verify answers against official sources.
- **Institutions.** Open-source availability and lower cost make local deployment feasible, but legal content changes often, so pair adoption with [[rag|retrieval from current regulations]] and human review.
- **Researchers.** Extend comparisons across languages, prompt languages and model versions, and evaluate reasoning quality, not only answer accuracy.

## Limitations
- The evaluation used only multiple-choice questions, which cannot capture open-ended legal reasoning or case-based interpretation.
- The study scored answer accuracy only and did not assess explanation quality.
- All items came from one national examination and one snapshot date (July 19th 2025), so results may not generalize to other jurisdictions or later model versions.
- An English system prompt was used for Chinese questions; the authors note that same-language prompting may change performance.
- Several categories contained fewer than 20 questions, so statistical comparisons were not applicable, and the design includes no human examinee or retrieval-augmented baseline.

## Citation

Liu, J., Zhu, Q., Fan, Y., Yuan, C., Dong, X., Li, C., Chen, W., & Lu, G. (2026). [Performance of ChatGPT-o1 and DeepSeek-R1 on the health law related questions in the Chinese national licensing examination: a comparative study](https://doi.org/10.3389/feduc.2026.1749606). Frontiers in Education, 11, 1749606.
