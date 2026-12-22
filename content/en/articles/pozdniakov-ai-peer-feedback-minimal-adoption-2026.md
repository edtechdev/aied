---
title: "AI assistance in peer feedback provision: Pedagogically sound, but minimally adopted"
created: "2026-11-29T07:42:00-05:00"
updated: "2026-12-22T07:40:10-05:00"
type: article
authors: ["Pozdniakov, S.", "Brazil, J.", "Banihashem, S. K.", "Noroozi, O.", "Gašević, D.", "Sadiq, S.", "Khosravi, H."]
published: "2026"
venue: "Computers & Education, 248 (2026), Article 105591"
source_url: https://doi.org/10.1016/j.compedu.2026.105591
doi: "10.1016/j.compedu.2026.105591"
sources: ['raw/papers/pozdniakov-ai-peer-feedback-minimal-adoption-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [design and evaluation study]
page_kind: [evaluation]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, educational technology developers, researchers]
discipline: [information technology]
technology: [generative-ai, llm, human-in-the-loop-ai, edtech-platform, prompt-engineering]
pedagogy: [scaffolding, student-ai-interaction, student-engagement]
assessment: [peer-assessment, feedback, feedback-literacy, ai-feedback-quality, evaluative-judgment, formative-assessment, feedback-uptake]
foundations: [human-ai-collaboration, agency, ai-literacy]
ethics: [hallucination-risk]
methods: [quantitative-research, qualitative-research, mixed-methods-research]
connected_concepts: [peer-assessment, feedback, feedback-literacy, ai-feedback-quality, human-ai-collaboration, student-ai-interaction]
connected_articles: [ai-peer-feedback-l2-writing-engagement-2026, ai-peer-feedback-stem-teacher-education-2026, ai-feedback-literacy-assessment-as-learning-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
---

> **Synthesis:** Pozdniakov and colleagues added a human-led [[generative-ai|GenAI]] assistant to the [[peer-assessment|peer feedback]] step of a learnersourcing [[edtech-platform|platform]]. Students drafted [[peer-assessment|peer feedback]] first, then received a short strengths-and-suggestions review from GPT-4o mini, and could revise or submit unchanged. Across 433 [[undergraduate-education|undergraduates]] and 7670 feedback instances in one semester-long course, the [[feedback|feedback]] was positive in tone, well structured, and mostly accurate, yet it moved very few students. Only 9% (690) of instances were revised after it appeared. Students acted more often when the assistance was less accurate or less positive, which suggests they treated it as a correction notice rather than a [[scaffolding|scaffold]] for their [[feedback-literacy|feedback literacy]].

Peer feedback pays off only when students can say something specific about another student's work, and training and rubrics are hard to run consistently at scale. The promise of [[llm|an LLM]] here is modest: not to write the feedback, but to nudge the student who just wrote it.

## Key Findings

- **The assistance met most of its own quality criteria.** In 304 hand-coded instances, 65% (N = 198) were fully correct; a separate specificity coding rated 55% (N = 333) excellent, with 7% (N = 41) unspecific and 38% (N = 234) somewhat specific.
- **Justification was the weak dimension.** 36% (N = 222) gave no reason why a suggested change would help, the dimension the prompt left implicit.
- **Almost nobody revised.** Of 7670 feedback instances, 690 (9%) were edited after the assistant appeared and 6980 were submitted unchanged.
- **Students acted when the assistant looked wrong.** Ignored instances scored higher on correctness, while weaker specificity in the strengths section and a less positive tone drew revision.
- **Revisions went to suggestions, not praise.** In the 148 revised sessions, the first move was to edit suggestions in 49% of cases, against 28% for strengths.
- **The course gave no reason to comply.** Feedback was graded for completion, nothing needed the revision, and suggestions sat in a sidebar rather than the text.

## How the assistance was built

The platform, a learnersourcing tool used by over 60,000 students in 250+ courses, already asked students to rate a peer's resource and then write feedback under three prompts: what is good, how it can be improved, further comments. The assistant appeared only after that draft was submitted, so the student's own words were the only input. The resource itself was not shown to the model.

The team wrote a three-shot prompt for GPT-4o mini at near-zero temperature, with HTML instructions forcing a strengths section and a suggestions section, and a 250-token cap to keep replies short. Multi-turn chat was disabled, and a banner told students to check the output. Only 63 helpfulness ratings were submitted, so the study leans on logs.

## What the assistance produced

A typical response ran 91 words (SD = 41.36), about 19 words per sentence, at a Flesch Reading Ease score of 40. Tone stayed positive, with a mean sentiment score of 0.90 (SD = 0.15), warmer in the strengths section (0.78) than in suggestions (0.70).

Scope leaned on how the feedback was written rather than its subject matter. Strengths comments addressed feedback effectiveness in 79% of instances (N = 6059), disciplinary content in 16% (N = 1227), and writing clarity in 5% (N = 384). Suggestions ran 57% (N = 4372) feedback effectiveness, 40% (N = 3068) writing guidance, and 3% (N = 230) content-specific advice. With no access to the resource, the model could only judge the feedback as a piece of writing.

Coding of 304 instances (4% of the total, from 196 students) found 65% fully correct and 7% (N = 22) completely incorrect. Failures were mostly accuracy errors, then context misunderstanding, and least often fabrication.

## Who acted on it, and why

A stratified sample with equal acted-on and ignored cases showed what separated them. Correctness was significantly higher in ignored instances (H(1) = 25.54, p = 0.00, η² = 0.081), a medium effect. Specificity of the strengths section (H(1) = 5.97, p = 0.015, η² = 0.016) and sentiment (H(1) = 4.38, p = 0.04, η² = 0.011) were also higher in ignored instances, with small effects.

Accurate, specific, cheerful advice was the advice students scrolled past. A correct summary of what they already wrote removes the reason to edit; partially wrong advice looks like something that needs fixing, and students with limited [[ai-literacy|AI literacy]] may act without checking.

In the 148 revised sessions, the first move was to revise suggestions (49%, N = 73), then strengths (28%, N = 41), then open comments (23%, N = 34).

The course design also worked against adoption. The learnersourcing activity counted toward 10% of the final grade, but peer feedback was graded for completion, so a student could submit the draft unchanged, and instructor norms around the tool were not established.

## What this means for practice

- **Instructors.** Require a revision step rather than inviting one. A completion grade and a single-pass task gave students no reason to comply.
- **Instructional designers.** Make the revision consequential by grading it or linking it to the next task, and teach students to judge a suggestion before applying it.
- **Educational technology developers.** Put suggestions in the text as proposed edits, and log accept, reject, and rewrite so uptake reads as a decision rather than a click.
- **Researchers.** Measure what a revision changed, not only whether one happened. A rephrased sentence and a rebuilt argument both count in a log, and they differ for learning.

## Limitations

- No comparison was made between resources with and without the assistance, so the study cannot show an effect on the work or on learning.
- Only the student's feedback went into the prompt, so the thin content-specific advice reflects input design as much as model capability.
- The analysis did not control for the original feedback's quality, length, or sentiment, or for students' prior knowledge, so revision decisions are confounded.
- The researchers counted any edit as [[feedback-uptake|feedback uptake]], which treats a token rephrase and a substantive rewrite alike.
- One [[higher-ed|university]], one course, and one prompt limit generalization, and no demographic or prior AI experience data were collected.

## Citation

Pozdniakov, S., Brazil, J., Banihashem, S. K., Noroozi, O., Gašević, D., Sadiq, S., & Khosravi, H. (2026). [*AI assistance in peer feedback provision: Pedagogically sound, but minimally adopted*](https://doi.org/10.1016/j.compedu.2026.105591). *Computers & Education*, 248, Article 105591.
