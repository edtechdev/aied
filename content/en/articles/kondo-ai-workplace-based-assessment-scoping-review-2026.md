---
title: "Towards responsible AI in workplace-based assessment: a scoping review using Downing’s framework"
created: "2026-12-02T07:33:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
authors: ["Kondo, T.", "Miura, S.", "Kataoka, Y.", "Yakura, H.", "Nishigori, H.", "Donkers, J."]
published: "2026"
venue: "Assessment in Education: Principles, Policy & Practice"
source_url: https://doi.org/10.1080/0969594X.2026.2736631
doi: "10.1080/0969594X.2026.2736631"
sources: ['raw/papers/kondo-ai-workplace-based-assessment-scoping-review-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [literature review]
page_kind: [synthesis]
level: [higher ed, graduate]
audience: [medical educators, assessment professionals, administrators, researchers]
discipline: [medical education]
pedagogy: [professional-training]
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [assessment-validity, formative-assessment, feedback, ai-feedback-quality]
methods: [meta-analysis-systematic-review, ai-assisted-educational-research]
institutions: [governance]
ethics: [explainable-ai, bias-mitigation, hallucination-risk]
connected_concepts: [professional-training, generative-ai, llm, human-in-the-loop-ai, assessment-validity, formative-assessment, feedback, ai-feedback-quality, meta-analysis-systematic-review, ai-assisted-educational-research, governance, explainable-ai, bias-mitigation, hallucination-risk]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Kondo and colleagues (2026) searched four databases for [[generative-ai|generative AI]] applied to [[assessment|workplace-based assessment]] (WBA), screened with two independent models under human adjudication, and mapped the included studies — all from recent years — against Downing's five sources of [[assessment-validity|validity evidence]]. The map is lopsided: Content, Response Process and Relationship to Other Variables were well represented, against sparse Internal Structure and Consequences, with AI reasoning transparency, inter-model agreement and internal consistency at none. Every application operated on text that already existed, so the field has accumulated agreement with human judgments rather than reproducible, bias-tested assessment.

Workplace-based assessment is the instrument competency-based [[medical-education|medical education]] depends on: a supervisor watches a trainee take a history or do a procedure, then records a judgment. Mini-CEX, DOPS and entrustable professional activities carry that load, and the load is the problem — observation and narrative feedback consume time clinical service also claims. Narrative text is what generative AI handles well, which is why models arrived quickly and why the arrival needed auditing.

The audit is the contribution. Downing's framework treats Content, Response Process, Internal Structure, Relationship to Other Variables and Consequences as five independent sources rather than a linked inferential chain, so a review can say which cells are empty. Khan's 2025 review used Kane's framework and included only two WBA studies; this one restricts scope to WBA. Screening paired two models and excluded a record only when both rejected it.

## Key Findings

- **All thirteen applications worked on text that already existed.** Roles were [[ai-feedback-quality|feedback analysis and generation]] (9 of 13), scoring and competency mapping (five), report comparison (three) and clinical experience tracking (two). Radiology report review was the most studied context (three) and EPA narrative feedback appeared in four. No study examined real-time direct observation: no live Mini-CEX scoring, no point-of-care DOPS.
- **Evidence clusters where a model meets a [[rubrics|rubric]] and a human benchmark.** Content appeared in 12 of 13 studies (prompt–rubric alignment 11, content coverage 11, expert review nine), Response Process in 13 of 13, Relationship to Other Variables in 12 of 13. Response Process coverage was procedural: data security in 12 studies, quality assurance in 11, hallucination assessment in 10, mostly through proxies.
- **Two sources are nearly empty, and three sub-items have no study at all.** Internal Structure appeared in 2 of 13 studies and Consequences in 4 of 13. None evaluated the quality of AI reasoning (0 of 13) despite chain-of-thought [[prompt-engineering|prompting]] in several, none compared models on identical inputs, and none assessed internal consistency across scoring dimensions.
- **Agreement is respectable and task-bound.** Cohen's kappa ran 0.35 to 0.94 and F1 0.66 to 0.949, with percentage agreement 79.2% to 90%. Structured competency coding reached 0.82–0.94 and radiology discrepancy detection 0.29 to 0.74 by criterion complexity; fine-tuned or custom models out-agreed off-the-shelf ones.
- **Reproducibility rests on one study, bias on one.** Five repeated inference runs gave an ICC of 0.690 for discrepancy counts and a weighted kappa of 0.94 for maximal severity classification. The single bias audit found sentiment penalties of approximately 5% for female-associated and 10% for gender-neutral language, mitigated by retraining.
- **Learners were asked how they felt, not what they learned.** Acceptability appeared in four studies — 96.43% usefulness for surgical scenario feedback, satisfaction 3.50 out of 5, 84.5% teaching-point relevance, 44% very satisfied against 19% dissatisfied — while one measured impact on learner performance, through [[self-report-measures|self-report]] alone. Unintended consequences appeared twice: roughly 20% prediction error in missed-diagnosis identification, and hallucination encounters reported by 38% of students.

## A framework built to show absences

Independent sources are why the empty cells are legible. An argument-based framework asks whether a chain of inferences holds; a source-level framework asks whether each kind of evidence exists, and for two of five it does not. The limit is that cataloguing sources builds no validity argument for a use, so the authors recommend pairing the map with use-specific Kane arguments.

## Supervisor review is carrying the validity work

The distinction the paper returns to is behind-the-scenes [[learning-analytics|analytics]] versus direct learner-facing feedback. In the first, a clinician reads the output before it reaches anyone, and judgment absorbs the instability the missing evidence would have caught. In the second, feedback arrives unmediated and the compensating mechanism is gone. That is why the workload gain stays small: [[human-in-the-loop-ai|supervisor review]] substitutes for validity evidence, and removing the supervisor removes the evidence. With 10 of 13 studies on off-the-shelf models, 12 retrospective and all single-institution, nothing in the base offers a substitute.

What follows is oversight without a supervisor in the loop: automated reproducibility monitoring, systematic bias testing, version-tracked output validation — continuous operations rather than certifications, because updates change scoring behavior and the historical model state may be unreachable.

## The review is subject to its own finding

Two models screened and a record needed both to reject it before exclusion, a defensible design that still cannot verify the reasoning behind its own decisions: the [[explainable-ai|transparency]] gap it reports. The authors note that version drift between stages could have altered inclusion decisions.

## What this means for practice

- **Clerkship directors.** Keep the supervisor between model and learner until reproducibility and bias evidence exists for that tool and task. Before adoption, require repeated runs on identical inputs with an agreement statistic and subgroup comparison by training level and language background. AI here assists observation; it does not replace it.
- **Program directors writing procurement terms.** Ask for reproducibility data across versions and the model's version history; an opaque update cycle cannot supply the stability a [[longitudinal-research|longitudinal]] record assumes.
- **Faculty developers.** Teach raters to treat fluent AI feedback as an unverified claim; [[hallucination-risk|fabricated findings]] and sentiment penalties against women and gender-neutral language are detectable by a reader who looks.
- **Accreditation bodies.** Add continuous validity monitoring to what a program must show for AI-assisted assessment, as fairness evidence is for high-stakes testing.

## Limitations

- Four databases, excluding Embase, CINAHL and PsycINFO, so nursing and allied-health work may be missed; English-language only, from 2022.
- No formal quality appraisal, consistent with [[meta-analysis-systematic-review|scoping review]] method: the counts record whether evidence of a kind exists, not whether it is good.
- Every study was single-institution and 12 of 13 retrospective, which limits claims about live deployment.
- AI-assisted screening and extraction are exposed to prompt sensitivity and model drift, without human-review [[benchmark|benchmarks]]. One author co-authored an included study; his verification was checked independently.

## Citation

Kondo, T., Miura, S., Kataoka, Y., Yakura, H., Nishigori, H., & Donkers, J. (2026). [*Towards responsible AI in workplace-based assessment: a scoping review using Downing’s framework*](https://doi.org/10.1080/0969594X.2026.2736631). *Assessment in Education: Principles, Policy & Practice*.