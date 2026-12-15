---
title: "Designing for Critical AI Engagement: A Scholarship of Teaching and Learning Study of Generative AI Integration in Higher Education"
created: "2026-12-15T13:19:58-05:00"
updated: "2026-12-15T17:06:00-05:00"
published: "2026-12-14"
type: article
evidence_context: educational
authors: ["Toffolo, M. B. J.", "Vaassens, L.", "Hargis, J."]
venue: "Education Sciences"
source_url: "https://doi.org/10.3390/educsci16122143"
doi: "10.3390/educsci16122143"
sources: ["raw/papers/toffolo-critical-ai-engagement-sotl-2026.md"]
source_depth: full text
confidence: medium
page_kind: [evaluation]
research_method: [quasi-experiment, thematic analysis]
audience: [instructors, curriculum designers, assessment designers, researchers]
level: [higher ed, undergraduate]
discipline: [psychology education]
foundations: [ai-literacy, critical-thinking]
pedagogy: [self-regulated-learning, scaffolding]
technology: [generative-ai, llm]
methods: [mixed-methods-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Toffolo, Vaassens, and Hargis (2026) redesigned two writing assignments in an eight-week third-year [[psychology-education|psychology course]] so students evaluate and verify [[generative-ai|GenAI]] output rather than avoiding it. In a concurrent [[mixed-methods-research|mixed-methods]] pre–post study of 51 students, self-reported [[ai-literacy|GenAI literacy]] rose after the assignments, with a large gain on [[critical-thinking|critical evaluation]]; a smaller qualitative sample of 61 reflections emphasized source verification, intentional assistive use, and risks to cognitive skills. The study is built on [[self-regulated-learning|self-regulated learning]] and [[scaffolding|scaffolding]]: students compare AI-generated text with course literature, check sources, and reflect on their process. Because there was no control group and outcomes rely on a self-report scale adapted from ChatGPT to GenAI, the gains are associations with the assignments rather than evidence of durable critical thinking, and the authors frame the design as promising rather than proven.

## Key Findings

1. **Structured evaluation assignments were followed by higher reported GenAI literacy.** Overall self-reported GenAI literacy rose from pretest to posttest after controlling for prior GenAI experience, and the critical-evaluation subscale showed a large gain.
2. **Students with less prior GenAI experience gained more overall.** The change in total literacy varied with prior experience, with lower-experience students catching up; gains in critical evaluation did not differ by prior experience.
3. **Reflections concentrated on verification and responsible use.** Nearly all students discussed verification and source accuracy, most discussed intentional assistive use and effects on cognitive skills, and a sizable group raised environmental costs.
4. **Students did not see GenAI as all good or all bad.** In the manual sentiment analysis, about two-thirds of reflections expressed both positive and negative views of GenAI, while almost all were positive about the assignments themselves.
5. **The exploratory AI maturity measure did not move.** Scores on the AI Maturity in Education Scan showed no significant pre–post change, and the authors treat that analysis cautiously because the instrument lacks psychometric validation.
6. **Causal and durable claims remain out of reach.** With no control group, a self-report outcome, an adapted scale, and an immediate posttest, the improvements may reflect expectation or confidence as well as capability and cannot show lasting behavior change.

## How the course was redesigned

The study took place in an eight-week third-year bachelor course, Psychopathology and Prevention, at Vrije Universiteit Amsterdam; the course was taught in English to an international psychology cohort. Of 102 enrolled students, 67 consented, 61 submitted both assignments and a reflection, and 51 completed both the pretest and posttest. The quantitative sample was 84.3% female and had a mean age of 23.59; the 61-student reflection sample was 86.9% female with a mean age of 23.39. Most participants reported moderate prior GenAI experience and used it near weekly, mainly for explaining concepts, writing support, and summarizing.

The two redesigned assignments asked students to use a specified prompt to generate an AI-powered scholarly text of no more than 250 words that integrated at least three recent scientific sources. Students then checked each source's peer-review status and credibility, compared the generated text with assigned course literature, and applied the synthesized findings to a practical psychological scenario. The second assignment added a one-page reflection on what they learned about intentional GenAI use and how they would apply it in future studies. The first survey, administered in weeks one to two before the first assignment, included prior GenAI experience, the AI Maturity in Education Scan, and the 25-item ChatGPT Literacy Scale; the second was administered at the end of the course, six to seven weeks later. Because students could use several GenAI tools, the word "ChatGPT" in the scale was replaced with "GenAI" throughout.

The design was concurrent mixed methods. The quantitative arm compared pretest and posttest scores with repeated-measures ANCOVA, controlling for prior GenAI experience and testing a Time × Experience interaction; the main outcomes were total literacy and critical evaluation, with a Bonferroni-adjusted threshold of p < 0.025. The qualitative arm analyzed the 61 reflections using an LLM-assisted inductive content analysis, with keyword extraction, sentiment classification, analytic memos, and clustering. The primary analysis ran in a local gpt-oss:120b model, and the whole procedure was independently repeated in GPT-OSS and Gemma to see whether similar themes emerged. Two researchers also reviewed a random 10% subset manually, and a full audit trail of prompts and outputs was kept; when the LLM sentiment classification missed reflections that mixed positive and negative views, the team redid the sentiment coding manually.

## What changed from pretest to posttest

On the ChatGPT Literacy Scale, estimated marginal means rose from 79.88 at pretest to 93.76 at posttest, F(1, 49) = 51.09, p < 0.001, partial η² = 0.51 — a large effect. The critical-evaluation subscale rose from 19.27 to 23.45, F(1, 49) = 35.31, p < 0.001, partial η² = 0.42. The interaction between time and prior GenAI experience was significant for total literacy, F(1, 49) = 6.76, p = 0.012, partial η² = 0.12: students with higher prior experience showed smaller gains, narrowing the gap at posttest. The same interaction was not significant for critical evaluation, F < 1, p = 0.85. Technical proficiency, communication proficiency, creative application, and ethical competence also improved, while ethical competence showed no significant interaction with prior experience.

The exploratory AI Maturity in Education Scan showed no significant pre–post change after controlling for prior experience, F(1, 49) = 0.07, p = 0.79, partial η² = 0.002, and no significant Time × Experience interaction. The authors note that AIMES is a theory-based self-assessment tool with questionable pretest reliability in this sample and no published psychometric validation, so the null result is not strong evidence either way. No control group was included: all students in the course received the redesigned assignments. The authors therefore describe the pre–post gains as associations with completing the assignments, not as causal effects of the intervention, and they note that the 10 students who did not complete the posttest were younger and had somewhat higher baseline literacy.

## What students wrote about the assignments

The LLM-assisted keyword extraction produced 185 terms, reduced after manual grouping to 112 unique keywords. The dominant cluster concerned citation reliability: source verification appeared in 21 reflections, fabricated or hallucinated sources in 18, and source reliability or accuracy in 14. Other frequent terms included critical thinking or evaluation, information verification, misinformation risk, environmental impact, and energy consumption. Across the three models, verification, fabricated references, misinformation, critical thinking, and environmental impact emerged consistently, though the models differed in how granular their labels were.

The primary thematic analysis identified verification and source accuracy (59 reflections, 96.7%), intentional assistive use (50, 82.0%), and impact on cognitive skills (49, 80.3%) as the dominant themes. Environmental and sustainability concerns appeared in 43 reflections (70.5%), followed by ethical and academic integrity and reliability and unpredictability (both 47.5%); benefits-versus-limitations framing (24.6%) and academic functional applications (11.5%) were least common. The broad outlines were similar in the two other models and in the manual review of the 10% subset, though thematic boundaries shifted: GPT-OSS separated reliability from verification while the other models combined them. Many reflections described encountering fabricated citations, including convincing DOIs and journal names, as the experience that made verification feel necessary.

Attitudes toward GenAI were mixed. The primary model classified 37.7% of reflected attitudes as positive, 24.6% negative, and 37.7% neutral, but manual review found that 67.2% of reflections contained both positive and negative views; 23% were predominantly positive and 9.8% predominantly negative. By contrast, 98.4% of students were positive about the assignments themselves, with one neutral response and none negative. Most students described GenAI as a support for brainstorming, summarizing, or grammar rather than a substitute for their own thinking, and some worried that over-reliance could erode [[critical-thinking|critical thinking]] even as deliberate use might strengthen it. Because the reflection prompt explicitly asked about broader societal and environmental implications, the share raising environmental costs cannot be read as spontaneous concern.

## What the design suggests for course programs

For [[higher-ed|higher education]], the study offers a concrete course design rather than a causal claim. The assignments put students in the position of checking AI-generated claims and sources against course readings, comparing the generated text with peer-reviewed literature, and writing a reflection on their own use. That structure gives [[student-ai-interaction|student–AI interaction]] a critical task and makes verification part of the coursework rather than an optional warning. The authors connect the design to self-regulated learning: students monitor the credibility of output, evaluate discrepancies, and plan future use, which are the processes an [[academic-integrity|academic integrity]] policy can ask for but cannot produce on its own.

The main caution is about measurement. The literacy outcome is a [[self-report-measures|self-report]] scale, the ChatGPT version was adapted without new [[assessment-validity|validity evidence]], and students knew the study aims and completed the same questions twice; some of the rise could reflect increased confidence or perceived expectations. The qualitative results are student perceptions, not observed behavior, and the LLM-assisted coding was checked only in part by human coders. A program that wants to know whether students can actually verify sources should pair the assignment with a performance task, such as evaluating an unfamiliar AI-generated text with a fabricated citation, and follow students across courses. The authors themselves call for controlled, longitudinal, and performance-based designs before claiming durable changes in critical thinking or self-regulated learning.

## What this means for practice

- **Instructors.** Redesign at least one assignment around evaluating and verifying GenAI output against course readings, with an explicit reflection on what students checked and changed.
- **Curriculum designers.** Build source verification and comparison with peer-reviewed literature into course sequences, especially for students with little prior GenAI experience, who showed larger gains here.
- **Assessment designers.** Add a performance-based verification task to self-report literacy measures so a course can see whether students detect fabricated sources and weak claims.
- **Researchers.** Use controlled or longitudinal designs, performance outcomes, and fuller human coding of reflections before inferring that verification assignments improve critical thinking or behavior over time.

## Limitations

- **No control group.** All students received the redesigned assignments, so pre–post changes cannot be attributed causally to the intervention.
- **Self-report outcomes and demand characteristics.** Students knew the study aims and repeated the same instrument; higher scores may partly reflect confidence or perceived expectations rather than demonstrated skill.
- **Adapted and unvalidated measures.** The ChatGPT Literacy Scale was modified to refer to GenAI, and AIMES lacks published psychometric validation and had low pretest reliability here.
- **Qualitative method limits.** Reflections were prompted and linked to a course assignment, the analysis relied mainly on LLMs, manual review covered only 10% of reflections, and the authors report that the LLM workflow was not necessarily more efficient.
- **Immediate and incomplete follow-up.** The posttest was administered at the end of the course; 10 participants did not complete it, and no data show whether gains persist or transfer to other courses.

## Citation

Toffolo, M. B. J., Vaassens, L., & Hargis, J. (2026). [*Designing for Critical AI Engagement: A Scholarship of Teaching and Learning Study of Generative AI Integration in Higher Education*](https://doi.org/10.3390/educsci16122143). *Education Sciences, 16*(12), 2143.
