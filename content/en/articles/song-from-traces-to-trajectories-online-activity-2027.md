---
title: "From Traces to Trajectories: Modeling the Temporal Dynamics of Observable Online Activity in Higher Education"
created: "2026-12-31T07:15:00-05:00"
updated: "2026-12-31T07:15:00-05:00"
published: "2027-01-01"
type: article
authors: ["Yige Song", "Eduardo Oliveira", "Michael Kirley", "Pauline Thompson"]
venue: "Journal of Computer Assisted Learning"
doi: "10.1002/jcal.70404"
source_url: "https://doi.org/10.1002/jcal.70404"
sources: ["raw/papers/song-from-traces-to-trajectories-online-activity-2027.md"]
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study]
methods: [quantitative-research, network-analysis]
discipline: [learning sciences]
level: [higher ed]
audience: [researchers, learning analytics designers, instructors]
foundations: []
pedagogy: [self-regulated-learning]
technology: [learning-analytics]
assessment: []
institutions: []
ethics: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Song et al. (2027) model the temporal dynamics of online learning activity across multiple concurrent subjects rather than studying one course at a time. The study analyses 519,329 LMS trace records from 95 first-year science students enrolled in three subjects over a 17-week semester at an Australian university. Combining trajectory visualizations, mixed-effects models, and probabilistic [[network-analysis|network models]], the authors show that activity alternated between balancing-like and prioritizing-like patterns around assessment periods. Fixed effects explained under 15% of variance, while adding student and week random effects raised explained variance to 45%–80%, highlighting substantial temporal and individual variation. The patterns are treated as observable proxies for aspects of [[self-regulated-learning|self-regulated learning]], not direct measures of intention.

## Key Findings

1. **Online activity shifted between balancing and prioritizing.** Students alternated between spreading LMS activity across subjects and concentrating on one subject, with shifts coinciding with assessment periods.
2. **Most explained variance was temporal or individual.** Fixed effects explained less than 15% of variance across all three tasks, while student and week random effects raised conditional explained variance to 45%–80%.
3. **Individual trajectories varied substantially.** Some students were closer to the cohort average trajectory than to any other student, and the minimum student–average distance was smaller than the smallest student–student distance.
4. **Within-subject models behaved differently.** In the within-subject dataset, fixed effects explained more variance than student and week random effects in 17 of 18 tasks.
5. **Trace patterns are proxies, not intentions.** The authors treat balancing and prioritizing as observable activity patterns rather than validated cognitive strategies; a pattern may reflect planning or reactive cramming.

## Study design and method

The participants were 95 first-year science students at an Australian university, each concurrently enrolled in three subjects. The 17-week semester included 12 teaching weeks, a mid-semester break, a revision week, and exam weeks. The dataset contained 519,329 LMS trace records; after processing consecutive interactions into sessions, the authors derived five SRL-related behavioral indicators: overall engagement, balancing, consistency, pacing, and early-semester engagement.

The analytical pipeline had three parts. Trajectory visualizations showed week-by-week movement across subjects, including overall and individual trajectories. Mixed-effects models decomposed variance into fixed effects, student random effects, week random effects, and residual variance. [[network-analysis|Gaussian graphical models]] then examined the conditional interdependence of LMS interactions at week, student, and aggregated levels. The cross-subject analysis focused on the three concurrently enrolled subjects.

## What this means for practice

- **Learning analytics designers.** Move from course-level semester averages to program-level, week-by-week views; a single aggregate can hide students whose activity does not resemble the cohort average.
- **Instructors.** Coordinate support across concurrent subjects, especially around assessment deadlines, when students may prioritize one subject at the expense of another.
- **Advisors.** Use trajectories as conversation starters about planning and pacing rather than as direct measures of [[self-regulated-learning|self-regulation]] or intent; patterns require interpretation with the student.

## Limitations

The study follows 95 first-year science students in one Australian university and three subjects, so generalizability is limited. LMS traces record observable activity, not motivation, strategy, or intention. The authors emphasize that balancing and prioritizing labels are illustrative, and that the average trajectory is a statistical abstraction rather than a real student. The design is observational, so it does not establish causal effects or whether support improves regulation.

## Citation

Song, Y., Oliveira, E., Kirley, M., & Thompson, P. (2027). [*From Traces to Trajectories: Modelling the Temporal Dynamics of Observable Online Activity in Higher Education*](https://doi.org/10.1002/jcal.70404). *Journal of Computer Assisted Learning, 43*(1), e70404. https://doi.org/10.1002/jcal.70404
