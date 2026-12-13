---
title: "Mapping General-Purpose Generative Artificial Intelligence (GenAI) Chatbots in Language Education: A Systematic Domain-Based Comparison"
created: "2026-12-13T09:40:00-05:00"
updated: "2026-12-13T09:40:00-05:00"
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
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang, Walsh, and Palmer (2026) put 13 general-purpose chatbots through a standardized language-learning test bench in beginner German and find that [[generative-ai|generative AI]] support is not ready or unready in general but reliable in some conditions and unreliable in others. They score every tool on four skills across six domains (accuracy, clarity, [[scaffolding|scaffolding]], interactivity, adaptivity, [[multimodal|multimodality]]), three runs per combination, for 936 scored evaluations. Reading and writing behave like stable, mostly text-bound tasks; listening and speaking behave like volatile ones in which tools either cannot process the input at all or answer fluently without teaching anything. The paper's contribution is the instrument and the reframing: pedagogical readiness is a condition-dependent capacity of a tool-in-a-task, not a property of a product, and the practical question is which skill, task, and modality a tool is being trusted with.

## Key Findings

1. **Readiness varies by condition, not by tool.** No chatbot was uniformly strong or weak: the same platform could sit at ceiling on reading accuracy and collapse on listening scaffolding, which is why the authors refuse a single ready/not-ready verdict and score each tool per skill and per domain.
2. **Text tasks are stable, audio tasks are not.** Reading and writing stayed within narrow ranges across runs and tools, while listening and speaking showed far greater cross-run and cross-tool spread. The authors separate technical failure (input not processed, coded as could not process) from pedagogical failure (a response produced but no usable learning support), and both appear in the audio conditions.
3. **Accuracy drops as task complexity rises.** Several tools reached ceiling in reading accuracy and none did in writing; surface work such as lexical identification and basic grammar correction held up, while discourse-level judgment, task alignment, and sociopragmatic convention did not. Eleven of the 13 tools "corrected" a correct lowercase *ich* after a salutation comma, and the wrong corrections arrived with confident explanations.
4. **Clarity collapses for beginners once speech is involved.** Text feedback often supplied English glosses and staged comments, but listening and speaking answers used vocabulary and dense syntax far above A1 (for example *Pädagogin*), and tools switched between German and English without marking why. Only Perplexity consistently attached pronunciation support such as audio playback and phonetic guidance.
5. **Scaffolding is phase-skewed rather than absent.** Nearly every tool scored at ceiling for writing scaffolding and most did for reading, but speaking support was front-loaded (example sentences before the task) and listening support was generic preparation or post-hoc explanation. Phonological guidance was rare across the 39 speaking evaluations, and in a follow-up live-voice test only 3 of 30 responses identified the correct detail.
6. **Interactivity recovers meaning but misses confusion.** Tools reconstructed badly degraded input well, inferring *Pommes* from "pom… something?" and reading blended English-German utterances. The same tools rarely treated explicit uncertainty ("I don't understand", a bare question mark) as a cue to clarify or repair, and instead produced fluent continuations that signaled understanding without resolving the problem.
7. **Adaptivity and multimodality stay at the surface.** Adjustments were mostly simplification, repetition, or template reassurance rather than calibrated diagnosis of a learner state, and multimodal output frequently failed to function pedagogically: color-coded feedback arrived as markup code, and audio support was not temporally aligned with the recording.

## How the thirteen tools were selected and scored

Selection follows a PRISMA-style flow, but the population is products. The team searched four app stores (App Store, Mac App Store, Google Play Store, Microsoft Store) with the terms "AI chatbot" and "Generative AI chatbot", then added Google Search and ZDNET results, the top 50 Product Hunt entries under AI chatbots, and the full LifeArchitect.ai leaderboard. Screening ran from 10 to 17 September 2025. A chatbot was included if it ran its own [[llm|model]] rather than wrapping or aggregating others, was publicly available in Australia, was general-purpose with language support, and held an average store rating of at least 3.5 with an update inside the previous 12 months; 13 tools survived. The set runs from ChatGPT and Claude through Gemini, Copilot, Grok, DeepSeek, Qwen, Mistral Le Chat, Perplexity, Meta, Pi, Reka, and Z.ai, each entered at its default or free-tier configuration, because "Auto" routing is itself part of what a learner meets.

Evaluation took place in late November and early December 2025 through web interfaces, using text and uploaded audio rather than live voice so that speech recognition, devices, and room conditions would not add variance; live voice was used only observationally. Prompts were aligned to CEFR descriptors and reviewed by three experienced language teachers, and each prompt was run three times per tool to average out model variability. Six domains, each with two scored dimensions, over four skills and three runs produce the 936 evaluations. A second rater blind-scored 271 trials, which is 43 percent of the sample in the four interpretive domains and 29 percent of the whole dataset, with disagreements at or above 20 percentage points triggering a backward trace. Agreement was excellent for clarity (ICC 0.979) and interactivity (ICC 0.941), good for scaffolding (ICC 0.836), and moderate for adaptivity (ICC 0.679). Scores are reported as within-domain percentages with no composite index, and the prompt set, rubrics, and per-run scores are deposited on Figshare.

