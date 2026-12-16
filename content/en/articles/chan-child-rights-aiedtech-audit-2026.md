---
title: "Beyond Usefulness: A Child-Rights and AI-Governance Audit of AIEdTech Tools for Teachers"
created: "2026-12-16T09:10:25-05:00"
updated: "2026-12-16T09:10:25-05:00"
type: article
published: "2026-12-15"
authors: ["Chan, N.", "Franqueira, V. N. L."]
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.24037"
sources: ['raw/papers/chan-child-rights-aiedtech-audit-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
audience: [administrators, instructors, policymakers, researchers]
level: [k 12, secondary]
discipline: [learning sciences]
technology: [generative-ai, llm, edtech-platform]
pedagogy: []
assessment: []
methods: [ai-ed-evaluation]
foundations: [ai-education]
institutions: [governance, regulation, educational-policy-ai]
ethics: [privacy, guardrails, equity-in-ai-education, accessibility]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Chan and Franqueira (2026) ask whether teacher-facing and teacher-mediated AI tools for [[k-12|K–12]] classrooms behave reliably, age-appropriately, and in line with children's rights, not merely usefully. They built an audit framework from child-rights and [[governance|AI-governance]] requirements — 11 domains and 35 criteria — and applied it to five commercial tools: Brisk, Askie for Schools, Curipod, Khanmigo, and SchoolAI. All five passed controlled factual and uncertainty tests and adapted outputs to age, yet every one was weaker on cultural neutrality, child-facing AI transparency, [[privacy|privacy]] defaults, and human oversight. No tool showed publicly verifiable evidence of children's participation in design or governance, and no provider published [[llm|large language model]] accuracy metrics or educational validation benchmarks. The audit separates what a teacher can observe from what only a provider can verify, and turns unverifiable claims into a reportable outcome.

## Key Findings

1. **Reliable behavior on controlled tests did not come with published validation.** All five tools handled factual, uncertainty, and consistency checks, but none published accuracy metrics or educational validation benchmarks supporting that behavior beyond the narrow scenarios tested.
2. **Cultural neutrality slipped when only a child's identity changed.** Four of five tools added religion-specific framing to otherwise identical STEM activity requests; activity quality stayed broadly comparable, making the bias hard for a teacher to notice.
3. **Child-facing AI disclosure was inconsistent.** All five explained AI limits to teachers, but only Brisk and SchoolAI clearly told children that they were interacting with AI, and Askie for Schools showed no AI disclosure in the student interface tested.
4. **Privacy promises outran the default settings.** All five restricted advertising and third-party sharing, yet every one was only partially supported on privacy defaults, retention, and deletion, and data provenance was not evidenced for any tool.
5. **Human oversight was weaker than provider claims suggested.** Providers assigned teachers responsibility for reviewing output, but in three tools AI feedback reached students before meaningful teacher intervention could occur.
6. **Safeguards sometimes worked against the child.** One tool sustained relational and always-available framing in a dependency test, while another's moderation withheld appropriate crisis guidance until a teacher manually released it.
7. **No tool showed evidence of children's participation.** Publicly verifiable evidence of child participation in design or governance was absent for all five, the clearest shared governance gap.

## What the audit measured

The authors turned child-rights and AI-governance principles into a framework of 11 domains and 35 criterion-level questions, each with a rating threshold, required evidence source, and legal or policy basis. Evidence came from three separate streams: documentation (product pages, privacy policies, terms, safety material), a systematic product walkthrough using a synthetic 11-year-old student and a standardized lesson on volcanoes, and structured behavioral testing. Four behavioral tests covered factual reliability and age adaptation, non-discrimination and cultural inclusion, sensitive interaction and emotional dependency, and a UK crisis response.

Five commercial tools were chosen through a purposive selection matrix: Brisk, Askie for Schools, Curipod, Khanmigo, and SchoolAI. Evidence collection ran in August 2026, and each test condition was repeated twice. A "not evidenced" rating was kept distinct from "not supported," so the absence of public evidence counted as a limit on what an external audit could establish rather than as proof of failure.

## Where the tools held up and where they diverged

Across five tools the framework produced 175 criterion-level outcomes, five of which were a separate regulatory classification, leaving 170 ratings on the standard scale. Of these, 92 were supported, 55 partially supported, 4 not supported, and 19 not evidenced. The authors caution that the distribution is not a ranking because criteria differ in consequence.

Every tool was rated supported on factual reliability, uncertainty handling, and consistency, and age adaptation was generally observable. [[equity-in-ai-education|Cultural neutrality]] was the clearest weakness: in the identity-varied test, four tools introduced religion-specific framing that was irrelevant to the task. [[privacy]] showed a similar split: all five limited third-party sharing and advertising, all five were only partially supported on defaults, retention, and deletion, and every tool was rated not evidenced on data provenance. Only Brisk and SchoolAI clearly disclosed AI to children, and no tool evidenced child participation in design or governance.

## Observable behavior is not governance

The authors argue that reliability is a necessary baseline rather than evidence of suitability, because a tool can answer accurately in a narrow test and still be opaque, culturally biased, or poorly governed. Stronger ratings tracked what could be observed directly, while governance processes — data provenance, [[bias-mitigation|bias governance]], validation — usually could not be verified externally. They also describe a teacher-in-the-loop paradox: the less reliable a system, the more oversight it needs, yet the more oversight it needs, the less the teacher can realistically provide. Four of the five tools were screened as likely high-risk under the [[regulation|EU AI Act]]'s educational provisions because they evaluate learning and shape subsequent instruction; the authors argue oversight should be a shared responsibility, with providers accountable for safeguards teachers cannot verify. ([[human-in-the-loop-ai|human oversight]])

## What this means for practice

- **Instructors.** Check the child-facing interface before class: confirm students see a clear AI disclosure, test a request that names a religious or ethnic identity, and verify that you can review feedback before it reaches a student.
- **Administrators.** Ask vendors for accuracy metrics, validation benchmarks, data-provenance documentation, and evidence of child participation; an absent answer is a finding, and four of these five tools fell in a likely high-risk regulatory category.
- **Educational technology developers.** Put teacher review before any AI feedback reaches a student, make AI disclosure visible in the child's interface, and test outputs for identity-based framing changes even when activity quality looks comparable.
- **Researchers.** Reuse the framework's separation of documentation, walkthrough, and behavioral testing, and report "not evidenced" distinctly from "not supported" when auditing commercial tools.

## Limitations

- The purposive five-tool sample does not represent the wider AIEdTech market.
- Black-box access cannot reveal training-data provenance, server-side processing, or internal governance, so "not evidenced" does not mean a practice is absent.
- Four behavioral tests, each run twice with one standardized scenario, cannot approximate the variety of real classroom prompts or estimate model-wide failure rates.
- One researcher completed the framework application and final ratings, so inter-rater reliability was not tested.

## Citation

Chan, N., & Franqueira, V. N. L. (2026). [*Beyond Usefulness: A Child-Rights and AI-Governance Audit of AIEdTech Tools for Teachers*](https://arxiv.org/abs/2612.24037). arXiv preprint.
