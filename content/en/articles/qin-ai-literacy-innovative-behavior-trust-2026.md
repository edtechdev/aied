---
title: "AI Literacy and Innovative Behavior in AI-Assisted Learning: Cognitive and Affective Trust in AI and Creative Self-Efficacy as Sequential Pathways"
created: "2026-11-27T13:13:50-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-11-03"
doi: "10.3390/bs16112083"
sources: ['raw/papers/qin-ai-literacy-innovative-behavior-trust-2026.md']
confidence: low
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: []
level: [higher ed, undergraduate]
audience: [instructors, researchers]
pedagogy: []
technology: []
assessment: []
methods: []
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: tencent/hy4-flash:free
    role: drafting
    date: "2026-11-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Qin and colleagues surveyed 1173 Chinese [[higher-ed|college students]] to ask how [[ai-literacy]] relates to innovative behavior in AI-assisted learning. Students who reported stronger AI literacy also reported more innovative learning behavior, but the direct association was no longer significant once [[trust|trust in AI]] and creative [[self-efficacy]] were included. The indirect routes through trust, creative confidence, and the two in sequence accounted for most of the total association. When cognitive and affective trust were entered together, both carried the association forward, yet cognitive trust was the more readily mobilized gateway from literacy, while the two dimensions were similar in their downstream links to creative self-efficacy and innovative behavior. The authors interpret cognitive trust as an appraisal of reliability and affective trust as a product of supportive interaction. Because all data came from one cross-sectional survey, the proposed sequence is a hypothesis about order, not observed development.

## Key Findings
1. **AI literacy was linked to innovative learning behavior.** The overall association was positive before mediators were added.
2. **The direct link weakened with mediators present.** Once trust and creative self-efficacy were included, the remaining direct association was not significant.
3. **Indirect routes carried most of the association.** The combined indirect effects accounted for roughly three quarters of the total association.
4. **Trust and creative confidence each mattered.** Both single-mediator paths and the sequential chain through trust and then self-efficacy were significant.
5. **Both kinds of trust contributed.** Cognitive and affective trust each showed significant, non-redundant indirect paths when modeled together.
6. **The trust asymmetry was modest.** Cognitive trust was more strongly linked to literacy at the starting point, but the two trust types did not differ reliably downstream.
7. **[[self-report-measures|Self-reported]] competence is not demonstrated ability.** The authors repeatedly qualify AI literacy as a competence belief rather than an objective skill measure.

## What the study measured

Participants were [[undergraduate-education|undergraduates]] recruited from five Chinese universities through campus networks and a large-enrollment general course. The initial sample yielded 1173 valid cases after attention checks. Most participants used [[generative-ai|generative AI]] for learning: 88.0% reported weekly use and 66.0% reported using it three or more times per week. Institutional and class identifiers were not recorded, so clustering was not modeled.

AI literacy was measured with a 21-item adaptation of a ChatGPT literacy scale covering technical proficiency, [[critical-thinking|critical evaluation]], communication proficiency, and ethical competence; four creative-application items were removed to avoid overlap with the outcomes. Internal consistency was high across scales: innovative behavior and creative self-efficacy used adapted short self-report scales, and trust in AI used a 27-item semantic differential scale covering cognitive and affective dimensions. Scales were translated and back-translated, and confirmatory factor analysis supported an eight-factor measurement model with acceptable fit. A common-method check found that the first unrotated factor accounted for about a third of the variance.

## What the pathway analysis showed

Analyses used PROCESS Model 6 with 5000 bootstrap resamples and controlled for gender, age, and generative-AI use frequency. The total association between AI literacy and innovative behavior was positive (β = 0.211). With mediators included, the direct association was no longer significant. The total indirect effect was positive and accounted for roughly three quarters of the total association. The trust-only path contributed the largest share of the relative mediation effect, the creative self-efficacy path a smaller one, and the sequential trust-to-self-efficacy path between them.

In the model that entered cognitive and affective trust simultaneously, all seven specific indirect pathways were significant. The largest single path ran through cognitive trust alone, followed by the path through creative self-efficacy and affective trust alone. Aggregated across routes, cognitive trust carried a larger indirect effect than affective trust, and the contrast was significant.

The authors then checked whether this asymmetry was an artifact of unequal adjustment sets. Re-estimating both antecedent paths with the same covariates gave a larger coefficient for cognitive trust than for affective trust; the gap remained significant but shrank. Downstream, cognitive and affective trust did not differ reliably in their links to creative self-efficacy or innovative behavior. The discussion recommends relationally supportive design if educators want affective trust to develop, since information alone appears insufficient.

## What this means for practice
- **Instructors.** Treat students' confidence in using AI as only part of the picture; pair tool familiarity with tasks that require verification and judgment.
- **Instructors.** Give students chances to evaluate AI outputs against evidence so that trust rests on observed reliability rather than habit.
- **Curriculum designers.** Build creative tasks where AI support is followed by a student-authored justification, since creative self-efficacy was a distinct pathway.
- **Researchers.** Use performance-based AI literacy tasks and interaction logs to test whether the self-report pathways hold beyond one survey.
- **Administrators.** Design supportive human–AI interactions deliberately if affective trust is an intended outcome of AI-supported learning.

## Limitations
- The cross-sectional, single-wave design cannot establish temporal order or causality; reverse and reciprocal pathways remain plausible.
- All constructs were self-reported, and the authors note that self-assessed AI competence diverges from demonstrated performance.
- Trust was measured at one moment, although it forms and changes over repeated interactions.
- The three-item creative self-efficacy scale had limited bandwidth, and the innovative behavior scale was adapted from a workplace instrument.
- Four creative-application items were removed from the AI literacy scale to avoid overlap with outcomes, which may have narrowed the construct.
- Non-probabilistic recruitment through five universities and student networks limits generalization, and institutional clustering was not modeled.

## Citation
Qin W, Gu H, Zhou L, Feng J, Pan M, Chen M, Hu BY, Gu C and Wen Z (2026) [AI Literacy and Innovative Behavior in AI-Assisted Learning: Cognitive and Affective Trust in AI and Creative Self-Efficacy as Sequential Pathways](https://doi.org/10.3390/bs16112083). Behavioral Sciences 16:2083.
