---
title: "A cognitive resource trade-off model of AI-assisted language learning in Chinese undergraduates"
created: "2026-12-20T17:23:34-05:00"
updated: "2026-12-20T17:23:34-05:00"
published: "2026-07-30"
type: article
authors: ["Shengxuan Li", "Yanli Hua", "Yihuan Yuan", "Dongming Li"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1872681"
source_url: "https://doi.org/10.3389/feduc.2026.1872681"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, educational technology developers, researchers]
foundations: [learner-identity]
pedagogy: [self-regulated-learning, cognitive-load-theory, metacognition]
technology: [generative-ai]
assessment: [feedback]
sources: ["raw/papers/li-cognitive-resource-trade-off-assisted-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [cognitive-load-theory, cognitive-offloading, feedback, generative-ai, language-learning, learner-identity, metacognition, quantitative-research, scaffolding, self-regulated-learning, self-report-measures, student-engagement, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Li et al. (2026) test whether [[generative-ai|generative AI]] use in English learning supports or burdens Chinese [[undergraduate-education|undergraduates]], and they report that it does both at once. In a [[quantitative-research|quantitative]] cross-sectional survey of 4,010 students, analyzed with confirmatory factor analysis and structural equation modeling, engagement with AI tools was positively associated with [[metacognition|metacognitive monitoring]] and also with [[cognitive-load-theory|cognitive load]]. Monitoring was positively associated with [[learner-identity|learner identity]], whereas load was negatively associated with both monitoring and identity, so engagement reached identity through one positive and two negative indirect routes. The authors read the pattern as a resource trade-off: [[self-regulated-learning|self-regulated learning]] gains depend on whether AI [[feedback]] stays interpretable enough to evaluate without exhausting working memory. Reinforcement experience, and the identity it strengthens, also predicted sustained usage and investment intention. The contribution is a unified model of cognitive, motivational, and identity mechanisms tested at scale. The design is cross-sectional and self-reported, so the paths are associations.

## Key Findings
1. More engagement with AI tools was associated with more frequent checking of errors, comparison of suggestions with students' own judgments, and adjustment of strategies.
2. The same engagement was also associated with higher cognitive load, because learners had to judge, select, and integrate AI-generated suggestions.
3. Cognitive load was negatively associated with metacognitive monitoring and with learner identity.
4. Metacognitive monitoring was positively associated with learner identity, and reinforcement experience showed the strongest positive association with identity.
5. Engagement was indirectly associated with learner identity through a positive monitoring route and two negative cognitive-load routes, leaving a net positive indirect association.
6. Reinforcement experience and learner identity were positively associated with sustained usage and investment intention.
7. Adding a direct path from engagement to learner identity did not improve model fit, supporting the more parsimonious model.

## A dual pathway of support and cost

The six-factor measurement model fit the data well (CFI = 0.999, RMSEA = 0.004, SRMR = 0.012), and the structural model fit comparably (χ² = 811.115, df = 620, CFI = 0.995, RMSEA = 0.009). In that model, [[student-engagement|engagement]] was positively associated with cognitive load (β = 0.226, p < 0.001) and more strongly with metacognitive monitoring (β = 0.514, p < 0.001). Cognitive load was negatively associated with monitoring (β = −0.283, p < 0.001) and with learner identity (β = −0.092, p < 0.001), while monitoring was positively associated with identity (β = 0.380, p < 0.001). AI can serve as an external [[scaffolding|scaffold]] that makes discrepancies visible and prompts learners to revise their output, while the same interaction burdens the working memory those checks require. Neither [[cognitive-offloading|offloading]] nor pure support describes the process on its own.

## Competing indirect paths and a dropped direct route

Bootstrapped decomposition with 5,000 resamples showed how those paths combine. The indirect association through monitoring was positive (estimate = 0.2774, 95% CI [0.2440, 0.3124]). The path through cognitive load was negative (estimate = −0.0297, 95% CI [−0.0413, −0.0193]), and the serial path through load and then monitoring was negative as well (estimate = −0.0346, 95% CI [−0.0441, −0.0264]). The total indirect association stayed positive (estimate = 0.2132, 95% CI [0.1786, 0.2482]). A model adding a direct engagement-to-identity path fit no better (Δχ² = 0.093, Δdf = 1, p = 0.760; β = −0.007). The modification index for the omitted path was small (MI = 0.099), so the authors retained the model routing identity through proximal regulation.

## Reinforcement, identity, and disciplinary context

Reinforcement experience was positively associated with identity (β = 0.521, p < 0.001), more strongly than monitoring was, and it also predicted sustained usage and investment intention (β = 0.369, p < 0.001). Identity added a further positive path to the same outcome (β = 0.211, p < 0.001). Sociodemographic variables explained little. Only overall English-learning expenditure predicted AI-use history, and only residence type predicted AI-use frequency, while academic discipline was the one background variable that predicted all six constructs. Across nine discipline categories, one-way comparisons produced small effect sizes (η² between 0.005 and 0.013), yet medical students reported the highest engagement, load, and reinforcement experience, engineering students the highest monitoring, and education students the highest identity. Disciplinary task demands, the authors suggest, shape how AI is experienced in [[language-learning|English learning]].

## What this means for practice

- **Instructors.** Teach students to treat AI suggestions as claims to check through short compare-then-revise routines, because the positive path to identity ran through monitoring rather than volume of use.
- **Instructional designers.** Limit how many competing suggestions a task exposes at once, since the same interaction that raised engagement also raised load and lowered monitoring and identity.
- **Educational technology developers.** Explain why a suggestion was produced and offer alternatives instead of a single confident output, so that evaluation stays feasible for learners without specialist linguistic knowledge.
- **Researchers.** Test the ordering of these paths with longitudinal or experimental designs, distinguish writing feedback, translation, and speaking tools, and pair self-report scales with behavioral logs; these competing routes come from cross-sectional data.

## Limitations

- The design is cross-sectional, so the direction of every path, including the indirect ones, rests on theory rather than on observed time order.
- All six constructs came from one [[self-report-measures|self-report]] questionnaire of 37 items on a five-point scale, with no behavioral logs, performance measures, or classroom observation.
- Recruitment used voluntary non-probability sampling through online and institutional channels, so students with stronger interest in AI may be overrepresented and the 4,010 respondents are not a probability sample of Chinese undergraduates.
- AI use was measured at a general level rather than by tool type, and sustained usage and investment intention rested on two items with narrower construct coverage.
- Some average variance extracted values fell slightly below the conventional 0.50 threshold, although factor loadings and composite reliability were acceptable.

## Citation

Li, S., Hua, Y., Yuan, Y., & Li, D. (2026). [A cognitive resource trade-off model of AI-assisted language learning in Chinese undergraduates](https://doi.org/10.3389/feduc.2026.1872681). Frontiers in Education, 11, 1872681.
