---
title: "How generative artificial intelligence affects college students' learning satisfaction: an analysis based on the chain mediation model"
created: "2026-12-02T12:30:00-05:00"
updated: "2026-12-02T12:30:00-05:00"
type: article
published: "2026-11-26"
authors: ["Ruidi Liu", "Yongqing Liu", "Yong Niu"]
venue: "Frontiers in Psychology, 17"
doi: "10.3389/fpsyg.2026.1985583"
pedagogy: [self-regulated-learning, motivation, student-ai-interaction]
technology: [generative-ai, technology-acceptance-model, llm]
assessment: [self-report-measures]
methods: [quantitative-research]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, researchers]
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
sources: ["raw/papers/liu-genai-learning-satisfaction-chain-mediation-2026.md"]
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Liu, Liu and Niu surveyed 1,828 students at nine provincial undergraduate universities in Northeast China to test whether the link between GenAI adoption orientation and learning satisfaction runs through AI risk avoidance and self-regulated learning ability. The direct path was null, an estimate of 0.039, against a total effect of 0.834 carried entirely by three indirect paths: risk avoidance at 51.19% of the indirect effect, [[self-regulated-learning|self-regulated learning ability]] at 29.43%, and a serial chain through both at 19.50%. Because every construct was self-reported in a single cross-section, the ordering is theorized rather than observed: the data cannot show that adopting GenAI raises risk awareness, nor that risk awareness raises satisfaction.

## Key Findings

1. **GenAI adoption had no direct association with satisfaction.** The direct path was 0.039 against a total effect of 0.834, with 0.795 running through the mediators, so the direct-link hypothesis failed.
2. **Risk avoidance carried the largest share of the transmission.** The route from adoption through AI risk avoidance to satisfaction ran at 0.407, 51.19% of the indirect effect: most of what adoption did to satisfaction ran through students' awareness of privacy, integrity and dependence hazards; the authors read that as "not a negative burden, but rather a positive cognitive resource."
3. **Self-regulation was a smaller but separate channel.** The route through self-regulated learning ability ran at 0.234, 29.43% of the indirect effect, which the authors call "the core bridge" from technology use to a judgment about learning.
4. **The serial chain was the weakest of the three.** Risk avoidance feeding self-regulation and then satisfaction carried 0.155, or 19.50% of the indirect effect — smaller than the risk-avoidance-only route and indistinguishable from self-regulation alone.
5. **Every structural path was significant except the direct one.** Adoption predicted risk avoidance and self-regulation, risk avoidance predicted self-regulation and satisfaction, and self-regulation predicted satisfaction, each link several times its standard error.
6. **The sample was heavy, habitual users.** Of 1,893 questionnaires, 1,828 were valid (96.6%); 27.6% used GenAI "every day" and 61.1% "frequently," 88.7% combined, against 9.9% "rarely" and 1.4% "almost never," with Doubao, DeepSeek and [[generative-ai|ChatGPT]] the top tools.
7. **Measurement quality was adequate, not exceptional.** Reliability ran from 0.873 to 0.894 and average variance extracted from 0.537 to 0.613. Fit was acceptable: a chi-square of 395.909 on 113 degrees of freedom, a relative chi-square of 3.50, a root-mean-square error of approximation of 0.071, a comparative fit index of 0.973 and a Tucker-Lewis index of 0.967.
8. **Common-method variance was checked with a weak instrument.** Harman's test extracted seven factors with eigenvalues greater than 1, and the first unrotated factor accounted for 16.45% of the variance — below the half-variance line the authors treat as ruling out severe common-method bias, though it is blunt.

## Three theories stacked into one chain

The model assembles three literatures that usually run separately. The Unified Theory of Acceptance and Use of Technology (UTAUT) supplies the entry point, framing [[technology-acceptance-model|technology adoption]] as performance expectancy, effort expectancy, social influence and facilitating conditions; the 15-item scale adds a fifth dimension, trust, adapting Raffaghelli's application to [[higher-ed|higher education]]. Protection motivation theory supplies the first link: students appraise GenAI's threats — privacy breach, academic misconduct, [[cognitive-offloading|cognitive dependence]] — and respond with protective coping, operationalized as AI risk avoidance (11 items across feedback ethical risk, privacy risk avoidance and communication risk avoidance). Self-regulated [[learning-theories|learning theory]] supplies the second: risk appraisal prompts goal setting, progress monitoring and strategy adjustment, so [[self-regulated-learning|self-regulation]] becomes the behavior through which caution becomes a better learning experience.

The gap the authors claim is specific: in prior work risk appears as an appraisal, a buffer or a barrier to adoption, never as something adoption activates and that then feeds self-regulation and satisfaction. That reframing is the paper's real contribution: risk avoidance as "a reflective alertness" that coexists with use rather than inhibiting it. Four hypotheses follow, three of them indirect: a positive direct association (H1), mediation through risk avoidance (H2), mediation through self-regulation (H3), serial mediation through both (H4).

## What the path model found

The decomposition is clean. A total effect of 0.834 splits into a direct 0.039 and an indirect 0.795. Because the direct path is indistinguishable from zero, the authors call the mediation "full": technology adoption alone "may not guarantee positive learning experiences," and GenAI's value "does not stem from the attitude of acceptance itself, but depends on how users incorporate it into specific learning practices." The comparison tests sharpen it: risk avoidance alone outperforms the chain, and the chain and self-regulation alone are interchangeable in size.

