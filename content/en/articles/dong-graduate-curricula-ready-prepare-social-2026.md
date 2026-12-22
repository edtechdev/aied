---
title: "Are U.S. graduate curricula ready to prepare social data scientists for the AI era?"
created: "2026-12-21T20:20:09-05:00"
updated: "2026-12-21T20:20:09-05:00"
published: "2026-01-12"
type: article
authors: ["Yixiao Dong", "Deodatta Baral", "Kushmakar Baral"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2025.1657651"
source_url: "https://doi.org/10.3389/feduc.2025.1657651"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [social sciences education, statistics and data science education]
level: [graduate]
audience: [administrators, curriculum designers, faculty developers, instructors, researchers]
foundations: [curriculum-design]
pedagogy: [experiential-learning]
technology: [machine-learning]
assessment: [item-response-theory]
institutions: [change-management]
sources: ["raw/papers/dong-graduate-curricula-ready-prepare-social-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [career-development-and-readiness, change-management, curriculum-design, experiential-learning, item-response-theory, machine-learning, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Dong, Baral, and Baral (2026) ask whether U.S. graduate programs in social science disciplines prepare social data scientists for the AI era. The authors pair Python-based web scraping and text analysis of 97 publicly available coursework plans from research universities with a skill list drawn from LinkedIn job postings and cross-validated against prior literature. Ten in-demand skills emerged, and each program received a binary code for whether its [[curriculum-design|curriculum design]] addressed each one; [[item-response-theory|item response theory]] (Rasch) then modeled the indicators. This [[quantitative-research|quantitative research]] is a measurement-analog rather than a validated instrument, and it shows a wide gap: coursework concentrated on research and statistics, while [[machine-learning|machine learning]] and other technical skills were largely absent. The authors see slow faculty turnover as blocking a hiring fix and argue that cross-school joint programs, [[experiential-learning|experiential learning]], and [[change-management|change management]] of training modes are more realistic than replacing faculty. The sample covers U.S. research universities and a small set of postings, so the findings describe a pattern rather than a national inventory.

## Key Findings

1. Industry postings demanded both traditional research and statistical skills and newer technical skills such as machine learning, cloud computing, and Python.
2. Graduate coursework plans overwhelmingly covered research and statistics while rarely covering advanced technical skills.
3. Few programs offered coursework in machine learning, algorithms, or cloud computing, and none covered cloud computing.
4. The typical program covered a narrow slice of the identified skills, almost always research and statistics.
5. Rasch analyses showed a unidimensional scale on which programs clustered well below most skill indicators, and the research indicator failed to fit because nearly every program offered it.
6. One joint statistics and machine learning doctoral program showed the closest alignment with industry demands, pointing to interdisciplinary training.

## Coverage concentrated in traditional skills

The [[curriculum-design|curriculum design]] audit began with demand. From a random sample of 30 job postings on LinkedIn, the authors extracted required skills and identified 10: machine learning (including deep learning), Bayesian analysis, cloud computing, artificial intelligence, statistics, algorithms, programming, Python, SQL, and research. They then coded 97 coursework plans from U.S. graduate programs aimed at social data scientists at R1 and R2 universities. Each plan was coded 1 if any course matched a skill's keywords and 0 otherwise. Coverage was lopsided. Research appeared in 97.94% of programs and statistics in 86.60%, then programming in 8.25%, Bayesian analysis and [[machine-learning|machine learning]] in 6.19% each, Python in 4.12%, artificial intelligence and algorithms in 2.06% each, SQL in 1.03%, and cloud computing in none. Less than 10% offered coursework in those advanced technical skills.

## What the Rasch model adds

The 10 indicators gave each program a total skill-coverage score from 0 to 10. The mean was 2.13 out of 10 (SD = 0.78) and the median 2. An [[item-response-theory|item response theory]] (Rasch) analysis then placed programs and skill indicators on one logit scale. Residual principal components analysis supported unidimensionality: the Rasch dimension accounted for 86.1% of the variance, while the first contrast had an eigenvalue of 2.78 and explained 4.3%. One indicator fit poorly: research had an outfit MNSQ of 9.9 and a ZSTD of 9.91, because nearly every program offered research coursework. Cloud computing was dropped before modeling because no program covered it, leaving nine indicators. On the Wright map, every skill except statistics and research clustered between +1.5 and +4 logits, while programs clustered near the −3.5 logit position. The Statistics/Machine Learning Joint [[graduate-education|PhD]] at Carnegie Mellon University sat near +3 logits and covered six of the ten skills.

## Reform pathways and remaining uncertainty

The gap is likely larger than the binary codes suggest. A single course that mentions a skill does not make a graduate proficient, so the shortfall in expertise is probably greater; and because R1 and R2 universities are generally better resourced, less endowed programs may lag further. AI has reshaped data science research and the labor market for decades, and since 2010 AI-related roles have increasingly demanded hard technical skills. Fixing this inside social science departments is difficult. Faculty often struggle with programming, and hiring new faculty with AI or computer science backgrounds is slow under tenure systems. The authors therefore favor reforming the mode of training: joint programs with engineering, individualized elective or cognate courses, and [[experiential-learning|experiential learning]]. Flexible electives require more advising, and curricula are fundamental but insufficient for expertise. The paper does not test these remedies.

## What this means for practice

- **Curriculum designers.** Audit required coursework against all ten in-demand skills, because research and statistics coverage can hide the absence of programming and machine learning content.
- **Administrators.** Pursue cross-school joint degrees and cognate-course electives, and fund the advising they require, since tenure systems make faculty replacement slow.
- **Faculty developers.** Provide programming and machine learning upskilling for social science faculty, who often struggle with programming themselves.
- **Instructors.** Add practical projects in which students apply Python and machine learning to social science data, because coverage alone does not build expertise or [[career-development-and-readiness|career readiness]].
- **Researchers.** Replicate the audit with larger job-posting samples and employer interviews, and test the pattern outside U.S. R1 and R2 programs.

## Limitations

- The sample is limited to graduate programs at U.S. research universities and 30 LinkedIn job postings, so it cannot establish national or international coverage.
- Binary keyword coding captures whether a skill appears in coursework descriptions, not how deeply it is taught, and skills such as AI literacy may resist one or two keywords.
- The Rasch results come from a measurement-analog rather than a validated instrument, and no reliability evidence for the binary coding is reported.
- The research indicator fit poorly and cloud computing had no variance, so the continuum rests on nine of the ten indicators.
- Plans were collected by summer 2024 and may not reflect later changes; web-scraped pages may omit courses listed elsewhere.

## Citation

Dong, Y., Baral, D., & Baral, K. (2026). [Are U.S. graduate curricula ready to prepare social data scientists for the AI era?](https://doi.org/10.3389/feduc.2025.1657651). Frontiers in Education, 10, 1657651.
