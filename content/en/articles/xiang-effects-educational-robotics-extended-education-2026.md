---
title: "Effects of educational robotics in extended education on primary school-aged children’s learning and developmental outcomes: a systematic review"
created: "2026-12-21T05:01:26-05:00"
updated: "2026-12-21T05:01:26-05:00"
published: "2026-07-28"
type: article
authors: ["Sixuan Xiang", "Helvi Koch", "Nanine Lilla", "Jan Willem Nieuwenboom", "Marianne Schüpbach"]
venue: "AI, Brain and Child"
doi: "10.1007/s44436-026-00039-1"
source_url: "https://doi.org/10.1007/s44436-026-00039-1"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [stem education, learning sciences]
level: [primary education, k 12]
audience: [instructors, curriculum designers, administrators, researchers]
foundations: [computational-thinking]
pedagogy: [constructivist, creativity, motivation, self-efficacy]
technology: [educational-robotics]
assessment: [learning-gains, assessment-validity]
ethics: [equity-in-ai-education]
sources: ["raw/papers/xiang-effects-educational-robotics-extended-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, computational-thinking, constructivist, creativity, educational-robotics, equity-in-ai-education, learning-gains, meta-analysis-systematic-review, motivation, primary-education, problem-solving, project-based-learning, self-determination-theory, self-efficacy]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Xiang et al. (2026) systematically review [[educational-robotics|educational robotics]] programs delivered to [[primary-education|primary school]] children in non-formal extended education settings, asking what learning and developmental outcomes these programs achieve and whether the evidence supports standardized effect-size synthesis. Organizing 15 studies into three outcome domains (cognitive and academic, socio-emotional and motivational, and [[creativity|creativity]]), the authors extract Cohen's d where possible, classify each estimate by the assumptions needed to derive it, and narrate the rest. The direction of effects is largely positive, with the broadest evidence for [[computational-thinking|computational thinking]] and other academic outcomes, mixed findings for [[motivation|motivational]] and [[self-efficacy|self-efficacy]] outcomes, and a single study on creativity. Magnitude tracks study design: the largest estimates come from uncontrolled within-group comparisons and researcher-developed measures, while the few controlled estimates are smaller, imprecise, or mixed in direction. The authors conclude that the evidence is promising but does not establish effect size or causal status, and call for better-controlled, more fully reported studies.

*This page summarizes a review. It reports no new primary data: it synthesizes 15 studies of educational robotics in extended education and classifies their reported effect sizes by the assumptions needed to standardize them.*

## Key Findings
1. Most reported effects point in a positive direction across the cognitive, socio-emotional, motivational, and creativity domains examined.
2. Evidence is broadest and most consistent for cognitive and academic outcomes, including computational thinking and STEM-related skills.
3. Socio-emotional and motivational evidence is mixed: self-efficacy effects cluster near zero, while [[stem-education|STEM]] attitudes range from negative to large positive.
4. Creativity-related evidence comes from a single small study of gifted students and cannot support a domain-level conclusion.
5. Effect magnitudes track study design, with the largest estimates from uncontrolled within-group comparisons and researcher-developed measures.
6. The evidence base is moderately concerning in risk of bias, weakest on baseline equivalence and confounding, and no study was low risk across all six domains.

## What the review examined
The search covered ERIC, JSTOR, Web of Science, and Google Scholar from November 6 to November 25, 2025, plus citation searching from two prior reviews. It included 15 studies, largely from the United States (k = 6), and after-school programs were the most common setting (k = 7). The three-domain framework came from [[meta-analysis-systematic-review|Koch et al.'s systematic review]].

## Evidence across outcome domains
The cognitive and academic domain carried the most evidence. Nine studies contributed Tier 1 or Tier 2 estimates, ranging from d = 0.02 to 4.50. The largest computational-thinking sample, Shang et al. (2023), reported a small effect (d = 0.22), while single-group studies reported much larger gains, including d = 1.21 and d = 4.50. A researcher-developed [[learning-gains|achievement]] test showed a very large between-group difference, though the small posttest-only comparison makes it unstable. In the socio-emotional domain, five studies contributed plottable estimates, all within-group pre-post changes. Self-efficacy effects clustered near zero, while STEM attitudes ranged from negative (d = − 0.67) to a large positive total effect (d = 1.35). The creativity domain contained six estimates from one study of 15 gifted students (d = 1.17 for total creative thinking), with no replication.

## Why effect size tracks study design
The review sorts estimates into three convertibility tiers: directly extractable, defensible transformations requiring assumptions, and results that cannot be standardized and are narrated. Heterogeneous designs, measures, and estimands precluded pooling, so forest plots show individual estimates without a summary diamond. Risk-of-bias judgments covered 90 domain-level cases: 36 (40.0%) low risk, 51 (56.7%) some concerns, and 3 (3.3%) high risk. Baseline equivalence and confounding was the weakest domain, reflecting the predominance of single-group pretest-posttest designs in which change cannot be separated from maturation, testing, or selection. The largest effects came from those designs, often paired with researcher-developed or self-report measures, so the gradient reflects study quality rather than stronger programs. ER's [[constructivist|constructionist]] rationale makes [[problem-solving|problem solving]] a plausible target, though direction is better established than magnitude or causal attribution.

## What extended education adds, and what it does not
Extended education was the review's defining inclusion criterion. Most programs were after-school settings (k = 7), with extracurricular courses, camps, enrichment programs, and workshops accounting for the rest. These settings may offer flexibility, voluntary participation, [[project-based-learning|project-based work]], peer collaboration, and reduced performance pressure, features that fit robotics tasks requiring exploration, iteration, and shared [[problem-solving|problem solving]]. [[self-determination-theory|Self-determination theory]] predicts that such conditions support competence, autonomy, and relatedness. Yet the review did not compare extended-education programs with classroom instruction, so it cannot show that the setting adds measurable value. Socioeconomic status was reported inconsistently, with eight studies providing no indicator, leaving [[equity-in-ai-education|equity]] questions about access unresolved.

## What this means for practice
- **Instructors.** Treat the positive direction as a warrant for careful implementation, not a guarantee: set clear learning goals, structured challenges, debugging opportunities, and explicit reflection on how code, robot behavior, and solutions connect.
- **Curriculum designers.** Design for motivation and creativity deliberately through autonomy, mastery experiences, collaboration, creative exploration, and links to real-world problems, because participation alone did not reliably produce these gains.
- **Administrators.** Weight claims by design: uncontrolled pre-post gains from researcher-developed measures are the largest but least trustworthy, and controlled evidence is smaller or mixed.
- **Researchers.** Prioritize comparison groups, baseline equivalence, validated measures, clustering-aware analysis, follow-up assessments, and direct comparisons of extended-education and classroom settings.

## Limitations
- Scopus was not searched, though citation searching partly offset this, so relevant studies may remain unretrieved.
- German- and Chinese-language studies were eligible, but none met the criteria and all included studies were reported in English.
- The number of studies was small, and most outcome subconstructs rested on a single study, preventing any assessment of consistency.
- Many estimates were uncontrolled within-group changes; several Tier 2 estimates depended on assumptions, and outcomes often used self-report or researcher-developed instruments of unknown [[assessment-validity|validity]].
- The review did not conduct a meta-analysis, so no pooled effect, formal test of heterogeneity, or publication-bias assessment was performed.

## Citation

Xiang, S., Koch, H., Lilla, N., Nieuwenboom, J. W., & Schüpbach, M. (2026). [Effects of educational robotics in extended education on primary school-aged children’s learning and developmental outcomes: a systematic review](https://doi.org/10.1007/s44436-026-00039-1). AI, Brain and Child, 2(1), 15.
