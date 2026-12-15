---
title: "What Do We Know About the Effects of Artificial Intelligence in Education? A Second-Order Meta-Analysis"
created: "2026-09-18T14:00:00-04:00"
updated: "2026-12-15T17:21:00-05:00"
type: article
methods: [ai-ed-evaluation, meta-analysis-systematic-review, quantitative-research]
assessment: [learning-gains]
foundations: [limitations-in-aied-research]
technology: [generative-ai, intelligent-tutoring]
level: [k 12, higher ed]
audience: [researchers, instructors, policymakers, administrators]
page_kind: [synthesis]
sources: ['raw/papers/ai-education-effects-second-order-meta-analysis-2026.md']
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Emslander, Lindner, Eitel, Kasneci, and Bardach (2026) use a second-order [[meta-analysis-systematic-review|meta-analysis]] (SOMA) that treats meta-analyses, not primary studies, as its units of analysis: it aggregates the weighted average effect sizes that meta-analysts have already published, weighting each by the uniqueness of the studies beneath it, to answer a question no single synthesis can — what does a field's evidence base say when you stop picking one meta-analysis? This matters for [[ai-education|AI in education]] because the first-order meta-analyses disagree, sometimes flatly, and practitioners have no obvious way to adjudicate. They synthesized dozens of meta-analyses yielding hundreds of meta-analytic effect sizes, based on roughly two hundred thousand [[learners|learners]] from prekindergarten through university and summarizing four decades of primary research. Learners who used [[generative-ai|AI applications]] outperformed controls by a medium effect, a little over half a standard deviation. Effects were larger for general academic outcomes than for STEM performance outcomes, larger in samples that included [[higher-ed|tertiary-education]] students than in younger samples, and larger in more recently published meta-analyses, rising by about a tenth of a standard deviation a year. AI type did not moderate the effect, and quality did not predict it — yet the corpus showed systematic deficits, with none of the meta-analyses preregistered.

## Key Findings

1. **A medium overall effect across a large evidence base.** Across dozens of meta-analyses and hundreds of pooled effect sizes covering a large learner population, groups using [[generative-ai|AI tools]] outperformed comparison groups by roughly six-tenths of a standard deviation — a medium effect by conventional standards.
2. **Outcome clusters ranged from small to medium.** General academic outcomes showed the largest advantage, at 0.72 against 0.40 for STEM performance, while language, cognitive and socio-emotional outcomes sat between them, all medium.
3. **AI type made no reliable difference.** Chatbots and broad AI tools produced the largest medium effects, with [[intelligent-tutoring|intelligent tutoring systems]] and ChatGPT close behind; the [[conversational-ai|AI type]] moderator test was not significant, and [[automated-essay-scoring|automated writing evaluation]] alone included no effect at all.
4. **Publication year, tertiary level and outcome cluster mattered; sample size and quality did not.** More recent meta-analyses reported larger effects, and those including tertiary students found 0.61 against 0.30 for school-only samples. Neither sample size nor quality score moderated [[ai-education|AI in education]] effects.
5. **Strongly heterogeneous evidence.** Most of the spread, 84%, sat between individual effect sizes rather than between meta-analyses; the extremes ran from very large language-chatbot gains, up to 2.29 for willingness to communicate, to one negative estimate for [[self-regulated-learning|self-regulated learning]] in [[language-learning|second-language learning]].
6. **The meta-analyses themselves were methodologically uneven.** On average they met 9.3 of the 17 quality and reproducibility indicators; all described their inclusion criteria, yet only a handful shared data or assessed study quality, one shared its analysis syntax and none preregistered.
7. **Power and publication-bias checks both cut against the field.** Only 23 of the 45 meta-analyses had enough power to detect the mean effect they reported, and although funnel plots looked symmetric, precision-effect tests suggested less precise effects ran smaller, hinting at inflation.

## The second-order method

A SOMA aggregates meta-analytic effect sizes rather than primary studies, and the design decisions follow from that inversion. The authors preregistered their search, stopping rules, coded variables, hypotheses and analyses on OSF in March 2025. They searched ERIC, PsycINFO and Web of Science Core Collection on 7 April 2025, added gray literature from Google Scholar, PsyArXiv and ResearchGate on 15 May 2025, and contacted the German Psychological Society for unpublished meta-analyses. Deduplication left 1,632 records for title and abstract screening (51.6% double-screened, 98.6% agreement), 52 references for full-text screening (96.2% agreement) and 45 eligible meta-analyses. Inclusion required a systematic search with [[quantitative-research|quantitative]] aggregation, at least one weighted average effect size for AI in education, a formal education context from preschool through university, and at least 75% of the sample reported as not diagnosed with a disorder; narrative reviews, quantitative-but-unaligned syntheses and superseded meta-analyses were excluded.

Overlap was handled rather than thresholded: with 818 unique primary studies behind the 45 meta-analyses, 598 appeared in one meta-analysis and 120 in two, and one study appeared in 11. Each was assigned a uniqueness value inversely proportional to its inclusion frequency and summed into a uniqueness score that served as the adjusted number of primary studies, which is more conservative than discarding overlapping meta-analyses outright. Effect sizes, mostly Hedges' g, were extracted with their standard errors and analyzed in three-level random-effects models with correlated effects (r = .5), since standard errors in a SOMA carry both sampling variance and the heterogeneity reported by the original meta-analysis. Moderators covered publication, sample, AI and outcome characteristics plus quality; quality was scored on 17 AMSTAR-adapted indicators; power was computed per meta-analysis.