The five estimates: adoption to risk avoidance 0.831, to self-regulation 0.495, risk avoidance to self-regulation 0.448, to satisfaction 0.542, self-regulation to satisfaction 0.431, with critical ratios of 25.18, 9.167, 13.18, 15.486 and 4.634 and every probability below 0.001. The direct path alone fails: standard error 0.063, critical ratio 0.619, probability 0.536.

Two features of the reporting matter. The confidence interval around the null direct effect, [–0.151, 0.234], is wide enough to contain modest positive associations, so the null result reads better as "no effect large enough to detect at this precision" than as proof of none; the intervals on the paths that do clear zero are nearly as loose — 0.740 to 0.893 total, 0.603 to 0.992 indirect, 0.231 to 0.605 for risk avoidance alone. And no R², effect size or explained-variance figure is reported for satisfaction anywhere, so the magnitude of a 0.834 total effect on a five-point scale is hard to translate. The fit indices (CFI 0.973, RMSEA 0.071) describe how well the specified structure reproduces the covariance matrix, not how strongly GenAI shapes anyone's experience.

## The practical read the authors draw

The recommendations follow the coefficients, not the hype. Because adoption alone was unassociated with satisfaction, universities are urged to go past "simple tool provision" and build a digital literacy system that embeds GenAI in scenario-based modules for writing, data processing and retrieval, so usefulness is demonstrated rather than asserted. Ethical risk education is folded into the same training, on the argument that naming privacy, integrity and dependence risks converts "vague [[anxiety-and-stress|anxiety]] toward risk" into "rational judgment"; in [[writing-education|academic writing]], vigilance about misconduct is said to push students to verify and integrate output rather than misappropriate it.

The [[teacher-role|teacher]] recommendation is tied most directly to the second mediator. Teachers should move "from technical observers to active guides," embedding [[scaffolding|scaffolds]] for goal setting, task decomposition, progress monitoring and critical reflection on generated content, and treating non-interference as a failure mode: self-direction "is not about placing students completely in a non-interference state." Finally, they propose a satisfaction-monitoring loop — surveys, interviews or behavioral data — with explicit attention to a group they name as "high AI risk avoidance but low satisfaction," plus peer support for students who find the tools confusing to use.

## What a self-report cross-section can and cannot say

All four constructs were measured with adapted Likert [[self-report-measures|self-report]] scales in a single administration, described as stratified cluster sampling with online and offline collection and exclusions for answers under 60 seconds. Nothing establishes temporal order between adoption, risk awareness, self-regulation and satisfaction, so the chain is a theoretical sequence imposed on a covariance matrix. The reverse reading fits the same numbers at least as well: satisfied, well-regulated students may be the ones who notice risk, or a third factor such as [[learning-gains|prior achievement]] may drive all four.

Harman's test does not repair this. A first factor at 16.45% addresses whether one factor dominates the covariance, not whether a common method inflates every correlation, and the construct correlations — 0.675 between self-regulation and satisfaction, 0.642 between adoption and risk avoidance — are high enough that the constructs shade into one another. Usage is self-reported frequency, not logged behavior. The paper nowhere uses the words "cross-sectional," "causal" or "limitation," and its verbs alternate between "associated" in the tables and "impact" and "affects" in the prose. The hedged sentences are the defensible ones.

## What this means for practice

- **Instructors.** Teach risk awareness as a study skill, not a warning: the strongest path runs through students noticing privacy, integrity and dependence hazards and adjusting what they do with the output.
- **Curriculum designers.** Pair every GenAI task with an explicit self-regulation scaffold — a goal, a checkpoint, a reflection prompt — since adoption without one was associated with nothing here.
- **Academic integrity officers.** Reframe honor-code messaging around verification and integration rather than avoidance, the pattern the authors link to higher satisfaction.
- **Administrators.** Monitor satisfaction on a rolling basis and watch the group the authors single out, high risk avoidance with low satisfaction, as a signal that guidance has become anxiety.
- **Researchers.** Treat the chain's ordering as a hypothesis for [[longitudinal-research|longitudinal]] or experimental test; a cross-lagged or diary design would settle whether risk awareness precedes self-regulation or follows it.

## Limitations

- **One cross-section, one instrument.** All four constructs were self-reported at a single time point, so no path can be distinguished from reverse causation or a shared third cause.
- **The chain's order is assumed, not tested.** The authors compare the three indirect paths' sizes but never the fitted sequence against an alternative ordering the data could equally support.
- **Common-method bias is addressed only weakly.** Harman's test at 16.45% is a low-power check, and correlations as high as 0.675 leave substantial shared variance unaccounted for.
- **Regional, non-random, broader than its title.** Nine provincial universities in Northeast China, excluding top-tier and vocational institutions, with graduate students at every year of study (8.2%, 21.7%, 13.0%) despite the "college students" framing.
- **No effect size or explained variance.** Path estimates and fit indices are reported, but no R² for satisfaction, so readers cannot judge how much of the outcome the model accounts for.
- **No limitations section.** The article never discusses design constraints or names its design as cross-sectional, leaving the inferential caveats to the reader.

## Citation

Liu, R., Liu, Y., & Niu, Y. (2026). [*How generative artificial intelligence affects college students' learning satisfaction: an analysis based on the chain mediation model*](https://doi.org/10.3389/fpsyg.2026.1985583). Frontiers in Psychology, 17. https://doi.org/10.3389/fpsyg.2026.1985583
