---
title: "Proposed vision for developing an adaptive e-learning environment based on artificial intelligence: a theoretically-grounded framework and its suitability from the perspective of experts"
created: "2026-12-21T10:17:45-05:00"
updated: "2026-12-21T10:17:45-05:00"
published: "2026-05-12"
type: article
authors: ["Sanaa Banat"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1727393"
source_url: "https://doi.org/10.3389/feduc.2026.1727393"
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers, administrators]
foundations: [theories-and-frameworks]
pedagogy: [self-regulated-learning]
technology: [adaptive-learning, personalized-learning]
ethics: [accessibility]
sources: ["raw/papers/banat-proposed-vision-developing-adaptive-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [accessibility, adaptive-learning, constructivist, explainable-ai, learning-analytics, personalized-learning, quantitative-research, scaffolding, self-regulated-learning, theories-and-frameworks]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Banat (2026) proposes a theoretically grounded vision for an artificial intelligence (AI) based adaptive e-learning environment in Jordanian [[higher-ed|higher education]] and asks experts to judge how suitable it is. The vision ties three [[theories-and-frameworks|learning theories]] to named AI mechanisms: constructivism to simulated problems and scaffolded hints, [[self-regulated-learning]] to goal setting, strategy monitoring and reflection tools, and connectivism to networked resource curation. It adds [[adaptive-learning]] paths, [[personalized-learning]] content, predictive analytics and multilingual support, with [[accessibility]] and transparency treated as design requirements. Suitability was assessed through a [[quantitative-research|quantitative]] descriptive analytical design: a questionnaire covering five domains, completed by a sample of faculty experts from three public universities. Overall suitability was rated high, and ratings did not differ by teaching experience or number of training courses; a small gender difference favored women. The contribution is a mapping from learning theory to concrete environment features, with expert endorsement of that mapping. The qualification is that the evidence covers perceived suitability of a proposal, not learning outcomes from an implemented system.

## Key Findings

1. Experts rated the proposed vision as highly suitable overall, with the content domain judged strongest and system characteristics weakest.
2. The highest-rated ideas were open-source platform reuse, simulated real-world problem solving, and transparency in AI decision-making.
3. Experts' teaching experience and training courses produced no statistically significant differences in their ratings.
4. Gender produced a statistically significant but small difference, in favor of female experts.
5. The lowest-rated items concerned faculty understanding of AI's importance, opportunities for individual learning, and complete interaction between learning levels.
6. The framework explicitly maps constructivism, self-regulated learning, and connectivism onto named AI mechanisms and environment features.
7. Expert endorsement extended to ethical safeguards: bias audits and transparent grading were rated as requirements rather than options.

## From learning theory to buildable features

Adaptive environments are usually designed from algorithms outward and decorated with pedagogy afterwards; Banat reverses the order. Each adaptive function must trace to a principle from [[constructivist|constructivism]], self-regulated learning, or connectivism, and three tables name the mechanism and the feature it produces. Constructivism yields simulated real-world problem solving (rated highest among philosophy items, M = 3.42, SD = 0.73), multiple representations through content analysis, just-in-time [[scaffolding]] hints, and misconception-triggered dialogue. Self-regulated learning yields a goal-setting wizard, tracking of time on task and help-seeking, progress visualization, and re-calibration through generated study plans. Connectivism yields curated resource networks, collaborative filtering, AI summaries, and monitoring of external feeds.

The mapping is specific enough to disagree with, which makes it a design proposal rather than a slogan. It also has a soft spot: the vision keeps learning styles as a design input, adjusting modalities for visual, auditory, and kinesthetic preferences, while its own reference list includes Pashler et al. (2008), a review normally read as skeptical of style matching.

## What the experts rated

The design was a descriptive analytical survey. The population was 315 educational technology faculty at three public Jordanian universities, and 200 completed returns gave a response rate of 63.5%, sampled purposively for relevant doctorates and publications. The instrument had 65 items in five domains: philosophy (11 items), principles and foundations (10), main purpose (14), characteristics (15), and content (15), rated on a 4-point scale. Content validity came from 20 separate experts, and internal consistency was .865 overall, with domain values from .554 to .798; the authors defend the lowest value as expected for a composite.

Overall suitability was M = 3.18, SD = 0.46. By domain, content ranked first (M = 3.21, SD = 0.31), then philosophy (3.20), purpose (3.17), principles (3.17), and characteristics (3.15). The top items were employing open-source software such as Moodle (M = 3.47), gamification (3.42), simulated real-world problem solving (3.42), and transparency in AI decision-making (3.31); the bottom were faculty understanding of AI's importance (2.83) and opportunities for individual learning (2.83).

## What the rating profile does not settle

A three-way analysis of variance on the total score found a gender effect (F = 6.602, α = .01), with a mean of 3.21 for women and 3.15 for men, a gap of 0.06 on a 4-point scale. Teaching experience (F = 2.233, α = .11) and training courses (F = 0.793, α = .45) were not significant. The author reads the null results as evidence that the vision travels across demographic groups.

The absolute spread is tiny. With the high band starting at 3.00, there is little room above 3.18, so ceiling effects plausibly compress group differences. The gender gap of 0.06 cannot carry the weight of a policy conclusion. More fundamentally, the self-reports establish perceived fitness of a document. Nobody in this design used the environment, so questions about [[learning-analytics]] accuracy, alert fatigue from predictive flags, or whether [[accessibility]] features survive deployment remain open.

## What this means for practice

- **Educational technology developers.** Treat the linkage tables as a specification: each adaptive feature should name the theory it serves, the signal it reads, and the learner action it prompts.
- **Instructional designers.** Budget for the low-rated items; faculty understanding and cross-level interaction were the weakest content, so onboarding and task design need attention alongside algorithms.
- **Faculty developers.** Invest in sustained, pedagogically framed programs rather than counting completions, since training quantity did not predict ratings.
- **Administrators.** Build on existing open-source platforms such as Moodle, as experts preferred, and make [[explainable-ai|explainable]] grading and bias audits explicit policy before scaling.
- **Researchers.** Test the vision against outcome data, comparing its theory-linked features with untheorized adaptive baselines.

## Limitations

- The sample was 200 purposively chosen faculty from three public Jordanian universities, so private institutions and other national settings are unrepresented.
- Suitability judgments are self-reports about a proposal; no environment was implemented, no learners were observed, and no learning outcomes were measured.
- The design is cross-sectional, and the reported gender difference rests on significance tests of very small mean differences.
- The theory-practice mapping was judged by educational technology specialists; subject-matter teachers, students, and disability specialists were not consulted.

## Citation

Banat, S. (2026). [Proposed vision for developing an adaptive e-learning environment based on artificial intelligence: a theoretically-grounded framework and its suitability from the perspective of experts](https://doi.org/10.3389/feduc.2026.1727393). Frontiers in Education, 11, 1727393.