## What moderates the effects

Three variables did: outcome cluster, educational level and publication year. The largest effects clustered in the socio-emotional and language domains, which the authors attribute partly to lower-stakes conversational practice that reduces the social cost of making mistakes. That explanation does not fully account for the outcome-cluster difference, because language outcomes measured by tests were still larger than STEM outcomes measured by tests; the authors suggest AI supports general academic activities and communication more readily than complex multi-step STEM [[problem-solving|problem solving]].

Educational level may partly be a study-design artifact, since meta-analyses of tertiary students differ in comparison conditions and measures as well as in learners, though the authors note that independent study, writing and information synthesis align closely with current AI capabilities. Publication year is the awkward finding. Generative AI sophistication does not explain it — ChatGPT and generative AI showed descriptively smaller effects than chatbots and broad AI, and AI type was not a significant moderator. Quality rose over time while power fell, and lower-powered evidence combined with selective reporting raises the risk of inflated effect sizes; the authors also speculate that rapid publication encouraged proximal, intervention-aligned outcome measures.

## Where the evidence is thin or uneven

The corpus is skewed. Half the meta-analyses (23 of 45) came from institutions in the People's Republic of China, and 32 of 45 (74%) focused on [[higher-ed|tertiary education]], leaving [[k-12|K-12]] evidence comparatively thin. Meta-analysts published far more on language outcomes (47 effect sizes) than STEM performance (16), and only three included meta-analyses examined the [[teacher-role|teacher]]'s role in any depth, with most primary studies targeting students rather than teachers. Intervention duration was coded but usually dichotomized or categorized in the source meta-analyses, which limits how precisely it can be compared across them.

Long-term effects are essentially unmeasured: the included meta-analyses rarely incorporate follow-up assessments, so the SOMA cannot say whether effects persist, attenuate or grow. Adverse results are rare but real, most visibly the negative coefficient for self-regulated learning strategies, which the authors read as possible [[cognitive-offloading|overreliance]] on chatbots replacing planning, monitoring and resource management. Ethics is close to absent from the synthesis layer: only a few meta-analyses mentioned [[ethics|ethical]] concerns and only one author discussed them explicitly, such as [[privacy|data privacy]] or potential for abuse. The comparison condition is also under-specified in places, including whether students could use AI during outcome assessment, which means some performance gains may reflect AI-assisted task completion rather than learning.

## What this means for practice

- **Researchers.** Stop treating accumulation as progress: report precisely so that SOMAs remain possible, preregister, share data and code, list included and excluded studies, assess risk of bias in primary studies, treat standardized and researcher-developed measures separately, broaden the subject and learner range beyond language and higher education, include follow-up assessments, and give ethical risk explicit attention.
- **Researchers.** Push for more tailor-made quality criteria, since double-screening and double-coding deserve separate items and the current indicator set produced little variance across meta-analyses.
- **Educators.** Read [[learning-gains|learning gains]] from AI as real but medium, and choose a tool by how it supports the specific outcome you are teaching rather than by novelty, since the effect was not concentrated in the AI type that dominates current debate.
- **Administrators.** Hold claims of broad transformation most loosely where the evidence is weakest — STEM performance and younger learners — and lean on the domains most represented in the corpus (language learning, tutoring systems, higher education), especially given the effect-size inflation signals.

## Limitations

- The paper is a preprint (version 1, 8 June 2026) that has not been peer reviewed, so its own coding decisions and quality appraisals await external scrutiny.
- Overlap between meta-analyses is handled with uniqueness weights, not resolved: exact overlap assessment would require primary-study-level data, and the weighting is an approximation whose sensitivity was tested but not eliminated; poor reporting upstream is a further limit on precision, since three meta-analyses did not report their included primary studies at all and several missing sample sizes had to be estimated or imputed.
- Heterogeneity is high (84% at the effect-size level), and all effects are averages of averages: nothing here pins down a specific tool, dose or duration in a specific classroom, and the influence of factors such as the [[research-methods-aied|measurement and design features]] of the underlying primary studies could not be disentangled.
- The publication-bias picture is internally inconsistent — a symmetric funnel plot alongside significant PET-PEESE results — so the direction of the bias is presumed but not quantified, and the generalizability of a corpus weighted towards Asia and tertiary education to other systems and school levels is untested; because effects were larger in more recent meta-analyses while quality rose and power fell, the temporal trend is as compatible with shifting research practice as with improving technology — a rival explanation the authors raise but cannot rule out.

## Citation

Emslander, V., Lindner, M. A., Eitel, A., Kasneci, E., & Bardach, L. (2026). [*What Do We Know About the Effects of Artificial Intelligence in Education? A Second-Order Meta-Analysis*](https://osf.io/preprints/psyarxiv/6e5du) (Preprint, version 1, 8 June 2026).
