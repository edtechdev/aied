---
title: "Reusable skill files vs. chat-based prompting: implications for the digital-first university"
created: "2026-12-24T09:14:58-05:00"
updated: "2026-12-24T09:14:58-05:00"
published: "2026-12-23"
type: article
authors: ["Sahar Riyad Hamzah", "Riyad Yousif Hamzah"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1984324"
source_url: "https://doi.org/10.3389/feduc.2026.1984324"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, faculty developers, assessment designers, administrators, educational technology developers, researchers]
pedagogy: [bloom-taxonomy]
technology: [generative-ai, llm, prompt-engineering]
assessment: [assessment, automated-question-generation, rubrics]
sources: ["raw/papers/hamzah-reusable-skill-files-assessment-generation-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Hamzah and Hamzah (2026) compared reusable Claude Skill files with equivalent instructions pasted into a chat for generating [[bloom-taxonomy|Bloom's Taxonomy]]-aligned [[assessment|assessments]]. Across 150 quiz sets from three Claude models, guided conditions improved cognitive alignment over no guidance, detailed guidance beat vague guidance, and pasted instructions scored higher than stored Skills overall. When the analysis was restricted to Skill runs that actually triggered, detailed Skill guidance performed equivalently to pasted guidance within a pre-set margin. Trigger failures clustered on the smallest model, and the authors frame reusable guidance as a route to institutional consistency rather than superior single outputs.

## Key Findings

1. **Guidance raised Bloom alignment.** All four guided conditions scored higher on Bloom alignment than the no-guidance control; control quizzes averaged about three of six levels and few items at Analyze or above.
2. **Detail mattered more than delivery.** Detailed instructions outperformed vague ones by roughly one to two points, while task execution stayed high under every condition.
3. **Pasted prompts beat stored Skills overall.** On the full dataset, pasted guidance scored higher on Bloom alignment than the same guidance stored as a Skill, at both detail levels.
4. **Triggered detailed Skills reached equivalence.** Restricting analysis to runs where the Skill actually fired, detailed Skill guidance was equivalent to pasted guidance within a one-point margin.
5. **Trigger failures hit the smallest model.** Three of the 30 detailed Skill runs never fired, all on Haiku; those quizzes scored like no-guidance control and lacked Bloom tags.
6. **One triggered run still failed.** A single Opus run recorded a Skill trigger but produced mostly recall-level items without tags, showing activation and application are separate.
7. **Judges agreed strongly.** Two independent LLM judges rated 150 quizzes five times each, with high agreement on item levels but moderate agreement on the Bloom alignment band.

## The experiment

The authors tested [[automated-question-generation|automated question generation]] by producing 150 quiz sets on one topic, managing digital transformation, using a fixed prompt that requested seven multiple-choice and three short-answer questions. Each quiz was produced in a fresh chat session with memory and extended thinking disabled. Three Claude generator models were crossed with conditions: detailed Bloom's guidance or vague guidance, delivered either as a pasted chat instruction or as a stored Claude Skill file, plus a no-guidance control. That produced fifteen conditions with ten quizzes each. The detailed instructions specified cognitive-level distribution, question structure, distractor quality, answer labeling, and marking guidance; the vague condition only named a range of Bloom levels.

Two independent judge models, Claude Opus-5 High and GPT-5.6 Sol, scored every quiz blind to condition on an analytic [[rubrics|rubric]] with three dimensions: Task Execution, Presentation, and Bloom Alignment, each on a 0-to-9 scale. Each judge rated each quiz five times, yielding 1,500 judge calls in total. Judges rated the cognitive demand an item actually made rather than trusting its printed Bloom label. Agreement between judges was high for item levels (weighted kappa 0.93) and lower for the Bloom alignment band (0.73); each judge's repeat-call reliability was 0.96.

## What moved: alignment, detail, and the Skill gap

Control quizzes scored 3.14 to 3.48 on Bloom alignment, while guided conditions ranged from 4.87 to 8.57. Detailed chat guidance rose 4.07 points over control with the Claude judge and 5.43 with GPT-5.6, and all 30 detailed chat quizzes landed in the "Good" band. Detailed guidance beat vague guidance by roughly one to two points in both delivery channels. Task execution was high everywhere (8.20 to 8.99), while presentation quality separated the conditions: vague guidance produced lower presentation scores, driven by the smallest model restarting question numbering midway through nearly every quiz.

Across the full dataset, pasted guidance outscored the Skill at both detail levels, by about 0.9 points for detailed guidance and about 1.1 points for vague guidance on the Claude judge. For detailed guidance, the gap shrank to 0.50 and 0.27 points once only Skill runs with a recorded trigger were included, inside the pre-set one-point equivalence margin. Vague Skills stayed lower even after trigger filtering: their outputs carried Bloom tags in about 72% of responses against 97% for pasted guidance, and a smaller share of items reached Analyze or above. Three detailed Skill runs never triggered, all on Haiku, and a separate Opus run triggered yet produced mostly remember-level items without tags. Detailed Skills required explicit specification of requirements, the authors conclude, and [[prompt-engineering|prompting]] detail mattered more than [[llm|LLM]] delivery architecture.

## What reusable guidance can and cannot do

The authors distinguish the quality of pedagogical guidance from the channel that carries it. Stored Skill files did not improve individual outputs over well-designed pasted prompts, but they preserve detailed instructional logic for reuse across courses, faculty, and repeated workflows. They also stress that trigger reliability varies by model tier and that recorded activation does not guarantee the model applied the instructions. For digital-first [[higher-ed|universities]], the paper argues, reusable guidance could support consistent assessment generation, documented teaching workflows, and faculty collaboration, but only if the guidance is detailed and the institution checks how reliably it fires. Task execution and presentation should be judged separately from cognitive alignment, because a quiz can satisfy the basic request while asking mostly recall questions.

## What this means for practice

- **Instructors.** Spell out the cognitive-level distribution, question structure, distractor quality, and answer-key expectations in any AI assessment prompt, then check the actual cognitive demand of each item rather than its label.
- **Assessment designers.** Score generated assessments on separate dimensions, especially Bloom alignment, instead of one overall quality judgment, and keep a sample of items for [[human-in-the-loop-ai|human review]].
- **Faculty developers.** Treat shared Skill files as a way to standardize detailed guidance across a department, not as a quality upgrade over careful prompting, and test trigger reliability before relying on them.
- **Administrators.** Version and document shared guidance, and monitor whether it is being applied rather than assuming a stored file guarantees compliance.
- **Educational technology developers.** Show users whether instructional guidance was triggered and applied, and surface per-item cognitive-level checks.

## Limitations

- The experiment used one topic, one item mixture, one Claude account, and three Claude model tiers, and tested multiple-choice and short-answer generation only.
- Evaluation relied on two LLM judges with no human expert raters, so the scores show compliance with an operational rubric rather than pedagogical validity.
- The study did not measure student learning, faculty adoption, workload, or institutional quality assurance, so the organizational benefits remain proposed.
- Trigger and application status were recorded from model metadata, with some runs unrecorded and one triggered Opus run unexplained.
- The findings are specific to the 2026 Claude model generation and web interface, and may not hold for other platforms or newer model versions.

## Citation

Hamzah, S. R., & Hamzah, R. Y. (2026). [*Reusable skill files vs. chat-based prompting: implications for the digital-first university*](https://doi.org/10.3389/feduc.2026.1984324). *Frontiers in Education*, 11, 1984324.
