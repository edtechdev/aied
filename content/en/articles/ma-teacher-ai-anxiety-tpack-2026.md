---
title: "Teachers’ AI teaching anxiety and innovative teaching behavior: an indirect association through TPACK self-efficacy"
created: "2026-12-16T11:55:00-05:00"
updated: "2026-12-16T11:55:00-05:00"
type: article
authors: ["Ma, M."]
published: "2026-12-11"
venue: "Frontiers in Psychology, 17, Article 1979893"
source_url: "https://doi.org/10.3389/fpsyg.2026.1979893"
doi: "10.3389/fpsyg.2026.1979893"
foundations: [teacher-ai-competency]
pedagogy: [anxiety-and-stress, tpack, self-efficacy]
technology: [generative-ai]
methods: [longitudinal-research, quantitative-research]
assessment: [self-report-measures]
research_method: [survey, longitudinal study]
discipline: []
level: [k 12]
audience: [instructors, administrators, researchers]
page_kind: [evaluation]
sources: ['raw/papers/ma-teacher-ai-anxiety-tpack-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ma (2026) asked whether [[anxiety-and-stress|AI teaching anxiety]] is associated with lower innovative teaching behavior among primary and secondary school teachers, and whether [[tpack|TPACK]] [[self-efficacy|self-efficacy]] and school digital culture explain or condition that link. In a two-wave survey of 538 teachers in three Zhengzhou schools, anxiety was negatively associated with efficacy, efficacy was positively associated with innovative teaching behavior, and the indirect association was significant while the direct association was not. The primary test is a cross-sectional mediation model; two-wave autoregressive models examine whether that pattern holds over time. School digital culture was associated with stronger efficacy but did not moderate the anxiety-efficacy link. Innovative teaching behavior was highly stable about three months later, and no Time 1 predictor added to the follow-up once prior behavior was controlled. Ma reads the cross-sectional pattern through conservation of resources theory, in which anxiety depletes a personal resource that sustains experimentation, and treats the two-wave data as evidence about stability rather than temporal precedence.

## Key Findings

1. **Anxiety was linked to lower innovation through efficacy.** AI teaching anxiety predicted weaker TPACK self-efficacy, efficacy predicted more innovative teaching behavior, and the indirect association was significant while the direct association was not.
2. **The outcome was behavior, not an attitude.** The measure covered generating, promoting, and realizing new instructional ideas, and anxiety's association ran through confidence rather than directly to practice.
3. **School digital culture did not buffer the anxiety-efficacy link.** The interaction was non-significant in both waves, and simple slopes were similar at low and high culture.
4. **Supportive culture was associated with stronger efficacy directly.** Digital culture correlated positively with TPACK self-efficacy and predicted it in both models, which fits resource addition rather than protection.
5. **Innovative teaching behavior was highly stable over three months.** The test-retest correlation was 0.562, mean change was negligible, and no baseline predictor improved the follow-up after prior behavior was controlled.
6. **The longitudinal indirect effect was not significant.** Across the matched sample, the mediated path from baseline anxiety through efficacy to follow-up behavior did not hold, tempering the cross-sectional reading.
7. **Short forms limited what the follow-up could detect.** Time 2 anxiety and efficacy measures had modest reliability, so the null cross-wave result should not be read as evidence that no relationship exists.

## A resource account of AI teaching anxiety

Ma builds the model on conservation of resources theory. [[generative-ai|Generative AI]] tools reached Chinese schools quickly after late 2022, and teachers must understand both what the tools can do and where they fail. AI teaching anxiety is defined as situation-specific apprehension when teachers anticipate being replaced, use AI tools in instruction, or feel uncertain about outcomes, so the construct spans replacement threat, use-related strain, and outcome uncertainty. In conservation of resources terms, anxiety is a demand that depletes the personal resources available for effortful work. The resource at the center of the model is TPACK self-efficacy, measured as confidence in choosing, using, and designing with AI tools. The outcome is innovative teaching behavior, decomposed into generating, promoting, and realizing new instructional ideas. The surrounding [[teacher-ai-competency|teacher AI competency]] literature supplies the wider context. The model expects anxiety to erode efficacy, efficacy to support innovation, an indirect path between them, and school digital culture to buffer the first link.

## What the cross-sectional model showed

At Time 1, 538 teachers from one primary school and two junior secondary schools in Zhengzhou completed the [[self-report-measures|self-report]] battery: a nine-item AI teaching anxiety scale adapted from Wang and Wang, a nine-item TPACK self-efficacy scale adapted from Schmidt et al., a seven-item school digital culture scale written for this study, and a nine-item innovative teaching behavior scale adapted from Janssen. Confirmatory factor analysis supported the four-factor measurement model, which fit better than a single-factor alternative. In the cross-sectional model, anxiety negatively predicted efficacy (a = −0.322), efficacy positively predicted innovative teaching behavior (b = 0.517), and the bias-corrected bootstrap indirect effect was ab = −0.166, 95% CI [−0.222, −0.116]. The direct effect of anxiety on behavior was not significant (c' = 0.021, p = 0.601), and the model explained 27.3% of the variance in the outcome. The school digital culture interaction was not significant (b = −0.023, p = 0.692).

## What the two-wave data added

A second wave, about three months later, retained 441 of the 538 teachers (82.0%). Innovative teaching behavior barely moved: the paired mean difference was negligible and the test-retest correlation was r = 0.562. Anxiety measured with the four-item short form did not change, while the efficacy short form rose slightly. In the autoregressive path model, prior innovative teaching behavior strongly predicted the follow-up (b = 0.366), and neither prior efficacy (b = 0.042) nor prior anxiety (b = −0.030) added incremental prediction. The [[longitudinal-research|longitudinal]] indirect effect was not significant (ab = −0.013, 95% CI [−0.035, 0.007]), and partial correlations between Time 1 predictors and Time 2 behavior fell near zero once Time 1 behavior was partialled out. Ma treats these results as stability evidence rather than a failed replication. The Time 2 short forms had modest reliability, which caps detectable cross-wave association and limits what the [[quantitative-research|quantitative]] design can say about change.

## Why school digital culture did not buffer

School digital culture was expected to weaken the anxiety-efficacy link, and it did not. The interaction was non-significant in the cross-sectional model (b = −0.023) and in the longitudinal model (b = −0.051), and the simple slopes of anxiety on efficacy were nearly identical at low and high culture (−0.248 and −0.279 cross-sectionally). Culture did carry a positive main effect on efficacy (b = 0.421), consistent with its bivariate correlation of 0.42. Ma offers two explanations. The three schools were all in one municipal administration and all active in digital teaching initiatives, so the sample may have compressed the gradient on which buffering depends. The seven-item scale was also new, with uneven coverage of its four intended facets and a single collaborative-climate item. The result fits a reading in which supportive culture adds resources to the pool directly rather than shielding efficacy from anxiety.

## What this means for practice

- **Instructors.** Build efficacy through hands-on AI training, mastery experiences with the tools, and peer modeling before asking teachers to redesign instruction. Target the specific anxiety facet: role-clarity messages for replacement worries, guided practice for use-related nervousness, and classroom evidence for uncertainty about outcomes.
- **Administrators.** Do not rely on a supportive digital culture to protect anxious teachers by itself; the study found no buffering interaction. Pair supportive structures with direct confidence-building measures, and treat innovative teaching behavior as a slow-moving routine that needs sustained support rather than one-off training.
- **Teacher educators.** Integrate AI literacy and ethical integration into TPACK-based preparation, and give teachers repeated practice choosing, using, and designing with AI tools so that confidence has a chance to form.
- **Researchers.** Administer full-length anxiety and efficacy scales at every wave, use longer intervals or more than two waves, and sample schools that differ in digital readiness to test buffering and temporal ordering.

## Limitations

- The core mediation is cross-sectional, so the temporal ordering of anxiety, efficacy, and innovative teaching behavior is not established; the two-wave data support stability and residual change only, not within-person dynamics.
- The Time 2 short forms for anxiety and efficacy had modest reliability (alpha = 0.628 and 0.653), which caps detectable cross-wave prediction; future waves should use the full scales.
- The school digital culture scale was developed for this study, with uneven coverage across its four intended facets and a single collaborative-climate item, and it needs validation in independent samples.
- The three schools came from one metropolitan area and were all active in digital teaching, which likely restricted variance in digital culture and limits generalization to urban primary and secondary teachers in China.
- All variables were self-reported; common method bias cannot be fully ruled out even though Harman's test and the confirmatory factor analysis were acceptable.
- Longitudinal models used the 441 complete matched cases with listwise deletion; attrition analyses supported missing-at-random assumptions, but full information maximum likelihood was not applied.

## Citation

Ma, M. (2026). [*Teachers’ AI teaching anxiety and innovative teaching behavior: an indirect association through TPACK self-efficacy*](https://doi.org/10.3389/fpsyg.2026.1979893). *Frontiers in Psychology, 17*, Article 1979893.
