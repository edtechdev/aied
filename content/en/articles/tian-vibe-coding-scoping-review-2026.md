---
title: "A Scoping Review of Vibe Coding and AI-Assisted Programming in University Computing Education"
created: "2026-12-16T17:38:38-05:00"
updated: "2026-12-16T17:38:38-05:00"
type: article
authors: ["Jing Tian"]
venue: "AI in Education"
published: "2026-10-09"
doi: "10.3390/aieduc2040034"
source_url: "https://doi.org/10.3390/aieduc2040034"
sources: ["raw/papers/tian-vibe-coding-scoping-review-2026.md"]
confidence: high
evidence_context: educational
foundations: []
pedagogy: [scaffolding, student-ai-interaction]
technology: [vibe-coding, generative-ai, llm]
assessment: [assessment, academic-integrity]
methods: [meta-analysis-systematic-review]
institutions: []
ethics: []
discipline: [cs education]
level: [higher ed]
audience: [instructors, curriculum designers, researchers, software developers]
page_kind: [synthesis]
research_method: [literature review]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Tian (2026) reports a PRISMA-guided [[meta-analysis-systematic-review|scoping review]] of 37 studies of [[vibe-coding|vibe coding]] and related AI-assisted programming in university computing education, covering work published between 2022 and July 2026. Across five research questions, the reviewed studies show students most often relied on debugging-oriented prompts, common-case testing, and short edit-run cycles, while stronger performance was associated with more exploratory, specification-rich, and evaluative [[student-ai-interaction|interactions with AI]]. Reported outcomes included conceptual learning, programming productivity, and affective benefits, although the review judges the evidence more consistent for engagement and task completion than for durable conceptual gain. Emerging instructional responses — planning with hints, adaptive [[scaffolding]], dual-mode assignments, and process visibility — and redesigned [[assessment]] and [[academic-integrity|integrity]] practices point to the review's central conclusion: educational value depends less on access to AI tools than on how interaction is scaffolded, assessed, and tied to specification, verification, testing, and critical evaluation. This is a scoping review of largely course-specific, often short studies; it offers no causal or long-term evidence, and its evidence base overlaps with existing vibe-coding reviews.

## Key Findings

1. Students typically asked AI tools for a working solution and then entered short edit-run loops, with testing confined mostly to observable program behavior rather than systematic inspection.
2. Stronger course performance was associated with exploratory, specification-rich, and evaluative interaction; weaker students moved directly from the assignment prompt to the generated solution.
3. Reported outcomes clustered around engagement, productivity, and task completion, with conceptual gains tied to AI support built around planning, reasoning, and guided debugging.
4. Beginner-level courses benefited most when AI support withheld complete solutions and prompted students to plan, explain, or critique before code was generated.
5. Assessment redesign emphasized process evidence such as prompt logs, oral explanations, and separate unaided and assisted phases over final code alone.
6. Practitioner accounts and curriculum proposals converge on specification, verification, testing, and review as the competencies AI-assisted coding now demands.
7. The underlying evidence is dominated by undergraduate, introductory, course-specific studies, which limits generalization.

## How the review was conducted

Tian (2026) examined [[generative-ai|generative AI]] coding tools, particularly [[llm|large language models]] used to generate, debug, and revise code. Searches on 7 July 2026 covered Web of Science, Scopus, IEEE Xplore, and the ACM Digital Library, plus arXiv. The 183 records retrieved yielded 118 unique records after deduplication; 68 full texts were assessed and 37 studies met inclusion. The review followed PRISMA reporting for [[meta-analysis-systematic-review|scoping reviews]] and preregistered its protocol on the Open Science Framework.

The evidence is recent and narrow: 33 of the 37 studies appeared in 2025 or 2026, 19 were conference papers, and 7 were preprints. Twenty-four studies involved undergraduates, 15 did not report course level, and 14 did not report prior programming experience. Only 13 studies used the term vibe coding; 22 used the broader label AI-assisted coding and 2 used LLM-assisted coding. One reviewer coded all studies with a codebook piloted on 10; inter-rater agreement was not calculated. Thirty-one studies reported some empirical evidence, most often surveys.

