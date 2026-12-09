---
title: "Reimagining feedback through generative AI in engineering education"
doi: "10.1016/j.caeai.2026.100574"
created: "2026-08-10T17:08:30-04:00"
updated: "2026-09-19T10:43:18-04:00"
type: article
foundations: [curriculum-design]
pedagogy: [self-regulated-learning]
technology: [generative-ai]
assessment: [ai-feedback-quality, automated-essay-scoring, formative-assessment]
research_method: [experiment]
level: [higher ed]
sources: ['raw/papers/10.1016_j.caeai.2026.100574.md']
confidence: high
discipline: [cs education, engineering education]
audience: [instructors, assessment designers]
---

> **Synthesis:** Pecuchova, Benko, and Drlik (2026) investigate the capacity of a [[llm|large language model]] (GPTo1) to generate formative feedback for student-created UML diagrams in a university software engineering course. Across two cohorts (N = 262), AI-generated, [[teacher-role|teacher]]-generated, and no-feedback conditions were compared, analyzing student perceptions, [[learning-gains|learning outcomes]], and grading reliability. Results show that while students rated [[generative-ai|GenAI]] feedback as beneficial and often comparable to human comments, teacher feedback remained more effective in supporting performance gains, especially in complex modeling tasks. Linguistic analysis revealed GenAI feedback was more repetitive and less pedagogically rich than human feedback.

## Key Findings

- Students rated both feedback sources highly, favoring teacher feedback slightly on a five-point scale, and perceived GenAI feedback as beneficial; for some assignments (requirements specification, activity diagram) they found no significant difference between the two sources, while teacher feedback was rated higher for use-case and class diagrams.
- **Teacher feedback was more effective for learning.** Students receiving teacher feedback gained almost a point more on score than those receiving GenAI feedback, and scored significantly higher on the automatically evaluated theoretical quizzes, though feedback source did not significantly influence final theoretical exam scores.
- Feedback source significantly influenced performance on the **visual modeling tasks** of the [[summative-assessment|final exam]], where teacher feedback led to better outcomes — teacher feedback was more effective in helping students master abstract modeling tasks.
- **Perceived [[ai-feedback-quality|feedback quality]]** (not source alone) significantly predicted final exam performance; a mediation analysis suggested feedback source influenced perceived quality, though that path was only marginally significant.
- **GenAI feedback was more repetitive and less linguistically rich.** Teacher feedback drew on a wider and more varied vocabulary. GenAI feedback skewed heavily toward diagnostic comments (66% against the teacher's 48%), was predominantly positive or neutral in early tasks but overly punitive in complex visual modeling, and had reduced capacity for nuance with partial or ambiguous diagrammatic content.
- The findings argue for **hybrid feedback architectures** where GenAI operates as a first-pass evaluator and instructors retain formative oversight, given GenAI's "brittle" [[pedagogy|pedagogical]] judgment in ambiguity, abstraction, and design variation.

## Study Design & Method

This empirical study was conducted across two cohorts (N = 262 students) in a university software engineering course at Constantine the Philosopher University in Nitra, Slovakia, over two academic years (2023/2024, 2024/2025). Students completed four UML modeling assignments (requirements specification, use case diagram, class diagram, activity diagram) and six theoretical quizzes, followed by a final exam with three UML diagram tasks. A structured dataset of over 1800 unique student submissions with 68 variables per student was compiled. The GPTo1 model evaluated diagrams using nine prompt configurations (3 per diagram type), and results were compared with two independent human graders. Feedback was categorized by a human evaluator into four types (diagnostic, design, [[metacognition|metacognitive]], [[motivation|motivational]]), analyzed via two-way ANOVA, Mann-Whitney U tests, chi-square tests, Spearman correlation, and mediation analysis. A custom Slovak lexicon-based [[affective-computing|sentiment analysis]] and QuitaUp linguistic metrics (TTR, Hapax, Entropy) were used to assess feedback tone and richness. Students rated feedback on a 5-point Likert scale without knowing the source.

## What this means for practice

- **Instructors.** Reserve teacher feedback for abstract and ambiguous modeling work: students receiving teacher feedback gained almost a point more than those receiving GenAI feedback, and feedback source significantly influenced performance on the visual modeling tasks of the final exam.
- **Instructors.** Deploy GenAI as a first-pass evaluator on well-specified tasks — students found no significant difference between the two sources for requirements specification and activity diagrams — while keeping formative oversight on partial or ambiguous diagrams, where GenAI feedback turned overly punitive.
- **Assessment designers.** Judge a feedback system by perceived quality rather than by its source: perceived feedback quality significantly predicted final exam performance, while the mediation path from source through perceived quality was only marginal.
- **Assessment designers.** Expect source effects to be outcome-specific, and design the assessment mix accordingly: teacher feedback raised performance on the automatically evaluated quizzes but feedback source did not significantly influence final theoretical exam scores.
- **Assessment designers.** Audit generated feedback for redundancy and pedagogical range before scaling it: GenAI feedback was more repetitive and less linguistically rich than teacher feedback (a narrower and less varied vocabulary), skewed toward diagnostic comments (66%, against the teacher's 48%), and supplied motivational comments only 4% of the time.

## Limitations

The study is context-specific (a Slovak university software engineering course; UML diagram tasks in a [[discipline-specific-aied|domain-specific]] language), and the sentiment analysis relied on a custom heuristic Slovak lexicon rather than validated general-purpose tools. The dataset included a high proportion of international students, but nationality was not used in analysis. The no-feedback control condition's effects and long-term retention are not fully separated from the main comparisons. As a single-institution study, generalizability to other disciplines, languages, and feedback contexts requires replication.

## Citation

Pecuchova, J., Benko, L., & Drlik, M. (2026). [*Reimagining feedback through generative AI in engineering education*](https://doi.org/10.1016/j.caeai.2026.100574). *Computers and Education: Artificial Intelligence*.
