---
title: "Post-SUNEDU evolution: a national model of quality assurance driven by AI-based institutional monitoring"
created: "2026-12-21T13:55:32-05:00"
updated: "2026-12-21T13:55:32-05:00"
published: "2026-03-19"
type: article
authors: ["Walter Stalin Gil Quevedo", "Abraham William Garcia Chapoñan", "Moises Luis Cornelio Vicuña"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1755178"
source_url: "https://doi.org/10.3389/feduc.2026.1755178"
evidence_context: educational
page_kind: [evaluation]
research_method: [interviews]
methods: [qualitative-research]
level: [higher ed]
audience: [policymakers, administrators, researchers]
technology: [human-in-the-loop-ai]
ethics: [equity-in-ai-education, trust, bias-mitigation]
institutions: [governance, regulation]
sources: ["raw/papers/quevedo-post-sunedu-evolution-national-quality-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [bias-mitigation, equity-in-ai-education, explainable-ai, global-south, governance, human-in-the-loop-ai, machine-learning, qualitative-research, regulation, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Quevedo, Chapoñan and Vicuña (2026) examine how stakeholders in Peruvian [[higher-ed|higher education]] interpret the [[regulation|regulatory]] landscape after the restructuring of the National Superintendence for University Education (SUNEDU), and under what conditions AI-based institutional monitoring would be accepted as legitimate. The study uses an [[qualitative-research|interpretive qualitative design]] that combines critical discourse analysis with political psychology, drawing on 26 semi-structured interviews and a corpus of 93 policy documents. The authors report that legitimacy rests less on technical evaluation criteria than on perceptions of procedural fairness, [[trust]], political insulation and [[equity-in-ai-education|equity]] for vulnerable students. Participants treated monitoring as a conditional democratizing mechanism: it may improve transparency, standardize criteria and limit discretionary patronage, while also reproducing structural bias and technocratic surveillance. From these accounts the article builds a national quality assurance framework specifying indicator domains, equity-adjusted metrics, bias audits and [[human-in-the-loop-ai]] review. The contribution is a [[governance]] architecture rather than a tested technology, and the framework remains conceptual-operational.

## Key Findings

1. Stakeholders described the post-SUNEDU period as marked by regulatory ambiguity and vulnerability to legislative change.
2. Autonomy was contested, read by administrators and faculty as academic freedom and by students as a shield against accountability.
3. Trust in regulators was conditional, with technical criteria separated from the political actors controlling the agency.
4. Participants expected monitoring to standardize criteria and curb arbitrary decisions, but feared incomplete data would distort conclusions.
5. Regional universities and student representatives argued that uniform indicators would penalize institutions serving first-generation and low-income students.
6. Acceptance depended on transparency, separated technical and political authority, human review before sanctions, an appeals route and equity-sensitive indicators.
7. The article converts these conditions into separate technical, oversight and review bodies, five indicator domains and phased implementation.

## Regulatory legitimacy as a contested achievement

Interviews and 93 documents, from legislative debates to media editorials and student movement communications, were open coded and read through critical discourse analysis and political psychology. Participants described an environment that had lost predictability. Former officials spoke of institutional fragility; rectors described the difficulty of planning when the framework itself moves. Student representatives valued licensing, which had closed more than 50 institutions, and feared that controls might weaken. Legitimacy is therefore relational: oversight must be seen to protect students rather than serve political interests, and algorithmic sophistication cannot compensate for institutional distrust.

Autonomy worked as a discursive resource as much as a principle: administrators and faculty invoked mission diversity against uniform standards, while students and some policymakers described autonomy as a shield that had protected institutions from accountability.

## What stakeholders expected from AI-based monitoring

Participants imagined AI-based monitoring as a support mechanism rather than an autonomous decision-maker. Policymakers and administrators expected earlier detection of risk trajectories, standardized criteria, fewer discretionary decisions, automated auditing; students asked that a flagged institution receive a clear explanation. Faculty and administrators doubted that existing databases were complete or current, and warned that uniform indicators would treat unequal institutions as comparable.

The article connects this to work on [[explainable-ai|explanation]] and [[bias-mitigation|bias mitigation]], and its document analysis found little explicit attention to equity-sensitive indicators in current policy proposals. Its contribution to [[global-south]] scholarship is empirical: historical memory of weak regulation shapes what stakeholders accept from a monitoring system, and acceptance depends on governance safeguards rather than technical capability.

## From stakeholder conditions to a national framework

The proposed framework derives from five stakeholder-defined legitimacy conditions: political insulation, transparency and explainability, human-in-the-loop oversight, equity-sensitive evaluation and institutional contestability. Its architecture separates three functions. An independent technical unit of data scientists, policy specialists and statisticians develops and validates models, runs bias audits, publishes model cards and reports annually. A regulatory oversight council with ministry, university, faculty, student and civil society members approves indicator domains, oversees ethical compliance and reviews impact reports. Human review panels of subject-matter, regional context and legal specialists examine every alert and must justify any action in writing; automated sanctions are prohibited.

The system tracks five domains: academic continuity and student progression, faculty and academic capacity, financial stability, student protection and complaint systems, and equity and contextual adjustment. The fifth sets an expected outcome from first-generation status, income quintiles, regional development, urban or rural location and funding structure, producing an adjusted score defined as observed outcome minus expected outcome, estimated with [[machine-learning|regression-based models]]. Flags are relative to an institution's own history and classified as low, moderate, elevated or critical, not used to rank. A six-stage cycle runs from data ingestion and harmonization through risk trajectory modeling, alert generation, human review and an institutional feedback loop with a right to contest data. Annual bias audits would report differential false-positive rates by region and impact on public, private and low-income-serving institutions, while a portal exposes indicator definitions, weighting formulas and performance summaries. Implementation is staged: a pilot in voluntary institutions, shadow evaluation without sanctions, then gradual integration into formal oversight.

## What this means for practice

- **Policymakers.** House monitoring in plural oversight structures that separate technical modeling from political authority, and treat audits and review panels as legitimacy conditions rather than add-ons.
- **Institutions.** Request the contextual adjustment behind any alert, use the feedback loop and appeals route, and treat the system as improvement-oriented rather than a ranking to be gamed.
- **Educational technology developers.** Publish model cards and data-cleaning methodology, show the triggering indicator with its confidence interval, and make a flag arrive with an explanation.
- **Researchers.** Treat equity-adjusted weighting as a hypothesis, since predictive validity and differential impact remain unmeasured.

## Limitations

- Findings are analytically transferable rather than statistically generalizable, and the sample does not represent the full spectrum of institutional actors.
- The study relies on self-reported perceptions and public discourse, which in a politically sensitive setting may reflect strategic positioning.
- The framework is conceptual-operational and untested, so its effectiveness depends on data quality, digital infrastructure, technical capacity and political stability.
- The equity adjustments have not been quantitatively validated, and their predictive accuracy and unintended consequences remain unknown.

## Citation

Quevedo, W. S. G., Chapoñan, A. W. G., & Vicuña, M. L. C. (2026). [Post-SUNEDU evolution: a national model of quality assurance driven by AI-based institutional monitoring](https://doi.org/10.3389/feduc.2026.1755178). Frontiers in Education, 11, 1755178.
