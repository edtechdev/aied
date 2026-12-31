---
title: "Thinking and Acting Rationally: Rethinking Human-Centered AI Ecosystems for Sustainability in Higher Education"
created: "2026-12-29T08:12:58-05:00"
updated: "2026-12-31T13:10:00-05:00"
published: "2026-12-28"
type: article
authors: ["Alton Dewa"]
venue: "Preprints.org"
doi: "10.20944/preprints202612.2943.v1"
source_url: "https://www.preprints.org/manuscript/202612.2943"
sources: ["raw/papers/dewa-thinking-acting-rationally-hcai-sustainability-2026.md"]
evidence_context: educational
page_kind: [framework]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: []
level: [higher ed]
audience: [administrators, instructors, researchers, curriculum designers]
foundations: [ai-literacy, critical-thinking]
pedagogy: [self-regulated-learning]
technology: [generative-ai, learning-analytics]
assessment: [academic-integrity]
institutions: []
ethics: []
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-29"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Dewa (2026) proposes the Human-Centered AI Ecosystem for Rational Thinking and Rational Action (HCAI-RTA), a framework linking [[ai-literacy|AI literacy]] and [[critical-thinking|critical thinking]] to responsible AI use and [[sustainability|sustainable outcomes]] in higher education. The preprint analyzes a public Kaggle dataset, `campus_ai_pulse_2026`, with K-Means clustering and describes SEM; it reports three clusters containing 795, 265, and 140 records and correlations between [[ai-dependence|AI dependency]], weekly use, prompt skill, academic performance, and critical thinking. The framework adds [[self-regulated-learning|self-regulated learning]] and ethical governance as conditions for keeping [[generative-ai|generative AI]] and [[learning-analytics|learning analytics]] from eroding [[academic-integrity|academic integrity]]. However, the manuscript is not peer-reviewed, its three-cluster choice conflicts with the reported silhouette maximum at two clusters, and it presents no SEM path coefficients or fit indices. It is a hypothesis-generating proposal, not validated evidence.

*The manuscript is a preprint posted on 28 December 2026. It reports no peer review, and its empirical claims depend on a Kaggle dataset whose collection and measurement are not described in the text.*

## Key Findings

1. **The contribution is a proposed framework.** HCAI-RTA places AI literacy, rational thinking, rational action, ethical governance, and sustainability outcomes in one ecosystem.
2. **The evidence comes from a public Kaggle dataset.** The author uses K-Means clustering and describes structural equation modeling; the cluster sizes are 795, 265, and 140 records.
3. **The three-cluster solution is not the statistical optimum reported.** The silhouette coefficient peaks at two clusters (about 0.53), while the three-cluster solution is about 0.45; the author keeps three for interpretive distinctions.
4. **The learner profiles are mixed.** One cluster combines stronger critical thinking, higher engagement, and lower dependency; another combines high AI use with efficiency; a third is described as traditional learners with limited AI use.
5. **The correlations do not support strong causal claims.** AI dependency correlates with weekly use at 0.79, critical thinking with academic performance at 0.62, but AI use and dependency correlate with academic performance at only 0.11.
6. **SEM results are not actually reported.** The text names latent constructs and a measurement model, but supplies no structural path coefficients, confidence intervals, or fit indices; the presented results are correlations and cluster summaries.

## What the framework claims

The HCAI-RTA framework is presented as a response to fragmented research on [[generative-ai|generative AI]], [[learning-analytics|learning analytics]], and intelligent tutoring in higher education. Its chain runs from [[ai-literacy|AI literacy]] as an enabling capability to rational thinking, then to rational action, then to sustainable educational outcomes. Rational thinking is represented by [[critical-thinking|critical thinking]], academic engagement, and informed judgment; rational action by responsible AI use and productive learning behavior. The stated outcomes are reduced AI dependency, stronger academic integrity, ethical awareness, and responsible adoption.

The author also proposes four interconnected pillars: human cognition, responsible AI utilization, ethical governance, and sustainability outcomes. The framework invokes Education 5.0, University 5.0, and UNESCO's Education for Sustainable Development agenda. These are framing commitments rather than tested mechanisms: the preprint does not estimate a causal path from AI literacy through rational action to sustainability, nor does it test whether the four pillars operate as described.

## Data and method

