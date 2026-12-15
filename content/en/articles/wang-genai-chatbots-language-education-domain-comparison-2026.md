---
title: "Mapping General-Purpose Generative Artificial Intelligence (GenAI) Chatbots in Language Education: A Systematic Domain-Based Comparison"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
published: "2026"
doi: "10.1111/modl.70104"
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [language learning]
level: [adult learning]
audience: [instructors, researchers, curriculum designers]
pedagogy: [scaffolding, sociocultural-learning]
technology: [generative-ai, llm, conversational-ai, multimodal, speech-and-voice-technologies, prompt-engineering]
assessment: [feedback, ai-feedback-quality]
foundations: [theories-and-frameworks, teacher-role]
methods: [ai-ed-evaluation, quantitative-research]
confidence: high
evidence_context: educational
sources: ['raw/papers/wang-genai-chatbots-language-education-domain-comparison-2026.md']
connected_concepts: [generative-ai, llm, multimodal, scaffolding, ai-feedback-quality, speech-and-voice-technologies, ai-ed-evaluation]
connected_articles: [ai-interlocutor-l2-spoken-dialogue, ai-chatbots-efl-conversational-skills-saudi-2026, ai-elementary-language-education-review-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang, Walsh, and Palmer (2026) tested a set of general-purpose [[conversational-ai|chatbots]] on beginner German tasks across reading, writing, listening and speaking, scoring accuracy, clarity, [[scaffolding|scaffolding]], interactivity, [[adaptive-learning|adaptivity]] and [[multimodal|multimodality]]. Readiness was not a property of the tool: reading and writing were comparatively stable, while listening and speaking swung between unusable and fluent-but-unhelpful. No chatbot was uniformly strong or weak; the same platform could sit at the top on reading accuracy and fall apart on listening scaffolding. The authors argue that a program should ask which skill, task and modality a tool is trusted with, not whether a chatbot is ready. Their instrument is reusable, with prompts, [[rubrics|rubrics]] and per-run scores deposited. Tools handled surface corrections, but lost accuracy and clarity as tasks moved to discourse and audio. The evaluation used text and uploaded audio rather than [[speech-and-voice-technologies|live voice]], involved no learners, and describes default configurations at one moment in late 2025.

## Key Findings

1. **Readiness varied by condition, not by product.** No chatbot was uniformly strong or weak; the same platform could sit at the top on reading accuracy and collapse on listening scaffolding.
2. **Text tasks were stable; audio tasks were not.** Reading and writing stayed within narrow ranges across runs, while listening and speaking varied widely across tools and repeats.
3. **Accuracy fell as task complexity rose.** Surface corrections held up, but discourse-level judgment, task alignment and sociopragmatic convention did not hold reliably at all.
4. **Clarity collapsed for beginners once audio was involved.** Answers used vocabulary above the level and switched between German and English without warning or explanation.
5. **Scaffolding was strong for writing and weak for speaking.** Many tools gave example sentences before a speaking task but little pronunciation support during it.
6. **Tools repaired garbled input but ignored stated confusion.** They reconstructed degraded speech well, yet rarely treated "I don't understand" as a cue to clarify.
7. **Adaptivity and multimodality stayed at the surface.** Adjustments were mostly repetition or simplification, and multimodal help was often additive rather than integrated with the task.

## How the chatbots were tested

Thirteen general-purpose chatbots were selected through a [[meta-analysis-systematic-review|PRISMA-style]] product screen: app stores, Google results, Product Hunt and an AI leaderboard, filtered for general-purpose language support, public availability in Australia, store rating and recent updates. Each was tested in its default or free-tier configuration, since automatic model routing is part of what a learner receives. Tasks were aligned to beginner German descriptors and reviewed by three experienced [[teacher-role|language teachers]]; each prompt was run three times per tool across four skills and six domains, giving 936 scored evaluations. Evaluation used web text and uploaded audio; live voice was used only observationally.

## What the six domains showed

Accuracy split by skill. Recognition-style reading judgments could be perfect, while writing judgments that required interpreting a task and producing usable [[feedback|feedback]] never were. The recurring failure was local-global inconsistency: a tool could identify a fact correctly and then contradict it in its overall verdict. Clarity failures were about fit to level rather than fluency; answers assumed vocabulary a beginner did not have, and unmarked code-switching left a learner unsure which language was teaching which. Eleven of the thirteen tools corrected a correct lowercase German pronoun after a salutation comma, and the wrong corrections came with confident explanations.

Scaffolding was strong where the task could be decomposed on paper and weak where support had to follow an unfolding audio stream. Speaking support arrived before the task as example sentences; phonological guidance was rare. Interactivity showed the sharpest split between capability and [[pedagogy|pedagogy]]: tools reconstructed badly degraded input well, yet rarely responded to explicit uncertainty, producing fluent continuations instead. Adaptivity meant repetition or simplification rather than diagnosis of a learner state, and multimodal output was mostly additive -- a link, a color, a table -- not coordinated with the moment of use.

## Why this is not a ranking

The authors are explicit that the scores are diagnostic profiles of platform configurations at one point in time, not fixed model capability. Outputs are non-deterministic, some cells varied widely across three runs, and three runs cannot establish stability. The agreement statistics measure consistency between raters, not consistency across runs. Two evaluation windows matter: product screening in September 2025 and testing in late November and early December 2025. [[language-learning|Language-learning]] [[benchmark|benchmarks]] of knowledge and reasoning miss sustained interaction, contingent feedback and attention to form, which is where these domain scores diverge. No [[learners|learners]] took part, so the study measures the support a tool produces, not [[learning-gains|learning gains]].

## What this means for practice

- **Instructors.** Start where the evidence is steadiest -- reading and writing -- and treat listening and speaking as experimental until you have tested them on your own audio and learners.
- **Instructors.** Teach predictable error patterns: the lowercase-pronoun case, confident wrong corrections and unmarked language switching. A short verification habit protects beginners from internalizing bad feedback.
- **Instructional designers.** Build audio work around human verification. Do not make a single chatbot the only source of feedback on listening or pronunciation.
- **Policymakers.** Ask vendors for skill-level evidence, not an overall readiness claim, and audit procurement across the tasks the tool will actually be used for.
- **Researchers.** Reuse the six-domain, three-run protocol with blind second rating as an [[ai-ed-evaluation|evaluation instrument]] for other languages and levels.

## Limitations

- One language at one level: beginner German aligned to the A1 format. Results may not transfer to other languages, levels or contexts, and the non-English choice is both a strength and a scope limit.
- Evaluation used web text and uploaded audio; live voice, image and video input were not tested systematically.
- Default and automatic settings route between underlying models, and platform updates mean the profiles describe late-2025 configurations, not durable properties.
- Three runs per cell is thin for non-deterministic systems; the authors note wide variation and say more runs are needed.
- Adaptivity had only moderate agreement between raters, and classification used majority rule rather than per-turn coding.
- No learners were involved; tasks were researcher-designed, so the study measures support produced, not learning, uptake or classroom effects.

## Citation

Wang, Y., Walsh, S., & Palmer, E. (2026). [Mapping General-Purpose Generative Artificial Intelligence (GenAI) Chatbots in Language Education: A Systematic Domain-Based Comparison](https://doi.org/10.1111/modl.70104). *The Modern Language Journal*.
