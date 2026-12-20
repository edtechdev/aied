---
title: "The network structure of research on artificial intelligence in school leadership and management: insights from a multi-method approach"
created: "2026-12-20T16:51:41-05:00"
updated: "2026-12-20T16:51:41-05:00"
published: "2026-08-27"
type: article
authors: ["Turgut Karaköse", "Orhun Kaptan", "Gülenay Nagihan Kılıç", "Ramazan Yirci", "Ibrahim Kocabaş"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1877606"
source_url: "https://doi.org/10.3389/feduc.2026.1877606"
evidence_context: educational
page_kind: [synthesis]
research_method: [network analysis]
methods: [network-analysis, quantitative-research]
discipline: [learning sciences]
level: [k 12]
audience: [administrators, researchers, policymakers]
foundations: [human-ai-collaboration]
technology: [generative-ai]
ethics: [global-south]
sources: ["raw/papers/karakose-network-structure-artificial-intelligence-school-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [educational-policy-ai, ethics, generative-ai, global-south, human-ai-collaboration, k-12, limitations-in-aied-research, network-analysis, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Karaköse et al. (2026) map the citation network of research on artificial intelligence in [[k-12|school]] leadership and management, a field they describe as emerging and unevenly organized. The authors assembled a corpus of 105 peer-reviewed articles through a PRISMA-guided database search, then treated each article as a node and each within-corpus citation as a directed edge. They combine [[network-analysis|network analysis]] with exponential random graph models, power-law fits, and negative binomial regression, a [[quantitative-research|quantitative]] design aimed at structural questions descriptive bibliometrics cannot answer. The observed network is sparse and centralized: citations concentrate on a few highly visible studies, few articles bridge the center and the periphery, and citation counts are heavy-tailed. Broader Google Scholar recognition is the only article characteristic consistently associated with within-corpus citation counts, and same-country ties show only a weak marginal association once degree concentration is modeled. The authors read this pattern as early thematic differentiation around themes such as [[human-ai-collaboration|human-AI collaboration]] and [[generative-ai|generative AI]] leadership, with peripheral work, much of it from the [[global-south|Global South]], weakly connected to the core.

*This page summarizes a review. It reports no new primary data: it analyzes citation ties among 105 previously published articles on AI in school leadership and management.*

## Key Findings
1. The citation network for research on AI in school leadership and management is sparse.
2. Citations concentrate around a small core of highly cited studies rather than spreading across the corpus.
3. Few studies occupy bridging positions between the center and the periphery, so structural brokerage is weak.
4. Citation counts are highly uneven and heavy-tailed, with many articles uncited and a small number heavily cited.
5. Once degree concentration is modeled, shared country, region, journal, theme, and research design show little association with citation ties.
6. Broader recognition in Google Scholar tracks within-corpus citation counts, while other article characteristics do not hold steady.
7. Thematic differentiation is emerging but has not crystallized into stable citation-based communities.

## A sparse network built around a small core
The corpus of 105 articles contains 334 directed citation links, giving the network a density of 0.031. Degree centralization is 0.322, in-degree and out-degree centralization are both 0.155, eigenvector centralization is 0.514, and betweenness centralization is 0.004, with transitivity of 0.375. The network breaks into 22 weak components, the largest holding 82 of the 105 articles, with 19 nodes isolated. A k-core decomposition identified a maximum k-core of k = 8 containing 27 articles, while 34 articles had coreness values of 0 or 1.

Incoming citations are skewed: 51 of the 105 articles had zero within-corpus indegree, the average was 3.18, and the maximum was 36. Fullan et al. (2024) led with 36 citations, ahead of Wang (2021b) with 27 and Tyson and Sauers (2021) with 26. Only 41 of the 105 articles had non-zero betweenness centrality (highest normalized value 0.0043). The authors describe core-like concentration rather than a formally tested core-periphery blockmodel.

## Homophily fades once degree concentration is modeled
Four exponential random graph specifications separate attribute similarity from structural dependency. The main substantive model has the lowest AIC at 2,216 points, though the more parsimonious structural model has the lower BIC at 2,253 compared with 2,275. With degree terms included, only same-country similarity keeps a weak marginal positive association, and the terms for same-region, same-journal, same-theme, and same-design are not statistically significant. Removing degree terms makes same-country, same-journal, and same-design positive and same-region negative, which the authors read as an artifact of ignoring degree concentration. They conclude that researchers cite broadly visible foundational works across categorical boundaries, which they treat as an absence of detected homophily in a bounded network. Country and region still matter for [[educational-policy-ai|AI policy]] because they mark different publication and governance contexts.

## Heavy tails, review studies, and broader recognition
Power-law fits place the threshold at 11 citations with 13 articles in the upper tail and an exponent of 3.441. Likelihood-ratio comparisons against lognormal, exponential, and stretched-exponential distributions do not favor the power law, so the paper supports citation inequality and visibility-linked concentration without confirming preferential attachment. The corpus includes 26 literature reviews and 19 systematic literature reviews, or 42.9% of included studies. In the negative binomial model, a logarithmic Google Scholar citation count is the strongest predictor, with an incidence rate ratio of 2.19 (95% CI [1.75, 2.75]). Dropping that variable changes the direction or significance of publication year, indexation, and review design.

The authors frame the field as centralized while its themes diversify, and they treat the periphery as a problem of epistemic access rather than visibility alone. Peripheral studies that neither receive nor send citations to the core remain outside the exchange; the authors connect this to underrepresentation of non-Western contexts and to the [[limitations-in-aied-research|methodological limits]] of a static, small corpus. They also note conceptual bridges around [[ethics|ethics]] that do not yet appear as citation brokerage.

## What this means for practice
- **Administrators.** Treat the central reviews as entry points, not the full evidence base, and seek studies from comparable national contexts before adopting a policy.
- **Policymakers.** Fund work that connects peripheral and central research, especially in under-represented systems, and track how funded studies reach low-citation parts of the field.
- **Researchers.** Cite low-visibility studies deliberately, choose problems that bridge fragmented themes, and avoid reading citation density as a proxy for quality.
- **Librarians.** Build collections that include country-specific school leadership studies, which surface least often through citation-driven discovery.

## Limitations
- The design is a static citation network, so temporal processes such as preferential attachment are not tested.
- The corpus of 105 articles is small, and the upper-tail power-law fit rests on 13 observations.
- Title-based searches may miss work that names machine learning or generative AI without the queried terms.
- Self-citation ties were not removed, and the review-heavy corpus may inflate concentration around organizing references.
- Google Scholar counts cover a wider literature and were not measured earlier, so the association is cross-sectional.

## Citation

Karaköse, T., Kaptan, O., Kılıç, G. N., Yirci, R., & Kocabaş, I. (2026). [The network structure of research on artificial intelligence in school leadership and management: insights from a multi-method approach](https://doi.org/10.3389/feduc.2026.1877606). Frontiers in Education, 11, 1877606.
