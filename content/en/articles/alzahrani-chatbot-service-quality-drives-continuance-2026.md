---
title: "How AI chatbot service quality drives continuance intention: an S–O–R perspective in Saudi higher education"
created: "2026-12-20T18:31:07-05:00"
updated: "2026-12-20T18:31:07-05:00"
published: "2026-06-18"
type: article
authors: ["Saeed Alzahrani", "Anish Kumar Bhunia"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1803390"
source_url: "https://doi.org/10.3389/feduc.2026.1803390"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, educational technology developers, researchers]
pedagogy: [student-ai-interaction]
technology: [conversational-ai, technology-acceptance-model]
ethics: [trust]
sources: ["raw/papers/alzahrani-chatbot-service-quality-drives-continuance-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [conversational-ai, generative-ai, higher-ed, quantitative-research, self-directed-learning, self-report-measures, student-ai-interaction, technology-acceptance-model, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Alzahrani and Bhunia (2026) ask why university students sustain their [[student-ai-interaction|interaction with an AI chatbot]] after first trying it. Building on the stimulus-organism-response framework, they treat chatbot service quality as an external stimulus that reaches continuance intention through three internal states: perceived AI intelligence, [[trust]], and satisfaction. A [[quantitative-research|quantitative]] survey of 370 students at three Saudi public universities supplies the data, and structural equation modeling tests the model. Every hypothesized path is significant: service quality predicts continuance directly and through each internal state, and the full sequence from perceived intelligence through trust to satisfaction carries a small indirect effect. The authors read this as evidence that [[conversational-ai|conversational AI]] quality matters partly because it makes the system seem intelligent and dependable, as well as because it answers questions accurately. A qualification: the design is cross-sectional and self-reported, collected from a convenience sample at one point in time, so the ordering of the mediating chain rests on theory rather than on observation. The authors position the model as a move beyond the [[technology-acceptance-model]], adding cognitive and affective pathways that acceptance research leaves implicit.

## Key Findings

1. Students who rate a chatbot's service quality more highly are more willing to keep using it.
2. Perceived AI intelligence raises the likelihood that a student intends to continue with the chatbot.
3. Trust in the chatbot's reliability, security, and performance also predicts continuance intention.
4. Satisfaction is the strongest of the four direct predictors of continuance intention.
5. Service quality reaches continuance intention through perceived intelligence, through trust, and through satisfaction taken separately.
6. The three internal states also work in sequence, from perceived intelligence to trust to satisfaction, and then to continuance.
7. Age, gender, employment status, enrollment status, student type, and family income did not significantly alter continuance intention.

## Design and measurement

The sample is 370 students at King Saud University, King Abdulaziz University, and the University of Jeddah. An online questionnaire circulated by email from May 2025, with reminders until October 2025, drew 405 completions; screening left the final usable sample. The instrument carried 19 items across five constructs adapted from earlier validated scales, answered on a five-point Likert scale, and was analyzed in SPSS 29 and AMOS 29.

Five item loadings fell below the required threshold of 0.6 and were deleted, leaving satisfaction with two items, which they defend. Composite reliability ran from 0.799 to 0.863 and Cronbach's alpha from 0.797 to 0.861; average variance extracted exceeded 0.5, the Fornell-Larcker criterion was met, and every HTMT value fell below 0.85. The structural model reached an RMSEA of 0.055, a CFI of 0.950, a GFI of 0.934, and a CMIN/df of 2.103. A Harman single-factor test explained 31.851% of variance.

## From service quality to a chain of internal states

Direct paths all run positive: service quality to continuance at beta = 0.147 (p = 0.020), perceived intelligence at beta = 0.151 (p = 0.014), trust at beta = 0.208 (p = 0.001), and satisfaction at beta = 0.288 (p < 0.001). With 5000 bootstrap resamples and a 95% bias-corrected confidence interval, the indirect effects are also significant: 0.107 (p < 0.001) through perceived intelligence, 0.050 (p = 0.002) through trust, 0.048 (p = 0.007) through satisfaction, and 0.010 (p < 0.001) for the serial chain. Because the direct effect survives every inclusion of mediators, the authors claim partial and serial mediation. Together the predictors account for 34.400% of the variance in continuance intention.

Trust, they argue, is where privacy worry and misuse concern enter the decision: students weigh whether the system protects their data and whether the assistant produces something they can defend as their own work in [[generative-ai]] settings. Perceived intelligence gets its own place because it distinguishes an AI chatbot from earlier information systems. Service attributes such as accuracy, timeliness, and personalization become trust only after students read them as signs of capability, so in [[higher-ed|higher education]] quality improvement is also expectation management.

## How much the model actually claims

The authors call the explanatory power moderate in the discussion but describe roughly half of the variability as accounted for in the conclusion, a gap that matters when judging the chain. All eight hypotheses are supported, including three single-mediator paths and one serial path. The measurement is entirely [[self-report-measures|self-report]] at one point in time, and the authors themselves flag common method variance and the absence of moderators.

They attribute contradictory findings to context: Maheshwari (2024) found an insignificant effect of perceived intelligence, and Magno and Dossena (2023) failed to detect a system quality effect on attitudes, which the authors explain by culture, economic development, and a Generation Z cohort attentive to efficiency. Their own coefficients, 0.288 against 0.151, let them read affective pathways through satisfaction as outweighing cognitive ones.

## What this means for practice

- **Educational technology developers.** Service quality is gauged through accuracy, understandability, responsiveness, assurance, and interaction, and those attributes are what students convert into trust; the authors point to knowledge base updates, prompt optimization, and feedback mechanisms.
- **Administrators.** System design should support [[self-directed-learning]]: the paper asks for intuitive interfaces, transparent data policies, and escalation to human support when a chatbot fails.
- **Institutions.** Service recovery deserves a designed route, including error correction, escalation, and balanced anthropomorphic features, and local deployments such as Tayseer are urged to use Arabic language pipelines and culturally relevant content.
- **Instructors.** Faculty and student training should tie chatbot tasks to course objectives and assessment, since inadequate training is said to limit effective use.

## Limitations

- Convenience sampling from three public universities limits generalizability, and the authors acknowledge sampling bias as a first limitation.
- The cross-sectional, single-questionnaire design cannot show whether trust and satisfaction precede continuance or follow from early experience.
- Common method variance remains a risk despite the single-factor test, since one instrument measured stimulus, organism, and response.
- The sample skews male (240 respondents, 64.900%) and young, with 68.900% in the youngest reported age band.

## Citation

Alzahrani, S., & Bhunia, A. K. (2026). [How AI chatbot service quality drives continuance intention: an S–O–R perspective in Saudi higher education](https://doi.org/10.3389/feduc.2026.1803390). Frontiers in Education, 11, 1803390.
