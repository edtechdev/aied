---
title: "Exploring the role of agentic AI in fostering self-efficacy, autonomy support, and self-learning motivation in higher education"
created: "2026-12-21T19:20:22-05:00"
updated: "2026-12-21T19:20:22-05:00"
published: "2026-01-22"
type: article
authors: ["Jehad Alqurni"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1738774"
source_url: "https://doi.org/10.3389/frai.2026.1738774"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, researchers, educational technology developers]
foundations: [agency, agentic-ai]
pedagogy: [self-efficacy, self-directed-learning, self-determination-theory, motivation]
technology: [technology-acceptance-model]
assessment: [self-report-measures]
ethics: [trust]
sources: ["raw/papers/alqurni-exploring-role-agentic-fostering-self-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [agency, agentic-ai, expectancy-value-theory, human-ai-collaboration, motivation, personalized-learning, quantitative-research, scaffolding, self-determination-theory, self-directed-learning, self-efficacy, self-regulated-learning, self-report-measures, technology-acceptance-model, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Alqurni (2026) tests an integrated model of how students' [[agency|perceived agency]] of [[agentic-ai|agentic AI]] shapes [[self-efficacy|AI-supported self-efficacy]], autonomy support, [[motivation|self-learning motivation]], and [[self-directed-learning|self-directed learning]] behavior in [[higher-ed|higher education]]. Drawing on the [[technology-acceptance-model|Technology Acceptance Model]], Social Cognitive Theory, and [[self-determination-theory|Self-Determination Theory]], the study uses a [[quantitative-research|quantitative]] survey of 280 higher education students in Saudi Arabia and analyzes the data with partial least squares structural equation modeling. Perceived agency of AI strongly predicts perceived usefulness, ease of use, and autonomy support; ease of use is the dominant predictor of AI-supported self-efficacy; and self-efficacy and autonomy support feed self-learning motivation, which in turn predicts self-learning behavior. Usefulness and [[trust|trust in AI]] do not directly predict self-efficacy, a null result the author attributes to cultural and contextual factors. Because the findings come from a single-nation, cross-sectional [[self-report-measures|self-report]] design at one point in time, causal claims and generalization beyond the Saudi context remain qualified.

## Key Findings

1. Students who see AI as more agentic also rate it as more useful, easier to use, and more supportive of their autonomy.
2. Perceived ease of use is a stronger predictor of AI-supported self-efficacy than perceived usefulness.
3. Perceived usefulness does not by itself build confidence in using AI for learning.
4. Trust in AI does not directly raise AI-supported self-efficacy.
5. Trust in AI still lifts self-learning motivation, pointing to an affective rather than cognitive route.
6. Autonomy support and AI-supported self-efficacy each increase self-learning motivation, which predicts self-learning behavior.

## Agency as the upstream lever

The model places perceived agency at the start of the chain rather than treating it as a byproduct of acceptance. Students who regard an AI system as adaptive, proactive, and capable of independent action rate it as more useful (β = 0.689, p < 0.001), easier to use (β = 0.604, p < 0.001), and more autonomy supportive (β = 0.579, p < 0.001). An agentic system that anticipates needs and hides interface complexity lowers effort and raises expected value, while a system that adapts to learner choices satisfies the need for autonomy. This reframes TAM: usefulness and ease of use are beliefs learners construct from how independent the system appears, not fixed attitudes toward a passive platform. Explained variance is substantial: perceived usefulness reaches R2 = 0.475, perceived ease of use 0.364, and autonomy support 0.336. Perceived intelligence is the common cause that makes a tool feel both valuable and easy, so design choices about adaptivity carry motivational weight.

## Ease of use and the efficacy bottleneck

The sharpest split is between the two classic acceptance beliefs. Perceived ease of use strongly predicts AI-supported self-efficacy (β = 0.570, p < 0.001), yet perceived usefulness does not (β = 0.137, p = 0.093). The author reads the null as evidence that believing AI is valuable is not enough to make a learner feel competent with it; confidence requires firsthand experience of operating the system. Trust in AI shows the same pattern: its path to self-efficacy is negligible and slightly negative (β = −0.053, p = 0.378). Trust predicts self-learning motivation (β = 0.181, p = 0.014), which suggests it works emotionally rather than as a direct source of confidence. This asymmetry challenges TAM-based accounts that treat trust as a uniform antecedent of efficacy. Measurement quality was strong: loadings ranged from 0.755 to 0.885, average variance extracted from 0.643 to 0.719, and HTMT values stayed below 0.85.

## From motivation to self-learning behavior

Paths out of motivation behave as expected. Autonomy support (β = 0.192, p = 0.007) and AI-supported self-efficacy (β = 0.356, p < 0.001) both predict self-learning motivation, and self-learning motivation is the strongest predictor of self-learning behavior (β = 0.504, p < 0.001). Explanatory power for self-learning behavior is 0.254, moderate for a one-wave survey. The mediating logic is the study's main contribution: agentic properties act on behavior indirectly, traveling through usability, confidence, and autonomy into motivation and then into observable [[self-regulated-learning|self-regulated learning]] actions. The paper links this sequence to [[expectancy-value-theory|expectancy-value theory]] and to [[scaffolding]] research on adaptive feedback. It also frames agentic systems as companions that offer [[personalized-learning|personalized]] guidance and support self-monitoring, echoing [[human-ai-collaboration|human-AI collaboration]] work on co-agency. The evidence is correlational and self-reported, so the ordering of constructs is theoretically motivated rather than demonstrated.

## What this means for practice

- **Educational technology developers.** Invest first in usability and visible adaptivity, since ease of use and perceived agency drive confidence more than perceived usefulness does, so [[educational-technology-developers|teams building educational tools]] should prioritize both.
- **Instructors.** Give students hands-on time with AI tools, and frame the tool as a companion that responds to their choices.
- **Instructional designers.** Design activities that preserve learner choice over what, when, and how to learn, because autonomy support is a direct antecedent of motivation.
- **Institutions.** Pair tool adoption with AI literacy and ethical training, and evaluate whether tools change self-directed study habits.
- **Researchers.** Test the model longitudinally and across cultures, and add AI literacy, ethics, and contextual variables the survey did not measure.

## Limitations

- The design is a single cross-sectional survey in one country, so causal ordering and transfer to other cultural settings are untested.
- All constructs are self-reported, leaving common method bias and inflated associations possible despite Harman's test and collinearity checks.
- Sample reporting is inconsistent: the text cites 280 valid responses, the demographic table reports N = 256, and the conclusion cites 260 participants.
- The study does not identify a specific AI tool or platform, so respondents may have imagined different systems when answering.
- AI literacy, ethical concerns, and cultural views of autonomy were not measured, and PLS-SEM may miss nonlinear or interaction effects.

## Citation

Alqurni, J. (2026). [Exploring the role of agentic AI in fostering self-efficacy, autonomy support, and self-learning motivation in higher education](https://doi.org/10.3389/frai.2026.1738774). Frontiers in Artificial Intelligence, 9, 1738774.
