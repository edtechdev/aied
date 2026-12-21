---
title: "Enhancing Assessment Through AI: Practical Strategies and Implications"
created: "2026-12-21T04:44:35-05:00"
updated: "2026-12-21T04:44:35-05:00"
published: "2026-08-08"
type: article
authors: ["Jarkko Hurme", "Lassi Korhonen", "Henry Lähteenmäki", "Päivi Porras", "Sari Harmoinen", "Mika-Petri Laakkonen"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-10012-9"
source_url: "https://doi.org/10.1007/s10758-026-10012-9"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, design and evaluation study]
methods: [mixed-methods-research, quantitative-research]
discipline: [math education, engineering education]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, researchers]
foundations: [ai-literacy]
pedagogy: [scaffolding, mastery-learning]
technology: [generative-ai, prompt-engineering]
assessment: [authentic-assessment, assessment-validity]
ethics: [privacy]
institutions: [governance]
sources: ["raw/papers/hurme-enhancing-assessment-practical-strategies-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, assessment-validity, authentic-assessment, bloom-taxonomy, cognitive-load-theory, generative-ai, governance, mastery-learning, mixed-methods-research, privacy, prompt-engineering, quantitative-research, scaffolding, self-regulated-learning, summative-assessment]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Hurme et al. (2026) report a pilot of an examination design in an undergraduate [[engineering-education|engineering]] [[math-education|mathematics]] course that builds [[generative-ai|generative AI]] into assessment instead of trying to write AI-proof problems. Students worked through interactive STACK exercises in Moodle and used a hint matrix that offered practical hints and [[prompt-engineering|prompt]] guidance, requiring them to reformulate each problem before consulting a chatbot. A sequential [[mixed-methods-research|mixed-methods]] design combined [[quantitative-research|quantitative]] comparison of examination scores across problem types and two course terms with thematic analysis of student feedback. The structured tasks drew higher scores than an open-ended task with unrestricted AI access, and course grades did not differ significantly from the previous term's traditional examination. The authors present the hint matrix as [[scaffolding]] that supports [[mastery-learning|mastery-oriented learning]] and [[ai-literacy|AI literacy]] while preserving [[assessment-validity|assessment validity]] and [[authentic-assessment|authentic assessment]]. Because responses stay inside the institutional environment and no sensitive data go to external tools, the design addresses [[privacy]] and [[governance]] concerns without new data flows.

## Key Findings
1. The authors judge AI-proof examination tasks impractical and propose structuring how students use AI during the examination instead.
2. Interactive STACK exercises with a hint matrix allowed students to request practical or AI-generated hints while solving examination problems.
3. Students had to reformulate each problem before consulting AI, which kept the original task text out of the chatbot.
4. Scores varied across the three structured problems that shared one interface, so task content still shapes performance.
5. The open-ended task with unrestricted AI use drew lower scores than the structured tasks with hints.
6. Course grades in the AI-supported term did not differ significantly from grades in the previous traditional examination.
7. Most respondents preferred the new format and the restricted AI approach, though several described the hints and time limit as stressful.

## How the examination was built
All tasks ran in STACK on Moodle, with JavaScript and JSXGraph for interaction and Maxima for symbolic computation and randomization. Three problems shared one interface and hint panel, covering numerical integration, least squares approximation, and Newton's method; a fourth, open-ended task allowed unrestricted AI use but required students to justify their solutions. Each problem carried a maximum of six points, and AI use was optional throughout. STACK graded responses, and the lecturer checked the scores. Students practiced with the tool one week before the examination, and during the examination they recorded their screens so the teacher could verify that original problems were not sent to a chatbot. The goal, the authors write, is a [[summative-assessment|summative examination]] that still measures understanding, while reformulation is meant to block the copying that [[academic-integrity]] rules target.

## What the scores showed
Thirteen first-year engineering students took the final examination. Mean scores were 4,53 on Problem 1, 5,55 on Problem 2, 2,45 on Problem 3, and 1,95 on the open-ended Problem 4, each out of 6. The distributions were non-normal, so the authors used Kruskal-Wallis tests. Across Problems 1 to 3 the test statistic was 8.3 with 2 degrees of freedom (p = 0.016), and across all four problem types it was 16.01 with 3 degrees of freedom (p = 0.001). Dunn-Bonferroni comparisons located significant pairwise differences between Problems 2 and 3 and between Problems 2 and 4, with adjusted p-values below 0.05. The course grade comparison found no difference: means of 2.5 and 2.57, medians of 2.5 in both courses, a Mann-Whitney U of 94.5 (p = 0.874), and an effect size of r = 0.03. The authors read the similar distributions as evidence that cognitive use of AI does not inflate grades and still depends on subject knowledge.

## Student experience, cognitive load, and privacy
Open-ended questions produced three themes: perceived support and autonomy, stress and cognitive load, and fairness and transparency. Nine of thirteen students preferred the new format to the earlier course examination, and eight preferred the guided problems to unrestricted AI use. Seven gave positive overall feedback, while three reported difficulties with the hints or the time limit. A few students found deciding whether to open a hint stressful during an examination; the authors connect this to the need to balance guidance against [[cognitive-load-theory|cognitive load]]. Because students chose their own level of support and could decline hints entirely, the design also supports [[self-regulated-learning|self-regulated learning]]. Some questioned whether unrestricted AI would inflate scores, though the teacher saw no such effect. Reformulation, they argue, demands the same cognitive processes as solving the original task, in line with [[bloom-taxonomy|Bloom's taxonomy]]. On privacy, answers stay in Moodle and STACK, students query AI only with self-written versions of the problem, and no sensitive or personal data are sent to external systems.

## What this means for practice
- **Assessment designers.** Offer structured hints and require students to reformulate a problem before querying AI, so the examination records reasoning rather than only answers.
- **Instructors.** Rehearse the interface before a high-stakes examination, since unfamiliar hint panels and time pressure added stress for some.
- **Institutions.** Keep assessment data inside the institutional learning environment and verify AI use with screen recordings and clear rules.
- **Educational technology developers.** Build hint structures that let students choose their level of support within a question.
- **Learners.** Treat AI as a way to test your own solution path: rewrite the task first, then check the generated steps against what you understand.

## Limitations
- The study is a pilot with a single cohort of 13 first-year engineering students, presented as a feasibility test rather than a generalizable finding.
- The grade comparison used two separate courses in successive terms without random assignment, so prior ability and course differences are not fully controlled.
- Student feedback came from open-ended questions and only a few representative excerpts were reported, so the themes illustrate rather than quantify experience.
- Supporting data cannot be shared because of legal and privacy constraints, which limits independent re-analysis.
- All problems were mathematics tasks in one engineering course, so transfer to other STEM subjects remains untested.

## Citation

Hurme, J., Korhonen, L., Lähteenmäki, H., Porras, P., Harmoinen, S., & Laakkonen, M. (2026). [Enhancing Assessment Through AI: Practical Strategies and Implications](https://doi.org/10.1007/s10758-026-10012-9). Technology, Knowledge and Learning.
