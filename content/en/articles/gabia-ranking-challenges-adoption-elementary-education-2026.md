---
title: "Ranking the challenges of AI adoption in elementary education using fuzzy best-worst method approach"
created: "2026-12-21T12:04:56-05:00"
updated: "2026-12-21T12:04:56-05:00"
published: "2026-04-13"
type: article
authors: ["Catherine Gabia"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1795970"
source_url: "https://doi.org/10.3389/feduc.2026.1795970"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [quantitative-research]
discipline: [learning sciences]
level: [primary education]
audience: [administrators, educational technology developers, policymakers, researchers]
foundations: [teacher-ai-competency]
technology: [machine-learning, learning-analytics]
ethics: [privacy]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/gabia-ranking-challenges-adoption-elementary-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [early-childhood-elementary-ai-education, explainable-ai, institutional-ai-infrastructure, learning-analytics, machine-learning, primary-education, privacy, quantitative-research, teacher-ai-competency]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Gabia (2026) ranks the challenges that stand between elementary schools and the adoption of artificial intelligence, arguing that prior research describes these barriers without ever ordering them. The paper applies a fuzzy best-worst method, an expert-driven [[quantitative-research]] technique, to eleven challenges consolidated from an early-childhood review and the wider adoption literature, and asks six specialists from one Philippine state university to compare them in pairs. The priority that emerges is technical: the generalizability of data-mining models, the reliability of unsupervised and semi-supervised [[machine-learning]], and the computing cost of the required hardware outrank concerns about [[teacher-ai-competency]]. Data quality, model durability and overfitting follow closely, which the author reads as evidence that adoption is a data-governance problem shaped by [[privacy]] rules covering minors and by thin [[institutional-ai-infrastructure]]. The low placement of educator readiness is the qualification that matters: it reflects these experts' judgment about their own cluster, where training modules already exist, and the author concedes that the weights are context-specific. The contribution is a ranked agenda for resource allocation rather than a test of adoption outcomes.

## Key Findings
1. Decision-makers ranked the generalizability of data-mining models as the foremost barrier to AI adoption in elementary schools.
2. Challenges in how models learn from unlabeled or partly labeled pupil data, and in the hardware such models require, followed.
3. Data supply concerns, namely record quality for young children, model durability and overfitting, formed a middle cluster.
4. Trustworthiness, explainability and content supply were treated as lower-tier constraints than technical reliability.
5. Educator understanding of AI concepts and instruction quality placed near the bottom, which the author attributes to existing training modules.
6. The transferability of models across classroom systems ranked last, suggesting experts saw portability as more tractable.

## How a fuzzy best-worst ranking is built

Gabia consolidates eleven challenges from Yi et al. (2024), a synthesis of AI implementation challenges in early childhood education, then cross-checks it against broader literature, drops overlaps and adapts the wording to elementary school operations. The criteria cover model transferability, durability, generalizability and overfitting, data quality, explainability and trustworthiness, semi-supervised learning, computing cost, content supply and educators' grasp of AI concepts. The setting is a cluster of schools served by Cebu Technological University in Cebu City, Philippines, whose faculty advise elementary institutions across the [[primary-education|primary grades]].

Six experts selected for experience in elementary education, educational management and technology initiatives rated the criteria in pairs, naming a most and a least important challenge and comparing the best against the rest and the rest against the worst on fuzzy linguistic scales. Fuzzy best-worst method is preferred because it needs fewer pairwise comparisons than the analytic hierarchy process and yields usable weights from a small panel. The author solves the model in MATLAB, defuzzifies each weight, averages the six experts and normalizes the result, reporting a consistency ratio per expert.

## The ranking: reliability before pedagogy

Model generalizability leads at 0.1283, followed by unsupervised and semi-supervised learning at 0.1023 and computing costs at 0.1004. Three data concerns follow: good-quality data at 0.0982, model durability at 0.0949 and overfitting at 0.0856. Trustworthiness (0.0819), explainability and accountability (0.0805) and lack of content (0.0793) come next, with educator preparation (0.0766) and transferability (0.0720) last.

The author reads this as a reliability problem before a pedagogical one. Learners in one classroom differ in cognitive development, attention span and learning behavior, so a model trained on one cohort travels badly. Sparse records, non-digital collection and the "curse of dimensionality" undercut prediction, while consent and privacy rules for minors constrain data collection. Trust and [[explainable-ai|explainability]] matter because teachers, parents and administrators must justify decisions affecting young children, and the author treats data work as a governance bottleneck for the [[learning-analytics]] systems the introduction cites.

## The tension between expert priority and the readiness literature

The ranking sits awkwardly against the literature the paper cites, where teacher readiness appears as a binding constraint. Gabia explains the low placement by pointing to the supply of modules and learning programs, reasoning that training can be arranged faster than a reliable model can be built. That is a claim about relative tractability under one institution's conditions rather than a finding about teachers' capability.

Two structural features shape what the result can mean. The criteria come from an early-childhood review, so concerns that scholarship on [[early-childhood-elementary-ai-education|AI in K-12 education]] treats as distinct, such as children's rights, developmental suitability and pedagogical appropriateness, appear only inside broader items like trustworthiness. And the study measures perceived severity, not adoption, implementation or learning outcomes, so the weights describe what a small expert group would address first rather than what would happen after deployment.

## What this means for practice

- **Administrators.** Treat model generalizability and data quality as prerequisites, and budget for data management and computing capacity before teacher training.
- **Educational technology developers.** [[educational-technology-developers|Development teams]] should test models across cohorts, grade levels and schools, and document how they handle noisy, incomplete records.
- **Policymakers.** Establish lawful consent and record-keeping routes for minors, because privacy constraints otherwise starve schools of data.
- **Institutions.** Use the ranking to sequence spending rather than to judge teachers' readiness, pairing infrastructure investment with existing training modules.
- **Researchers.** Replicate the ranking with larger, more varied expert panels, and test whether these priorities hold against actual adoption decisions.

## Limitations

- The evidence comes from one cluster of elementary institutions in Cebu City, so weights reflect that setting's infrastructure, governance and technological readiness.
- The ranking rests on six experts from a single university, whose professional backgrounds shape what counts as a severe challenge.
- Consistency ratios run from 0.1570 to 0.2719, which the author calls relatively low but which leave room for inconsistent individual judgments.
- The challenge list is borrowed from an early-childhood review and screened by the author alone, with no validation from teachers, parents or administrators.
- The study records perceived priority and does not measure adoption, cost or student outcomes after deployment.

## Citation

Gabia, C. (2026). [Ranking the challenges of AI adoption in elementary education using fuzzy best-worst method approach](https://doi.org/10.3389/feduc.2026.1795970). Frontiers in Education, 11, 1795970.
