---
title: "One size does not fit all: customizing teaching and learning strategies with Generative AI"
created: "2026-12-21T19:20:22-05:00"
updated: "2026-12-21T19:20:22-05:00"
published: "2026-01-22"
type: article
authors: ["Nicolas A. Nunez", "Rafael Fernández-Concha", "Giuliana Cornejo-Meza"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1699228"
source_url: "https://doi.org/10.3389/feduc.2026.1699228"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [business education]
level: [graduate, higher ed]
audience: [administrators, faculty developers, instructors, researchers]
foundations: [theories-and-frameworks]
pedagogy: [tpack]
technology: [generative-ai, technology-acceptance-model, learning-analytics]
institutions: [educational-policy-ai]
sources: ["raw/papers/nunez-one-size-not-fit-all-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [case-based-learning, educational-policy-ai, generative-ai, learning-analytics, motivation, personalized-learning, project-based-learning, quantitative-research, scaffolding, technology-acceptance-model, theories-and-frameworks, tpack]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Nunez et al. (2026) ask whether MBA students engage with [[generative-ai|generative AI]] uniformly enough to justify one institutional strategy. They surveyed 252 MBA students at a Peruvian [[business-education|business school]] and analyzed responses with [[quantitative-research|quantitative]] clustering, using [[tpack|Technological Pedagogical Content Knowledge (TPACK)]] and the [[technology-acceptance-model|unified theory of acceptance and use of technology]] as a combined [[theories-and-frameworks|theoretical framework]]. Three profiles emerged: Explorers, younger students who experiment widely despite no formal AI training; Moderates, the largest group, who favor structured routes; and Skeptics, older and highly experienced professionals who already hold formal training but wait for proof of educational value. Performance expectancy, age, and the composite integration index separated the groups; social influence and facilitating conditions did not. The authors turn the typology into differentiated teaching advice and [[educational-policy-ai|institutional policy]] options, and propose using [[learning-analytics|learning analytics]] to approximate profiles. The design is cross-sectional and self-report, so the profiles describe readiness and intention rather than learning gains, and the authors present their intervention framework as untested hypotheses.

## Key Findings
1. MBA students clustered into three generative AI adoption profiles: Explorers, Moderates, and Skeptics.
2. Explorers were the youngest, reported the highest performance expectancy and TPACK integration scores, and had no formal AI training.
3. Moderates formed the largest group, with intermediate age, moderate performance expectancy, and some formal AI training.
4. Skeptics were the oldest and most experienced group, held the highest rate of formal AI training, and reported the lowest performance expectancy.
5. Performance expectancy, effort expectancy, age, and TPACK integration differed across profiles, while social influence and facilitating conditions did not.
6. The typology implies profile-specific responses: project-based exploration for Explorers, structured progressive training for Moderates, and evidence-based case study for Skeptics.
7. Cluster separation was weak, so the profiles describe overlapping tendencies rather than discrete types.

## How the profiles differed

All 252 respondents were MBA students at one Peruvian business school; 69.3% were men and 59.0% had more than 10 years of work experience. Quantile rules on performance expectancy, age, professional experience, and prior AI training produced Explorers (11.1%, n = 28), Moderates (67.9%, n = 171), and Skeptics (21.0%, n = 53). Explorers averaged 29.8 years and scored 2.74 on performance expectancy; Moderates averaged 36.8 years and scored 2.10; Skeptics averaged 42.2 years and scored 1.50. Formal AI training was absent among Explorers (0%), present for 45% of Moderates, and held by 67.9% of Skeptics, which the authors read as training sharpening critical evaluation. Performance expectancy, effort expectancy, age, and TPACK integration differed significantly across profiles, while social influence and facilitating conditions did not.

## Combining acceptance with pedagogical knowledge

Profiles were anchored by theory-based quantile cutoffs and then checked against k-medoids clusters on standardized survey variables, so the grouping is both interpretable and empirically grounded. The authors argue that acceptance models predict whether students will use a tool but say little about whether they can integrate it into disciplinary work, while TPACK describes integration capacity but does not predict uptake. Their combined measure reads performance expectancy as technological knowledge, effort expectancy as ease of pedagogical use, and facilitating conditions as organizational support. Validation was mixed. Theoretical profiles and empirical clusters converged moderately (Cramer's V = 0.276, p < 0.001). Bootstrap resampling recovered three clusters in every sample, but the average silhouette score was 0.093, and a train-test split found no significant distribution difference. Performance expectancy (r = 0.696) and effort expectancy (r = 0.676) correlated strongly with behavioral intention, whereas social influence (r = 0.069) and facilitating conditions (r = 0.110) did not. The authors attribute those weak effects to the high-agency MBA setting.

## What the differentiated framework recommends

Explorers need autonomy, access to experimental tools, and contexts for [[project-based-learning|project-based]] work; Moderates need structured sequences, [[scaffolding|scaffolded]] workshops, and communities of practice; Skeptics need [[case-based-learning|case-based]] evidence, return-on-investment demonstrations, and gradual proof of concept. The authors present this as a shift from uniform provision to [[personalized-learning|personalized]] support, with a 60-25-15 resource split that favors Moderates, then Skeptics, then Explorers, and tiered faculty development rather than a single mandatory workshop. They also recommend mixed-profile learning environments in which Explorers pilot tools, Moderates systematize them, and Skeptics audit their pedagogical value. These are proposals rather than tested effects: the trajectory figures (48.8% for Explorers, 30.6% for Moderates, 10.7% for Skeptics) come from self-reported intention, [[motivation]], and risk perception, and the authors state that they represent no observed learning gains.

## What this means for practice

- **Administrators.** Treat GenAI rollout as three audiences rather than one: fund structured training for the large middle group, reserve intensive support for Skeptics, and keep lightweight, high-quality resources for Explorers.
- **Instructors.** Offer Explorers open project briefs and peer-teaching roles, give Moderates stepwise workshops with feedback, and answer Skeptics with graded case evidence and explicit links to professional tasks.
- **Faculty developers.** Design tiered programs, from innovation labs to scaffolded sequences and demonstration sessions, instead of a single mandatory workshop.
- **Researchers.** Test whether profile-matched instruction improves learning outcomes and whether profiles migrate over time; the current typology rests on self-reported readiness.

## Limitations

- The sample is 252 MBA students at one Peruvian business school, so the profiles may not transfer to other institutions, levels, or cultures.
- The design is cross-sectional and self-reported; it cannot show whether profiles cause attitudes or the reverse, and it measures no learning outcomes.
- Cluster separation is weak (average silhouette 0.093), and profiles overlap, so automated classification of individual students will be imprecise.
- Social influence and facilitating conditions showed little explanatory power, which the authors attribute to the high-agency MBA setting; the framework may need recalibration for settings with stronger institutional mandates.
- Reported details are inconsistent in places: the methods give age 36.9 (SD 7.8) while Table 2 gives 37.1 (SD 8.1), the methods describe 100 resampling iterations while the results refer to 50 resampled datasets, and the conclusion names 251 students.

## Citation

Nunez, N. A., Fernández-Concha, R., & Cornejo-Meza, G. (2026). [One size does not fit all: customizing teaching and learning strategies with Generative AI](https://doi.org/10.3389/feduc.2026.1699228). Frontiers in Education, 11, 1699228.
