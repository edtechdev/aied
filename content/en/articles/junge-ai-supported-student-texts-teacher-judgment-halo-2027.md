---
title: "Assessing AI-Supported Student Texts: Teachers’ Judgment Accuracy, Source Identification, and Halo Effects"
created: "2026-12-25T07:39:28-05:00"
updated: "2026-12-25T07:39:28-05:00"
published: "2026-12-23"
type: article
authors: ["Fynn Junge", "Julian F. Lohmann", "Johanna Fleckenstein", "Stefan D. Keller", "Jens Möller"]
venue: "Learning and Instruction"
doi: "10.1016/j.learninstruc.2026.102524"
source_url: "https://doi.org/10.1016/j.learninstruc.2026.102524"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [language learning]
level: [secondary]
audience: [administrators, assessment designers, assessment professionals, instructors, researchers]
foundations: [teacher-ai-competency, teacher-role]
pedagogy: [scaffolding]
technology: [generative-ai, llm]
assessment: [ai-detection, evaluative-judgment, learning-gains, rubrics]
sources: ["raw/papers/junge-ai-supported-student-texts-teacher-judgment-halo-2027.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Junge et al. (2027) asked whether in-service teachers can tell when a student essay has been improved by [[generative-ai|generative AI]] and whether they judge the result fairly. In an online experiment, 196 teachers rated original English essays by German and Swiss secondary students beside revisions that ChatGPT produced from three prompts: a plain request to improve the text, an adaptive request to stay close to the student's wording, and a didactic request that specified argumentative structure. Teachers rated every revision higher than the original on language, structure, and content, and the didactic texts scored highest. Trained experts agreed, though teachers were harsher on language. Their [[evaluative-judgment|judgments]] also carried a halo: strong language lifted ratings of structure and content. [[ai-detection|Source identification]] was uneven, with originals recognized far more reliably than lightly revised drafts. Polished prose can hide thin argument, so [[teacher-ai-competency|teacher assessment skills]] matter.

## Key Findings
1. **AI revisions outscored the originals on every dimension.** Teachers gave all three revision types higher language, structure, and content ratings than the drafts, and trained experts agreed.
2. **The didactic prompt produced the strongest texts.** Revisions that followed criteria for argumentative structure earned the highest ratings from both groups, while the adaptive prompt matched the minimal one on quality.
3. **Teachers rated language more harshly than experts did.** They rated language lower for every text version, but for structure and content the gap appeared mainly in the unrevised student essays.
4. **Language quality acted as a halo.** Expert language scores predicted teachers' structure and content ratings more strongly than the matching expert scores did, while content produced no halo.
5. **Source identification was weak for lightly revised texts.** Teachers correctly labeled 64.5% of AI revisions overall, and minimal and adaptive revisions hovered near chance.
6. **Detectability rose with the size of the rewrite.** Didactic revisions, which changed content and organization, were recognized most often, while originals were easier to spot than any revision.

## Three prompts, one set of student essays
The texts were 100 authentic argumentative essays from the MEWS corpus, written by grade 11 English learners in Germany and Switzerland on two TOEFL-style prompts. Each was revised by a large [[llm|large language model]], ChatGPT version gpt-4-0613, under one of three prompts. The minimal prompt asked only for better quality; the adaptive prompt for minimal changes and simple beginner vocabulary; the didactic prompt for a relevance statement, weighed arguments, and a stated position at the end.

Three trained assistants scored every text on the TrACE [[rubrics|rubric]], a seven-point scheme for language, structure, and content. Each teacher rated six texts on the same scales and guessed whether the source was human or AI.

Similarity checks confirmed the ordering: adaptive closest, didactic most distant. Teachers and experts rated all three revisions above the originals on every dimension, and the didactic prompt came out best. The adaptive prompt kept the student's wording while matching the minimal prompt on quality, a trade-off between quality and closeness to the draft. The authors treat such a revision as a model text, a [[scaffolding|scaffolding]] device students can compare with their own draft.

## When language quality carries the judgment
Teachers were consistently stricter than trained raters on language, in originals and in every revision type. For structure and content they were stricter mainly on the unrevised student texts; once a text had been revised, their ratings sat close to the experts'. The authors point to an expert blind spot: experienced teachers may compare novice writing against an implicit standard, which depresses ratings of unpolished drafts but not polished ones. That makes the [[teacher-role|teacher's role]] as judge more demanding.

Teachers also failed to keep the dimensions apart. Evaluative judgments of structure and content were predicted by the expert language score even after the matching score was included. For content, the expert language score was a stronger predictor than the expert content score. Fluent surface language has become a powerful cue, because models improve language most and the gain is easy to see. A teacher shown near-perfect phrasing may relax the scrutiny a thin argument deserves.

## Revised texts are not so easy to spot
Teachers did better than chance at telling originals from revisions, but only just. They correctly labeled about two-thirds of the AI revisions and close to nine in ten originals. Accuracy tracked how far the model had moved the text: didactic revisions were caught most often, while minimal and adaptive revisions slipped past roughly two teachers in five.

If an essay improves because a model reworded it, the finished product no longer certifies independent writing, and it says nothing about whether the student could repeat the improvement alone. The authors recommend reading AI-supported writing as a process: keep the draft, the prompt, the revision, and the student's reflection. They are careful about [[learning-gains|learning gains]], since the study rated finished products rather than students revising them.

## What this means for practice
- **Instructors.** Score language, content, and structure separately, and ask students to point to the sentence that earns each mark.
- **Assessment designers.** Require the draft, the prompt, and the revision when AI help is allowed, and grade the process, not the final text alone.
- **Faculty developers.** Run calibration sessions on paired original and AI-revised essays from the same student, using expert ratings as anchors.
- **Administrators.** Do not treat detection as proof: a well-written essay is weak evidence of authorship or learning, so policy should rest on process evidence.

## Limitations
- Only three fixed prompts were tested; other wording would produce different quality gains and detectability.
- Revisions were generated directly by ChatGPT, so the study models revision products rather than students prompting, choosing, and editing.
- Teachers rated anonymous texts without knowing the author, unlike a classroom where prior performance is known.
- Similarity was measured with embeddings, with no qualitative analysis of what changed.
- In-service teachers from the United States and United Kingdom rated grade 11 German and Swiss L2 English essays, limiting generalization.

## Citation

Junge, F., Lohmann, J. F., Fleckenstein, J., Keller, S. D., & Möller, J. (2027). [*Assessing AI-Supported Student Texts: Teachers’ Judgment Accuracy, Source Identification, and Halo Effects*](https://doi.org/10.1016/j.learninstruc.2026.102524). *Learning and Instruction, 108*, 102524. https://doi.org/10.1016/j.learninstruc.2026.102524
