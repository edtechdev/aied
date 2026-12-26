---
title: "An Expert-Facing Agentic XAI–Contextual RAG Framework for Evidence-Grounded Student Depression and Anxiety Screening"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/batal-xai-rag-student-depression-screening-2026.md"]
authors: ["Mossab Batal", "Mohamed Tabaa", "Sanaa Elfilali", "Hassna Bensag", "Youness Tace", "Sara Ouahabi"]
venue: "Education Sciences"
doi: "10.3390/educsci16122124"
source_url: "https://doi.org/10.3390/educsci16122124"
evidence_context: educational
page_kind: [framework]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [information technology]
level: [higher ed]
audience: [administrators, researchers, faculty developers]
foundations: [human-ai-collaboration]
pedagogy: [well-being]
technology: [machine-learning, rag, llm]
assessment: []
ethics: [explainable-ai, privacy]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Batal et al. (2026) describe an expert-facing pipeline that turns [[machine-learning|machine learning]] screening output for student depression and anxiety into a traceable, cited report. The predictive layer is trained on 63,581 records from the Healthy Minds Study, where nine classifiers separate students above and below [[well-being|screening thresholds]]; XGBoost is carried forward with a ROC-AUC of 0.85. Predictions become a structured case card with [[explainable-ai|TreeSHAP]] attributions, which a planning agent converts into evidence questions for [[rag|hybrid retrieval]], and a second agent drafts the summary for a qualified professional. The system is bounded [[human-ai-collaboration|human–AI collaboration]] under institutional [[privacy|privacy]] controls and keeps a [[human-in-the-loop-ai|human in the loop]]: it diagnoses nothing, initiates nothing, and reports retrospective feasibility. Two experts rated the reports favorably, but evidence grounding scored lowest.

## Key Findings

1. **Nine classifiers landed within a narrow band.** XGBoost posted the highest AUC at 0.85, but paired tests left several rivals indistinguishable, so calibration and stability carried the choice.
2. **The signal leans on concurrent psychosocial correlates.** Dropping academic impairment, flourishing and loneliness together cut ROC-AUC by about seven points, though discrimination stayed above chance.
3. **Three features dominated attribution.** Academic impairment, loneliness and flourishing accounted for roughly 61% of cross-model importance, which describes model reliance rather than causes.
4. **Contextual chunk enrichment retrieved better than plain chunks.** A generated sentence situating each passage in its source document improved ranking, while adding bibliographic metadata alone made retrieval worse.
5. **[[llm|LLM]] query planning bought alignment at a small cost in recall.** Planning raised ranking quality and evidence coverage, but direct retrieval recovered slightly more gold sources.
6. **No report generator led on every dimension.** Gemma 4 produced the best-grounded claims, while the two experts rated evidence grounding lowest.

## Nine classifiers, one narrow band

The sample came from the 2024–2025 Healthy Minds Study: 84,735 U.S. respondents, reduced to 63,581 after requiring completed surveys, a valid screening label and at least 15 of 25 predictors. Of those, 44.9% met the combined PHQ-9 or GAD-7 threshold. Every PHQ-9 and GAD-7 item and derived indicator was excluded from the predictors to block leakage.

Nine models spanned linear, tree-ensemble and deep-tabular families, and all landed between 0.8469 and 0.8532 ROC-AUC. Paired bootstraps showed that only the gaps against logistic regression, random forest, extra trees and DCNv2 clearly excluded zero, and even those were small. The 0.5 threshold was a reference point, not an optimum: at 0.30, sensitivity rose to 0.904 while specificity fell to 0.569. Calibration was sound, with an expected calibration error of 0.033, and five-fold GroupKFold validation that held entire campuses out reproduced the result at 0.856.

## What the models leaned on

Cross-model attribution put academic impairment first at 0.300 normalized importance, then loneliness at 0.169 and flourishing at 0.139, or 60.8% of the total. Financial situation, positive mental health, age, food worry and weekday sleep followed at much lower weights. These are absolute attributions, so the ranking shows what the model depends on, not whether more of a feature raises or lowers predicted risk.

Explanation quality separated the architectures more sharply than accuracy did. Stability scores clustered between 0.965 and 0.972 for tree ensembles, while deep tabular models fell to 0.898 for FT-Transformer and 0.724 for DCNv2. Masking the five top features cut AUC in every model, by about 0.17 for XGBoost and 0.20 for random forest. The paper notes that the masking test never compares the attribution order with random feature subsets, a baseline left for future work.

## From explanation to cited evidence

The [[agentic-ai|agentic]] layer is deliberately narrow. A planning agent reads the case and XAI card and writes scientific questions; a hybrid BM25 and dense retriever returns passages; a report agent assembles them with citations. Across five local models and 50 cases, planners produced valid question sets but differed in coverage: Mistral covered about 84% of top contributors, Llama 3 about 32%.

The corpus held 44 full-text documents and 5,740 chunks. On 70 test queries, LLM-contextualized chunks reached Recall@5 of 0.825 and nDCG@5 of 0.748, against 0.794 and 0.700 for plain chunks; metadata-enriched chunks were worse than plain. In a three-case comparison, Gemma 4 led faithfulness at 0.84 while Qwen 2.5 led relevancy. A 20-case ablation found a trade-off: LLM planning improved nDCG@5 and evidence coverage, while direct retrieval held a small Recall@5 advantage.

Two researchers rated nine cases across five dimensions. Safety and responsible communication scored highest at 4.40, and evidence grounding scored lowest at 3.76, which both raters named as weakest. The authors call the pipeline a prototype: consent or opt-out, institutional custody of identifiers, expert-only access, and no autonomous contact with students. Instructors curious about [[learning-analytics|learning analytics]] of this kind should read it as an architecture demonstration, not a validated triage tool.

## What this means for practice

- **Administrators.** Treat this as a design blueprint, not a procurement option: subgroup fairness was never tested and counselors never ran the workflow, so a pilot needs its own governance and evaluation.
- **Researchers.** Supply the missing baselines: a no-retrieval condition that sends the case card straight to the model, and random-feature masking beside the deletion test.
- **Policymakers.** Require subgroup performance reporting and a stopped-autonomy rule before reports of this kind reach staff; the system is not designed to contact students.
- **Instructors.** Do not route students to a model like this. Its value in a classroom is as a prompt to refer to existing [[student-support-and-success|student supports]], not as a judgment about a student.

## Limitations

- The outcome is a cross-sectional screening threshold, not a diagnosis or a future event, and several retained predictors were measured in the same wave.
- About 21.6% of the initial cohort was dropped for incomplete surveys, which may bias the sample if completion tracks mental-health status.
- No fairness or calibration analysis was run across demographic or institutional subgroups.
- Expert review used two raters and nine cases; the report comparison used three cases with GPT-5 generated references.
- Gemma 4 served as both planner and candidate generator, and judge ratings were not checked against human ratings.

## Citation

Batal, M., Tabaa, M., Elfilali, S., Bensag, H., Tace, Y., & Ouahabi, S. (2026). [*An Expert-Facing Agentic XAI–Contextual RAG Framework for Evidence-Grounded Student Depression and Anxiety Screening*](https://doi.org/10.3390/educsci16122124). *Education Sciences, 16*(12), 2124. https://doi.org/10.3390/educsci16122124
