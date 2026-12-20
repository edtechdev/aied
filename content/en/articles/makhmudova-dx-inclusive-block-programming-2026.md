---
title: "The DX+ conceptual framework for AI-supported inclusive block programming in higher education"
created: "2026-12-20T15:11:30-05:00"
updated: "2026-12-20T15:11:30-05:00"
published: "2026"
type: article
authors: ["Dilnoza Khaytmirzayevna Makhmudova"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1902352"
source_url: "https://doi.org/10.3389/feduc.2026.1902352"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [cs education, information technology, learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, curriculum designers, researchers]
foundations: [learning-design, theories-and-frameworks]
pedagogy: [cognitive-load-theory, scaffolding]
technology: [generative-ai, llm, intelligent-tutoring, adaptive-learning]
ethics: [accessibility, assistive-technology, inclusive-learning, neurodiversity, equity-in-ai-education]
institutions: [educational-policy-ai]
sources: ["raw/papers/makhmudova-dx-inclusive-block-programming-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [accessibility, assistive-technology, cognitive-load-theory, cs-education, educational-policy-ai, higher-ed, inclusive-learning, intelligent-tutoring, neurodiversity, scaffolding, self-efficacy, universal-design-for-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Makhmudova (2026) proposes DX+, a conceptual design framework for an AI-supported visual block-programming environment aimed at higher-education students with dyslexia. It integrates [[cs-education|block-based programming]], [[universal-design-for-learning|Universal Design for Learning]], and code-oriented [[llm|large language models]], strands the author argues have been developed in isolation. DX+ is specified as four interacting layers: an [[inclusive-learning|inclusive]] presentation layer with configurable typography, spacing, color, and synchronized text-to-speech [[assistive-technology|assistive technology]]; a block-programming canvas; a deterministic single-source transpiler that renders one block program into Python, C++, and Java; and an adaptive tutoring module built on a parameter-efficiently fine-tuned code model and restricted to hints rather than complete solutions. Using Uzbekistan as a case, Makhmudova positions DX+ against Scratch, Blockly, MakeCode, hybrid block-text editors, and GitHub Copilot, arguing that no existing system combines dyslexia-oriented presentation, multi-target code generation, and scaffolded AI [[intelligent-tutoring|tutoring]]. Because the framework is not implemented, the paper offers comparative analysis and conceptual criteria stated so that each could fail, presenting anticipated benefits as design hypotheses.

*This page summarizes a conceptual paper. It reports no new data: DX+ is a proposed, unimplemented design framework, and its appraisal is an internal conceptual review against the author's own criteria rather than an empirical test.*

## Key Findings

1. **Syntactic failure is the design target:** the author argues that text-dense, syntax-sensitive environments overload the decoding and working memory of students with [[neurodiversity|dyslexia]], and that syntax-valid blocks protect early [[self-efficacy|self-efficacy]].
2. **Presentation is configurable rather than prescribed:** typography, spacing, color, and synchronized read-aloud are options learners combine, because evidence for dedicated "dyslexia fonts" is weak and responses vary.
3. **The transpiler is deliberately not the AI:** one block program maps deterministically to an abstract syntax tree and then to idiomatic Python, C++, or Java, with correctness checked by unit tests.
4. **The AI tutor is a scaffold, not an oracle:** it is intended to explain, prompt, and detect misconceptions, with generation constrained to hints and explanations grounded in the learner's current program.
5. **The claimed novelty is the combination:** the author concedes that block-to-text movement exists in MakeCode and hybrid editors, so DX+ is the integration of presentation, localization, transpilation, and tutoring rather than a new technique.

## Four layers with distinct jobs

DX+ passes artifacts through four layers, separated because they carry different risks. The presentation and block layers follow [[cognitive-load-theory|cognitive load theory]] and [[accessibility|accessibility]] evidence: learners configure typography, spacing, color, and synchronized speech, then connect blocks only in valid configurations, with generated source and blocks shown side by side. The transpiler is rule-based, so its output can be unit-tested. The tutor is probabilistic, so it carries separate safeguards — constrained decoding, program-grounded explanations, and a hints-only [[educational-policy-ai|policy]] — that keep [[scaffolding|scaffolding]] from becoming answer delivery. DX+ is explicitly not bidirectional; Droplet and Stride already round-trip blocks and text, so the claim is a one-directional, single-source multi-target pipeline.

## Configurable by design, not gated by diagnosis

Makhmudova uses Uzbekistan as a concrete case: English-language text tools dominate, no Uzbek-language inclusive programming tool was identified, and national policy prioritizes IT training. Population prevalence estimates far exceed formally diagnosed rates in [[higher-ed|higher education]] computing cohorts, so DX+ is configured by the learner rather than gated behind a diagnosis. The author also declines to claim automatic transfer to other neurodivergent profiles, treating broader use as a design principle rather than a validated claim. Localization goes beyond interface translation to Uzbek block labels in Latin and Cyrillic scripts, trilingual hints, and alignment with curriculum priorities, while the abstract syntax tree and keyword structure stay identical across display languages.

## Novelty in the combination

The comparative analysis is candid about what already exists. MakeCode moves between blocks and text and targets embedded and K–12 settings; Droplet and Stride offer fuller round-tripping; Copilot generates code for professionals; Scratch and Blockly are used by children or developers. None combines dyslexia-oriented presentation, a tutoring module, localization, and higher-education multi-language output. The author therefore treats block-to-source generation as a component, not a contribution, and rests the claim on integration.

## Criteria that could fail

The framework is appraised against five criteria — internal coherence, theoretical grounding, pedagogical relevance, inclusivity, and implementation plausibility — each with a stated failure condition. Makhmudova grades links as established evidence (syntax-valid blocks, read-aloud, configurable typography), reasoned inference (synchronized code display, graded hints), or untested hypothesis (the claim that the combination helps dyslexic learners more than novices generally). A future study is sketched around syntactic error rates, a [[self-efficacy|self-efficacy]] instrument, blocks-to-text convergence, and learner ratings of presentation options, but none are reported.

## What this means for practice

- **Instructional designers.** Use the four-layer split as a design checklist: keep deterministic code generation separate from probabilistic tutoring, and specify which layer produces which artifact before committing to a tool.
- **Faculty developers.** Budget for localization review: Uzbek and Russian hints are intended to be template-anchored and human-reviewed against curated references before classroom use — the author's most demanding component.
- **Researchers.** Evaluate the configured combination rather than a single accommodation, since the author does not claim DX+ mechanisms are exclusive to dyslexia and typography evidence is heterogeneous.
- **Administrators.** Feasibility rests on on-premise, single-GPU deployment and alignment with Digital Uzbekistan – 2030, so infrastructure planning belongs in any pilot.

## Limitations

- No empirical validation: the framework is proposed but not implemented, and the criteria are applied as an internal conceptual appraisal.
- Presentation accommodations have heterogeneous effects, so future work should test whether the configured combination helps dyslexic learners specifically versus learners generally.
- AI tutoring can foster over-reliance, and the balance between hints and complete solutions requires empirical tuning.
- Multilingual hint generation is the largest feasibility risk: the chosen code model is English- and code-centric, and Uzbek is low-resource with two scripts, so hint quality needs validation before classroom use.
- The review is narrative rather than systematic, with no screening protocol, and the author urges future samples to combine self-report with formal diagnosis where available.

## Citation

Makhmudova, D. K. (2026). [The DX+ conceptual framework for AI-supported inclusive block programming in higher education](https://doi.org/10.3389/feduc.2026.1902352). Frontiers in Education, 11, 1902352.
