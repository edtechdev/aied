---
title: "VETTING: A dual-LLM framework for in-loop safety verification via policy isolation in educational AI"
doi: "10.1016/j.caeai.2026.100646"
created: "2026-06-03T04:33:04-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
technology: [generative-ai, llm]
ethics: [pedagogical-safety]
audience: [software developers]
research_method: [system development]
level: [k 12, middle school]
sources: ['raw/papers/caeai-vetting-safety.md']
confidence: medium
page_kind: [framework, evaluation]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Li et al. (2026) report that VETTING: A dual-[[llm|LLM]] framework for in-loop safety verification via policy isolation in educational AI

## Key Findings

- VETTING is a dual-LLM architecture that separates response generation from policy verification: a generator LLM produces responses and a separate verifier LLM checks them against safety policies at runtime.
- In an in situ deployment with 151 [[secondary-education|middle school]] students in a writing activity, VETTING detected safety violations with high precision and recall: human audit confirmed 50 true positives against 3 false positives, with an estimated 4.8 violations missed.
- The deployment was associated with an estimated 91.2% reduction in inappropriate content exposure, at the cost of a rise of about a fifth in token usage; median response latency on verification-triggered turns more than doubled, from 2.9 s to 6.6 s.
- Across 1250 student–[[student-ai-interaction|AI interaction]] turns, only 51 turns triggered verification, concentrated in 25 conversations; the presence of risky keywords in prompts raised the odds of verification failure more than fourfold.
- The work documents a taxonomy of student boundary-testing behaviors observed during authentic classroom use: eight violation categories, led by Romantic or Intimate Relationship Themes, then Inappropriate or Mature Topics, with students frequently rephrasing or escalating prompts after verification failures.
- Policy isolation keeps policy specifications hidden during interaction, making circumvention attempts monitorable and auditable rather than embedded in prompts.
- An [[open-source|open source]] Python implementation of the framework is available.

## Study Design & Method

Educational AI systems increasingly rely on large language models to support student writing and inquiry, yet enforcing safety and instructional constraints during open-ended, multi-turn interaction remains challenging. Existing approaches commonly embed such constraints within conversational prompts or rely on static filtering; over time these approaches may become sensitive to user interaction, making it difficult to monitor and audit when students are able to circumvent or otherwise attempt to violate the measures. VETTING instead separates response generation from policy verification and applies explicit policy checks at runtime, illustrated through a grounded instantiation that enforces instructional and safety constraints without exposing policy specifications during interaction. The evaluation ran in a middle school classroom during a structured, timed writing activity: 190 students in grades 6–8 were given 45 minutes to write a 500-word essay on the advantages and disadvantages of [[ai-education|AI in education]], and 151 of them interacted with the [[conversational-ai|chatbot]]. Every candidate response was checked by the verification layer before release; failed responses triggered an iterative rewrite loop bounded at three attempts before a fallback response was issued. Evaluation combined analysis of student–AI interaction behavior, human audit of verification outcomes against a thematic codebook, characterization of computational overhead, and a retrospective comparison with a single-LLM embedded-policy baseline.

## What this means for practice

- **Program designers.** Adopt policy-isolated runtime verification for student-facing systems instead of embedding safety rules in the system prompt: a retrospective comparison found that 35.3% of the violations VETTING intercepted would still have produced student-visible responses under embedded [[prompt-engineering|prompting]], positioning separated verification as the higher-control design point for minors and developmentally sensitive content.
- **Program designers.** Budget explicitly for the overhead, which is modest because verification fires rarely: the estimated 91.2% reduction in inappropriate content exposure cost a rise of about a fifth in token usage and more than doubled median latency on the turns that triggered verification.
- **Instructors.** Prepare classroom guidance from the eight-category taxonomy of boundary-testing behaviors observed in authentic use — led by Romantic or Intimate Relationship Themes, then Inappropriate or Mature Topics — because students frequently rephrased or escalated prompts after verification failures.
- **Program designers.** Keep policy specifications hidden during interaction so circumvention attempts stay monitorable and auditable, and treat risky keywords in prompts as a prioritization signal, since their presence raised the odds of verification failure more than fourfold.
- **Administrators.** Plan human oversight alongside automated checks: only about one in twenty-five student–[[student-ai-interaction|AI interaction]] turns, concentrated in one conversation in six, triggered verification, so verifier-based [[pedagogical-safety|safeguards]] in [[human-in-the-loop-ai|human-in-the-loop]] deployments complement rather than replace instructor review.

## Limitations

- The taxonomy is exploratory rather than fully validated: the categories were developed through collaborative discussion and then applied by a single annotator, so formal inter-rater reliability metrics could not be computed.
- Recall estimates come from a sample-based audit of interactions that passed the guardrail, so the confidence intervals are wide because violations have a low base rate.
- The evaluation sits inside one middle school writing activity centered on AI in education, which may shape both what students typed and which violations appeared.
- It was not designed as a direct empirical comparison against strengthened prompt-based safeguards, and the retrospective baseline does not reproduce live-interaction dynamics.

## Citation

Li, H., Zhang, S., & Botelho, A. F. (2026). [*VETTING: A dual-LLM framework for in-loop safety verification via policy isolation in educational AI*](https://doi.org/10.1016/j.caeai.2026.100646).
