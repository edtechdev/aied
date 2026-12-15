---
title: "A bibliometric mapping of research trends in artificial intelligence-enabled virtual reality STEM education"
created: "2026-11-09T09:05:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
page_kind: [synthesis]
research_method: [bibliometric]
evidence_context: educational
level: [higher ed]
audience: [researchers, administrators]
sources: ['raw/papers/ajimotokan-ai-vr-stem-bibliometric-2026.md']
source_url: "https://doi.org/10.1007/s44217-026-02206-1"
doi: "10.1007/s44217-026-02206-1"
source_depth: full text
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
verified: [citation, numbers, links]
foundations: []
pedagogy: []
technology: [virtual-and-augmented-reality, ai-technologies, machine-learning]
assessment: []
methods: []
institutions: []
ethics: [accessibility, privacy]
---

> **Synthesis:** Ajimotokan and colleagues (2026) map the research literature on [[ai-technologies|AI]]-enabled [[virtual-and-augmented-reality|virtual reality]] in [[stem-education|STEM education]], drawing 241 publications from Dimensions.ai and screening them through PRISMA. The unit of analysis is publications, not learners: no outcomes were collected or pooled, so nothing here tests whether AI-enabled VR improves learning. The descriptive pattern is stark. Most of the corpus appeared in the last three years of the window, most of it in 2025 alone, and the growth inflection falls in 2023, the first year annual output exceeded the whole pre-window cumulative total. Output was unchanged at the start of the pandemic, which the authors read as evidence that COVID-19 did not drive the field; the timing instead coincides with [[generative-ai|generative AI]]. Field-normalized citation performance is strong, with most assessed publications at or above the world average, yet authorship and venues are extremely dispersed. The distinction worth keeping: a fast-growing, well-cited, unconsolidated field.

## Key Findings

1. The Dimensions.ai search returned a large record set; period, document-type and classification filters and eligibility screening reduced it to 241 publications from 2005 to 2025.
2. Most of the 241 publications appeared in the final three years of the window, most of those in 2025 alone, while only a handful appeared before the 2020s and six years had none.
3. The growth inflection is 2023, when annual output exceeded the whole pre-2020 cumulative total; 2022 matched rather than exceeded that threshold.
4. Field-normalized citation performance is strong: the median Field Citation Ratio is well above the world average, and most assessed publications sit at or above it.
5. The corpus came from hundreds of authors and venues, the great majority of them with a single publication; the Gini coefficients were very low.
6. Term co-occurrence reduced thousands of extracted terms to a small set in four clusters; the top terms by total link strength were engagement, educator, science, issue, and STEM education.
7. SDG 4 was assigned to most publications but SDG 9 to only a small minority, a gap the authors flag given the field's engineering and Industry 4.0 framing.

## A recent corpus inside a twenty-year window

The corpus is narrower than its date range suggests. Only a small share predates 2020, and most appeared from 2021 onward. Conference proceedings supplied a large minority of publications, and most addressed engineering, technical or vocational education explicitly. The inflection rule is stated plainly: the first year whose annual output exceeded the cumulative pre-2020 total. That rule gives 2023 the inflection by a single publication over 2022, and the authors concede the threshold is sensitive to a small baseline. Their scope check on the engineering-only papers moves the inflection to 2022; they treat this as threshold sensitivity, because the largest acceleration still arrives after 2022 in both datasets. The pandemic claim rests on the same counts: output was flat across 2019 and 2020, and a merged COVID/pandemic term averaged a recent year, which suggests retrospective discussion rather than a driver.

## Strong normalized impact, dispersed structure

Raw citation counts mislead here, and the paper says so before presenting them. The 241 publications have fewer than two thousand citations, a low mean and a median of one, with many uncited and a modest h-index. The 2025 cohort holds a large share of the publications but a small share of the citations, a citation-window effect rather than a quality signal. Field Citation Ratio values exist for only about half the publications, because the metric is computed only for papers at least two years old, so the 2025 cohort drops out. Within that subset the median FCR is well above the world average and a minority exceed ten times expected impact. Normalization reorders the field: only a handful of publications appear in both the raw-citation and FCR top ten, and the most-cited paper by raw count ranks lower by FCR. Consolidation is absent. No author published more than a few papers and no venue more than a handful, well beyond the dispersion Lotka's Law predicts, and multiple correspondence analysis returns one dominant cluster with two dimensions explaining a modest share of variance.

## What the map is organized around

The network's most connected terms are pedagogical rather than technical: engagement, educator, science, issue and STEM education. Explicit technology terms rank lower, which the authors read as a shift from demonstrating tools toward adoption questions. Four clusters cover adoption and accessibility, immersive technologies and performance, institutional and pedagogical transformation, and Industry 4.0 workforce competencies. Mixed reality is the most central term by distance from the map origin, while industrial training, high cost, mathematics, graduate and policymaker sit at the periphery. The recency signal is the sharpest finding: accessibility is among the ten most central terms and averages a very recent year, as do ethical concern, policymaker, scalability, equity, and [[privacy|data privacy]]. Generative AI is present but thin, with few occurrences and the lowest link-strength quintile. Blockchain is absent after relevance filtering, and neuroadaptive systems do not appear at all. None of this measures effectiveness, only publication patterns.

## What this means for practice

- **Instructors.** Read the primary studies before adopting a tool. The map counts papers and citations, not learning gains, and cannot establish whether AI-enabled VR works.
- **Researchers.** Build sustained programs and shared instruments rather than one-off studies, since the great majority of authors published once and no differentiated schools appear.
- **Administrators.** Fund evaluation alongside deployment. Cost, accessibility and privacy are recent, weakly connected terms, and the corpus offers no outcome evidence for procurement.
- **Research support staff.** Report affiliation coverage with any country ranking: author-country metadata is incomplete, and corresponding-author country rarer still.

## Limitations

- Dimensions.ai is the sole source, so the distributions describe the Dimensions-indexed literature rather than the global literature, as the authors state.
- The export carried no cited-reference data, which precludes co-citation and bibliographic coupling analysis of intellectual structure.
- Field-normalized citation analysis covers only about half the publications and excludes the entire 2025 cohort.
- Author-country metadata is missing for many publications, and those records are newer, more often open access and less cited, so country rankings would underrepresent recent work.
- Terms were mined from titles and abstracts because the export lacked author or indexer keywords, and VOSviewer map coordinates depend on normalization, layout parameters and random initialization; the analysis used Bibliometrix in R.

## Citation

Ajimotokan, H. A., Ajibade, Q. A., Saidu, N. S., Kareem, A. B., Otuoze, A. O., Sadiku, I. B., & Mahmud, H. O. (2026). [*A bibliometric mapping of research trends in artificial intelligence-enabled virtual reality STEM education*](https://doi.org/10.1007/s44217-026-02206-1). *Discover Education, 5*(1), Article 1305.
