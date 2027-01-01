---
title: "Effects of human-machine collaboration in education on student learning outcomes: a systematic review and meta-analysis"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-22"
type: article
authors: ["Cao, X.", "Wu, Q.", "Lai, J.", "Lu, H.", "Hsu, Y."]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.1946419"
source_url: "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1946419/pdf"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed]
audience: [researchers, instructional designers, administrators]
foundations: [human-ai-collaboration]
pedagogy: []
technology: [intelligent-tutoring]
assessment: []
ethics: []
sources: ["raw/papers/cao-human-machine-collaboration-learning-outcomes-meta-analysis-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Cao and colleagues pooled 54 experimental and quasi-experimental studies of [[human-ai-collaboration|human-machine collaboration]] in education, drawn from Web of Science, Scopus and Google Scholar and published between 2010 and 2025. Their definition required a machine that performs an instructional function in a two-way, contingent exchange, which excludes ordinary computer-assisted instruction. The pooled effect on learning outcomes was large, but heterogeneity was very high and the prediction interval ran from negative to strongly positive, so the average does not describe every context. No prespecified moderator was significant; university samples, shorter programs, procedural knowledge and tangible systems had larger point estimates without reliable contrast tests. Removing two outlying studies reduced the pooled estimate, and the review was not prospectively registered.

## Key Findings

1. **The average association is large.** The random-effects estimate was about 0.85 in standardized units, well above the threshold the authors call large.
2. **The spread is larger than the average suggests.** Between-study heterogeneity was very high, and the prediction interval covered both negative and strongly positive values, so some settings may show no benefit.
3. **No moderator separated the studies.** Sample size, academic level, subject area, duration, knowledge type, collaborative form, publication period, outcome domain and risk of bias all failed their between-group tests.
4. **Descriptive peaks look plausible but are not established.** University samples, programs of five to ten weeks, procedural knowledge and tangible systems had the largest point estimates; the authors call each a description, not an optimum.
5. **The headline value is partly carried by two studies.** Excluding two extreme effects lowered the pooled estimate to 0.67 and roughly halved between-study variance.
6. **A stricter boundary would strengthen the estimate.** Seven studies in which the machine mainly served as a presentation medium had a mean effect of 0.40; removing them raised the pooled value to 0.93.
7. **Small-study asymmetry is detectable.** Egger's test indicated funnel-plot asymmetry, while the fail-safe calculation showed that thousands of null studies would be needed to overturn the result; the authors treat these as different kinds of evidence.

## How studies were selected and pooled

The review followed PRISMA and used a [[meta-analysis-systematic-review|meta-analysis]] of [[quantitative-research|quantitative]] studies, searching Web of Science, Scopus and Google Scholar for work from 2010 to 2025. Eligibility required an identifiable human participant and machine agent such as an [[intelligent-tutoring|adaptive tutor]], at least one cycle in which human input changed the machine's response and that response informed a later human action, a shared learning task, a comparison condition, and a measurable learning outcome. Static content, recorded lectures, routine learning-management use, one-way automated scoring, and simulations without an adaptive agent were excluded. Two reviewers screened independently with kappa values from 0.91 to 0.93, and both coded the 54 included studies. All analyses used random-effects models in Comprehensive Meta-Analysis; quality was rated with ROB 2 and ROBINS-I. The total sample was 4,315 participants.

## The pooled estimate and its spread

The pooled [[human-ai-collaboration|human-machine collaboration]] effect was 0.85, with a confidence interval from 0.61 to 1.10. Heterogeneity was 92.72 percent, with a prediction interval from minus 1.02 to 2.72. That interval is the main reason for the authors' caution: the statistical average is positive, but the plausible effect in a new setting ranges from harmful to very large. They also note that the estimate is higher than many educational-technology syntheses, which may reflect the stricter construct, the inclusion of quasi-experiments, or a few unusually large study-level effects.

Quality was uneven in a familiar pattern: 30 studies were rated low risk of bias, 19 had moderate concerns and five had high risk. Performance-related bias is hard to remove in trials where students and teachers know the condition, and residual confounding may inflate or attenuate effects in quasi-experiments.

## Moderators that did not separate

The six prespecified moderator tests all failed to reach significance. Subgroup estimates still varied: 1.06 for university samples against 0.50 for primary school; 1.10 for procedural knowledge against 0.74 for narrative knowledge; 1.00 for tangible collaboration against 0.74 for intangible; and a range from 0.60 to 1.01 across duration categories. Publication period, outcome domain and a post hoc risk-of-bias comparison also showed no significant contrast. The authors note that unequal cell sizes, with some subgroups of five to eight studies, leave small differences undetected, so a null test is inconclusive rather than evidence of equivalence.

The duration results are internally inconsistent: an earlier passage reports 1 to 5 weeks as the largest category, while the reconciled table and the discussion place 5 to 10 weeks highest. The paper flags this reconciliation, and no duration contrast is significant under either reading.

## What this means for practice

- **Instructional designers.** Design for reciprocity, since the construct requires a machine that responds to learner input; a delivery system that shows content does not qualify.
- **Instructors.** Check whether a tool actually adapts to student responses before expecting learning gains, and pair short trials with attention-matched comparison tasks.
- **Administrators.** Treat vendor effects as context-dependent and require evidence of delayed, unassisted performance before scaling a program.
- **Researchers.** Register protocols, report machine functions, use delayed post-tests and attention-matched controls, and pre-specify how multiple outcomes within a study are handled.

## Limitations

- The review was not prospectively registered, and no analysis plan was archived before selection.
- The search covered only Web of Science, Scopus and Google Scholar; the authors note that the Scholar Boolean string needs correction and a rerun.
- The operational boundary between collaboration and sophisticated delivery is contestable, and seven included studies came close to that line.
- Subgroup cells are small and uneven, the design labels and pre-post correlations were incomplete in extraction, and some values needed source checking.
- The report contains internal inconsistencies in duration categories and risk-of-bias denominators, and no included study supplied follow-up beyond the intervention.

## Citation

Cao, X., Wu, Q., Lai, J., Lu, H., & Hsu, Y. (2026). [*Effects of human-machine collaboration in education on student learning outcomes: a systematic review and meta-analysis*](https://doi.org/10.3389/fpsyg.2026.1946419). *Frontiers in Psychology, 17*, 1946419.
