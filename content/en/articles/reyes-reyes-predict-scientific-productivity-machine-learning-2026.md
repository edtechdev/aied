---
title: "Does artificial intelligence predict scientific productivity? Machine learning evidence from university research seedbeds"
created: "2026-12-20T17:23:34-05:00"
updated: "2026-12-20T17:23:34-05:00"
published: "2026-07-27"
type: article
authors: ["Carla Angélica Reyes Reyes", "Karla Ivonne Rojas Jiménez", "Nicole Edith Muñoz Gastelo", "Emma Verónica Ramos Farroñán"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1864949"
source_url: "https://doi.org/10.3389/feduc.2026.1864949"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [undergraduate]
audience: [administrators, faculty developers, institutions, instructors, researchers]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning]
technology: [generative-ai]
sources: ["raw/papers/reyes-reyes-predict-scientific-productivity-machine-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, critical-thinking, generative-ai, learning-sciences, machine-learning, quantitative-research, self-regulated-learning, tpack, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Reyes Reyes et al. (2026) asked whether self-reported [[ai-literacy|AI literacy]] and AI use predict scientific productivity among [[undergraduate-education|undergraduates]] in university research seedbeds, relative to academic trajectory and sociodemographic variables. This [[learning-sciences|learning sciences]] study used a cross-sectional [[quantitative-research|quantitative]] design with a census of 57 students at a Peruvian university, compared four supervised classifiers, and ranked predictors by permutation importance. Penalized logistic regression performed best, and the study was designed to test whether AI adds predictive value beyond participation. Time in the seedbed, age group and gender were the strongest predictors, while AI composite indices contributed little or were marginally negative. The authors interpret this as evidence that [[generative-ai|generative AI]] and other AI tools are enabling resources whose value depends on sustained participation, mentoring and [[self-regulated-learning|self-regulated]] strategic use. The outcome was a binary productivity profile built from a weighted score. The authors describe the design as exploratory and context-specific, treat the result as predictive rather than causal, and call for objective output indicators.

## Key Findings
1. Most participating students were classified in the low or developing productivity profile rather than the high profile.
2. Students reported more instrumental use of artificial intelligence than conceptual learning about it.
3. Penalized logistic regression outperformed the tree-based classifiers and the trivial baseline.
4. The tree-based ensembles did not show a clear advantage over the simpler linear model.
5. Time of participation in the research seedbed was the most influential predictor of productivity profile.
6. Composite artificial intelligence indices showed negligible or marginally negative contributions to prediction.
7. Previous AI training did not consistently distinguish high-productivity students across subgroups.

## Design, sample and measurement
The census covered the 57 active members of research seedbeds at one Peruvian university, drawn from eleven academic programs in the 2024-II period. Students completed a self-administered questionnaire with three AI learning dimensions (theoretical knowledge, technical competence, and attitude), three instrumental use dimensions (literature review, scientific writing, and data analysis), and academic trajectory and sociodemographic variables including time in the seedbed, age group, gender, academic program, academic level, and previous AI training. AI items were recoded into ordinal scores from 1 to 3 and averaged into learning, use, and global maturity indices. Scientific productivity was a weighted composite of output, process quality, and sustained participation, scored from 3 to 9; scores from 3 to 6 formed the low or developing profile and scores from 7 to 9 the high profile. The split was 36 of 57 (63.16%) in the low profile and 21 (36.84%) in the high profile.

## What the models found
Four classifiers were compared under repeated stratified cross-validation with five partitions and ten replicates, alongside a trivial majority-class baseline. Mean accuracy was 0.785 for logistic regression, 0.779 for Extra Trees, 0.785 for XGBoost, and 0.774 for Random Forest, against 0.632 for the baseline. Balanced accuracy favored logistic regression (0.785) over the tree ensembles, which ranged from 0.735 to 0.763. In out-of-fold prediction the selected model reached accuracy of 0.842, balanced accuracy of 0.845, macro F1 of 0.835, and AUC-ROC of 0.894. The close match between cross-validated and out-of-sample results supports stability. Permutation importance ranked time of participation first (mean importance 0.179), then age group (0.143) and gender (0.090). Technical competencies (0.042) and attitude (0.039) were modest, while the learning, use, and maturity indices, previous AI training, and all three use dimensions had values at or below zero. That pattern suggests a parsimonious linear structure was sufficient: more complex [[machine-learning|machine learning]] ensembles did not improve on regularized regression at this sample size.

## The use-learning gap and its interpretation
Descriptively, students reported more instrumental use than conceptual learning. Literature review use had the highest mean (2.281), followed by scientific writing (2.018) and data analysis (1.964), while attitude and disposition toward AI was lowest (1.684). Composite means were 2.094 for use and 1.813 for learning, a difference of 0.281; global AI maturity averaged 1.953. The two productivity profiles overlapped substantially on maturity (approximate medians of 1.92 and 2.00). The authors connect the gap to strategic use in self-regulated learning, [[tpack|TPACK]] mediation, and the distinction between technical familiarity and the capacity to embed tools in a research cycle. They also report that the high-productivity rate was nearly identical among students with and without previous AI training (36.7% vs. 37.0%), and that subgroup differences by seedbed time, age, and gender were unstable and based on small cells. In this reading, tools amplify existing capabilities; sustained mentoring and methodological discipline shape whether use becomes productive, while unregulated use is linked to dependence and [[academic-integrity|academic integrity]] gray areas, with consequences for [[critical-thinking|critical thinking]]. For [[undergraduate-education|undergraduate]] research training, they argue that AI is an enabling capacity that cannot substitute for research experience.

## What this means for practice
- **Institutions.** Fund the continuity of research seedbeds and mentoring, and treat participation time as an early signal of trajectory.
- **Administrators.** Resist counting AI workshop attendance as evidence of capability; previous training showed no consistent productivity advantage in this sample.
- **Faculty developers.** Embed AI training in the scientific production cycle: search, critical reading, problem formulation, data analysis, writing, ethical review, and publication.
- **Instructors.** Coach students toward strategic, self-regulated use, including planning, monitoring, and evaluating outputs, rather than tool familiarity alone.
- **Researchers.** Replicate the design with objective output counts, longitudinal data, and multi-institution samples before treating these associations as causal.

## Limitations
- The sample is moderate and local: 57 students at one Peruvian university, which limits power, external validity, and generalization.
- All measures were self-reported, so social desirability and overstatement of technical ability may inflate the AI variables.
- The cross-sectional design cannot support causal claims; the results are predictive associations only.
- Productivity was a weighted synthetic score converted to a binary profile, without objective indicators such as indexed publications or funded projects.
- Some subgroup cells were small, and the paper dates the study period as 2024-II in the sampling section and as 2025-II in the data collection section.

## Citation

Reyes Reyes, C. A., Rojas Jiménez, K. I., Muñoz Gastelo, N. E., & Ramos Farroñán, E. V. (2026). [Does artificial intelligence predict scientific productivity? Machine learning evidence from university research seedbeds](https://doi.org/10.3389/feduc.2026.1864949). Frontiers in Education, 11, 1864949.
