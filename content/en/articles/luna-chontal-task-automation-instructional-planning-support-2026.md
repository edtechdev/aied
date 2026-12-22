---
title: "Task automation and instructional planning support with large language models: a systematic review"
created: "2026-12-21T18:58:26-05:00"
updated: "2026-12-21T18:58:26-05:00"
published: "2026-02-05"
type: article
authors: ["Giovanni Luna Chontal", "Roberto Angel Melendez-Armenta", "Edgar Degante-Aguilar", "Francisco Javier Fernández-Domínguez"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1733861"
source_url: "https://doi.org/10.3389/feduc.2026.1733861"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed, secondary]
audience: [instructors, researchers, instructional designers, educational technology developers]
foundations: [teacher-ai-competency]
technology: [generative-ai, llm, prompt-engineering, human-in-the-loop-ai]
assessment: [self-report-measures]
ethics: [privacy, hallucination-risk]
institutions: [governance]
sources: ["raw/papers/luna-chontal-task-automation-instructional-planning-support-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [feedback, generative-ai, governance, hallucination-risk, human-in-the-loop-ai, llm, meta-analysis-systematic-review, privacy, prompt-engineering, rubrics, self-report-measures, teacher-ai-competency]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Luna Chontal et al. (2026) review peer-reviewed evidence on how [[llm|large language models]] support teachers' content generation, task automation, and instructional planning, and how those studies measure the benefits. Its two research questions concern time devoted to content generation, perceived material quality, and support for planning-related task automation. The authors follow PRISMA guidance for a [[meta-analysis-systematic-review|systematic review]], screen records from three bibliographic databases, and retain 16 studies, appraised with ROBINS-I and CASP checklists. Across primary studies, [[generative-ai]] use was associated with reported time savings and perceived gains in the clarity or usefulness of materials, yet outcomes were heterogeneous, frequently relied on [[self-report-measures]], and clustered in [[higher-ed|higher education]] with small samples. The authors attribute recurrent constraints to non-reproducible outputs, strong dependence on [[prompt-engineering]] and [[teacher-ai-competency|teachers' AI competency]], [[hallucination-risk]], [[privacy]] risks, and thin [[governance]]. They conclude that a [[human-in-the-loop-ai|human-in-the-loop]] workflow, clear pedagogical frameworks, and standardized evaluation in real classrooms are needed, and they present their conclusions as indicative patterns rather than causal effects.

*This page summarizes a review. It reports no new primary data: the authors synthesize 16 published studies, including 13 primary empirical studies and three secondary evidence syntheses, to examine time savings, perceived material quality, task automation, and planning support for teachers using large language models.*

## Key Findings

1. Teachers using large language models reported saving time on drafting instructional materials and feedback while judging the results clearer or more useful.
2. Reported benefits were measured inconsistently, most often through self-report rather than timed tasks or validated quality ratings.
3. The most consistent support appeared in preparing and revising materials, while decisions about learning objectives, assessment validity, and differentiation stayed with teachers.
4. Outputs shifted in pedagogically meaningful ways when prompts changed slightly, and models often omitted required elements.
5. Common constraints included privacy exposure, factual errors, weak integration with existing teaching platforms, and dependence on prompt quality.
6. Risk-of-bias appraisal was dominated by unclear domains, so the authors present their conclusions as indicative patterns rather than effect estimates.

## An evidence base still forming

The review screened 5,026 records from Scopus, Dimensions, and the ACM Digital Library and retained 16 studies, comprising 13 primary empirical studies and three secondary evidence syntheses. Designs ranged from qualitative interview studies and longitudinal case studies through quasi-experimental comparisons to mixed-methods surveys, and most evidence came from higher-education settings and short-term deployments. Appraisal was uneven: both quasi-experimental studies were rated unclear on five of the seven ROBINS-I domains, and the CASP review found high risk in the representativeness of recruitment for the qualitative and mixed-methods work. The authors note that omitting education-specialist databases such as ERIC and PsycINFO may underrepresent mainstream education research and pre-tertiary evidence.

## Why time savings are real but fragile

Reported gains concentrate in the development and revision phases of planning: drafting lesson materials, generating variations, writing [[rubrics]] and first-pass [[feedback]], and structuring slides or activities. Objective time logs appear in only a subset of studies, while others rely on [[self-report-measures]] or narrative accounts, so magnitudes are not comparable across tasks. The authors interpret the evidence through an iterative design-and-feedback cycle and argue that high-stakes decisions (alignment with learning objectives, assessment validity, differentiation, equity) remain with educators, which makes a [[human-in-the-loop-ai]] workflow the most defensible implementation model. Gains also depend on workflow support: reusable templates, iterative review, and fit with existing planning routines condition whether teachers experience net savings or added effort from re-prompting and editing.

## Constraints that decide whether adoption sticks

Two limits recur across the corpus. First, non-reproducibility: 10 of 16 studies reported that small prompt changes produced materially different outputs, which the authors trace to model stochasticity plus reporting practices such as unpinned versions and unrecorded prompts. Second, incompleteness: 14 studies warned that models omit learning objectives, contextualized examples, or formative-assessment components when instructions are underspecified, even with careful [[prompt-engineering]]. Factual errors were documented in 8 studies and privacy concerns in 7 of 16 studies. On the design side, four studies described reliance on text boxes and the absence of configurable templates, and the review argues that interfaces embedded in learning management systems, real-time previews, and subject-specific templates would reduce friction. Equity and access enter mostly as cautions: cost, connectivity, and data-minimization requirements may widen gaps in under-resourced and multilingual settings.

## What this means for practice

- **Instructors.** Treat generated materials as drafts: specify pedagogical intent, then verify, adapt, and align outputs with objectives and assessment criteria before classroom use.
- **Instructional designers.** Build reusable prompt templates, exemplars, and checklists that cover the elements models tend to omit, and pair them with review workflows rather than single-shot generation.
- **Educational technology developers.** Design interfaces that sit inside existing planning tools, support version pinning and prompt archives, and provide previews so teachers can compare outputs, so [[educational-technology-developers|teams building educational tools]] give teachers comparable options.
- **Administrators.** Weigh workload claims against the cost of review time, and adopt governed deployments, privacy rules, and clear acceptable-use policies before encouraging broad use.
- **Researchers.** Report model versions, prompts, generation settings, and objective time measures, and favor controlled, classroom-based designs that separate model effects from workflow effects.

## Limitations

- The evidence base is small and heterogeneous, with most studies set in higher education and evaluating short-term deployments.
- Time savings and quality are largely self-reported, which limits claims about effect magnitude.
- Primary studies and secondary syntheses are combined for coverage, so review-level conclusions are not equivalent to empirical effect estimates.
- The search covered Scopus, Dimensions, and the ACM Digital Library and excluded education-specialist indexes, which may underrepresent pre-tertiary work.
- Keyword clusters centered on efficiency and automation may have steered the corpus toward positive framing.
- All included models and interfaces date from 2023 to early 2025, so the constraints described are time-bounded.

## Citation

Luna Chontal, G., Melendez-Armenta, R. A., Degante-Aguilar, E., & Fernández-Domínguez, F. J. (2026). [Task automation and instructional planning support with large language models: a systematic review](https://doi.org/10.3389/feduc.2026.1733861). Frontiers in Education, 11, 1733861.
