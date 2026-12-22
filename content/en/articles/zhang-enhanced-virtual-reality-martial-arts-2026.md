---
title: "AI-enhanced virtual reality martial arts training: how technology readiness, instructional design, usefulness, and instructor competency drive learning performance through cognitive absorption"
created: "2026-12-21T19:20:22-05:00"
updated: "2026-12-21T19:20:22-05:00"
published: "2026-01-27"
type: article
authors: ["Zhong Xing Zhang"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-35749-2"
source_url: "https://doi.org/10.1038/s41598-026-35749-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, interviews, structural equation modeling]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
discipline: [learning sciences]
level: [adult learning]
audience: [instructors, instructional designers, researchers, administrators, educational technology developers]
pedagogy: [experiential-learning, transfer-of-learning]
technology: [virtual-and-augmented-reality, technology-acceptance-model]
sources: ["raw/papers/zhang-enhanced-virtual-reality-martial-arts-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, ai-avatars-and-synthetic-instructors, cognitive-load-theory, experiential-learning, learning-analytics, mixed-methods-research, qualitative-research, quantitative-research, self-report-measures, technology-acceptance-model, transfer-of-learning, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhang (2026) tests the Technology-Enhanced Experiential Learning (TEEL) framework, which proposes that cognitive absorption, a state of deep focused engagement, is the pathway through which technological and pedagogical features improve learning in AI-enhanced [[virtual-and-augmented-reality|virtual and augmented reality]] martial arts training. The study used a [[mixed-methods-research]] design with a [[quantitative-research]] core: 847 martial artists completed a survey after supervised AI-VR sessions, analyzed with structural equation modeling and bootstrap mediation, alongside semi-structured [[qualitative-research|qualitative]] interviews. Perceived usefulness (from the [[technology-acceptance-model|technology acceptance model]]), technology readiness, instructional design quality, and instructor competency all predicted cognitive absorption, which predicted learning performance and fully mediated the antecedents. The model explained most of the variance in performance, and an AI-enhanced specification fit better than a VR-only baseline. [[experiential-learning|Experiential learning]] theory frames the model, yet absorption carries the explanatory weight; the author concludes that skill gains and [[transfer-of-learning]] depend on designing for engagement rather than on adding AI features. The design is cross-sectional and self-report heavy, and the sample comes from certified facilities.

## Key Findings
1. Technology readiness is the strongest antecedent of cognitive absorption, followed by instructional design quality, instructor competency, and perceived usefulness.
2. Cognitive absorption, a state of focused attention and temporal dissociation, strongly predicts learning performance and fully mediates the link between each antecedent and performance.
3. The AI-enhanced model outperforms a VR-only baseline in fit and in explained variance for both absorption and performance.
4. Logged performance shows strike accuracy rising across sessions, with most initial technique errors corrected within a few AI feedback cycles.
5. Interview themes converge with the statistical model: immersive flow, personalized adaptive feedback, growing technological confidence, faster learning, and reported transfer to real sparring.
6. Expertise moderates the relationships, which are strongest among experienced practitioners and weakest among beginners.

## How the model works
TEEL fuses the technology acceptance model, the Technology Readiness Index, flow theory, instructional design theory, and instructor competency research, then adds AI capabilities such as adaptive difficulty and automated technique correction. Four antecedents feed one mediator, cognitive absorption, which drives performance. The specification is spare: if the mechanism holds, interventions should move absorption.

The base is 847 martial artists at 23 facilities in six countries, each completing six supervised sessions over three weeks. The survey used the TRI 2.0, adapted usefulness items, the 20-item absorption scale, and a performance composite of self-report, blinded skill tests, and logs. Fit was good (CFI = 0.957, RMSEA = 0.048, SRMR = 0.054), with 68.9% of variance in absorption and 73.2% in performance explained. Paths to absorption were 0.387 for technology readiness, 0.312 for instructional design quality, 0.289 for instructor competency, and 0.251 for perceived usefulness; absorption to performance was 0.791. Bootstrap resampling with 5,000 draws put every indirect interval above zero, and direct paths fell to non-significance. Loadings exceeded 0.70 and HTMT values stayed below 0.85.

Adaptive difficulty keeps demands inside a productive band, which the author links to [[cognitive-load-theory]].

## What the AI layer adds
The study also logs what the system did: an Oculus Quest 2 with hand tracking, HTC Vive Pro body tracking, and 16 infrared cameras at 120fps. The [[adaptive-learning]] layer spanned karate kata, taekwondo poomsae, and boxing combinations, and sessions mixed drills, sparring against AI-generated opponents, and coaching from [[ai-avatars-and-synthetic-instructors|virtual instructors]]. The system delivered 127 feedback instances per session on average, mostly technique corrections. Strike accuracy rose from 64.2% in the first session to 87.6% in the sixth, and 78% of initial errors were corrected within 3 AI feedback cycles. The [[learning-analytics|system logs]] recorded a 94.3% completion rate and 47 ms feedback latency.

The incremental claim rests on a model comparison. Against a VR-only baseline, the AI-enhanced specification raised explained variance by 0.164, improved fit, and lowered AIC from 2847.3 to 2756.8. Qualitative evidence agrees: five themes emerged from 45 interviews, 87% of qualitative insights matched the quantitative pattern, and flow descriptions tracked absorption scores.

## Tensions and what the study adds
The most consequential claim is complete mediation: antecedents reach performance only through absorption. That is also where the design is thinnest: a cross-sectional survey cannot tell whether absorption produces performance or the reverse. The same caution applies to transfer: interviews report skills carrying into sparring, which documents perceived transfer rather than tested transfer.

The weak role of perceived usefulness is telling. In immersive, well-designed settings, absorption may arise even when initial usefulness appraisals are modest, which is an extension of the technology acceptance model toward engagement rather than judgment. Expertise complicates the picture: effects were strongest for experienced practitioners and weakest for beginners, and older participants reached comparable outcomes with early support. The AI layer is tested as one bundle, so no feature is isolated. Still, TEEL names absorption as the mechanism and gives designers a target to measure.

## What this means for practice
- **Instructors.** Treat headset fluency as a taught skill, not a gate; confidence-building onboarding raises the technology readiness that strongly predicts absorption.
- **Instructional designers.** Build for absorption: clear objectives, coherent sequencing, calibrated challenge, and immediate feedback; design quality worked through absorption.
- **Educational technology developers.** Protect immersion: feedback latency, tracking precision, and adaptive difficulty held optimal load for much of training time here, so [[educational-technology-developers|teams building educational tools]] should tune those parameters.
- **Administrators.** Fund the human side as well as the hardware; instructor competency retained a direct path to absorption alongside the AI coach.
- **Researchers.** Test the TEEL chain longitudinally and experimentally, and measure absorption with behavioral or physiological indicators.

## Limitations
- The cross-sectional survey cannot establish temporal order between readiness, absorption, and performance.
- Performance mixes self-report items with skill tests and logs, so [[self-report-measures]] and common method variance remain concerns despite statistical checks.
- The AI enhancement is delivered as a package, so feature-level effects are unidentified.
- Recruitment ran through one association and certified facilities, which limits generalization to under-resourced programs and younger learners.
- The qualitative strand used 45 interviews analyzed by the sole author, which may have shaped themes.

## Citation

Zhang, Z. X. (2026). [AI-enhanced virtual reality martial arts training: how technology readiness, instructional design, usefulness, and instructor competency drive learning performance through cognitive absorption](https://doi.org/10.1038/s41598-026-35749-2). Scientific Reports, 16(1), 6301.
