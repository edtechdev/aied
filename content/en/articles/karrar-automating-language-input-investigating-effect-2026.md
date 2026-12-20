---
title: "Automating language input: investigating the effect of AI-generated contextual flashcards delivered via Anki on EFL learners’ sentence-level fluency"
created: "2026-12-20T17:08:15-05:00"
updated: "2026-12-20T17:08:15-05:00"
published: "2026-08-17"
type: article
authors: ["Romila Karrar Farh Karrar", "Abbas Hussein Abdelrady", "DafaAllah Osman Omer Ibrahim", "Mowafg Masuwd", "Raad Abdulkareem Nsaif", "Khuloud Alouzi", "Mohamed Hmouma", "Tasnim Zeat", "Salem Hussin Ramadan Aladi", "Bushra Alfallah"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1862047"
source_url: "https://doi.org/10.3389/feduc.2026.1862047"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed, undergraduate]
audience: [instructors, researchers, curriculum designers, assessment designers]
pedagogy: [retrieval-spacing-interleaving]
technology: [generative-ai, adaptive-learning]
assessment: [oral-assessment]
sources: ["raw/papers/karrar-automating-language-input-investigating-effect-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, cognitive-load-theory, generative-ai, higher-ed, language-learning, oral-assessment, prompt-engineering, quantitative-research, retrieval-spacing-interleaving, rubrics, speaking-and-presentation, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Karrar et al. (2026) tested whether AI-generated contextual flashcards scheduled through Anki improve English as a foreign language learners' sentence-level fluency. Working with 60 [[undergraduate-education|undergraduates]] at the [[higher-ed|University]] of Zawia in Libya, the authors ran a [[quantitative-research|quasi-experimental]] pre-test and post-test control group study in which one group used [[adaptive-learning|adaptive]], [[generative-ai|AI-generated]] sentence cards for [[retrieval-spacing-interleaving|spaced retrieval]] while the other received traditional vocabulary instruction. It frames the intervention through [[language-learning|second language acquisition]] theory, combining the Input Hypothesis, the Noticing Hypothesis, and cognitive accounts of retrieval practice and spacing. The experimental group improved substantially more than the control group on an [[oral-assessment|analytic speaking test]], and the authors read the large between-group difference as evidence that contextualized AI input plus retrieval supports fluency. The finding is qualified by the small convenience sample, short study window, bundled treatment, and unresolved reporting inconsistencies. The contribution is to move AI flashcard research beyond vocabulary recognition toward sentence production.

## Key Findings
1. Learners who practiced with AI-generated contextual flashcards through Anki improved from pre-test to post-test on the sentence-level fluency measure.
2. The control group also gained, but its improvement was smaller than the flashcard group's and the post-test gap favored the experimental condition.
3. Gains appeared on the composite fluency score and on the accuracy and complexity components scored alongside it.
4. The authors attribute the advantage to contextualized input combined with retrieval practice and spaced repetition rather than to isolated word lists.
5. The control condition relied on vocabulary memorization, translation activities, and limited sentence-level output.
6. The study extends AI flashcard research from vocabulary retention toward productive sentence-level language use.

## The mechanism the authors propose
The intervention joins four constructs treated as separate theories. The Input Hypothesis supplies comprehensible sentences pitched just above current proficiency; the Noticing Hypothesis directs attention to target forms inside those sentences; retrieval practice asks learners to reconstruct language from memory; and spaced repetition schedules returns to each card before forgetting. Cards combined a target word inside a full sentence, grammatical manipulation, and supporting context clues. Text was generated with ChatGPT by prompting for sentence-level examples using target vocabulary, then reviewed by the researcher. [[prompt-engineering|Prompt engineering]] was used to keep complexity, contextual information, and sentence structure consistent across items. This is the paper's main conceptual claim: contextualized input turns retrieval into sentence building rather than word recognition, and spacing gives reconstruction repeated opportunities.

## What was compared, and what was found
Sixty undergraduate EFL learners from the University of Zawia were allocated to two intact groups of 30. The experimental group used AI-generated sentence cards in Anki for six weeks; the control group received teacher-provided word lists and example sentences, brief explanations, and paper-based fill-in-the-blank tasks. Both groups covered the same target lexical items and instructional time. The speaking test asked learners to create sentences from prompts, describe a situation, and produce grammatically correct, meaningful sentences. Two trained raters scored performances on an analytic [[rubrics|rubric]] (scores 1 to 5), and inter-rater reliability exceeded accepted thresholds (Cohen's κ = 0.86).

The experimental group rose from M = 10.45 (SD = 2.11) to M = 17.82 (SD = 1.95), t(29) = 14.52, p < .001, while the control group rose by a smaller margin, t(29) = 4.21, p < .01. The post-test comparison was significant, t(58) = 9.63, p < .001, d = 2.48. Sentence production was assessed as [[speaking-and-presentation|sentence-level speaking]], not through a standardized proficiency test.

## What the study adds and where the evidence is uneven
Prior work on AI flashcards concentrated on vocabulary recognition and retention; this study puts a productive output measure at the center. The design also maps the treatment onto named learning mechanisms rather than a generic AI aid. Two gaps remain. First, the treatment bundles AI generation, sentence context, Anki scheduling, and retrieval practice; the control condition receives none of these in the same form, so the experiment cannot separate generative AI from spacing or sentence-level retrieval. Second, the mediation hypothesis is stated but not tested: the analysis section lists descriptive statistics, paired t-tests, independent t-tests, and effect sizes, with no mediation model.

The reporting is also internally inconsistent. One descriptive table lists experimental fluency scores of 51.80 to 68.40, while another lists 10.45 to 17.82. One table gives a between-group effect of 0.93 and another 2.48. The control group's gain is called marginal in the abstract and not significant in the conclusion, although it is reported as t(29) = 4.21, p < .01.

## What this means for practice
- **Instructors.** Replace vocabulary-only lists with sentence-level cards that place target items in meaningful context, review AI output before assigning it, and keep retrieval sessions brief and regular.
- **Curriculum designers.** Select target items by frequency and CEFR level, then schedule distributed review across a term so contextualized cards are revisited rather than introduced once.
- **Educational technology developers.** Build generation workflows that enforce consistency in sentence complexity and structure, keep a teacher review step, and make spacing schedules visible to programs and learners.
- **Assessment designers.** Score productive sentence tasks with an analytic rubric covering accuracy, complexity, and fluency, and use multiple trained raters.
- **Researchers.** Treat AI-plus-spacing packages as multicomponent interventions and test the proposed mechanisms directly rather than inferring them from group contrasts.

## Limitations
- The design is quasi-experimental with two intact groups, a convenience sample of 60 learners at a single university, and one class of learners; the authors call for larger randomized studies.
- The six-week window captures near-transfer only; no delayed post-test shows whether gains persist.
- Only sentence-level fluency was measured, leaving discourse-level fluency, interactional competence, and writing untested.
- No data were collected on motivation, engagement, [[cognitive-load-theory|cognitive load]], or learner perceptions of the AI tool.
- The treatment combines AI generation, sentence context, Anki scheduling, and retrieval practice, so the active ingredient cannot be isolated.
- Descriptive statistics and effect sizes differ across tables, and the mediation hypothesis is not analyzed.

## Citation

Karrar, R. K. F., Abdelrady, A. H., Ibrahim, D. O. O., Masuwd, M., Nsaif, R. A., Alouzi, K., Hmouma, M., Zeat, T., Aladi, S. H. R., & Alfallah, B. (2026). [Automating language input: investigating the effect of AI-generated contextual flashcards delivered via Anki on EFL learners’ sentence-level fluency](https://doi.org/10.3389/feduc.2026.1862047). Frontiers in Education, 11, 1862047.
