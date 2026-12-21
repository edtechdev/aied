---
title: "“Help-seeking 2.0”: exploring how expectancy-value-cost profiles relate to GenAI help-seeking tendencies among STEM undergraduates"
created: "2026-12-20T19:48:00-05:00"
updated: "2026-12-21T01:39:46-05:00"
published: "2026-09-30"
type: article
authors: ["Zohreh Fathi", "Pedram Zarei", "Pegah Peimani", "Imaneh Soleimani", "Carlton J. Fong", "Zachary Baquet", "Stephen O. Maku"]
venue: "Journal of Computing in Higher Education"
doi: "10.1007/s12528-026-09504-5"
source_url: "https://doi.org/10.1007/s12528-026-09504-5"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, latent profile analysis]
methods: [latent-profile-analysis, quantitative-research]
discipline: [stem education, learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, administrators, researchers]
foundations: [cognitive-offloading]
pedagogy: [help-seeking, motivation, self-regulated-learning, expectancy-value-cost-theory]
technology: [generative-ai]
assessment: [self-report-measures]
sources: ["raw/papers/fathi-help-seeking-exploring-expectancy-value-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
connected_concepts: [academic-integrity, cognitive-offloading, generative-ai, help-seeking, higher-ed, latent-profile-analysis, motivation, quantitative-research, self-efficacy, self-regulated-learning, self-report-measures, stem-education, undergraduate-education, expectancy-value-cost-theory]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Fathi et al. (2026) recast academic [[help-seeking]] for the era of [[generative-ai|generative AI]], asking whether configurations of [[motivation|motivational beliefs]] steer STEM [[undergraduate-education|undergraduates]] toward using AI to understand course material or merely to finish assignments faster. Working from [[self-regulated-learning|self-regulated learning]] research and an [[expectancy-value-cost-theory|expectancy-value-cost framework]], the authors collected [[self-report-measures|self-report]] data from 389 STEM undergraduates on their expectancy of success, task values, and three forms of perceived cost, then used [[latent-profile-analysis|latent profile analysis]] to sort them into profiles and compare those profiles on instrumental and expedient uses of AI. Four profiles emerged. The most adaptive, high in expectancy and value and low in cost, reported the strongest instrumental use and the weakest expedient use, while profiles reporting higher cost reported more expedient use even when their expectancy and value beliefs were also high. Because the design is [[quantitative-research|a cross-sectional quantitative survey]], with domain-general AI items and no learning outcome, it locates [[cognitive-offloading|cognitive offloading]] in students' motivational context without showing that cost perceptions cause shortcut use.

## Key Findings

1. **Four motivational profiles organized the sample:** two all-moderate groups and two in which cost perceptions ran clearly opposite to expectancy and value beliefs.
2. **The high expectancy-value, low-cost profile reported the strongest instrumental AI help-seeking** and differed from every other profile in the sample.
3. **The low expectancy-value, high-cost profile reported the weakest instrumental AI help-seeking,** sitting clearly below both all-moderate profiles.
4. **Expedient AI help-seeking peaked in the all-moderately-high profile,** whose students held strong values alongside elevated effort and psychological costs.
5. **The high expectancy-value, low-cost profile reported the lowest expedient AI use,** lower than both the all-moderately-high and the low expectancy-value, high-cost profiles.
6. **The two all-moderate profiles did not differ on instrumental help-seeking,** and the all-moderately-low profile reported less expedient use than the all-moderately-high profile.
7. **Instrumental and expedient AI help-seeking were not negatively correlated,** so the authors read the two tendencies as able to coexist in one student.

## The four profiles and what distinguishes them

Among [[stem-education|STEM]] undergraduates, profiles were estimated from seven standardized indicators: expectancy of success, intrinsic value, attainment value, utility value, effort cost, psychological cost, and opportunity cost. Models with one through seven profiles were compared, and a four-profile solution won on fit, classification quality, parsimony, and interpretability, with entropy of .83, class sizes from 18% to 36%, and posterior probabilities from .81 to .97. The groups were All Moderately Low (18%), Low Expectancy-Value/High Cost (21%), High Expectancy-Value/Low Cost (36%), and All Moderately High (25%). Outcomes were 11 self-reported items on AI help-seeking tendencies, six for instrumental use (alpha = .93) and five for expedient use (alpha = .85), and comparisons used the manual BCH approach adjusted for age, first-generation status, gender, student of color status, work hours, enrollment, and modality. Instrumental items concerned using AI to understand material; expedient items concerned finishing faster.

## Where cost separated the profiles

Across profiles, instrumental help-seeking differed overall (chi-square(3) = 91.06), with adjusted means spanning 3.43 in the Low Expectancy-Value/High Cost group to 4.36 in the High Expectancy-Value/Low Cost group; the two all-moderate groups both averaged 3.85 and did not differ. Expedient help-seeking also differed overall (chi-square(3) = 50.79): the All Moderately High group averaged 3.27, the highest of the four, and the High Expectancy-Value/Low Cost group averaged 2.43, the lowest. High value did not protect against shortcut use when cost was also high. The two forms of use were not negatively correlated (r = .28), so they can coexist. The authors read this through a cost-benefit account of strategy use (Karabenick et al., 2021): low burden leaves bandwidth for understanding-building help, while draining or time-costly coursework makes quick answers cheaper. They also tie shortcut use to [[academic-integrity|academic dishonesty]] (Krou et al., 2021), a growing concern with GenAI.

## Why GenAI changes the calculus of help-seeking

Generative AI alters the calculus that made help-seeking costly. Asking a peer or instructor carries social-evaluative threat, and students anticipating psychological cost may avoid help; an always-available tool removes that friction, so the authors expect high-cost students to turn to AI. Existing models may also need revision, since these systems lack social agency yet feel affectively present (Morton, 2026). Theoretically, the study moves person-centered expectancy-value work from grades and persistence to a proximal behavior, and names [[cognitive-offloading|cognitive offloading]] as the process at stake, warning that over-reliance may erode [[self-efficacy]] and motivation (Fan et al., 2025; Zhang et al., 2024). For practice, the authors cite a cost-reduction intervention in [[higher-ed|college]] physics (Rosenzweig et al., 2020) that reframed struggle as temporary and common, lowered perceived cost, and improved grades.

## What this means for practice

- **Instructors.** Normalize struggle, frame challenges as temporary and common, and tie content to students' goals, since strong value alone did not prevent expedient AI use when cost was high.
- **Administrators.** Examine workload, pace, and competing demands in STEM courses, because opportunity and effort costs distinguished the profiles that used AI as a shortcut.
- **Educational technology developers.** Build AI help flows that ask learners to explain reasoning or compare solutions instead of returning a finished answer, steering use toward understanding.
- **Researchers.** Test whether cost-reduction interventions shift AI help-seeking, using AI-specific motivation measures and measured learning outcomes rather than self-report alone.

## Limitations

- The design is cross-sectional, so causal direction is unknown; the authors call for longitudinal or experimental work.
- The sample is 389 STEM undergraduates recruited through Prolific, a pool the authors note skews younger, more educated, and lower paid than the U.S. population, and self-selection may shape responses.
- Motivational indicators concerned STEM coursework while the AI help-seeking outcomes were domain-general, so alignment between profiles and AI use is approximate; AI-specific motivation measures are needed.
- No learning outcome was measured, leaving open whether expedient use actually harms critical thinking, academic performance, or skill development.
- The models held within-class variances equal and covariances at zero, a parsimonious specification chosen for stability and interpretability.

## Citation

Fathi, Z., Zarei, P., Peimani, P., Soleimani, I., Fong, C. J., Baquet, Z., & Maku, S. O. (2026). [“Help-seeking 2.0”: exploring how expectancy-value-cost profiles relate to GenAI help-seeking tendencies among STEM undergraduates](https://doi.org/10.1007/s12528-026-09504-5). Journal of Computing in Higher Education.
