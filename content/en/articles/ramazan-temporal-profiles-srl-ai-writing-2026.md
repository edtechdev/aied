---
title: "Tracing Temporal Profiles of Self-Regulated Learning in AI-Scaffolded Multi-Source Writing"
created: "2026-12-25T08:25:11-05:00"
updated: "2026-12-25T08:25:11-05:00"
published: "2026-12-18"
type: article
authors: ["Onur Ramazan", "Tongguang Li", "Conrad Borchers", "Mladen Raković", "Rui Guan", "Xinyu Li", "Debarshi Nath", "Yizhou Fan", "Luzhen Tang", "Rafael Ferreira Leite de Mello", "Heba Abuzayyad-Nuseibah", "Dragan Gašević"]
venue: "arXiv"
doi: "10.48550/arXiv.2612.31569"
source_url: "https://arxiv.org/abs/2612.31569"
evidence_context: educational
page_kind: [evaluation]
research_method: [latent profile analysis]
methods: [latent-profile-analysis, quantitative-research]
level: [middle school, secondary]
audience: [educational technology developers, instructors, learning analytics designers, researchers]
foundations: [learning-design]
pedagogy: [metacognition, scaffolding, self-regulated-learning]
technology: [adaptive-learning, generative-ai, learning-analytics]
sources: ["raw/papers/ramazan-temporal-profiles-srl-ai-writing-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ramazan et al. (2026) applied [[learning-analytics|learning analytics]] to event logs from 601 secondary students from several countries to ask what timing adds to our picture of [[self-regulated-learning|self-regulated learning]] in AI-scaffolded multi-source writing. Students spent 45 minutes in a writing environment that delivered [[generative-ai|generative AI]] [[scaffolding|scaffolds]]; each action was mapped to a regulatory process and summarized in short time slices. Clustering the trajectories produced a larger search-oriented group and a smaller group organized around checking the timer. The patterns barely differed in how much students wrote, and whole-task totals recovered a different grouping. The authors present the profiles as context-dependent configurations of regulation rather than durable learner types, and the paper is an arXiv preprint under review.

## Key Findings
1. **Keeping timing changed the grouping.** Trajectory clustering produced search-oriented and time-monitoring patterns, while whole-task totals agreed with them at an adjusted Rand index of 0.017.
2. **Search-oriented regulators made up most of the sample.** The analysis assigned 479 learners to a profile defined by sustained searching and source navigation.
3. **The smaller profile was organized around the clock.** Time-monitoring regulators moved repeatedly between searching and timer checks, making time awareness their organizing state.
4. **Whole-task totals carried part of the signal.** An aggregate-feature classifier predicted the temporal labels at 0.845 accuracy, above chance but below the time-sliced features.
5. **Writing output barely separated the profiles.** Writing duration and event frequency differed by small, uncertain amounts, so the patterns were not a proxy for writing volume.
6. **Individual assignments were not stable.** Resampling and alternative window lengths reproduced the profile structure but moved individual learners between profiles.

## How the writing task was logged
Participants were 601 students in grades 7 to 10 from Australia, Brazil, China, India and the United Arab Emirates (mean age 13.34). They read sources on artificial intelligence and the future of medicine, then wrote an essay in a Moodle-based environment with source navigation, a rubric, annotation tools, a planner, a timer and an editor. Because scaffolds triggered automatically, the trajectories emerged within an [[adaptive-learning|adaptive]] environment rather than as purely learner-generated regulation. A COPES-grounded process library mapped 29,722 of 53,808 logged events to seven categories, and each 45-minute session was cut into fifteen 3-minute windows. Writing-related operations were excluded from clustering and kept as a descriptor.

## Two profiles and the sequences inside them
Dynamic time warping compared learners' trajectories, and partitioning around medoids grouped the distance matrix; the two-profile solution had the highest mean silhouette value, 0.149, though modest. Search-Oriented Regulators, the larger group, showed sustained searching and information navigation; Time-Monitoring Regulators showed frequent checks of remaining time. The authors read this as a contrast in which process organized the session, not as high versus low regulation; labels are researcher interpretations grounded in COPES.

Reducing each window to its dominant process, they found searching followed by searching for 0.827 of search-oriented learners, and searching followed by timer checks for 0.754 of time-monitoring learners. Timer checks also repeated for 0.746 of that group. A transition-lift check showed these pairs were not over-represented once process base rates were accounted for, so the motifs describe dominant-state organization rather than exceptional transitions. The reduction also hides co-occurring processes; the authors treat searching, timer checks and rubric use as observable [[metacognition|metacognitive]] activity without claiming to know why a student switched strategy.

## Timing versus whole-task totals
Clustering on whole-task durations and event counts agreed with the temporal profiles at an adjusted Rand index of 0.017. An aggregate-feature classifier still predicted the temporal labels at 0.845 accuracy, so totals were not uninformative. The time-sliced classifier reached 0.878 accuracy but recovered the smaller timer-checking group less well (F1 = 0.694). The authors caution that the two comparisons used different feature spaces and distance metrics, so the divergence cannot be attributed to timing alone.

Writing volume did not explain the split. Search-oriented regulators wrote somewhat longer, but the difference was small with a confidence interval crossing zero. The authors separate writing as a regulatory operation from writing as task production. For [[learning-design|learning design]], the implication is that support could respond to a recent trajectory of searching and time monitoring rather than to a single missing action.

## Fragile profiles and the context around them
Bootstrap resampling gave a mean adjusted Rand index of 0.204, and consensus was higher within profiles than between them, so the structure recurred while individual memberships shifted. Two profiles were preferred at 2, 3 and 5 minutes, but agreement on who belonged where was low; timer-monitoring trajectories correlated weakly across window lengths while searching trajectories held firm. The authors call the 3-minute solution one defensible representation, not a unique partition.

Both profiles appeared in every country, country and task language were only weakly associated with membership, and scaffold exposure was nearly identical across groups. Scaffold timing and responses to individual messages were not modeled, so the profiles may partly reflect the adaptive environment.

## What this means for practice
- **Instructors.** Treat writing volume as output, not evidence of regulation, and check whether students search purposefully and monitor their time.
- **Learning analytics designers.** Build [[learning-analytics|analytics]] dashboards around recent trajectories of searching and time monitoring, and label profiles as task-level signals rather than learner types.
- **Educational technology developers.** Trigger adaptive scaffolds from patterns across a session rather than a missed rubric view, then test whether they improve outcomes.
- **Researchers.** Report stability and window-length sensitivity next to any profile solution, as this study does.

## Limitations
- arXiv preprint, December 2026, still under journal review and not yet peer reviewed.
- Profiles were not validated against essay quality or learning gains, leaving their educational significance interpretive.
- Separation was modest and bootstrap stability low, and individual assignments changed with window length.
- One 45-minute task in one platform; scaffold timing and responses to individual messages were not modeled.
- Country and task language were confounded, so their separate contributions could not be estimated.

## Citation

Ramazan, O., Li, T., Borchers, C., Raković, M., Guan, R., Li, X., Nath, D., Fan, Y., Tang, L., de Mello, R. F. L., Abuzayyad-Nuseibah, H., & Gašević, D. (2026). [*Tracing Temporal Profiles of Self-Regulated Learning in AI-Scaffolded Multi-Source Writing*](https://arxiv.org/abs/2612.31569). arXiv:2612.31569. https://doi.org/10.48550/arXiv.2612.31569
