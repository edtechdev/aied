---
title: "The Impact of Artificial Intelligence-Supported Instruction on Student Learning in STEM: A Systematic Review and Meta-Analysis"
doi: "10.3390/jintelligence14060109"
created: "2026-09-16T09:14:31-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
foundations: [ai-education]
technology: [adaptive-learning, intelligent-tutoring, personalized-learning]
assessment: [learning-gains]
sources: ['raw/papers/ai-supported-instruction-stem-meta-analysis-2026.md']
confidence: high
audience: [instructors, researchers, policymakers, curriculum designers]
level: [k 12, higher ed, secondary, primary education]
page_kind: [synthesis]
discipline: [stem education, engineering education, math education, science education]
methods: [meta-analysis-systematic-review]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Doğan et al. (2026) report that this [[meta-analysis-systematic-review|systematic review and meta-analysis]] pools 35 experimental and quasi-experimental studies published between 2005 and 2025 to estimate how AI-supported instruction affects student learning in [[stem-education|STEM education]]. Under a random effects model the authors report a moderate to strong positive overall effect — roughly two-thirds of a standard deviation — largest at the high school level and for interventions lasting more than one month and up to two months. Differences between science, [[math-education|mathematics]] and technology/engineering were not statistically significant, and publication bias diagnostics suggested the overall result was robust, although heterogeneity across studies was substantial and the authors applied no formal quality appraisal tool.

## Key Findings

1. Across 35 experimental and quasi-experimental studies published between 2005 and 2025, AI-supported instruction raised STEM achievement by about two-thirds of a standard deviation — a moderate to strong positive effect the authors do not treat as uniform.
2. A fixed-effect analysis gave a slightly smaller estimate, and the authors prefer the random-effects figure because it absorbs between-study variance. Inconsistency looked severe under the fixed-effect model and modest once that variance was modeled, which is why they do not call [[quantitative-research|effect-size synthesis]] uniformly positive.
3. Educational level was the strongest and only clearly significant moderator: high school students gained about a full standard deviation, more than twice the gain in [[secondary-education|middle school]] (1.099 against 0.392), with university students showing a moderate effect between them.
4. Duration moderated effects without following a straight line: the strongest band ran from more than one month to two (0.83), short interventions of five hours or less still produced a reliable gain (0.62), and the weakest band, one to seven days, produced none.
5. Subject area barely separated the studies: science and mathematics clustered near two-thirds of a standard deviation while technology and engineering reached only 0.50, and the gap was not statistically significant. Class size mattered no more, with medium classes largest and small classes weakest.
6. Publication bias looked minimal: the funnel was broadly symmetric, Egger's test was non-significant and Begg's borderline, trimming imputed a single missing study and moved the pooled estimate up rather than down, and the fail-safe count ran to 2404 null studies.
7. Drawing on cognitive load theory, [[constructivist|constructivism]], sociocultural accounts of AI in the [[sociocultural-learning|zone of proximal development]], [[tpack|TPACK]] and [[samr-model|SAMR]], the authors conclude that AI mostly augments or modifies existing [[pedagogy|pedagogical]] practice rather than transforming it — effective under specific conditions, not inherently.

## Study Design and Method

The review followed [[research-methods-aied|PRISMA]] 2020 guidance and the protocol was registered on OSF. Searches ran in September 2025 across Web of Science, Scopus, ERIC, ScienceDirect, Google Scholar and the Council of [[higher-ed|Higher Education]] National Thesis Center, in Turkish and English, using Boolean strings combining AI terms ([[conversational-ai|chatbot]], [[intelligent-tutoring|intelligent tutoring system]], [[adaptive-learning|adaptive learning]], [[machine-learning|machine learning]], deep learning) with STEM and achievement terms. The window opened in January 2005 and closed on 1 September 2025.

The PRISMA flow records 450 records identified, 86 duplicates removed before screening, 364 titles and abstracts screened with 319 excluded, 45 reports sought for retrieval with 2 not retrievable, and 43 full-text reports assessed. Of these, 8 were excluded for insufficient quantitative data (n = 5) or poor methodological quality (n = 3), leaving 35 studies. Most included studies (n = 29) were published after 2020.

Inclusion required an AI-supported intervention in a STEM field, an experimental or quasi-experimental design with comparison groups, measurable achievement outcomes and sufficient statistics (N, M, SD) for an effect size; book chapters and letters to the editor were excluded, while preprints, theses and conference papers were considered. Three researchers coded the studies: they first coded pilot studies jointly to standardize the form, then randomly assigned studies to two independent coders, reaching Cohen's Kappa κ = 0.93. Only one effect size was extracted per study to preserve statistical independence, and Hedges' g was chosen over Cohen's d because the correction factor reduces small-sample bias. Analyses used Comprehensive Meta-Analysis (CMA) 3.0.

## What this means for practice

- **Instructors.** Treat AI as a [[pedagogical-partnerships|pedagogical partner]] rather than an autonomous instructional agent: target it where the pooled effects were strongest — high school (g = 1.099) and university (g = 0.578) — and keep a [[teacher-ai-competency|teacher's competence to evaluate AI outputs critically]] over what it produces, since poorly designed use risks superficial engagement, [[cognitive-offloading|over-reliance]] on [[ai-feedback-quality|automated feedback]], and overload.
- **Instructors.** Plan AI-supported units to run beyond a month but do not extend them on the assumption that longer is better: the strongest duration band was more than one month and up to two months (g = 0.833), and bands beyond it were weaker.
- **Designers.** Align AI tools with the stated learning objectives and structure them to manage cognitive load, since the authors attribute variation in effect to [[learning-design|instructional design]] quality rather than exposure time.
- **Administrators.** Fund sustained, system-level integration instead of isolated short-term pilots, because most included interventions were short to medium term and their long-term effects remain unknown, and because differences in infrastructure, learner readiness and resources could let AI reinforce existing [[equity-in-ai-education|inequalities]].
- **Researchers.** Report implementation fidelity, teacher involvement and learner characteristics alongside effect sizes, which the authors identify as the unmeasured moderators behind the residual heterogeneity.

## Limitations

- Heterogeneity remained high in the fixed-effect analysis (Q = 199.76, I2 = 82.98%), leaving a substantial share of variance unexplained and pointing to unmeasured moderators such as implementation fidelity, [[teacher-role|teacher]] involvement and learner characteristics.
- The predominance of short- to medium-term interventions limits what can be said about long-term [[sustainability|sustainability]] and transfer, so longitudinal work is needed.
- The evidence base is mostly cognitive and achievement-focused, so affective, [[motivation|motivational]] and [[metacognition|metacognitive]] outcomes are underrepresented, the role of [[generative-ai|generative AI]] in relation to accuracy, trust and [[critical-thinking|critical thinking]] needs more study, and cross-cultural and contextual comparisons remain underexplored.
- The authors applied no formal quality appraisal tool: methodological quality was operationalized through the predefined inclusion and exclusion criteria, and the three studies excluded for poor quality were judged on that basis rather than a validated instrument; the borderline Begg's test (p = 0.0517) is also flagged as a reason for interpretive caution.

## Citation

Doğan, Y., Kılıç, Z., Kalınkara, Y., & Talan, T. (2026). [The Impact of Artificial Intelligence-Supported Instruction on Student Learning in STEM: A Systematic Review and Meta-Analysis](https://doi.org/10.3390/jintelligence14060109). *Journal of Intelligence, 14*(6), 109.
