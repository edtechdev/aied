---
title: "Self-Reported Trust in AI Predicts the Response Criterion, Not Discriminative Sensitivity: A Signal Detection Analysis of Student News Evaluation"
created: "2026-12-20T04:38:46-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-12-05"
type: article
authors: ["Balázs, L."]
venue: "Computers"
doi: "10.3390/computers15120917"
source_url: "https://doi.org/10.3390/computers15120917"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, assessment designers, researchers]
foundations: [ai-literacy]
assessment: [self-report-measures]
ethics: [trust-calibration]
sources: ["raw/papers/balazs-trust-ai-news-evaluation-signal-detection-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, assessment-validity, critical-thinking, educational-measurement, higher-ed, information-and-media-literacy, reflection, secondary-education, self-report-measures, trust, trust-calibration]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Balázs (2026) reports an exploratory [[secondary-education|secondary]] analysis of survey data from 412 part-time and distance students at Hungarian [[higher-ed|higher education]] institutions, asking what [[self-report-measures|self-report measures]] of [[ai-literacy|AI literacy]] predict about how students judge doubtful claims. Participants rated ten news items, five verifiable and five fabricated, for credibility without using AI, and the ratings were decomposed with signal detection into discriminative sensitivity and a response criterion. Sensitivity was negligible, with a median of zero; the systematic variance lay in the criterion. In a [[trust-calibration|trust calibration]] frame, self-reported epistemic [[trust|trust in AI]] predicted a more liberal acceptance threshold for all items and was unrelated to discrimination, an absence supported by an equivalence test and a Bayes factor. Measured cognitive [[reflection|reflection]] showed the reverse pattern, relating to discrimination rather than general credulity. About half of the trust–criterion association was attributable to acquiescent responding, though a keying-balanced score retained an independent effect. The task involved no AI, and the analysis was not preregistered.

## Key Findings
1. **Students barely discriminated true from fabricated news.** Sensitivity was negligible and its median was exactly zero.
2. **Their dominant pattern was skepticism, not discernment.** The response criterion was large, systematic and conservative, with 74.3% of participants on the skeptical side.
3. **Trust and measured reflection showed a double dissociation.** Epistemic trust in AI tracked the acceptance threshold and discriminated no better; measured cognitive reflection tracked discrimination and not general credulity.
4. **The absence of a trust–discrimination link was positively supported.** An equivalence test bounded the interaction within a smallest effect size of interest of 0.10 standard units, and a Bayes factor favored no correlation.
5. **Roughly half of the trust–threshold association was response style.** Acquiescence carried about twice the weight of trust content, though the keying-balanced content score still predicted the threshold.
6. **Confidence carried almost no information about accuracy.** Self-rated AI proficiency predicted how certain students were, not whether their judgments were correct.

## Separating sensitivity from the acceptance threshold

Signal detection separates two things a credibility rating confounds: how well a person tells true from false, and where they place the threshold for accepting a claim at all. In this [[information-and-media-literacy|news evaluation]] task, participants rated ten items, five verifiable and five plausible fabrications, for credibility. On average they judged 1.53 of five true items and 1.20 of five fabricated items to be credible. Mean sensitivity was 0.173, with a median of exactly zero; 66.0% of participants sat at or below zero and 19.4% rated the fabricated items as more credible. The criterion was 0.601, with 74.3% on the skeptical side. Split-half reliability was 0.127 for sensitivity against 0.794 for the criterion, so individual sensitivity estimates carried little weight. Most were not discriminating readers; they were declining to credit anything.

## What the trust scale was tracking

The Trust in AI–Epistemic Scale has 12 items across authority, reliability, and critical-suspension subscales. Every dimension was related to the acceptance threshold alone: higher trust predicted higher credibility ratings for true and fabricated items alike. The 12-item total showed a main effect of 0.201 on the threshold and an interaction of −0.012, indistinguishable from zero in the equivalence test; at the person level, a Bayes factor favored the absence of a correlation between sensitivity and trust by 8.65 to 1. Measured cognitive reflection ran the other way, with an interaction of 0.103 and no reliable relation to general credulity. Self-reported reflective information processing, the instrument AI-literacy provision typically reaches for, patterned with trust rather than measured reflection; the two correlated at 0.115, sharing 1.3% of their variance. In the joint model, acquiescence carried 0.205 against 0.094 for keying-balanced trust content, so the original coefficient overstated trust as such. For [[educational-measurement|educational measurement]] and [[assessment-validity|assessment validity]], the scale indexes a disposition to accept — part response style, part substantive — not a capacity to discriminate, and self-assessed [[critical-thinking|critical thinking]] did not behave like a competence.

## What the study can and cannot say about AI use

The task involved no AI: participants did not interact with any system, and the items were not presented as AI-generated. It relates a disposition toward AI to judgment on an ordinary news task; it cannot show that trusting AI changes how AI output is handled, and it did not observe delegation. The policy stakes are explicit: the EU AI Act's AI literacy duty presupposes a defensible way of measuring levels, while most instruments rely on self-report. If self-reported trust and criticality mostly index a readiness to accept, evaluating [[ai-literacy]] through such scales risks registering confidence as competence.

## What this means for practice

- **Administrators.** Do not treat trust-in-AI or self-rated criticality scores as evidence that students can evaluate claims. Budget for a performance task rather than a questionnaire.
- **Instructors.** Teach the difference between accepting fewer claims and discriminating better. A skeptical student has not learned to tell true from false; tasks that reward accurate separation do more than a general disposition can.
- **Researchers.** Control for response style when a self-report scale is keyed in one direction. Report a keying-balanced score alongside the raw composite, and treat a null association as a finding only when an equivalence test supports it.
- **Faculty developers.** Be wary of confidence or self-rated proficiency as an evaluation of training. Here, self-rated proficiency predicted how certain respondents were and not whether they were accurate.

## Limitations

- No AI was used, so the study cannot speak to AI-assisted judgment, delegation, or how trust shapes handling of AI output.
- The analysis was exploratory and the hypotheses were formulated with knowledge of the dataset; it was not preregistered, and adjustment for multiple tests does not convert exploration into confirmation.
- Ten news items, five per condition, cannot support generalization; the sets were not matched on topic, source attribution, or phrasing, and the true–false difference did not generalize across items.
- Individual sensitivity estimates were unreliable (split-half 0.127), and the Cognitive Reflection Test's internal consistency was modest (KR-20 = 0.595); both attenuate the reported associations.
- The sample was a convenience sample of working adults in one country, mostly men (65.0%) and many in technical or IT fields (43.7%).
- The acquiescence control relies on two scales not designed as a balanced pair; the decomposition is approximate, and common method variance cannot be excluded.

## Citation

Balázs, L. (2026). [Self-Reported Trust in AI Predicts the Response Criterion, Not Discriminative Sensitivity: A Signal Detection Analysis of Student News Evaluation](https://doi.org/10.3390/computers15120917). *Computers, 15*(12), 917.