The study describes a quantitative, data-driven design using `campus_ai_pulse_2026` from Kaggle. The listed indicators include critical-thinking score, CGPA, prompt-skill level, AI hours per week, AI dependency score, time saved percentage, and integrity-concern level. The author reports no missing values or duplicates and constructs composite Rational Thinking, Rational Action, and Sustainability scores.

K-Means clustering is applied to variables including critical-thinking score, AI dependency, AI usage intensity, prompt skill, AI assignment contribution, and time saved. The author chooses three clusters and interprets them as learner archetypes. The paper then says structural equation modeling was used to examine relationships between AI dependency and academic engagement, with latent constructs for the two. The results section, however, reports correlations, a measurement-model description, and cluster summaries; it does not provide the structural coefficients, standard errors, or model-fit statistics that would allow the SEM claims to be evaluated.

## Three clusters and inconsistent labels

The clustering yields groups of 795, 265, and 140 records. One group is described as occupying a lower region on rational thinking, rational action, and sustainability; another occupies the upper region and combines strong academic performance, critical thinking, and balanced AI engagement; a third is described as traditional learners with limited AI use but strong academic outcomes. The text also says a "third cluster" has higher AI-dependency scores and weaker sustainability outcomes, without reconciling that description with the 140-record traditional-learner group. The labels are therefore not stable enough to treat as a validated typology.

The author reads the profiles as evidence that AI use is not homogeneous and that institutions need differentiated support. That is a plausible hypothesis, but the cluster labels and the choice of three clusters depend on researcher interpretation. The preprint does not report stability checks across seeds or samples, or an external validation of the profiles.

## Correlations and the dependency paradox

The reported correlation matrix shows AI dependency and weekly AI use at 0.79, prompt skill with AI use at 0.54, prompt skill with dependency at 0.48, critical thinking with academic performance at 0.62, and AI reliance and usage with academic performance at 0.11. The author describes the last values as negligible, then writes that increased AI use increases academic outcomes. That inference does not follow from a correlation of 0.11, and the text later treats critical thinking as the stronger correlate of academic success.

The "AI dependency paradox" is the observation that higher prompt-engineering skill and greater time savings were not consistently associated with lower dependency. The preprint also reports that students with stronger integrity concerns were concentrated in lower-dependency regions. These are cross-sectional patterns in a public dataset; they do not show that prompt training causes dependency, that integrity concerns protect students, or that a particular governance intervention changes outcomes. The framework's practical proposals are therefore hypotheses for testing, not validated recommendations.

## What this means for practice

- **Administrators.** Use the framework as a discussion tool for linking AI literacy, integrity, and governance, but do not treat its archetypes as validated student categories or use them for placement decisions.
- **Instructors.** Pair AI use with explicit critical-thinking tasks and require students to explain revisions; the preprint's strongest claim is that critical thinking, not usage intensity, is the better correlate of academic performance.
- **Curriculum designers.** Distinguish AI-literacy training from practice in evaluative judgment and integrity; the dependency pattern suggests that tool skill alone may not reduce reliance.
- **Researchers.** Reanalyze the dataset with documented provenance, report the SEM measurement and structural models, test cluster stability, and compare the three-cluster solution with the two-cluster solution the silhouette metric favors.

## Limitations

- Not peer-reviewed: the manuscript is a preprint with no journal review, and its statistical claims have not been independently vetted.
- Dataset provenance is thin: the Kaggle dataset's sampling frame, institution, country, collection procedure, consent, and measurement validity are not described; the author's ethics statement rests on public anonymized data.
- Model reporting is incomplete: SEM path coefficients, loadings, reliability, and fit indices are absent, and the results rely on correlations and cluster descriptions.
- Cluster interpretation is inconsistent: the silhouette metric favors two clusters, the labels are not stable across the results text, and no cluster-stability analysis is reported.
- Causal and practical claims are untested: the design is cross-sectional, the framework is proposal rather than evaluation, and no intervention or longitudinal learning outcome is observed.

## Citation

Dewa, A. (2026). [*Thinking and Acting Rationally: Rethinking Human-Centered AI Ecosystems for Sustainability in Higher Education*](https://doi.org/10.20944/preprints202612.2943.v1). *Preprints.org*. https://doi.org/10.20944/preprints202612.2943.v1
