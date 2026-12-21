---
title: "Using AI to adapt reading input for mixed-proficiency EFL learners"
created: "2026-12-21T11:38:33-05:00"
updated: "2026-12-21T11:38:33-05:00"
published: "2026-04-21"
type: article
authors: ["Hesham Aldamen", "Areen Alnemrat", "Mutasim Al-Deaibes", "Rami Alsharefeen"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1737903"
source_url: "https://doi.org/10.3389/feduc.2026.1737903"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [language learning, reading education]
level: [higher ed]
audience: [instructors, curriculum designers, researchers]
pedagogy: [cognitive-load-theory]
technology: [generative-ai]
assessment: [assessment-validity]
ethics: [differential-effects-across-learner-groups]
sources: ["raw/papers/aldamen-adapt-reading-input-mixed-proficiency-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, cognitive-load-theory, differential-effects-across-learner-groups, generative-ai, human-in-the-loop-ai, personalized-learning, quantitative-research, reading-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Aldamen et al. (2026) tested whether adapting reading texts with a [[generative-ai|generative AI]] model helps mixed-proficiency [[language-learning|English as a foreign language]] readers in the same [[higher-ed|university]] classroom, and whether that help differs by proficiency. In a [[quantitative-research|quantitative]], quasi-experimental study, 48 third-year English majors rated Intermediate-Low or Advanced-Low on an oral proficiency interview read original and adapted versions of the same narratives and answered inference and specific-information items, with text order counterbalanced across parallel forms. Adapted texts produced large gains for the lower band on both outcomes, while the higher band scored similarly on either version, producing the interaction the authors predicted from Krashen's input argument and [[cognitive-load-theory]]. They read the pattern as a [[differential-effects-across-learner-groups|proficiency-contingent]] benefit that narrows a gap without closing it, and they locate its teaching value in keeping the two versions content-comparable, a question of [[assessment-validity]]. That argument is bounded by measurement: the specific-information items had very low reliability.

## Key Findings
1. Lower-proficiency readers scored substantially higher on AI-adapted than on original passages.
2. Higher-proficiency readers performed almost identically across versions, so adaptation neither helped nor hurt them.
3. The benefit depended on proficiency, narrowing the gap between the two bands without removing it.
4. Gains appeared on inference items and on items requiring readers to locate stated details, so adaptation changed access to meaning rather than surface wording alone.
5. Adaptation reduced lexical rarity and syntactic embedding while keeping facts, paragraph order, and task-relevant content intact.
6. Trained EFL instructors reviewed every adapted passage and regenerated or edited output that drifted from the source meaning.

## How the adapted versions were built

Four narrative passages from a reading textbook were adapted by a large language model under a standardized prompt template aimed at Intermediate-Low readers. The prompt supplied the original text, the target ACTFL level, and constraints: preserve facts and main events, add no new information, keep paragraph boundaries and discourse order, avoid nonessential idioms, reduce rare vocabulary, and reduce syntactic embedding while keeping coherence. Because pinning an i + 1 text to each individual is impractical, the target was set at the instructional-group level, so the lower band received accessible input while content stayed fixed.

Two EFL instructors with ACTFL training reviewed each version for appropriateness, coherence, and fidelity, regenerating or minimally editing passages whose meaning had shifted; a pilot of six students, three per band, rated difficulty and clarity. Two assessment specialists independently reviewed all 20 items (κ = 0.84), and item intents were mapped to Bloom levels. This review step is the safeguard separating pedagogical [[human-in-the-loop-ai]] adaptation from raw model output.

## What the scores showed

Each passage carried 10 multiple-choice questions for one outcome, scored from 0 to 10. On inference, Intermediate-Low readers averaged 6.83 on adapted texts against 3.70 on originals, while Advanced-Low readers averaged 7.56 and 7.52; on specific information the pairs were 6.96 against 3.74 and 7.52 against 6.92. The 2 × 2 mixed ANOVA returned text-version main effects of partial η2 = .26 for inference, F(1, 92) = 31.80, p < .001, and partial η2 = .13 for specific information, F(1, 92) = 14.02, p < .001. Text version interacted with proficiency in both outcomes, with F(1, 92) = 32.78 for inference and F(1, 92) = 45.58 for specific information (both p < .001).

Post hoc paired tests put the lower band's advantage at d = 1.80 for inference and d = 1.59 for specific information; the higher band's differences were not significant. For specific information, Advanced-Low readers did slightly better on the original version, though not reliably. The authors read this through [[cognitive-load-theory]]: lowering linguistic demands helped readers blocked by them and offered little to those who already handled the originals.

## Why the pattern matters, and what it leaves open

The result lands where text-modification research has been pointing: simplified or elaborated input helps readers whose proficiency makes the original hard to process, and the gains here cover inferencing as well as detail retrieval. The addition is a demonstration inside one mixed classroom, with the same texts and questions across versions and a documented prompt-and-review protocol. A single hard text can end up measuring decoding rather than comprehension, so proficiency-aligned versions restore access to the same content.

The authors keep the claim narrow. Split-half reliability was low, ρ = .36 for inference and ρ = .09 for specific information, so the instrument is noisier than the effect sizes suggest. The comparison rests on multiple-choice items and one institutional setting, so claims about wider [[reading-education|reading development]] go untested, and nothing shows the dynamic [[personalized-learning]] they propose would improve on a static version.

## What this means for practice

- **Instructors.** Ask the model for parallel versions under explicit constraints, then check each output against the source for facts, order, and item-relevant words; expect the payoff to concentrate in the lower band.
- **Curriculum designers.** Keep paired original and adapted versions of each reading, so placement selects a version rather than a different text, with one shared item set.
- **Assessment designers.** Treat the shared-question design as a validity choice needing calibration evidence; low split-half estimates point to larger item pools and item-level data.
- **Institutions.** Group-level adaptation depends on a proficiency screen and instructor review time, so plan for that labor instead of assuming the tool removes it.
- **Researchers.** Report item-level responses alongside totals, extend to other proficiency bands, and log individual time-on-task to separate comprehension from speed.

## Limitations

- The sample was 48 third-year English majors in one public university program, and voluntary participation invites self-selection.
- Only two proficiency bands were observed, with no students at Intermediate-Mid, Intermediate-High, or Advanced-Mid, so adjacent bands go untested.
- Internal consistency was low, particularly for the specific-information task (ρ = .09), and only total scores were retained, so no item analysis was possible.
- The within-subjects design cannot fully rule out carryover across sessions, and individual reading time was not recorded.

## Citation

Aldamen, H., Alnemrat, A., Al-Deaibes, M., & Alsharefeen, R. (2026). [Using AI to adapt reading input for mixed-proficiency EFL learners](https://doi.org/10.3389/feduc.2026.1737903). Frontiers in Education, 11, 1737903.
