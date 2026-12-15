---
title: "Artificial Intelligence in Higher Education Learning: Transferable Skills and Academic Integrity"
created: "2026-11-30T08:09:07-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Pang, T. Y.", "Kootsookos, A.", "Cheng, C. T."]
published: "2025"
venue: "Intelligent Technologies in Education, Advanced Online Publication"
sources: ['raw/papers/pang-transferable-skills-academic-integrity-genai-2025.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [quasi-experiment]
page_kind: [evaluation]
level: [undergraduate, higher ed]
audience: [instructors, assessment designers, faculty developers, administrators, researchers]
discipline: [engineering education]
technology: [generative-ai, llm]
assessment: [rubrics, assessment-validity, process-oriented-assessment, academic-integrity]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
foundations: [critical-thinking, information-and-media-literacy]
ethics: [ai-use-disclosure, ai-misuse-learning-harm]
connected_concepts: [generative-ai, engineering-education, rubrics, assessment-validity, critical-thinking, information-and-media-literacy, academic-integrity, process-oriented-assessment]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Pang and colleagues compared two year-groups of [[undergraduate-education|undergraduate]] [[engineering-education|engineering]] students at RMIT [[higher-ed|University]] in Melbourne. One wrote a materials research essay in 2022, before ChatGPT was released; the other wrote the same task in 2023, with the tool encouraged and graded partly on how it was used. Two independent assessors re-scored ten essays from each cohort on five dimensions. Two of the five differed in favor of the later cohort, [[critical-thinking|critical thinking]] and [[information-and-media-literacy|information literacy]]; writing, [[academic-integrity|academic integrity]] and creative thinking did not. Because nothing was assigned and the rubric changed along with the tool, the study documents what shifted in one course, not what the tool did to anyone's skills.

A before-and-after comparison is the cheapest evidence a course team can produce about [[generative-ai|generative AI]], and the easiest to misread: between two years, the tool, the instructions, the [[rubrics|rubric]] and the student body all move at once. The answer still has to come from one, as it does here, from an undergraduate engineering subject at RMIT University taught by the same educator in 2022 and 2023 with the second cohort encouraged to use ChatGPT. The paper's contribution is less the direction of the difference than a demonstration of how much the answer depends on the instrument and the [[assessment-validity|validity]] of the comparison.

## Key Findings

- **Two of the five dimensions favored the AI cohort.** Independent assessors rated critical thinking and information literacy higher for the 2023 cohort, differences the authors report as statistically significant. The other three did not differ.
- **Writing scores did not differ.** Grammar, word use and organization were rated the same in both cohorts, contrary to the expectation that a chatbot would lift them. The authors attribute this to students using output for surface correction rather than argument-level revision, and note that some could find information without synthesizing it into a position of their own.
- **Academic integrity scores were flat.** Citation accuracy, source use and originality were rated the same in both cohorts, and the plagiarism recorded was mostly poor paraphrasing rather than deception or collusion.
- **Creative thinking came close and stopped.** The authors call the difference borderline and explain it by the tool's reliance on existing material, which serves for generating candidate ideas but not novel approaches.
- **Assessor agreement was weakest on the two thinking dimensions.** Agreement pooled across all five dimensions was good, but critical thinking and creative thinking fell below the threshold the authors set for acceptable reliability, and critical thinking is where the headline difference sits.

## The instrument decided which differences were visible

Five dimensions, a four-point scale for each, and two assessors who had not taught the subject, trained in a workshop and calibrated on three sample essays. Every number in the results is a judgment about a rubric descriptor, made twice and then compared between cohorts, so the reliability table deserves as much attention as the test of significance.

The two tables do not tell the same story. Information literacy, one of the two dimensions that differed, was the most consistently scored of the five. Critical thinking, the other, was the least consistently scored, and its reliability test did not reach significance, so that difference rests on a scale two trained assessors were reading differently. The paper says as much in its limitations but not in its conclusion, which states that the cohort using ChatGPT had better critical thinking and information literacy. One finding survives a skeptical reading of the measurement; the other is the kind of difference a weak scale can manufacture.

As reported: the comparison used Mann-Whitney U tests on twenty essays, ten per cohort, with five drawn from each grading band in each cohort (high distinction, 80-100%, and distinction, 70-79%). Critical thinking differed, U = 93.0, p = 0.002 (exact p = 0.003), as did information literacy, U = 98.0, p = 0.003 (exact p = 0.005). Writing did not, U = 180.5, p = 0.578. Neither did academic integrity, U = 149.0, p = 0.133, nor creative thinking, U = 137.0, p = 0.055. Inter-rater agreement, by intraclass correlation coefficient, was 0.471 for critical thinking (95% CI -0.394 to 0.794; F = 1.846, p = 0.095), 0.490 for creative thinking, 0.533 for writing, 0.676 for academic integrity and 0.706 for information literacy, with 0.784 overall (F = 8.651, p < 0.001).

## A tool, a rubric, and two different student bodies

Both cohorts wrote 600-650 words over four weeks on one of five metallurgy topics, with identical instructions from the same educator. Almost everything else differed. The 2023 cohort was given prompting guidance, asked to document its search strategies and marked partly on those strategies and the questions it put to ChatGPT; the 2022 cohort had neither the tool nor the requirement. The degrees feeding the subject changed too: aerospace students went from 6% of the 2022 cohort to 48% of the 2023 cohort, mechanical engineering fell from 37% to 7%, and the share of women rose from 10.8% to 18%. The cohort with more aerospace students is also the cohort that used the tool.

With no baseline essay and no assignment to condition, the difference is between two versions of a course. The authors are explicit that the study did not use an experimental design, that their findings do not establish direct causation from ChatGPT use to skill, and that the tool may have worked more as an aid to presenting information than as a developer of cognitive ability. A course that adds a tool, adds guidance, requires disclosure and rewrites the rubric in one year has changed four things, and a cohort comparison cannot apportion the result among them.

The sampling narrows the claim further: only essays already graded high distinction or distinction were re-scored, five from each band per cohort, so the study compared strong work with strong work. That protects the result from one cohort's weak tail, but it compresses the range where a rubric difference is easiest to detect and says nothing about weaker students.

## What the integrity result can and cannot mean

The academic integrity dimension rated citation accuracy, citation format and originality of the submitted work. It did not measure undisclosed AI use, and the study did not monitor use: students in the AI cohort were asked to describe their search strategies and interactions with the tool, a self-report attached to a graded artifact. A cohort could therefore draft with a chatbot, cite correctly and score identically to a cohort that never opened one. Flat scores are consistent both with unaltered practice and with a measure that cannot see the practice in question.

The authors' response is pedagogical rather than forensic: make the search visible, require the key terms, the Boolean operators, the queries and the points where a student returned to a conventional engine, then grade that record. This is [[process-oriented-assessment|assessing the process]] rather than the product, and the authors argue it does integrity work too, since a student who must show a path has less room to pass off a generated draft as independent research. Whether disclosure is honest is a question the design does not answer.

## What this means for practice

- **Instructors.** Put the search trail in the assessment: collect the queries, the sources students rejected and where they returned to a conventional engine, then mark them against stated criteria.
- **Assessment designers.** Report agreement per dimension before reporting a cohort difference; a scale two trained assessors cannot score consistently will produce differences that do not replicate.
- **Faculty developers.** Calibrate assessors on the thinking dimensions specifically, with benchmark essays and disagreements resolved before scoring, since that is where rubric descriptors are least shared.
- **Administrators.** Do not present a before-and-after course comparison as evidence that AI adoption raised skills; here the rubric, the guidance and the intake changed along with the tool.
- **Researchers.** Pair a cohort comparison with a pre-task baseline and usage logs, and analyze by student rather than essay.

## Limitations

- Twenty essays, ten per cohort, two assessors, one subject. The essay is the unit of analysis; the cohort counts (189 men and 23 women in 2022, 191 and 42 in 2023) describe the population, not the sample.
- No random assignment and no pre-task measure, with the cohorts an academic year apart, so cohort, tool, guidance and rubric are confounded.
- The degree mix changed sharply, with aerospace rising from 6% to 48%, so prior preparation is uncontrolled.
- Only essays graded high distinction or distinction were re-scored, excluding the bands where a rubric effect might be largest.
- AI use was not monitored and the process documentation was student-written, so neither exposure nor integrity is measured behavior.
- Two assessors are too few to estimate reliability precisely, and the critical thinking and creative thinking scales fell below the authors' own agreement threshold.

## Citation

Pang, T. Y., Kootsookos, A., & Cheng, C. T. (2025). *Artificial Intelligence in Higher Education Learning: Transferable Skills and Academic Integrity*. *Intelligent Technologies in Education*, Advanced Online Publication.
