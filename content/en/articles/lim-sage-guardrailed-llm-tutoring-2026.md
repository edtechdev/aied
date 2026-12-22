---
title: "SAGE: A Guardrailed LLM Tutoring System with Scaffolded Self-Regulated Learning for Adult Education"
created: "2026-12-22T09:40:43-05:00"
updated: "2026-12-22T09:40:43-05:00"
published: "2026-12-21"
type: article
authors: ["Kwan Hui Lim", "Jing Ren", "Yimiao Zhang", "Stefanie Chye", "Amy Wong"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.34661"
source_url: "https://arxiv.org/abs/2612.34661"
evidence_context: educational
page_kind: [design case]
research_method: [system development]
discipline: [business education]
level: [adult learning, higher ed]
audience: [instructors, researchers, educational technology developers]
foundations: [cognitive-offloading]
pedagogy: [self-regulated-learning, scaffolding]
technology: [generative-ai, llm]
ethics: [guardrails, privacy, equity-in-ai-education]
sources: ["raw/papers/lim-sage-guardrailed-llm-tutoring-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
connected_concepts: [bias-mitigation, cognitive-offloading, desirable-difficulties, equity-in-ai-education, generative-ai, guardrails, intelligent-tutoring, learning-analytics, llm, privacy, scaffolding, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Lim et al. (2026) present SAGE (Scaffolded, Audited, Guided Education), a deployable [[guardrails|guardrail]] layer for a commercial [[llm|LLM]] tutor aimed at adult learners in continuing education. The design responds to evidence that unrestricted [[generative-ai|generative AI]] assistants can raise immediate task performance while eroding the [[self-regulated-learning|self-regulation]] behind durable learning, a concern the authors connect to [[cognitive-offloading|cognitive offloading]]. SAGE makes engagement a precondition of each reply: a lightweight intent classifier routes each turn to one of its interface-level [[scaffolding|scaffolds]] (write-your-approach-first, paraphrase-before-proceeding, attempt-before-reveal), so a request to just give the answer is held behind a guided step. A secondary safeguard audits tutor text for [[equity-in-ai-education|equity]] across age band, language dominance, prior education and digital fluency, regenerates flagged turns, and stores per-turn records under [[privacy|privacy]] safeguards. The contribution is system design and demonstration: scenarios exercise the pipeline, and the authors report no learner outcomes, comparative benchmark or validation of the audit metrics.

## Key Findings

1. **Guardrails make engagement a precondition of the answer.** SAGE holds direct-answer requests behind WriteApproachFirst, so a learner must draft an approach before the tutor replies.
2. **Intent routing keeps the scaffolds deterministic.** A structured-output classifier labels each turn direct answer, conceptual, clarification or meta, and local state machines decide which gate fires.
3. **Each scaffold targets a different phase of self-regulation.** WriteApproachFirst requires forethought, ParaphraseBeforeProceed a paraphrase before the next tutor turn, and AttemptBeforeReveal a guess before an explanation.
4. **Equity is audited on the tutor's generated text.** After each turn the system runs counterfactual probes across four protected attributes and flags divergence in explanation depth or jargon density.
5. **Flagged turns are regenerated before the learner sees them.** An agentic rectifier retries a flagged response with a fairness-correction prefix, capped by a per-cohort retry budget.
6. **Logging is pseudonymous, and the authors state its limits.** Per-turn rows hold intent, scaffold state and token counts under a hashed identifier, and raw learner text is never logged.

## How the pipeline gates an answer

SAGE wraps a commercial chat model in an intent classifier, a scaffold runner, an LLM client, and a fairness auditor with a rectifier. Per turn, the classifier returns a Zod-validated structured label, avoiding fine-tuning and keeping the label set stable across model upgrades; it runs on the same low-cost backend as the chat reply and probes, configured for the demo as gpt-4o-mini at temperature 0.2. The scaffold runner applies one of three state machines as a precondition on the model call. WriteApproachFirst demands at least 160 characters of the learner's own approach across distinct words and rejects padding, operationalizing Zimmerman's forethought phase. ParaphraseBeforeProceed fires on direct-answer or conceptual turns after the first tutor reply and requires at least 0.3 Jaccard token overlap with that reply. AttemptBeforeReveal fires on conceptual turns and asks for a guess before the explanation, following the [[desirable-difficulties]] literature and the enforced-move pattern of [[intelligent-tutoring|intelligent tutoring]] in MetaTutor. The demo contrasts a churn-summary request that an unrestricted model completes outright with a liquidity-ratio question that draws a guess-first prompt.

## Fairness audit, rectifier and privacy

After each turn, the auditor issues one counterfactual probe per configured attribute value. The business-education file lists four attributes with three values each, so a turn triggers twelve probe calls. Each probe prefixes the system prompt with a marker sentence naming a learner attribute value, repeats the learner prompt, and scores the response on two metrics: explanation depth, a length-led score combining word count with list-marker, definition or example cue and follow-up-question counts through a saturating transform, and jargon density, the share of tokens matching the cohort's tutor-curated glossary. A probe is flagged when the within-attribute range crosses a per-cohort threshold, set here at 0.20 for depth and 0.10 for jargon pending empirical calibration. The rectifier then regenerates the reply with a fairness-correction prefix, a form of runtime [[bias-mitigation|bias mitigation]] capped at one regeneration by default. The authors call both metrics engineering proxies rather than validated constructs: they score response text, not learner understanding, and are not calibrated against learner-perceived fairness, learning outcomes or measures such as ABROCA.

The [[learning-analytics|analytics]] layer writes one Postgres row per turn keyed by an HMAC-SHA256 hash of the learner identifier, with a salt never persisted beside the row; learner message text is never logged, and audit rows hold only a non-reversible hash of each probed prompt. A 90-day retention policy, salt rotation and per-learner erasure apply per deployment, and the authors note that per-turn fields can still single out a learner in a small cohort. The walkthrough scenarios exercise the scaffolds, a counterfactual swap control and a per-probe audit panel; an admin dashboard reports per-scaffold pass rates, divergence by attribute over time and a CSV export on synthetic seeded data.

## What this means for practice

- **Instructors.** Treat the scaffold as a precondition of the reply: decide which answer requests must be held, and tell learners why the tutor asks for an attempt first.
- **Educational technology developers.** Separate the scaffold gate from the model so intent labels, thresholds and retry budgets can be configured per cohort without retraining.
- **Learning analytics designers.** Build in hashed identifiers, short retention and per-learner erasure from the start, and treat per-turn metadata as potentially re-identifiable in small cohorts.
- **Researchers.** Use the audit metrics as probes for further validation, since the thresholds await calibration and no learning outcomes are reported.

## Limitations

- The paper reports system design and demonstration; it evaluates no real learners, no retention or post-test outcomes, and no comparison with unguarded tutoring.
- The audit metrics are unvalidated proxies, not calibrated against learner-perceived fairness, learning outcomes or group-level education measures, and jargon density depends on glossary coverage.
- Thresholds for the business-education cohort are set pending empirical calibration, and the dashboard figures use synthetic seeded data.
- Pseudonymization can still permit singling out in a small cohort, and the authors report no deployment study or user study of scaffold completion.
- Positioning against other tutor and guardrail systems is architectural, not a measured comparison.

## Citation

Lim, K. H., Ren, J., Zhang, Y., Chye, S., & Wong, A. (2026). [SAGE: A Guardrailed LLM Tutoring System with Scaffolded Self-Regulated Learning for Adult Education](https://arxiv.org/abs/2612.34661). arXiv preprint arXiv:2612.34661.
