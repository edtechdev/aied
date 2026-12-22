---
title: "Evaluation of three artificial intelligence chatbots for generating clinical hematology multiple choice questions for medical students"
created: "2026-12-21T19:54:27-05:00"
updated: "2026-12-21T19:54:27-05:00"
published: "2026-01-20"
type: article
authors: ["Wiem Boufrikha", "Amira Sallem", "Baraa Laabidi", "Rahma Mallek", "Nader Slama", "Sabrine Ben Youssef", "Ali Majdoub", "Nidhal Hadj Salem", "Sarra Boukhris"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-36839-x"
source_url: "https://doi.org/10.1038/s41598-026-36839-x"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [medical education]
level: [higher ed]
audience: [medical educators, assessment designers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [bloom-taxonomy]
technology: [generative-ai, prompt-engineering]
assessment: [automated-question-generation, assessment-validity]
ethics: [hallucination-risk]
sources: ["raw/papers/boufrikha-evaluation-three-artificial-intelligence-chatbots-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-question-generation, bloom-taxonomy, generative-ai, hallucination-risk, human-ai-collaboration, human-in-the-loop-ai, item-response-theory, medical-education, prompt-engineering, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Boufrikha et al. (2026) tested whether three [[generative-ai|generative AI]] chatbots, ChatGPT, Perplexity, and DeepSeek, could write clinical hematology multiple choice questions for medical students. Each model produced 50 items across five common hematology topics from one shared prompt, and a panel of hematology experts, blinded to source, scored every item with a structured rubric. DeepSeek drew the highest ratings for accuracy, clinical relevance, and distractor plausibility, and its items all cleared the acceptance threshold without revision; ChatGPT and Perplexity required minor edits on a small share. All models overproduced higher-order [[bloom-taxonomy|Bloom]] items and underproduced recall items, and no model's cognitive profile differed significantly from the others. The design is a [[quantitative-research|quantitative]] evaluation of [[automated-question-generation|generated items]] for [[assessment-validity|content validity]], not a psychometric trial: no students answered the questions, [[hallucination-risk|factual errors]] were still possible, and no model volunteered image-based items. The authors argue for [[human-ai-collaboration|human-AI collaboration]] and [[prompt-engineering|targeted prompting]] before such items reach high-stakes assessment.

## Key Findings

1. Blinded hematology experts rated DeepSeek items highest on accuracy, clinical relevance, distractor plausibility, and overall quality.
2. Every DeepSeek item met the acceptance threshold without revision, while ChatGPT and Perplexity required minor edits on a minority of items.
3. All three models produced mostly higher-order items and few knowledge or comprehension items.
4. Between-model differences in the cognitive level distribution did not reach statistical significance.
5. Distractor plausibility was the weakest criterion for ChatGPT, which scored below the other two models there.
6. Perplexity generated noticeably more items with multiple correct answers than either competitor.
7. No model proposed an image-based question unprompted, and only ChatGPT tried when asked, with poor results.

## Study design and rating procedure

The evaluation ran from March to April 2025 and covered five topics common in written [[medical-education|medical education]] examinations: pancytopenia, anemia, thrombopenia, myeloproliferative syndromes, and lymphoproliferative syndromes. One identical prompt asked each model for 10 questions per topic, giving 50 items per model and 150 in total. Three hematology experts with at least 4 years of teaching experience rated every item blind to source, scoring accuracy, clinical relevance, curriculum alignment, clarity, distractor plausibility, and overall quality on a 1 to 5 scale and summing per item; a total of 15 or above counted as acceptable. Difficulty and discrimination were expert yes or no judgments only.

## Expert scores and acceptance

Table 1 reported modest advantages for DeepSeek. Accuracy was highest for DeepSeek (4.7 ± 0.4) and lowest for ChatGPT (4.5 ± 0.6), p = 0.03; clinical relevance was 4.8 ± 0.3 for DeepSeek against 4.6 ± 0.5 for Perplexity and 4.5 ± 0.5 for ChatGPT, p = 0.01. The widest gap was distractor plausibility: 4.7 ± 0.4, 4.3 ± 0.7, and 4.1 ± 0.8, p = 0.005. Overall quality followed that order (4.5 ± 0.4, 4.3 ± 0.7, 4.1 ± 0.7; p = 0.02), while clarity and curriculum alignment did not differ (p = 0.25 and p = 0.5).

Acceptance tracked those ratings: 50 DeepSeek items (100%) were accepted as written, against 48 (96%) for Perplexity and 45 (90%) for ChatGPT, leaving 2 (4%) and 5 (10%) revised. Perplexity produced the most items with two or more correct answers, 15 (30%), against 9 (18%) for ChatGPT and 1 (2%) for DeepSeek, which the authors read as useful for case-based reasoning. They attribute the DeepSeek edge to training on medical datasets, a claim they call likely rather than demonstrated.

## Cognitive level and the recall gap

Across all three models, most items sat at higher-order [[bloom-taxonomy|Bloom]] levels: 78% for ChatGPT, 92% for DeepSeek, and 80% for Perplexity, with knowledge and comprehension items at 22%, 8%, and 20%. Neither contrast reached significance (p = 0.08 and p = 0.06). The authors tie the pattern to transformer architecture, trained on corpora that reward contextual inference over rote recall, and note that higher-order items are harder to author, so the imbalance can also read as a strength. Their remedy is explicit [[prompt-engineering|prompt engineering]] naming the cognitive levels a blueprint requires, with educator review afterward.

## What the study adds

The authors present this as the first evaluation of its kind in hematology. Its contribution is methodological: three models, one prompt, blinded expert scoring across separate criteria, rather than a single accuracy check. The result is a workflow rather than a verdict, with DeepSeek as reliable drafter, Perplexity for complex multi-answer items, and ChatGPT as fast drafter with weak distractors. The study also records a boundary: asked directly, DeepSeek and Perplexity refused image-based items, and ChatGPT produced one of poor quality. For a visual specialty that gap persists, supporting the authors' call for [[human-in-the-loop-ai|human-in-the-loop]] review.

## What this means for practice

- **Assessment designers.** Treat the acceptance threshold as a screen: accepted items passed expert content review but were never tested on learners.
- **Medical educators.** Ask for a named mix of recall and higher-order items, then inspect distractors, ChatGPT's weakest criterion.
- **Faculty developers.** Build prompt templates and a review checklist into item-writing workshops so staff audit drafts against the rubric.
- **Educational technology developers.** Do not assume image-based items can be prompted out of these chatbots; plan a separate authoring path for visual specialties.
- **Researchers.** Follow expert ratings with student response data and item analysis such as [[item-response-theory|item response theory]] before claiming difficulty or discrimination.

## Limitations

- No student responses: difficulty and discrimination rest on expert yes or no judgments, and real-world performance remains untested.
- One specialty, five topics, and one prompt per model: the 50 items per model sample a narrow slice of content and instructions.
- Three raters, whom the authors acknowledge may differ in training background, geographic context, and clinical practice.
- Reporting is uneven: the results text gives DeepSeek an accuracy of 4.5 ± 0.6, the value Table 1 assigns to ChatGPT, while the abstract and Table 1 report 4.7 ± 0.4.
- Model versions and access dates are not reported, limiting replication as chatbots change.
- Rare disease coverage and adherence to evolving guidelines were not tested.

## Citation

Boufrikha, W., Sallem, A., Laabidi, B., Mallek, R., Slama, N., Youssef, S. B., Majdoub, A., Salem, N. H., & Boukhris, S. (2026). [Evaluation of three artificial intelligence chatbots for generating clinical hematology multiple choice questions for medical students](https://doi.org/10.1038/s41598-026-36839-x). Scientific Reports, 16(1), 5802.
