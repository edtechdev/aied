---
title: "Efficacy of AI virtual tutors in emotional self-regulation for children and adolescents (ages 6–18)"
created: "2026-12-20T18:02:36-05:00"
updated: "2026-12-20T18:02:36-05:00"
published: "2026-06-24"
type: article
authors: ["Celia Gallardo Herrerías"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1804786"
source_url: "https://doi.org/10.3389/feduc.2026.1804786"
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study, structural equation modeling]
methods: [quantitative-research]
discipline: [learning sciences]
level: [k 12, special education]
audience: [instructors, researchers, parents and families, educational technology developers]
pedagogy: [self-regulated-learning, scaffolding, executive-function]
technology: [conversational-ai, speech-and-voice-technologies]
ethics: [neurodiversity, inclusive-learning]
sources: ["raw/papers/gallardo-herrerias-efficacy-virtual-tutors-emotional-self-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assistive-technology, conversational-ai, differential-effects-across-learner-groups, executive-function, generative-ai, human-ai-collaboration, inclusive-learning, neurodiversity, quantitative-research, scaffolding, self-regulated-learning, speech-and-voice-technologies]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Gallardo Herrerías (2026) tested whether a rule-based [[conversational-ai|conversational agent]] called TEAMIGO could develop [[self-regulated-learning|emotional self-regulation]] in 110 [[neurodiversity|neurodivergent]] children and adolescents with autism spectrum disorder or ADHD. In a single-arm [[quantitative-research|quantitative]] evaluation, the tutor combined relaxation exercises with [[speech-and-voice-technologies|speech recognition]] and structured emotion registration, while caregivers rated disruptive behavior before and after the intervention. Both diagnostic groups showed fewer target behaviors, with larger reductions in the autism group. A multi-group structural equation model supported configural but not metric invariance, which the author reads as evidence that the tutor provides compensatory [[scaffolding]] for alexithymia in autism while offering a weaker mechanism for the [[executive-function|executive]] impulsivity of ADHD. The author also argues that [[inclusive-learning|inclusive]] AI design should be profile-specific, frames the tutor as a teammate rather than a standalone therapist, and treats the reported findings as preliminary because the design lacked a control group, random assignment, and long-term follow-up beyond the intervention.

## Key Findings
1. Both diagnostic groups showed lower levels of their target disruptive behaviors after the intervention.
2. The autism group's reduction in crying and screaming exceeded the ADHD group's reduction in impulsive actions.
3. The conceptual model fit both groups, but measurement relationships were not equivalent.
4. In the autism group, the tutor appeared to work as a compensatory aid for difficulty naming emotions.
5. For ADHD, the tutor was linked to weaker change in impulsivity, which the author ties to executive function deficits.
6. Learners with lower baseline academic achievement benefited most in the autism group and least in the ADHD group.
7. Higher adherence to emotion registration moderated reported improvement.

## Design and measures

The intervention ran for 12 weeks, with two sessions per week (24 per participant) capped at 12 min. The sample comprised 55 participants with ASD and 55 with ADHD, aged 6 to 18, pooled by diagnosis rather than age band. Caregivers rated behavior as proxies and were trained on operational definitions. Disruptive behavior was measured with the Disruptive Behavior Rating Scale and the Aberrant Behavior Checklist; Irritability and Hyperactivity subscales tracked crying or screaming in ASD and impulsive acts in ADHD. Baseline alexithymia was measured with the Toronto Alexithymia Scale-20 (α = .82), and caregiver scales reported α = .88 and .91. Multi-group structural equation modeling in AMOS tested invariance, with moderation by adherence to emotion registration and baseline academic achievement.

## What the trial found

Crying and screaming in ASD dropped from 4.8 (1.2) to 3.1 (1.0), a 35.5% reduction (p < .001); impulsive actions in ADHD dropped from 5.1 (1.4) to 3.9 (1.1), a 23.6% reduction (p < .01). The configural model fit well (CFI 0.988, RMSEA 0.038), but the metric model fit worse (CFI 0.965, RMSEA 0.061), and the author rejected metric invariance. AI exposure predicted reduced disruptive behavior at 0.65 for ASD and 0.41 for ADHD. Moderation split the groups: low baseline achievement ASD showed 0.82, low achievement ADHD 0.35, and high achievers converged at 0.51 and 0.49. Logs showed 19.5 minutes of interaction and 4.9 adherence for ASD, against 14.3 minutes and 3.5 for ADHD; both durations exceed the 12-min cap, which the paper does not reconcile.

## What invariance does and does not show

Configural support means the same conceptual structure describes both groups; rejecting metric invariance means item-construct relationships differed, not that the therapeutic process necessarily differed. The paper infers mechanism from model fit and the gap between path coefficients, yet reports no direct test of that gap and no threshold for the fit change. Without a control group, maturation, regression to the mean, concurrent care, or caregiver expectancy could also contribute to pre-post change. The author compares the reduction with benchmarks from meta-analyses of human-led cognitive behavioral therapy, but no such comparison arm was included.

## Rule-based design and diagnostic specificity

TEAMIGO was built without a large language model: dialogue flow, natural language understanding, and feedback were pre-defined to keep interaction predictable for users with alexithymia. That choice favors predictability over the flexibility of [[generative-ai|generative AI]], which could introduce unpredictability for minors with neurodevelopmental conditions. The paper frames the tutor as a teammate that lends structure and argues for Human-Centered AI that adapts to neurocognitive profiles rather than diagnostic labels, a position aligned with [[differential-effects-across-learner-groups|differential effects across learner groups]] and the case for [[assistive-technology|assistive technology]]. The autism group had a misunderstanding rate of 0.28 against 0.15 in the ADHD group (28% in the discussion), yet its outcomes were stronger. The author notes that researcher bridge prompting may have added a second layer of social scaffolding, tying [[human-ai-collaboration|human-AI collaboration]] to the tool and the moderator rather than the model alone.

## What this means for practice

- **Instructors.** Use short, predictable emotion registration and relaxation routines for neurodivergent students, with human check-ins.
- **Educational technology developers.** Treat speech recognition repair as core design, log misunderstanding rates, and build profile-specific variants.
- **Parents and families.** Ask providers to define target behaviors operationally and track specific incidents such as crying, screaming, or impulsive acts.
- **Researchers.** Test the claimed diagnostic difference with a controlled design, blinded raters, and a direct comparison of path coefficients.
- **Administrators.** Treat this evidence as preliminary and monitor subgroup outcomes before scaling a single-arm pilot.

## Limitations

- The single-arm design has no control group, so pre-post reductions cannot be attributed to the tutor alone.
- Caregiver ratings were used throughout; the report does not say whether raters were blind, leaving expectancy and proxy bias possible.
- The 6 to 18 age range and the two diagnostic categories were pooled despite wide variation in developmental level and functional profile.
- Metric invariance was rejected from fit indices and path magnitudes without a reported direct test, an interpretation rather than a demonstrated mechanism.
- Follow-up ended at 12 weeks, leaving maintenance and transfer to academic tasks untested.

## Citation

Gallardo Herrerías, C. (2026). [Efficacy of AI virtual tutors in emotional self-regulation for children and adolescents (ages 6–18)](https://doi.org/10.3389/feduc.2026.1804786). Frontiers in Education, 11, 1804786.
