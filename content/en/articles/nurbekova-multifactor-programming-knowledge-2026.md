---
title: "A multifactor model for assessing programming knowledge based on the synchronization of AI analytics and expert evaluation"
created: "2026-12-20T11:22:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Zhanat Nurbekova", "Maira Kemelbek", "Ainur Sagimbayeva", "Asset Zhaxylykov", "Aikenzhe Zhamkeeva", "Rakhimzhan Abduvaliyev"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1996990"
source_url: "https://doi.org/10.3389/feduc.2026.1996990"
evidence_context: educational
page_kind: evaluation
research_method: experiment
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed]
audience: [assessment designers, instructors]
technology: [generative-ai]
assessment: [assessment]
sources: ["raw/papers/nurbekova-multifactor-programming-knowledge-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, assessment, cs-education, feedback, higher-ed, llm, rubrics, teacher-role, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Nurbekova et al. (2026) propose a multifactor AI-assisted [[assessment|assessment]] model for [[cs-education|programming]] courses and compare its alignment with instructor assessment. The study involved 187 [[undergraduate-education|undergraduate]] students from three [[higher-ed|universities]] in Kazakhstan. In Phase 1, student submissions were evaluated with a traditional one-dimensional approach focused on functional correctness, and instructor scores were compared with scores from three [[llm|large language models]]. In Phase 2, the authors introduced a multifactor model incorporating functional correctness, explanation quality and AI-use level, and the same submissions were re-evaluated with all three models. The baseline analysis found that AI-assisted assessment assigned systematically higher scores than [[teacher-role|instructors]] and showed only moderate agreement with instructor evaluation. Under the multifactor model, agreement with instructor assessment improved significantly for one model, while a second model showed reduced prediction error without a change in correlation. The authors also argue that a multifactor [[rubrics|rubric]] can make AI use visible as an assessed dimension, and that this is more useful than treating AI as an external threat to assessment.

## Key Findings
1. The study compares instructor and AI assessment of 187 undergraduate programming submissions from three Kazakhstani universities.
2. Baseline AI-assisted assessment gave systematically higher scores than instructors and only moderate agreement.
3. The multifactor model added explanation quality and AI-use level to functional correctness.
4. Agreement with instructor assessment improved significantly for one of the three models.
5. A second model showed reduced prediction error without a change in correlation.
6. The study reports alignment between AI and instructor scores, not improvements in student learning.

## What the multifactor model adds
The paper starts from a current assessment problem: if a neural network can write code, how can a programming course evaluate a student's actual understanding? A one-dimensional approach that checks functional correctness may reward output without knowing whether the student can explain it or whether they used AI appropriately. The authors propose a multifactor model with three dimensions: functional correctness, explanation quality and AI-use level. That is a more diagnostic rubric. It distinguishes a correct program from a student who can explain the design, and it makes AI use a dimension to be assessed rather than an unmeasured influence.

For [[assessment]] and programming education, the finding that AI scores were systematically higher than instructor scores is a warning. An automated grader that rewards correctness may miss the reasoning or the learning process. Adding explanation quality and AI-use level improved agreement for at least one model, which suggests that a richer rubric can make AI scoring more aligned with human judgment. But the study is about agreement, not validity. Two raters can agree on a score while both missing an important aspect of learning. A course should ask whether the rubric captures the capability it wants students to develop.

## What agreement with instructors means
The study's design is a comparison of scoring methods, not an intervention. It shows that a multifactor rubric can change the relationship between AI and instructor scores. The improvement for one model and the error reduction for another suggest that the result depends on the model and the rubric. The paper does not report whether the rubric improves inter-rater reliability among instructors, whether it is feasible at scale or whether students learn more when assessed this way. For [[feedback]], the model could provide more specific feedback if it scores explanation quality and AI use, but the study does not test feedback quality or student response.

The authors' context is Kazakhstan, with three universities and 187 students. That is a reasonable sample for a model-development study but not enough to generalize across programming languages, course levels or institutions. The paper's contribution is a practical rubric and evidence that it can improve alignment with instructor assessment for some models. For [[academic-integrity]], the AI-use dimension is especially relevant: if students are allowed to use AI, the assessment can require them to document how and why, and the rubric can evaluate that explanation. That connects to materiality and to the broader question of what a programming assessment should measure.

## What this means for practice
- **Programming instructors.** Add explanation quality and AI-use level to correctness when assessing code, especially in AI-supported courses.
- **Assessment designers.** Validate a multifactor rubric against learning goals, not only against instructor scores.
- **Course leaders.** Tell students what AI use is allowed and require them to explain their process.
- **Researchers.** Test whether multifactor assessment improves learning, feedback and fairness across models and institutions.

## Limitations
- The study involves 187 undergraduates from three universities in Kazakhstan and may not generalize.
- It measures agreement with instructor scores, not the validity of the rubric for learning.
- The results varied across the three AI models.
- The study does not examine student learning, feedback quality or long-term effects.

## Citation

Nurbekova, Z., Kemelbek, M., Sagimbayeva, A., Zhaxylykov, A., Zhamkeeva, A., & Abduvaliyev, R. (2026). [A multifactor model for assessing programming knowledge based on the synchronization of AI analytics and expert evaluation](https://doi.org/10.3389/feduc.2026.1996990). Frontiers in Education, 11, 1996990.