Because the screening population is products rather than papers, this is a systematic comparison rather than a meta-analysis: there is no bibliographic database and no publication-date window behind it. The two windows that matter are the screening dates, 10 to 17 September 2025, and the evaluation dates, late November and early December 2025, and the archived corpus is 13 tools with 936 scored responses, not a set of studies.

## What the six domains showed

Accuracy and clarity carry the quality of instructional output. Accuracy split cleanly by skill: recognition-style reading judgments could be perfect while writing judgments, which require interpreting a task and generating usable [[feedback|feedback]], never were. The recurring failure was local-global inconsistency, where a tool identified a fact correctly and then contradicted it in its holistic verdict — Meta noting that the post office closes on Saturday afternoons and still marking a sentence about buying stamps on Saturday afternoon as correct. Clarity failures were about fit to level rather than fluency: answers read well but assumed vocabulary a beginner does not have, and code-switching was unmarked, so a learner could not tell whether the tool was teaching in German or teaching German in English. Gemini's attempt at pronunciation contrast was itself wrong, since *Sohn* begins with /z/ in standard German.

Scaffolding, interactivity, and adaptivity carry mediated learning. Scaffolding was strong where the task could be decomposed on paper and weak where support has to follow an unfolding audio stream. Interactivity showed the sharpest dissociation between capability and pedagogy: robust repair of garbled input, almost no response to declared non-understanding. Adaptivity was typed into linguistic, pedagogical, affective, and task-focus adjustments, and the low-adaptive pattern was consistent — repeat the explanation or hand over the answer. Multimodality, the sixth domain, asks whether modes are integrated with the skill and moment of the task, and mostly they were additive: a link, a color, a table, an audio icon, not a coordinated mediation.

## Why this is not a ranking

The authors are explicit that the numbers are diagnostic profiles of platform configurations at one point in time, not measurements of fixed model capability. Outputs are non-deterministic, standard deviations above 50 percentage points appear in some cells, and three runs per cell cannot establish stability; the ICCs measure agreement between raters, not consistency across runs. That caution is the substantive argument against benchmark-style claims: MMLU and GPQA-style tests measure knowledge and reasoning under standard conditions, while language learning needs sustained interaction, contingent feedback, and attention to form, which is precisely where the domain scores diverge. A program that reads only the overall "readiness" of a model will therefore misjudge what a beginner actually receives.

## What this means for practice

- **Instructors.** Start where the evidence is steadiest: reading and writing tasks, where runs were stable and feedback was often well staged, and treat listening and speaking as experimental until you have tested them on your own audio and your own learners.
- **Instructors.** Teach the error patterns rather than trusting the tool: the lowercase-*ich* case, confident wrong corrections, and unmarked language switching are predictable, so a short verification habit protects beginners from internalizing bad feedback.
- **Curriculum designers.** Build audio work around human verification. Do not make a single chatbot the only source of feedback on listening or pronunciation when phonological support appeared in only a handful of the 39 speaking evaluations.
- **Educational technology developers.** The gap between capability and pedagogy is the product opportunity: on-demand hints that a learner can open, explicit statements of uncertainty, and feedback that is aligned to the moment in the audio rather than attached afterward.
- **Researchers and evaluation leads.** The six-domain, three-run protocol with blind second rating is reusable as an [[ai-ed-evaluation|evaluation instrument]] for other languages and levels, and the deposited rubrics make it cheaper to run than a new benchmark.

## Limitations

- The evidence covers one language at one level: beginner German aligned to the Goethe-Zertifikat A1 format. The authors warn that results may not transfer to other languages, proficiency levels, or learning contexts, and the English-centric training data of these models makes the non-English choice both a strength and a scope limit.
- Evaluation used web-based text and uploaded audio. Live voice interaction, image input, and video input were not tested systematically, so claims about spoken interaction rest on a small observational follow-up rather than a full condition.
- Model configurations are moving targets. Default and "Auto" settings route between underlying models, and platform updates during the evaluation window mean the profiles describe November and December 2025 configurations, not durable model properties.
- Three runs per tool-skill-domain cell is thin for non-deterministic systems; the authors note that standard deviations above 50 percentage points indicate substantial variation and that more runs would be needed to characterize ranges.
- Adaptivity has the weakest measurement base: agreement between raters was only moderate (ICC 0.679), and the four-category adjustment scheme was applied through a majority-rule classification rather than a full per-turn coding.
- No learners were involved. Tasks were researcher-designed and the study had no human participants, so it measures the support a tool produces, not learning gains, uptake, or classroom effects.

## Citation

Wang, Y., Walsh, S., & Palmer, E. (2026). [Mapping General-Purpose Generative Artificial Intelligence (GenAI) Chatbots in Language Education: A Systematic Domain-Based Comparison](https://doi.org/10.1111/modl.70104). *The Modern Language Journal*.
