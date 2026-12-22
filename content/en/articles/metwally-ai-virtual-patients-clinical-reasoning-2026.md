---
title: "AI-driven virtual patients in health professions education: a systematic review of technological and educational characteristics and clinical reasoning outcomes"
created: "2026-12-22T09:40:43-05:00"
updated: "2026-12-22T09:40:43-05:00"
published: "2026-12-21"
type: article
authors: ["Islam Metwally", "Mohammed Saqr", "Sonsoles López-Pernas", "Ioannis Parodis"]
venue: "BMC Medical Education"
doi: "10.1186/s12909-026-11135-4"
source_url: "https://doi.org/10.1186/s12909-026-11135-4"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [medical education, nursing education]
level: [higher ed, undergraduate]
audience: [medical educators, researchers, assessment designers, curriculum designers]
technology: [generative-ai, llm, simulation]
assessment: [assessment-validity, self-report-measures]
ethics: [hallucination-risk]
sources: ["raw/papers/metwally-ai-virtual-patients-clinical-reasoning-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, assessment-validity, conversational-ai, feedback, generative-ai, hallucination-risk, llm, medical-education, meta-analysis-systematic-review, nursing-education, self-report-measures, simulation]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Metwally and colleagues (2026) report a [[meta-analysis-systematic-review|systematic review]] of 54 studies on AI-driven virtual patients (AI-VPs) in health professions education, where [[llm|large language models]] now power most simulated patients and [[generative-ai|generative AI]] dialogue has displaced scripted responses. They classify each study by architecture, modality, fidelity, clinical reasoning component, assessment approach and reported limitation, record ethical oversight, then grade comparative certainty. Narrative synthesis suggests narrow promise: learners improve most on history-taking and clinical interviewing, while diagnostic reasoning, clinical judgment and management remain inconsistent. Learner perceptions, captured through [[self-report-measures|self-report measures]], are broadly favorable yet do not reliably track objectively assessed performance, raising [[assessment-validity|validity]] questions about what these systems teach and what evidence programs should accept. Every graded comparison is low or very low certainty, and problems including [[hallucination-risk|hallucinated]] clinical detail, inaccurate responses and unreliable [[simulation|simulation]] feedback persist. AI-VPs may therefore complement rather than replace human standardized patients and supervised clinical training.

*This page summarizes a review. It reports no new primary data: it synthesizes 54 empirical studies of AI-driven virtual patients and grades the certainty of their comparative evidence.*

## Key Findings

1. The evidence base is overwhelmingly undergraduate [[medical-education|medical education]], with nursing, dentistry, pharmacy, psychology and occupational therapy thinly represented.
2. Large language models dominate, and text-based [[conversational-ai|conversational]] patients are the most common modality.
3. Most simulations are moderate fidelity; high-fidelity and immersive systems are rare.
4. Integrated clinical reasoning and clinical information gathering dominate the reasoning categories studied; information interpretation, evaluation and reflection almost never appear as standalone outcomes.
5. Comparative evidence is most encouraging for history-taking and clinical interviewing, and inconsistent for diagnostic reasoning, clinical judgment and management.
6. Favorable learner perceptions do not reliably correspond to objectively assessed improvements.
7. Feedback is common but often AI-generated, and reported hallucinated, inconsistent or premature clinical information makes its reliability a live concern.

## The evidence base behind the headline

A total of 54 studies were included, identified by a final search of five databases on 9 November 2026, with publication years ranging from 2019 to 2026. Medicine supplied 35 (64.8%), [[nursing-education|nursing]] five (9.3%), and dentistry and psychology four each (7.4%); 41 studies (75.9%) involved undergraduate learners, and 31 (57.4%) enrolled 60 or fewer participants. Randomized controlled trials (n = 19, 35.2%) and quasi-experimental studies (n = 17, 31.5%) together account for two-thirds of the corpus. The authors graded 12 comparator- and outcome-specific comparisons with GRADE: three were rated low certainty and nine very low, downgraded for risk of bias, inconsistency, indirectness and imprecision. The review's contribution is an operational definition requiring AI to shape the simulated patient itself, not only tutor or grade, and a separation of learner-reported from performance evidence.

## Perceptions are not performance

Learner-reported evidence was the most frequent category in studies targeting clinical interviewing (95.7%) and diagnostic reasoning and clinical decision-making (84.6%), while performance-based evidence appeared in 56.5% and 53.8% of those studies. The two measure different constructs. In one randomized trial the AI-VP group scored 4.4 percentage points higher on a history-taking OSCE (p = 0.002). Gains are less consistent for higher-level reasoning. A social-robot trial found higher total OSCE scores after AI-generated [[feedback]] (7.39 versus 6.68 out of 10) but no significant difference on the diagnostic and management reasoning subscore. One pre-post study reported history-taking OSCE scores rising from 67.9 to 90.4 and inventory scores from 28.2 to 37.0, with no concurrent control group. Against human standardized patients or peer role-play, AI-VPs showed no consistent superiority.

## Fidelity, hallucination and feedback reliability

Fidelity and reliability problems appear often enough to read as a design brief rather than a footnote. Of 54 studies, 47 (87.0%) were classified as moderate fidelity, six (11.1%) high and one low. Restricted nonverbal communication was reported in 16 studies (29.6%) and limited emotional expressiveness in eight (14.8%), which matters for goals that depend on reading patient behavior. Reliability concerns clustered around feedback and assessment (n = 15, 27.8%), inaccurate, inconsistent or inappropriate responses (n = 12, 22.2%), and hallucinations or fabricated content (n = 7, 13.0%); three studies (5.6%) reported premature disclosure of clinical information. In one multi-agent simulator, 92% script adherence coexisted with diagnosis-altering errors in 2.5% of sampled transcripts and potential interference with independent diagnostic or management reasoning in 59% of encounters. Retrieval-augmented generation and verification techniques are named as mitigations, but no included study tested them.

## What this means for practice

- **Medical educators.** Use AI-VPs for history-taking and interviewing rehearsal with educator accuracy checks; the evidence does not support replacing standardized patients or supervised training.
- **Assessment designers.** Pair any perception survey with an objective performance measure such as an OSCE before concluding that reasoning improved.
- **Educational technology developers.** Validate simulated responses for clinical accuracy, log [[ai-feedback-quality|feedback quality]], and prevent premature disclosure of diagnostic information.
- **Curriculum designers.** Do not let an integrated reasoning score stand in for diagnostic or management competence; map each case to the reasoning components it targets.
- **Researchers.** Run adequately powered, multi-site comparisons with delayed follow-up and report model versions, prompts, feedback mechanisms and comparator conditions.

## Limitations

- Only English-language, peer-reviewed articles and full conference papers were eligible; PsycINFO, Embase, IEEE Xplore and the ACM Digital Library were not searched.
- Heterogeneity ruled out meta-analysis; findings are descriptive and narrative, with no pooled effect size.
- The classification framework required reviewer judgment, and the adapted clinical reasoning scheme is an analytical device rather than a validated instrument; cross-tabulations are exploratory.
- Most studies appeared between 2024 and 2026, so the evidence lags newer systems, and better technology need not yield better learning.
- Extraction was dual for 11 studies and single-reviewer with second-reviewer verification for the remaining 43; the protocol was not prospectively registered.

## Citation

Metwally, I., Saqr, M., López-Pernas, S., & Parodis, I. (2026). [AI-driven virtual patients in health professions education: a systematic review of technological and educational characteristics and clinical reasoning outcomes](https://doi.org/10.1186/s12909-026-11135-4). BMC Medical Education.
