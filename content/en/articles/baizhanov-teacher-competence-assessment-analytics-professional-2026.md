---
title: "Artificial intelligence and teacher competence: a scoping review of assessment, analytics, and professional development"
created: "2026-12-20T17:23:34-05:00"
updated: "2026-12-20T17:23:34-05:00"
published: "2026-07-27"
type: article
authors: ["Nurseit Baizhanov", "Batyr Sharimbayev", "Zhairan Churbanova", "Akzhan Khaidarova", "Lyazzat Shinetova"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1901449"
source_url: "https://doi.org/10.3389/frai.2026.1901449"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [teacher education]
level: [k 12, higher ed]
audience: [administrators, assessment professionals, instructors, policymakers, researchers]
foundations: [teacher-ai-competency, ai-literacy]
pedagogy: [tpack]
technology: [learning-analytics, machine-learning]
assessment: [assessment-validity]
ethics: [explainable-ai]
institutions: [governance]
sources: ["raw/papers/baizhanov-teacher-competence-assessment-analytics-professional-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, assessment-validity, ethics, explainable-ai, governance, learning-analytics, machine-learning, meta-analysis-systematic-review, teacher-ai-competency, tpack]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Baizhanov et al. (2026) map how recent research connects artificial intelligence to [[teacher-ai-competency|teacher competence]], asking what evidence exists on assessment, analytics, and professional development rather than whether interventions work. Their scoping review, following [[meta-analysis-systematic-review|systematic review]] reporting guidance, charted 33 peer-reviewed articles from a bounded Web of Science search and appraised their trustworthiness with a design-sensitive tiering scheme. The corpus splits into two orientations: AI used to assess or model teachers, often through [[machine-learning]] and [[learning-analytics]], and AI treated as part of what teachers must know and do, captured by instruments covering [[tpack|AI-TPACK]], generative-AI competence, self-efficacy, readiness, and ethics. A recurring finding is that measurement work is stronger than inference work: psychometric validation studies offer more support for competence structure than predictive or professional-development studies offer for causal claims, and reporting on [[assessment-validity]], [[explainable-ai|explainability]], subgroup fairness, and [[governance]] transferability remains thin. The review offers synthesis outputs including an AI about teachers versus AI with teachers framework and a competence map, but qualifies them as a map of a defined indexed corpus, not an effectiveness review or a validated hierarchy.

*This page summarizes a review. It reports no new data: it charts 33 studies from a bounded Web of Science corpus to map methods, constructs, and gaps.*

## Key Findings
1. Research on AI and teacher competence divides into work that uses AI to analyze teachers and work that treats AI as part of what teachers need to know and do.
2. Psychometric validation studies form the largest analytic group and give the strongest evidence about competence structure.
3. Machine learning and learning analytics studies mostly model teaching quality or explain professional development and seldom tie indicators to a defined construct.
4. Competence instruments cover AI literacy, readiness, self-efficacy, ethics, self-regulated learning, and human-AI co-teaching, yet none integrates all of these.
5. Reporting on explainability, subgroup fairness, and external validation is thin, so predictive claims remain provisional for high-stakes use.
6. Professional development studies support feasibility and design claims more than claims about effectiveness.
7. The corpus concentrates in China and Hong Kong and other Asian contexts, limiting what can transfer to differently governed systems.

## AI about teachers and AI with teachers
In AI about teachers work, systems treat teachers as the unit of analysis: they classify teaching quality, predict competence indicators, or infer development needs from institutional data. Rashid (2023) combined k-means clustering with binary logistic regression on accreditation data from 1,556 faculty members, Zhong (2023) compared a GA-SVM classifier with SVM across 16 teaching-quality parameters, and Cao et al. (2026) modeled AI-TPACK among 2,166 teachers. In AI with teachers work, AI sits inside professional agency: teachers plan with it, evaluate its outputs, and make ethical decisions in context. The distinction does not replace AI-TPACK or self-efficacy models; it makes visible whether a study treats AI as an external observer or a partner.

## Instruments, strata, and method roles
Psychometric validation was the largest single role: TAICS, T-GAIC, AI-SRLS, AI-TPACK, and RAIS were developed or validated with exploratory and confirmatory factor analysis, item analysis, and criterion-related evidence. These studies treat AI as the object of measurement rather than the inference engine. Other roles include predictive-evaluative modeling with SVM, neural networks, or clustering; multilevel-explanatory work using LASSO and multilevel machine learning; descriptive-analytic work using epistemic network analysis and dashboards; and generative-AI competence content covering prompting.

The synthesis map groups labels into five strata: foundational [[ai-literacy]]; pedagogical AI competence; ethical, critical, and reflective AI competence; AI-mediated self-regulated development; and assessment and human-AI co-teaching competence. These are recurring clusters, not a validated hierarchy: ethical and self-regulatory competence typically appeared as subscales, while pedagogical and literacy strata draw on fuller validation work. The authors propose using validated subscale scores as interpretable feature groups, so that [[machine-learning]] outputs trace to constructs instead of opaque composites.

## Prediction, fairness, and governance
High-performing pipelines rarely explained which features drove a classification, subgroup error analysis was not reported, and predictors such as the 16 evaluation indices in an SVM classifier were seldom linked to any competence definition. Accuracy is not neutral here: outputs can shape appraisal, promotion, remediation, and access to professional learning. The authors frame the right to explanation as procedural, covering intelligible reasons, data correction, contestability, and human review, and present SHAP and LIME as proposed extensions rather than demonstrated practice.

[[ethics]] also appears as a competence. Several instruments include it as an assessment area, yet self-reported ethical knowledge may not transfer to situated judgment: teachers in one intervention could discuss algorithmic bias conceptually while struggling to identify ethical issues in classroom use. Regional coding sharpens the transfer problem: 15 of the 33 studies were associated with China and Hong Kong (45.5%), and 20 of the 33 studies (60.6%) fall in Asian or Asia-adjacent contexts. Centralized systems can standardize teacher datasets and indicators, whereas decentralized systems must satisfy [[governance]] and data-protection requirements across many authorities.

## What this means for practice
- **Assessment professionals.** Use validated competence subscales as the reference frame, and require evidence linking each indicator to a named construct.
- **Administrators.** Do not use predictive models for appraisal or development triage without explainability, subgroup error analysis, and an appeal route.
- **Learning analytics designers.** Build explainability and subgroup checks in from the start; they are part of the validity argument.
- **Faculty developers.** Ground professional learning in case-based practice, intelligent-TPACK scaffolding, and situated ethical judgment.
- **Policymakers.** Commission cross-context studies and require documentation of data provenance and measurement invariance before adopting teacher analytics.

## Limitations
- The search used one database (Web of Science Core Collection) with English-language articles and reviews only, so findings describe a bounded corpus.
- No protocol was registered in advance, no screening reliability statistic was recorded, and quality appraisal was interpretive and design-sensitive without pooled scores.
- The corpus is geographically concentrated, leaving governance conditions in under-represented regions thinly described.
- The authors report no external stakeholder consultation, and the mapping design cannot support claims about effectiveness or readiness for high-stakes deployment.

## Citation

Baizhanov, N., Sharimbayev, B., Churbanova, Z., Khaidarova, A., & Shinetova, L. (2026). [Artificial intelligence and teacher competence: a scoping review of assessment, analytics, and professional development](https://doi.org/10.3389/frai.2026.1901449). Frontiers in Artificial Intelligence, 9, 1901449.