## Interaction, outcomes, and instructional design

The [[student-ai-interaction|interaction]] evidence points to process quality rather than tool access. Students commonly requested an initial solution, executed it, and entered short edit-run loops when it failed. In one video study, 91.7% of prototype tests used common cases, 2.2% used edge cases, and none involved unit testing; another analysis found 78.0% of remediation episodes were pure retesting. Higher-performing students worked in exploratory cycles, whereas lower-performing students went from assignment prompt to generated solution. Detailed specifications correlated with final grade; pasting unprocessed console errors correlated negatively.

Outcomes were more consistent for participation, productivity, and task completion than for conceptual depth. The review classified 21 studies as reporting conceptual learning, 13 programming productivity, and 9 affective outcomes. A randomized study of 122 undergraduates found process-oriented prompts shifted students toward deliberate planning, linked to post-test performance. In one comparison, the AI-assisted group's mean proficiency rose from 24.34 to 34.34 while a human pair-programming group showed no comparable gain; a survey found 51.2% reported no improvement in understanding loops and arrays against 41.5% who did.

Planning-oriented support outperformed open-ended assistance. Among 102 introductory data science students, planning hints drew the most engagement and were the only hint type consistently associated with higher performance. Reasoning-first prompting improved unassisted post-test scores for beginners while advanced students mainly spent less effort, and dual-mode assignments exposed the trade-off between unaided understanding and AI literacy.

## Assessment, integrity, and the shifting competence

[[assessment|Assessment design]] emerged as the main lever for shaping student behavior. One NLP course gave 20% of the grade to code output, 30% to the prompt log, and the rest to critical reflection, with the author noting that students may have used LLMs to write those reflections. Three strategies recurred: complex tasks that resist straightforward generation, separately scored unaided and AI-assisted phases, and diversified evidence such as oral examinations, video code explanations, and journals. On [[academic-integrity|integrity]], nearly two-thirds of students said acceptability depends on the assignment context, and required keystroke logging drew limited acceptance. In a survey of 110 faculty, 73.7% expected more plagiarism but only 2.7% supported a ban.

For [[cs-education|computing education]], an analysis of 57 practitioner videos found code generation faster while bottlenecks shifted to review, testing, security, and architecture. More than 20% of session time went to waiting for responses. Curriculum proposals would have students write specifications and verification suites, keep interaction logs, and supervise coding workflows; the review concludes that [[higher-ed|university]] computing should treat AI-assisted programming as a practice requiring deliberate reasoning and responsible oversight.

## What this means for practice

- **Instructors.** Require a short plan or specification before students prompt for code, since planning hints drew the most engagement and were the only hint type consistently tied to performance.
- **Instructors.** Grade prompt logs, oral explanations, and critiques of generated code, and check those artifacts for AI authorship.
- **Curriculum designers.** Require edge-case and unit tests in AI-assisted tasks; reviewed sessions tested common cases almost exclusively and never wrote unit tests.
- **Program directors.** Permit AI on complex high-stakes tasks and score unaided and AI-assisted phases separately, rather than banning tools few faculty support prohibiting.
- **Researchers.** Compare scaffolded and unscaffolded courses over full terms with shared outcome measures; reviewed studies are too short and heterogeneous to establish causal effects.

## Limitations

- The review synthesizes 37 heterogeneous studies, many using self-report, short interventions, or observation, so it cannot establish causal effects or compare effect sizes.
- A single reviewer coded all studies without independent parallel coding or inter-rater agreement; the piloted codebook improves consistency but is no substitute for double coding.
- The base is skewed toward undergraduate and introductory courses, and documentation is incomplete: 15 studies omitted course level and 14 omitted prior programming experience.
- Seven sources were preprints that may not have been peer reviewed, and terminology is unstable, with only 13 studies using the term vibe coding.
- The search covered English-language journal articles, conference papers, and preprints in selected databases through July 2026, so relevant work may be missing.

## Citation

Tian, J. (2026). [*A Scoping Review of Vibe Coding and AI-Assisted Programming in University Computing Education*](https://doi.org/10.3390/aieduc2040034). AI Educ., 2(4), 34. https://doi.org/10.3390/aieduc2040034
