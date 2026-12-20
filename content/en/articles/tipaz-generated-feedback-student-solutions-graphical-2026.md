---
title: "AI-generated feedback on student solutions to graphical problems in kinematics and dynamics"
created: "2026-12-20T18:40:57-05:00"
updated: "2026-12-20T18:40:57-05:00"
published: "2026-06-12"
type: article
authors: ["John Tipaz", "Kevin Ortega-Chávez", "Johnny Hidalgo", "Juan López-Ruano", "Darwin Casaliglla"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1769356"
source_url: "https://doi.org/10.3389/feduc.2026.1769356"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, thematic analysis]
methods: [mixed-methods-research, quantitative-research]
discipline: [physics education]
level: [higher ed, undergraduate]
audience: [assessment designers, educational technology developers, instructors, researchers]
pedagogy: [self-regulated-learning]
technology: [generative-ai, llm, multimodal]
assessment: [ai-feedback-quality, feedback, formative-assessment, rubrics]
ethics: [trust]
sources: ["raw/papers/tipaz-generated-feedback-student-solutions-graphical-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, feedback, feedback-literacy, formative-assessment, generative-ai, higher-ed, learning-analytics, llm, mixed-methods-research, multimodal, physics-education, quantitative-research, rubrics, self-regulated-learning, teacher-role, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Tipaz et al. (2026) examined the [[ai-feedback-quality|quality]] of [[generative-ai|AI-generated]] [[feedback]] on handwritten physics solutions centered on graphs, and how students and teachers judged it. In an exploratory [[mixed-methods-research|mixed-methods]] study at one university, 48 students in a [[higher-ed|higher education]] Basic Physics course solved three graphical problems, received feedback from an image-capable [[llm|large language model]] (ChatGPT-4) prompted from scanned work, and rated it on a [[quantitative-research|survey]]. Two physics teachers independently scored the same reports with a three-criterion [[rubrics|rubric]] for conceptual accuracy, graphical interpretation, and pedagogical coherence. Students rated clarity and usefulness highest, technical accuracy lower, and [[trust]] lowest, with acceptance tracking trust more closely than clarity or usefulness. Experts judged most reports medium or high quality and agreed substantially, though some students reported misread graph details. The authors frame the tool as a [[multimodal|multimodal]] aid to [[formative-assessment|formative assessment]] and [[self-regulated-learning|self-regulated learning]], not an autonomous evaluator, while stressing that the convenience sample and single-site, non-experimental design make the findings exploratory.

## Key Findings

1. Students rated clarity and usefulness highest, perceived technical accuracy lower, and trust lowest and most variable.
2. Acceptance of AI feedback tracked trust more closely than clarity, usefulness, or perceived technical accuracy.
3. Two independent physics teachers classified most reports as medium or high quality and largely agreed on the category.
4. A small number of students reported that the system misidentified correct answers or struggled with handwritten graphs.
5. Students asked for worked examples, step-by-step explanations, and visual aids, and some preferred a teacher's review.
6. The principal component analysis separated clarity and technical accuracy from trust and acceptance on its second component.

## The exam, the prompt, and the evidence base

Participants were Basic Physics students at Universidad Politécnica Estatal del Carchi in Ecuador. The exam contained three questions on position-time and velocity-time graphs, free-body diagrams, and systems in equilibrium. Each scanned, anonymized answer went to ChatGPT-4 in a separate conversation under one standardized prompt asking for strengths, errors, suggestions, an overall comment, and a summary table. Students completed 15 closed-ended Likert-type questions across five dimensions plus one open-ended question, reviewed by [[physics-education|physics education]] and educational technology experts. Two physics teachers independently rated each report on conceptual accuracy, graphical interpretation, and pedagogical coherence, then classified it as high, medium, or low quality. Analyses included descriptive statistics, Cronbach's alpha, Spearman correlations, principal component analysis, thematic analysis, and weighted Cohen's kappa.

## What students valued and what they doubted

Clarity had the highest mean (M = 4.63, SD = 0.46), followed by usefulness (M = 4.54, SD = 0.49) and acceptance (M = 4.22, SD = 0.81); perceived technical accuracy was lower (M = 4.10, SD = 0.70), and trust was lowest (M = 3.93, SD = 0.81). Cronbach's alpha was 0.712 for usefulness, 0.670 for acceptance, 0.645 for clarity, 0.544 for trust, and 0.527 for perceived technical accuracy. Trust and acceptance correlated at r = 0.76, whereas acceptance correlated only weakly with clarity, usefulness, and perceived technical accuracy. The first principal component explained 53.3% of total variance and the second added 22.4%, for 75.7% together. The authors treat these patterns as descriptive rather than confirmatory.

## Expert judgment and the limits of visual reading

Both raters classified most reports as medium or high quality, though Rater 1 placed 20 cases (41.7%) in the high category and Rater 2 placed 14 (29.2%). They assigned the same category in 38 of 48 cases, exact agreement of 79.17%, with Cohen's kappa 0.675 and linear weighted Cohen's kappa 0.730. Disagreements were only between adjacent categories. Open-ended responses yielded three themes: positive assessment, errors or discrepancies, and suggestions for improvement. Some students said the AI marked correct answers as wrong or failed to read graphs because of handwriting or line quality; 4 out of 48 students (8.3%) explicitly mentioned handwriting clarity or graph legibility. Because legibility was not tested statistically, the authors treat this as a qualitative pattern. In a [[learning-analytics|learning analytics]] frame, favorable ratings indicate acceptance, not proof that the system read the work correctly.

## Why the pattern matters

Clarity and usefulness describe the message as prose; technical accuracy and trust concern whether the model understood the work. A clear response can still rest on a misread graph. The authors therefore position feedback as preliminary guidance for reflection, with a human in the loop and [[feedback-literacy|feedback literacy]] to help students question automated comments. The study's contribution is to separate message-level quality from interpreted accuracy within one course context.

## What this means for practice

- **Instructors.** Present AI feedback as a preliminary guide for reflection, not a final assessment, and review ambiguous graph readings with students.
- **Assessment designers.** Build prompts around explicit criteria for conceptual accuracy, graphical interpretation, and pedagogical coherence; preserve a human review step for [[teacher-role|teacher judgment]].
- **Educational technology developers.** Treat handwriting and graph legibility as conditions on feedback quality: flag low-legibility inputs and check whether a clear response reflects a correct reading of the image.
- **Researchers.** Compare AI with teacher feedback, vary image quality and handwriting, and measure performance and conceptual understanding rather than perceived clarity alone.

## Limitations

- The sample was 48 volunteers from one Basic Physics course at one university, selected by convenience, so findings are exploratory and not statistically generalizable.
- The design was non-experimental and cross-sectional with no control group or human-feedback comparison, so it cannot establish that AI feedback improves learning.
- Student outcomes were perceptions and expert ratings, not academic performance, conceptual change, or self-regulated learning.
- Trust and perceived technical accuracy had low internal consistency (Cronbach's alpha 0.544 and 0.527), and each dimension had few items.
- Expert ratings came from two teachers and involved judgment; handwriting clarity and graph legibility were not tested as predictors of accuracy.
- Only one model and one prompt were used.

## Citation

Tipaz, J., Ortega-Chávez, K., Hidalgo, J., López-Ruano, J., & Casaliglla, D. (2026). [AI-generated feedback on student solutions to graphical problems in kinematics and dynamics](https://doi.org/10.3389/feduc.2026.1769356). Frontiers in Education, 11, 1769356.
