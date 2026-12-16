---
title: "The Effects of K-12 Artificial Intelligence Education in Enhancing AI Literacy: A Meta-Analysis"
created: "2026-09-25T21:10:33-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
published: "2026"
doi: "10.1002/jcal.70308"
foundations: [ai-education, ai-literacy, interpreting-and-applying-aied-research, limitations-in-aied-research]
assessment: [learning-gains]
methods: [meta-analysis-systematic-review, quantitative-research]
research_method: [literature review]
discipline: [stem education, cs education]
level: [k 12, primary education, middle school, secondary]
audience: [researchers, instructors, curriculum designers, policymakers]
page_kind: [synthesis]
sources: ['raw/papers/yu-k12-ai-education-ai-literacy-meta-analysis-2026.md']
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-25"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Yu, Kim, Chang, and Huang (2026) meta-analyze empirical studies that taught artificial intelligence itself, rather than using AI to support instruction, to [[k-12]] learners. Searching multiple databases from January 2014 through 2025, they identified 57 effect sizes covering thousands of students. The pooled effect of [[ai-education|AI education]] classes on [[ai-literacy|AI literacy]] was large by conventional criteria, and every individual effect size was positive, from a modest gain to one several times the size of the pooled figure. The studies disagreed far more than sampling error would explain, yet moderators by publication source, publication year, and school level showed no significant differences, and an adjustment for possible missing null results left the effect positive and significant. The authors read the consistency as support for teaching AI concepts to younger learners, and the unexplained variability as evidence that the field has not agreed on how to measure AI literacy.

## Key Findings

- Across 16 studies and 57 effect sizes covering 3,837 K-12 students, AI education classes raised AI literacy with a large pooled effect.
- All 57 extracted effect sizes pointed in a positive direction, from a modest gain to a very large one, so the overall result does not rest on a subset of null findings.
- The studies disagreed far more than sampling error alone would explain, so most of the observed variation reflected real differences in what was taught and how it was measured.
- Publication characteristics explained little overall: studies published as journal articles showed a larger effect than other publication types, while publication year was unrelated to effect size.
- Robustness held: the pooled effect barely moved across plausible assumptions about how strongly pre-test and post-test scores correlate, and an adjustment for unpublished null results left it positive and significant.
- AI knowledge was the most common outcome, measured in 10 of the 16 articles, while AI career interest appeared in only 3, so the construct was operationalized very differently across studies.

## How the synthesis was assembled

The study draws a deliberate line between [[ai-education|AI education]], which teaches AI concepts, principles, ethics, and development so that learners build AI literacy, and AI in education (AIED), which uses AI tools such as [[automated-assessment|automated grading]] or [[feedback|personalized feedback]] to support teaching. Most prior [[meta-analysis-systematic-review|meta-analyses]] synthesized AIED outcomes such as achievement and engagement, leaving evidence on teaching AI itself thin. The authors kept only pre-post or experimental [[quantitative-research|quantitative]] studies with K-12 samples, published in English, and reporting a concept similar to AI literacy, including [[computational-thinking|computational thinking]], [[ethics|AI ethics]], [[self-efficacy|self-efficacy]], and career interest. Two of the 16 studies used between-subject designs and the rest pre-post designs, so all standardized mean differences were converted to Hedges' g, and a robust variance estimation model handled dependence among multiple outcomes from the same study. The set comprised 8 journal articles, 2 dissertations, 5 conference proceedings, and 1 book chapter, pooled in R with a random-effects model.

## A large and consistently positive effect

The pooled estimate of g=0.892, an average [[learning-gains|learning gain]] across 57 outcomes, is the paper's headline claim, and it held under several checks. Varying the assumed correlation between pre- and post-test scores from 0 to 1 left the pooled effect at 0.892 with a standard error of 0.160. Publication-bias screening was mixed: the funnel plot looked mostly symmetrical, but Egger's test indicated significant asymmetry (z=5.49, p<0.001), with a limit estimate whose 95% CI of [-0.061, 0.506] included zero. The authors attribute that to a few outlying effect sizes rather than systematic bias, and trim-and-fill supported them, returning an adjusted effect of g=0.952 (SE=0.073, 95% CI: [0.809, 1.096]). Substantial heterogeneity remained (I2=94.68%; Q(56)=752.67, p<0.001), so the summary describes a distribution of positive findings rather than one uniform intervention.

## Moderators and the measurement problem

Three moderator analyses came back null, and the authors treat that nullity as informative. Publication source did not differentiate studies, publication year showed no trend (b=-0.0381, p=0.840), and school level produced no significant contrast (difference -0.1748, p=0.5071). They caution that small subgroups limit statistical power. Their preferred explanation for the remaining heterogeneity is measurement: the 16 studies operationalized AI literacy as everything from AI knowledge and ethics to attitudes, [[motivation|motivation]], [[self-efficacy|self-efficacy]], and career interest, mixing cognitive and affective outcomes. They connect this to [[educational-measurement|educational measurement]]: the field lacks consensus on AI literacy's core dimensions and validated instruments, and short-term classes rarely capture gradual shifts in attitudes. This unresolved construct openness is both why so many studies qualified and why their results resist comparison, a recurring [[limitations-in-aied-research|limitation in AIED research]].

## What this means for practice

- **Administrators.** K-12 AI education can be justified empirically: the pooled large effect held across school levels, publication types, and years, giving [[educational-policy-ai|policymakers]] a defensible rationale for [[curriculum-design|curriculum]] integration.
- **Curriculum designers.** Design AI education around explicit AI literacy goals rather than tool practice, since the synthesized interventions taught concepts, principles, ethics, and applications.
- **Program leaders.** Pair rollout with [[educational-development|professional development]] for pre- and in-service teachers, which the authors name as a precondition for implementation.
- **Researchers.** Read single-study effect sizes cautiously, because the wide range between studies partly tracks differences in what each study called AI literacy.

## Limitations

- Only 16 studies were included, fewer than traditional meta-analysis requires; the authors note this reduced the statistical power of the moderator analyses.
- Heterogeneity was very high (I2=94.68%) and was not explained by the moderators tested, so the pooled effect may vary by intervention design, context, and measurement.
- Cognitive and affective outcomes were combined under a broad definition of AI literacy, pooling measures with different properties into one estimate.
- Two studies reported no participant breakdown by school level, and detailed grade levels were not analyzed.

## Citation

Yu, Wonjin; Kim, Nari; Chang, Ammi; Huang, Wanju. (2026). *[The Effects of K-12 Artificial Intelligence Education in Enhancing AI Literacy: A Meta-Analysis](https://doi.org/10.1002/jcal.70308)*. Journal of Computer Assisted Learning, 42, e70308.