---
title: "A game-changer for qualitative research: artificial intelligence as an efficient tool for analyzing student conceptions about microplastics"
created: "2026-12-21T16:30:09-05:00"
updated: "2026-12-21T16:30:09-05:00"
published: "2026-03-12"
type: article
authors: ["Justus Braune", "Cathérine Conradty", "Franz X. Bogner", "Jürgen Paul"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1770878"
source_url: "https://doi.org/10.3389/feduc.2026.1770878"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [qualitative-research]
discipline: [science education]
level: [higher ed]
audience: [researchers, instructors]
foundations: [misconceptions]
pedagogy: [prior-knowledge]
technology: [generative-ai, prompt-engineering]
sources: ["raw/papers/braune-game-changer-qualitative-artificial-intelligence-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [educational-nlp, generative-ai, hallucination-risk, higher-ed, human-ai-collaboration, llm, misconceptions, prior-knowledge, prompt-engineering, qualitative-research, science-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Braune et al. (2026) tested whether a [[generative-ai|generative AI]] model can carry out the qualitative content analysis of student [[misconceptions|conceptions]] and [[prior-knowledge|prior knowledge]] that research teams usually do by hand, without losing validity. Directed by [[prompt-engineering|iterative prompts]], ChatGPT-4o and ChatGPT-o1-preview built and then applied a categorization system to four open questions about microplastics from bachelor students in [[higher-ed|higher education]] at two German universities. Two human experts coded the same material, and Cohen's kappa compared agreement within and between raters, including two independent model runs. The model-generated categories largely matched the human system, and the two model runs classified consistently, reaching kappa values up to 0.96, above the agreement recorded for the human coders. The authors read this as evidence that [[qualitative-research|qualitative]] analysis of large open-response sets can be valid, reliable and faster, and as a route to routine classroom use. The qualification is methodological: the result depends on a refinement loop between prompts, categories and anchor examples, agreement measures consistency rather than meaning, and the output still needs expert review.

## Key Findings

1. The category system the model generated largely matched the one two human experts built.
2. Two independent runs of one model sorted responses into the same categories with very high agreement.
3. Agreement between the two GPT versions was only moderate, below each model's agreement with itself.
4. Agreement between a human coder and the newer reasoning model was moderate to almost perfect.
5. Reliability fell sharply in categories with few responses or vague definitions.
6. The model kept to the intended simplicity of the coding scheme where human coders over-interpreted justifications.

## How the comparison was built

Students (median age 21.00 years, ranging from 18 to 29; 60% female) answered an anonymous online questionnaire on microplastics. Most were pre-service teachers (83.81%), 16.19% were [[science-education|studying science]], and 74.57% of the teachers-to-be specialized in grammar schools. Four open questions covered the term's meaning, sources of information, household sources, and perceived danger.

Prompts did the category work in stages: one for a deductive system drawn from literature, one for an inductive system built from the responses, and one for a mapping table of categories, subcategories, definitions and anchor examples. Experts and a GPT writing-critical tool reviewed the output, low-frequency subcategories were merged, and the scheme was fixed. Sorting used a dedicated GPT "categorizer" and a separate o1 preview run, with an "Other" category for unassignable answers.

Reliability was Cohen's kappa by cross-tabulation in SPSS 29.0, read against the McHugh scale. Both GPT versions are [[llm|large language models]] reached through the ChatGPT Plus interface, whose temperature is not exposed. The design crossed two model versions, two human coders, two runs per model, and one human against one model run.

## Where the model agreed and where it diverged

Agreement was strongest on the newest model: for the first question, intra-rater reliability of GPT-4o was almost or equal to 1. Agreement between GPT-4o and GPT-o1 ranged from 0.137 to 0.642, and between GPT-4o and a human from 0.071 to 0.662. Human against GPT-o1 ran from 0.712 to 1.0, and human-human agreement from 0.45 to 0.90.

Size and visibility drew 144 mentions, and about 16% of first-question responses fitted no category. Media led sources of information with 105 and school or university followed at 64, with kappa of 0.939 for the three frequent categories and 0.540 for general knowledge (19). Cosmetics and personal care (96) and food packaging (92) dominated household sources, with kappa above 0.820 across all eight categories. On danger, 37.89% called microplastics very dangerous and 59.63% dangerous, and justifications leaned on harmfulness (113) over accumulation and long-term effects (53), with kappa from 0.687 to 0.855.

Where agreement sagged, the cause was visible: small categories were brittle, and vague wording troubled both parties. Human coders also read nuances into justifications that respondents had not stated, while the model kept to the scheme as written.

## What the study adds, and the tensions inside it

Both inductive and deductive routes produced usable systems, and pairing model speed with human judgment makes analysis of large response sets realistic, the authors argue. They present the model as a partner rather than a replacement, note that [[hallucination-risk|hallucinations]] cluster in deductive and difficult classification steps and resemble human coding errors, and recommend an API deployment with an explicitly set temperature. Against established qualitative software, ChatGPT serves conceptual design where MAXQDA serves rigorous execution.

Models needed no training while human coders did, though high agreement within a session partly reflects how the model regenerates answers. The work extends [[educational-nlp|educational natural language processing]] on coding open responses, and the model is presented as a complement to expert [[human-ai-collaboration|collaboration]].

## What this means for practice

- **Researchers.** Run the model inside an explicit loop: supply definitions and anchor examples, keep an "Other" category, compare two runs, and report agreement.
- **Instructors.** A short open-response prompt at the end of a lesson, run through a free model, can map where a class stands before the next session, if the teacher checks it against subject knowledge.
- **Faculty developers.** Because the models needed no training, preparation time shifts toward prompt design and quality control.
- **Assessment designers.** Watch small categories: one differently coded answer moved reliability substantially when a category held few responses.

## Limitations

- The sample was university students at two German universities, mostly pre-service teachers; pupils, serving teachers and the general public remain untested.
- Only microplastics and four open questions were analyzed; the authors call for other topics and broader samples.
- Coding ran through a commercial web interface with no exposed temperature, and results depend on that version and prompt wording.
- The human benchmark rested on two expert coders, and agreement summarizes consistency rather than validity.
- Related studies report inconsistent outputs and errors, so the authors insist on design, monitoring and quality control.

## Citation

Braune, J., Conradty, C., Bogner, F. X., & Paul, J. (2026). [A game-changer for qualitative research: artificial intelligence as an efficient tool for analyzing student conceptions about microplastics](https://doi.org/10.3389/feduc.2026.1770878). Frontiers in Education, 11, 1770878.
