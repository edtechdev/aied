---
title: "Interplay effects of AI feedback and individual differences on learners’ emotional responses"
created: "2026-12-21T13:55:32-05:00"
updated: "2026-12-21T13:55:32-05:00"
published: "2026-03-23"
type: article
authors: ["Li Xiangming", "Wei Wei"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13937-x"
source_url: "https://doi.org/10.1007/s10639-026-13937-x"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [writing education]
level: [higher ed, graduate]
audience: [instructors, instructional designers, educational technology developers, assessment designers, researchers]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning]
technology: [generative-ai]
assessment: [feedback, feedback-literacy, formative-assessment]
sources: ["raw/papers/xiangming-interplay-effects-feedback-individual-differences-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, anxiety-and-stress, feedback, feedback-literacy, formative-assessment, generative-ai, quantitative-research, self-regulated-learning, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Li and Wei (2026) asked how the purpose and focus of [[generative-ai|generative AI]] feedback interact with learners' writing proficiency and [[feedback-literacy|feedback literacy]] to shape emotional responses to [[feedback|feedback]] on scientific writing. Sixty-six first-year [[graduate-education|postgraduate]] students in two intact classes at a Chinese [[higher-ed|university]] worked with a chatbot over two weeks, producing repeated responses across three feedback purposes (evaluative, suggestive, descriptive) and two foci (form and content), then rated their emotions on a [[formative-assessment|formative assessment]] scale. A [[quantitative-research|quantitative]] hierarchical regression found that the nested models all predicted positive emotional responses, though individual differences carried most of the signal and feedback literacy was the most consistent predictor. No model predicted negative emotional responses, although paired comparisons found higher scores for evaluative prompts on positive surprise and for form-focused prompts on boredom. The authors draw the implications for learners' feedback literacy and the wider [[ai-literacy|AI literacy]] agenda, arguing that students who can judge AI comments and manage their reactions are better placed to use them for [[self-regulated-learning|self-regulated learning]].

## Key Findings
1. Feedback literacy and self-reported writing proficiency together predicted all three positive emotional responses.
2. Feedback literacy was the more consistent predictor, significant for positive engagement, emotional empathy and positive surprise; writing proficiency predicted positive engagement only.
3. Adding feedback purpose improved prediction only for positive surprise, where evaluative feedback scored highest and descriptive feedback lowest.
4. Feedback focus added no significant prediction once individual differences and feedback purpose were in the models.
5. No model predicted the two negative emotional responses, and no individual predictor reached significance for them.
6. Paired comparisons found modest differences by type: evaluative, form-focused feedback drew more positive surprise and more boredom than alternatives.

## Individual differences did most of the predictive work

The design crossed three feedback purposes (evaluative, suggestive, descriptive) with two foci (form-based, content-based), and each of the 66 students rated five emotion categories on a 5-point scale after each condition, for 396 responses. Model 1 entered self-rated writing proficiency and [[feedback-literacy|feedback literacy]], each a single item with means of 3.32 and 3.50. Feedback literacy predicted all three positive states (t = 2.65 for positive engagement, t = 5.63 for emotional empathy, t = 4.65 for positive surprise); writing proficiency predicted positive engagement only (t = 4.73). Model 1 returned R² values of 0.13, 0.10 and 0.06. The discussion reads the proficiency effect as [[writing-education|academic writing]] self-efficacy and relabels the self-rating as academic performance, though the survey asked only how proficient students believed their report writing to be.

## The feedback-type effects are narrow

Model 2 added feedback purpose and Model 3 added feedback focus. Purpose reached significance only for positive surprise (t=−2.12, p < 0.05), with evaluative feedback highest and descriptive lowest; focus reached none. R² for positive surprise rose from 0.06 to 0.07, an added contribution the authors put at 1%. The models for boredom and high-arousal negative states were non-significant throughout, for boredom F (2,393) = 1.60, p = 0.20 in Model 1. Feedback literacy showed p = 0.08 for boredom, which the authors call a trend.

## Why form-focused evaluation may bite

With purpose held constant, form-based prompts drew more boredom than content-based prompts under evaluative feedback (t = 3.05, d = 0.38) and more high-arousal negative states under suggestive feedback. Within form-based reports, evaluative prompts drew more positive surprise than suggestive (t = 2.90, d = 0.36) or descriptive prompts (t = 2.85, d = 0.35), and more boredom than descriptive prompts (t = 2.37, d = 0.29). The authors call these medium effects, though their table sets medium at 0.50. Their explanation is plausible: an AI evaluator about as good as writing instructors produces agreement rather than surprise, while form-focused verdicts on grammar can read as nitpicking that ignores the argument students wanted judged.

## What the study adds

The study separates feedback purpose from focus in one design, a distinction that work on [[formative-assessment|formative assessment]] often blurs, and measures five emotional states rather than a positive-negative valence. Prior research had linked AI feedback to lower [[anxiety-and-stress|anxiety]] and higher motivation, rarely comparing prompt types head to head. Two limits stand out. Treating 396 responses from 66 learners as independent ignores clustering by student, and the justification that repeated measures never used the same response addresses item dependence rather than learner dependence. Responses were also self-reported immediately after each interaction, so the design captures reactions to feedback, not durable effects on [[self-regulated-learning|self-regulated learning]], [[student-engagement|engagement]] or writing quality.

## What this means for practice
- **Instructors.** Treat evaluative, form-focused AI comments as high-arousal material: they produced the most positive surprise and the most boredom, so pair them with content-level explanation.
- **Educational technology developers.** Let learners choose the feedback purpose and focus instead of defaulting every prompt to grading, since the evaluative frame carried the emotional risk; [[educational-technology-developers|teams building educational tools]] can expose those choices as explicit settings.
- **Instructional designers.** Build students' feedback literacy before scaling AI feedback: it predicted all three positive emotions, while writing proficiency predicted positive engagement only.
- **Assessment designers.** Name the purpose of each AI feedback prompt in the task brief, because the same form-focused comment changes meaning depending on whether it grades, suggests or describes.
- **Researchers.** Model repeated responses within learners with multilevel methods and judge effect sizes against the benchmark the source table prints.

## Limitations
- The sample was 66 postgraduate engineering students in two intact classes at one research university in China, so generalization is limited.
- The study ran for two weeks; the authors note that longer periods are needed to see whether negative reactions fade or intensify.
- Emotion was self-reported immediately after each interaction, with no interviews, observation or learning outcome.
- Writing proficiency and feedback literacy were single self-report items, and the discussion interprets them as academic performance and self-efficacy, which the instrument did not measure.
- The 396 responses from 66 learners were analyzed as independent observations, and negative emotion scores sat below the scale midpoint, so the null results may reflect limited variance.

## Citation

Xiangming, L., & Wei, W. (2026). [Interplay effects of AI feedback and individual differences on learners’ emotional responses](https://doi.org/10.1007/s10639-026-13937-x). Education and Information Technologies, 31(11), 4091-4113.
