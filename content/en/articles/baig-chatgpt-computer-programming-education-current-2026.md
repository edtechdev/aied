---
title: "ChatGPT in computer programming education: A review of current literature and applications"
created: "2026-12-21T11:38:33-05:00"
updated: "2026-12-21T11:38:33-05:00"
published: "2026-04-21"
type: article
authors: ["Maria Ijaz Baig", "Elaheh Yadegaridehkordi", "Ayub Bokani"]
venue: "Australasian Journal of Educational Technology"
doi: "10.14742/ajet.10588"
source_url: "https://doi.org/10.14742/ajet.10588"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [cs education]
level: [higher ed]
audience: [instructors, researchers, policymakers]
foundations: [critical-thinking]
pedagogy: [self-regulated-learning]
technology: [generative-ai]
assessment: [academic-integrity, automated-assessment]
institutions: [educational-policy-ai]
sources: ["raw/papers/baig-chatgpt-computer-programming-education-current-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, automated-assessment, computational-thinking, critical-thinking, educational-policy-ai, generative-ai, meta-analysis-systematic-review, prompt-engineering, scaffolding, self-regulated-learning, student-ai-interaction]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Baig, Yadegaridehkordi and Bokani (2026) report a PRISMA-ScR [[meta-analysis-systematic-review|scoping review]] of 59 studies on [[generative-ai|ChatGPT]] in [[higher-ed|higher education]] computer [[cs-education|programming]] courses. The paper asks which research areas have emerged, how studies were designed, and what benefits and challenges the literature reports. Attention clusters on ChatGPT as a programming assistant and on [[automated-assessment|automated assessment]] and feedback, with perceptions, curriculum design and learning outcomes receiving less. The authors conclude that ChatGPT can support engagement, accessibility, gap bridging and code optimization, while concern centers on overreliance, reduced [[critical-thinking|critical thinking]], accuracy limits and [[academic-integrity|academic integrity]]. They recommend reflective journals and AI literacy workshops to strengthen [[self-regulated-learning|self-regulated learning]], and clear [[educational-policy-ai|institutional policy]] on acceptable use. The qualification matters: the included studies are mostly small, short-term and single-institution, so the review catalogs reported benefits and risks rather than estimating effects. The authors describe the review as a foundation for further investigation into effective and ethical AI-driven learning in programming courses.

*This page summarizes a review. It reports no new primary data: it maps published research on ChatGPT in programming education, categorizes the study designs used, and synthesizes the benefits and challenges those studies report.*

## Key Findings
1. The largest share of studies treats ChatGPT as a programming assistant that generates, explains, debugs and optimizes code.
2. A second cluster examines automated assessment and feedback, including code evaluation and real-time feedback.
3. Student and educator perceptions and curriculum design each attract a similar share of studies.
4. Reported benefits include engagement, accessibility, bridging knowledge gaps and code optimization.
5. Reported challenges include overreliance, reduced critical thinking, accuracy limits and integrity risk.
6. Quantitative designs are the largest group, with smaller mixed methods and qualitative strands.
7. Coverage is concentrated in Europe and Asia, while ethical and domain-specific applications remain thin.

## A field concentrated on assistance and feedback

The review assigned each of the 59 studies to one primary category derived inductively from its main focus. The largest group treated ChatGPT as a programming assistant, 13 studies (22.03%), followed by automated assessment and feedback at 10 (16.94%) and student and educator behavior and perceptions at 10 (16.94%). Curriculum design and instructional strategies took 9 (15.25%), learning outcomes and performance 7 (11.86%), ethical and academic integrity 6 (10.16%), and specific programming domains 4 (6.77%). The shape is a literature organized around what the tool can do, with less on whether learning improves and least on integrity. The assistant strand includes code generation and debugging studies, comparisons with human mentors, and support tools such as KOGI and PyTutor. The assessment strand covers feedback and grading systems and student responses to them.

## How the evidence was assembled

The authors followed PRISMA-ScR and searched Scopus (96), the IEEE Digital Library (91), the ACM Digital Library (78), Web of Science (59) and Google Scholar (72), returning 396 records. After 291 duplicates were removed, 105 unique articles were screened by title and abstract, 75 went to full-text review, and 59 met the criteria. Inclusion required English-language journal or conference articles from November 2022 to January 2025 on ChatGPT and programming in higher education; reviews, books, chapters, reports and workshops were excluded. The design profile is mostly empirical: 24 quantitative studies (40.67%), 22 mixed methods (37.28%) and 13 qualitative studies (22.03%), with experiments, surveys and one-group pretest-post-test designs most common. Samples are often small, and the review reports counts of studies without pooled estimates or a quality appraisal.

## Benefits, risks and the mechanism problem

The benefit case is mechanistic: immediate explanations, step-by-step guidance and tailored examples support self-paced practice and multiple explanations of abstract concepts, while error detection reduces grading load. The challenge case points to the same affordances. Because help is immediate and fluent, students may paste generated code without analyzing it, and the review cites overconfidence among novice programmers. [[computational-thinking|Computational thinking]] and debugging skill depend on doing the hard part, so help that removes the struggle can weaken the outcome it is meant to produce. Accuracy is a second mechanism: ChatGPT can produce incorrect or suboptimal code that students cannot recognize, and it identifies errors without explaining alternatives. Integrity follows, with style anomalies flagged as a signal of generated work.

The implied rule is that [[student-ai-interaction|student-AI interaction]] should sit where errors are visible and reasoning is required. The authors' recommendations follow it: annotate generated code, use oral exams and reflective journals, combine AI feedback with human evaluation, and design [[scaffolding|scaffolded]] [[automated-assessment|automated assessment]] that asks for reasoning. Training in [[prompt-engineering|prompt engineering]] and critique treats the prompt as a site of learning.

## What the review adds

Earlier reviews covered ChatGPT in higher education broadly or mapped the area through bibliometrics. This one adds a discipline-specific map that attaches designs, participant groups and countries to each theme. It cannot say how large effects are or whether gains persist, and it sets the agenda: longitudinal, cross-institutional and comparative work with standardized instruments.

## What this means for practice

- **Instructors.** Place ChatGPT in debugging, exploration and pair programming tasks where students must explain the reasoning.
- **Assessment designers.** Pair AI feedback with human evaluation and add oral exams and reflective journals that a pasted answer cannot satisfy.
- **Curriculum designers.** Embed AI literacy and integrity expectations early and sequence tool use to support course progression.
- **Institutions.** Publish clear policies on acceptable AI-assisted work, fund staff development and attend to equitable access.
- **Researchers.** Move to longitudinal and cross-institutional designs with comparable instruments instead of adding small single-course studies.

## Limitations

- The synthesis is descriptive: counts and themes are reported without quality appraisal, risk-of-bias assessment or pooled effect sizes.
- Most included studies are small and single-institution, which the authors acknowledge limits generalizability.
- Inclusion was restricted to English-language journal and conference articles from November 2022 to January 2025.
- Only ChatGPT was studied, so findings may not transfer to other generative AI tools.
- Each study was assigned to one primary category, which can obscure work spanning several of the review's areas.

## Citation

Baig, M. I., Yadegaridehkordi, E., & Bokani, A. (2026). [ChatGPT in computer programming education: A review of current literature and applications](https://doi.org/10.14742/ajet.10588). Australasian Journal of Educational Technology.
