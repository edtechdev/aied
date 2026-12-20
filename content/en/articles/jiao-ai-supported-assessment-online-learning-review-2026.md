---
title: "AI-supported assessment in online learning: a Chinese- and English-language systematic scoping review and evidence map of computational approaches, assessment-use impact, and technical validation"
created: "2026-12-20T14:55:00-05:00"
updated: "2026-12-20T14:55:00-05:00"
published: "2026"
type: article
authors: ["Sheng Jiao", "Zhijun Yang", "Shimin Li"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1921095"
source_url: "https://doi.org/10.3389/feduc.2026.1921095"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
level: [higher ed]
audience: [researchers, instructors, instructional designers, administrators, policymakers]
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [online-teaching-and-learning]
technology: [generative-ai, learning-analytics, knowledge-tracing, human-in-the-loop-ai]
assessment: [assessment-validity, automated-assessment, educational-measurement, psychometrically-aware-ai]
ethics: [explainable-ai]
institutions: [governance]
sources: ["raw/papers/jiao-ai-supported-assessment-online-learning-review-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, explainable-ai, generative-ai, governance, human-in-the-loop-ai, learning-analytics, meta-analysis-systematic-review, online-teaching-and-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Jiao, Yang, and Li (2026) assemble a bilingual evidence map of [[automated-assessment|AI-supported assessment]] in [[online-teaching-and-learning|online learning]], pairing a Chinese- and English-language [[meta-analysis-systematic-review|scoping review]] of 378 reports with a focused appraisal of the technical validation behind the highest-impact and generative-AI applications. Their contribution is an organizing claim as much as a count: technical performance, learner-level inference, and downstream assessment use are separate links in one evidential chain, and [[assessment-validity|assessment validity]] depends on whether the evidence at each link fits the decision the output enters. Most of the mapped literature supports diagnosis, prediction, early warning, and intervention rather than formal scoring, and the authors find no independent external validation in the focused subset, even where task-specific accuracy or human–machine agreement was strong. They propose assessment-use calibration, a use-sensitive perspective that asks what learner-level inference an output supports and what decision it will inform, rather than how well an algorithm performs in isolation.

*This page summarizes a systematic scoping review and evidence map. It reports no new primary data: its counts come from coding published reports, and its technical appraisal re-scores a subset rather than collecting new measurements.*

## Key Findings

1. The mapped literature is technologically diverse but concentrated in classical machine learning, deep learning, and [[learning-analytics|learning analytics]], with no family holding a majority.
2. Decision-support uses such as diagnosis, prediction, early warning, and intervention dominate, while outputs that feed formal grading or certification are rare.
3. Chinese- and English-language publications differ in computational mix yet show closely similar impact profiles, a shared literature-level pattern.
4. Large language model and generative-AI work is a small emerging category that already spans formative feedback through formal automated grading.
5. Several systems report strong task-specific performance or human–machine agreement, but documentation of reliability, reproducibility, and transfer is uneven.
6. No independent external validation was identified in the focused subset, leaving cross-context generalizability untested even for the highest-impact reports.
7. Evidential requirements should match the inference and consequences of use, the authors argue, not algorithmic complexity or a single metric.

## How the Review Was Built

This PRISMA-ScR [[meta-analysis-systematic-review|scoping review and evidence map]] was not prospectively registered, though the protocol was written before searching. Searching covered 13 structured sources, including Chinese-language databases, for reports from January 2020 to 31 May 2026. The 7,969 documented retrieval and export occurrences are a program-level lower bound; consolidation and eligibility assessment yielded 378 included reports, 99 Chinese-language (26.2%) and 279 English-language (73.8%). Four variables were harmonized across every report: year, language, dominant computational family, and impact. The report, not the learner sample, is the unit of analysis, and heterogeneity ruled out meta-analysis.

## Where AI Outputs Sit in Assessment Decisions

The review separates what a model produces from what that output is allowed to mean as assessment evidence. Impact was coded from the reported decision context, not the algorithm: Low-impact uses covered formative feedback and self-monitoring; Medium-impact uses covered diagnosis, prediction, risk identification, early warning, and intervention recommendation; High-impact uses covered automated scoring, grading, and certification. Of these, 45 (11.9%) were Low, 323 (85.4%) Medium, and 10 (2.6%) High impact. Assessment-use calibration is distinguished from probability calibration in machine learning, and [[explainable-ai|explainability]], [[human-in-the-loop-ai|human oversight]], reliability, external validation, and [[governance|governance]] are treated as distinct forms of support that cannot substitute for one another. They offer it as an interpretive framework, not a validated theory or quality score.

## What the Technical Appraisal Can Bear

The focused subset combined all High-impact and all LLM or generative-AI reports: 15 reports, 6 of them LLM/[[generative-ai|generative AI]] (1.6% of the base). A seven-domain appraisal covered datasets, validation design, comparators, metrics, reliability, external validation, and reproducibility. Eleven were scorable: three Substantial, six Moderate, two Limited; four were unscored because reporting was insufficient. No independent external validation appeared in the subset under the conservative definition, though cross-validation, temporal testing, and human benchmarking counted as different evidence. LLM reporting was uneven on model versions, prompts, generation settings, rubrics, task language, and run-to-run variability, so the evidence speaks to performance under specified conditions. The bands are descriptive, not a quality or risk-of-bias instrument.

## Two Languages, One Impact Profile

Chinese-language reports leaned toward deep learning and classical machine learning and included no report led by automated assessment or scoring; English-language reports spread across more families, including NLP and transformer approaches. Impact distributions were nearly identical. The authors warn that publication language is a property of the literature, not a proxy for country or technology adoption, and decline to read adoption or growth trends into the six-report generative-AI slice.

## What this means for practice

- **Assessment designers.** Specify the learner-level inference behind an output, whether it is informational, advisory, or a default recommendation, and who reviews anomalies.
- **Instructors.** Treat diagnostic and early-warning outputs as decision support: ask what threshold produced a flag and what false positives or negatives would change.
- **Administrators.** Require validation in a substantively independent course, platform, or learner population before scaling, since the review found none in its focused subset.
- **Faculty developers.** Train staff to separate task performance from evidential adequacy and to judge when rater agreement does or does not justify a grade.
- **Researchers.** Report assessment target, learner-level inference, downstream use, and validation context, and for generative AI disclose prompts, model version, rubrics, and run settings.

## Limitations

- The protocol was not prospectively registered, and pre-consensus inter-rater reliability could not be calculated because paired coding vectors were not retained.
- Search and export documentation varied across interfaces, so the occurrence total is a lower bound rather than a count of unique reports.
- The technical appraisal covers only the focused subset and cannot characterize the 323 Medium-impact reports or the 378-report base; four focused reports remained unscored.
- Only Chinese- and English-language reports from the 2020 to May 2026 window were eligible, and the 2026 category is cutoff-limited.
- Six generative-AI reports cannot support claims about adoption, growth, reproducibility across configurations, or generalization; the three impact levels are analytical categories, not validated risk categories.

## Citation

Jiao, S., Yang, Z., & Li, S. (2026). [AI-supported assessment in online learning: a Chinese- and English-language systematic scoping review and evidence map of computational approaches, assessment-use impact, and technical validation](https://doi.org/10.3389/feduc.2026.1921095). Frontiers in Education, 11, 1921095.
