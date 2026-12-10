---
title: "Psychological Profiles Associated with Trust in Artificial Intelligence Among University Students: A Machine Learning Clustering Approach"
doi: "10.3390/aieduc2030031"
created: "2026-09-16T08:12:19-04:00"
updated: "2026-09-19T09:08:46-04:00"
type: article
pedagogy: [anxiety-and-stress, self-efficacy, well-being]
technology: [learning-analytics, machine-learning, technology-acceptance-model]
assessment: [self-report-measures]
methods: [quantitative-research]
ethics: [equity-in-ai-education, trust, trust-calibration]
sources: ['raw/papers/trust-in-ai-psychological-profiles-ml-2026.md']
confidence: high
research_method: [survey]
audience: [researchers, instructors, administrators]
level: [higher ed]
page_kind: [evaluation]
---

> **Synthesis:** Kumar, Anand, Butler & Bista (2026) surveyed 107 students at a public historically Black university ([[higher-ed|HBCU]]) in the Mid-Atlantic United States and applied [[machine-learning|K-means clustering]] to three [[self-report-measures|self-report measures]]: psychological resilience, perceived stress, and [[trust|trust]] in AI. Three profiles emerged: "Moderately Stressed AI-Positive Students," "High-Resilience Low-Stress AI-Adopters," and "Psychologically Resilient AI Skeptics." All three psychological variables differed significantly across the profiles, with stress and AI trust separating them most strongly, while only gender was significantly tied to profile membership. The authors read this as evidence that trust in AI tracks psychological state more than demographic category, so students should be treated as a heterogeneous population rather than a single average, an argument they connect to [[trust-calibration|calibrated reliance]] instead of blanket acceptance.

## Key Findings

1. K-means clustering identified three psychological profiles among the 107 students in the final analytic sample: "Moderately Stressed AI-Positive Students" (n = 39), "High-Resilience Low-Stress AI-Adopters" (n = 47), and "Psychologically Resilient AI Skeptics" (n = 21).
2. Cluster selection was a judgment call rather than a clean statistical winner: across two to seven clusters the separation indices never clearly favored three, and the authors kept three clusters for [[explainable-ai|interpretability]] while calling the separation weak or borderline. Repeating the clustering with 100 random initializations nonetheless reproduced almost identical assignments.
3. Stress and AI trust separated the profiles most sharply. All three clustering variables — resilience, AI trust and stress — differed significantly across the groups, and the effects for stress and AI trust were much larger than the one for resilience, so emotional strain and attitudes toward AI did most of the dividing.
4. Each profile had a distinct signature: the adopters combined the highest resilience, the lowest stress and favorable AI trust; the moderately stressed group reported the highest AI trust of any group despite elevated stress and only moderate resilience, suggesting strained students may still see AI as a support or coping tool; and the skeptics were almost as resilient as the adopters but far lower in trust — the study's central evidence that confidence in one's own ability and confidence in AI are partially independent.
5. Gender was the only demographic variable significantly associated with cluster membership, with the skeptics 90.5% female; [[stem-education|STEM]] affiliation, academic level, employment status and age group were not associated, and the skeptics were nonetheless the most STEM-heavy (85.7%) and most senior (71.4%) group, so technical familiarity did not imply higher trust in AI.
6. The sample was predominantly female (69.2%), STEM-affiliated (73.8%), aged 18–25 (84.1%) and senior-level (54.2%), and scale reliabilities were acceptable for an exploratory study across all three measures.
7. The authors interpret low AI trust among otherwise resilient students as potentially calibrated skepticism rather than resistance, framing it through appropriate reliance theory (Lee & See, 2004) and the idea that effective human–[[student-ai-interaction|AI interaction]] requires calibrated reliance instead of unconditional acceptance.

## Study Design & Method

- Cross-sectional [[quantitative-research|survey design]] with an interpretable ML pipeline, run in Python 3.12.
- Online questionnaire distributed through academic networks at one public HBCU; participation voluntary, all responses self-reported. 109 students responded, and case-wise deletion of missing or outlier values reduced the analytic sample to 107.
- Psychological resilience used items informed by the Mental Toughness Questionnaire framework (Dagnall et al., 2019); the appendix lists six five-point items on calm under pressure, perceived control, persistence, growth framing, confidence in success, and social ease.
- AI trust was adapted from prior AI trust and technology acceptance work (Choung et al., 2023) and the [[technology-acceptance-model|technology acceptance model]]; the appendix lists five items on trusting AI decisions, perceived fairness and bias, openness to AI, recommending AI services, and concern about AI-related job displacement (reverse coded).
- Perceived stress adapted the stress dimension of the Depression [[anxiety-and-stress|Anxiety]] Stress Scale (Parkitny & McAuley, 2010), with six four-point items on strain and agitation during the previous week.
- All features were z-standardized so resilience, AI trust, and stress carried equal weight; K-means partitioned students by Euclidean distance, with K evaluated from 2 to 7 via silhouette and Calinski–Harabasz indices plus stability checks. PCA reduced the feature space to two components for [[visualization|visualization]] only, not for clustering.
- Cluster differences were characterized with one-way ANOVA and partial eta squared, and demographics with chi-square. Sparse cells forced minor adjustments: the "prefer not to say" gender category (n = 2) was dropped, age was collapsed to 18–25 versus 26+, and academic level was grouped into lower undergraduate, senior, and graduate. Alpha was 0.05.

## What this means for practice

- **Instructors.** Address students as a heterogeneous audience rather than one average: three profiles emerged from the sample of 107 — Moderately Stressed AI-Positive Students (n = 39), High-Resilience Low-Stress AI-Adopters (n = 47) and Psychologically Resilient AI Skeptics (n = 21).
- **Instructors.** Do not read lower AI trust as unreadiness: the AI Skeptics were nearly as resilient as the adopters (M = 3.91 versus 4.18), had the highest share of [[stem-education|STEM]] students (85.7%) and were 90.5% female, which the authors read as calibrated skepticism rather than resistance.
- **Instructors.** Watch for students under strain whose AI trust is highest — the Moderately Stressed AI-Positive group scored M = 3.21 on trust with elevated stress (M = 2.29) — and treat that reliance as a support question rather than evidence of competence.
- **Administrators.** Give low-trust students transparent information about how AI systems work, where they fail and when use is appropriate, rather than persuasion to adopt: stress and AI trust separated the profiles most sharply (partial eta squared 0.528 and 0.521).

## Limitations

- All measures were self-reported, leaving room for social desirability bias, recall bias, and subjective interpretation of items.
- The sample was modest and drawn from a single public HBCU, and was predominantly female and STEM-enrolled; the authors state the profiles are context-specific and may not represent students at predominantly white institutions.
- The cluster solution was stable across random initializations but the weak silhouette coefficient means the profiles should be read as meaningful yet partially overlapping rather than fully distinct, and different internal validation indices favored different solutions (K = 2 versus K = 3), which the authors attribute to the difficulty of identifying subgroup structure in moderate-sized psychological datasets.
- The cross-sectional design prevents causal inference - whether psychological characteristics shape AI trust or AI experiences shape psychological functioning - and the authors call for larger multi-institution datasets, longitudinal designs tracking profiles over time, alternative clustering approaches such as hierarchical clustering or Gaussian mixture models, and further validation.

## Citation

Kumar, V., Anand, A., Butler, R., & Bista, K. (2026). [Psychological Profiles Associated with Trust in Artificial Intelligence Among University Students: A Machine Learning Clustering Approach](https://doi.org/10.3390/aieduc2030031). *AI in Education, 2*(3), 31.
