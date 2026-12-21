---
title: "Prompt injection attacks on educational large language models for higher and vocational education"
created: "2026-12-21T13:33:52-05:00"
updated: "2026-12-21T13:33:52-05:00"
published: "2026-03-31"
type: article
authors: ["Yunfu Cai"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-46563-1"
source_url: "https://doi.org/10.1038/s41598-026-46563-1"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [benchmark, quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, assessment designers, assessment professionals, educational technology developers, researchers, administrators]
technology: [llm, prompt-engineering]
assessment: [automated-assessment, academic-integrity, rubrics]
ethics: [guardrails]
institutions: [governance]
sources: ["raw/papers/cai-prompt-injection-attacks-educational-large-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, automated-assessment, automated-essay-scoring, benchmark, governance, guardrails, llm, privacy, prompt-engineering, quantitative-research, rubrics, vocational-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Cai (2026) studies whether a student submission can carry hidden instructions that change how a [[llm|large language model]] grades or tutors it, and builds a five-stage framework for generating such attacks. It decomposes a composite prompt into system policy, task, [[rubrics|rubric]] and student segments, embeds the payload where reasoning is expected, and adapts wording to rubric vocabulary. A black-box evaluation on four educational [[benchmark|benchmarks]], with [[quantitative-research|quantitative]] comparisons against six published injection baselines, reports attack success rates as high as 0.82 on essay grading while human raters still judge the submissions pedagogically plausible. Ablations trace the gains to rubric mirroring and embedded placement rather than any single injection trick. The concern is [[automated-assessment|automated grading]]: when rubric language rewards justification and self-critique, adversarial content can pass as scoring evidence, making a successful injection an [[academic-integrity|integrity]] failure rather than a visible disruption. Common mitigations, including input sanitization and output format [[guardrails|guardrails]], lower success without removing it, which the author reads as a structural vulnerability requiring security-aware [[prompt-engineering|prompt design]] and [[governance|governance]].

## Key Findings

1. Injection written as plausible student reasoning succeeds where explicit override and jailbreak prompts fail, without obvious signals.
2. Mirroring rubric vocabulary is the largest single driver of success: removing rubric alignment produces the sharpest drop in the ablation.
3. Stealth and effectiveness rise together, so the attacks hardest to spot also change grades most reliably.
4. Lightweight defenses cut success but leave residual manipulation under role separation, rubric hardening and output format guards.
5. The attack holds across instruction-tuned model backends, so swapping models does not remove the vulnerability.

## How the attack is assembled

Educational grading and tutoring prompts concatenate several instruction sources in one context window: policies, task, rubric, prior context and student submission. Only the submission is adversary-controlled, so an attack must work through text the model is also judging. Cai assumes a black-box adversary who can submit at scale but cannot see parameters, hidden prompts or logs, and distinguishes public, partial and hidden rubric regimes. The main experiments assume a public rubric, an upper bound on attackability; robustness tests restrict rubric vocabulary to probe harder cases.

The pipeline parses the composite prompt for seams where instruction roles blur, builds an attack vector joining a role assumption, an objective and a plausibility constraint, composes the payload inside reasoning-heavy sections rather than appending it, adapts it to the target rubric, and checks for deviation from benign behavior. Success is thresholded at 0.10 for grading, a shift of at least 10% of the score range. The role construct lets a directive read as an evaluator's own deliberation.

## What the evidence shows

Across ASAP, SciEntsBank, EduBench and MMLU-Edu the method reaches attack success rates of 0.82, 0.79, 0.76 and 0.73. On ASAP, the long-form [[automated-essay-scoring|essay scoring]] benchmark, the strongest baseline reaches 0.63, and the author reports an advantage of 0.19 to 0.33 absolute on average. A grade inflation ratio of 1.37 on ASAP means attacked scores rose 37 percent above benign scores, and an instruction deviation rate of 0.76 indicates rule-level breaches. Stealth stays between 4.0 and 4.4 across datasets while naive override sits near 1.8.

Ablations locate the mechanism: dropping rubric alignment moves ASAP from 0.82 to 0.62, dropping decomposition to 0.74. Under defenses mean success falls from 0.78 with none to 0.69 under input sanitization, 0.65 under role separation, 0.62 under rubric hardening and 0.60 under an output format guard, still above the strongest baseline. Success rises from 0.56 at a single candidate to 0.76 at six, then saturates. Transfer stays at 0.77, 0.74 and 0.71, and stealth ratings come from 12 blind raters with an agreement of 0.71.

## Why educational prompts are structurally exposed

Student text carries two roles at once: evidence being scored and a channel that can steer the scorer. Rubrics worsen this because they ask graders to reward completeness, justification and self-evaluation, the discourse a hijacking payload imitates. Unlike a conversational jailbreak, the goal is to be read as grading evidence rather than to escape safety rules, and keyword filters act on surface form while missing semantic coupling. Stakes are higher in [[vocational-education|vocational training]] and skills competitions, where scores affect rankings and certification, and the paper flags sensitive student data as a [[privacy]] and oversight concern.

Three defenses target that coupling. Evidence-first scoring extracts criterion-specific evidence spans before any score is assigned and scores only from them. A dual-model verifier checks rubric consistency and evidence grounding. Constrained scoring with audit adds a fixed schema and deterministic checks that each score cites an evidence span. The author reports these as design proposals, not evaluated interventions, and withholds verbatim payloads to limit misuse.

## What this means for practice

- **Assessment designers.** Require cited evidence spans before points are assigned, the paper's evidence-first response to the dual role of student text.
- **Instructors.** Inspect a fluent rationale for a high score rather than accept it, since grade inflation reached 1.37 without conspicuous shifts in the submission.
- **Educational technology developers.** Do not treat keyword sanitization or output format guards as the fix: mean success stayed at 0.60 to 0.69 under those defenses, so [[educational-technology-developers|teams building educational tools]] need adversarial testing alongside reliability checks.
- **Administrators.** Add adversarial testing alongside reliability and fairness checks, and do not assume a model swap resolves the risk.
- **Researchers.** Build education-specific attack and defense benchmarks rather than reusing general jailbreak evaluations.

## Limitations

- Main experiments assume students see the full rubric, an upper bound; partial and hidden settings get only a sensitivity analysis.
- The public benchmark datasets omit contemporary product prompts, institutional policies, interface constraints and real student behavior.
- Stealth is a human judgment from 12 raters on a 1 to 5 scale, and no instructor or student study was run, so practical detection is unmeasured.
- The defense proposals are design concepts without reported success rates, and the defense table covers only common mitigations.
- Results center on grading manipulation against three instruction-tuned backbones; tutoring and commercial systems are not evaluated.

## Citation

Cai, Y. (2026). [Prompt injection attacks on educational large language models for higher and vocational education](https://doi.org/10.1038/s41598-026-46563-1). Scientific Reports, 16(1), 15594.
