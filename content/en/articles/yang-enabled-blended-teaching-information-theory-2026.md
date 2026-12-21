---
title: "AI-enabled blended teaching in Information Theory and Coding: an outcomes-based mixed-methods approach"
created: "2026-12-21T14:27:52-05:00"
updated: "2026-12-21T14:27:52-05:00"
published: "2026-03-13"
type: article
authors: ["Xiaocui Yang", "Rong Chen", "Zheng Chen"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1752893"
source_url: "https://doi.org/10.3389/feduc.2026.1752893"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [mixed-methods-research]
discipline: [engineering education]
level: [undergraduate]
audience: [instructors, curriculum designers, assessment designers, researchers]
foundations: [critical-thinking]
pedagogy: [scaffolding, metacognition]
technology: [generative-ai]
assessment: [academic-integrity, formative-assessment]
ethics: [equity-in-ai-education]
sources: ["raw/papers/yang-enabled-blended-teaching-information-theory-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, critical-thinking, desirable-difficulties, engineering-education, equity-in-ai-education, formative-assessment, generative-ai, metacognition, misconceptions, mixed-methods-research, online-teaching-and-learning, scaffolding, student-ai-interaction, transfer-of-learning, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yang, Chen and Chen (2026) report an exploratory [[mixed-methods-research|mixed-methods]] evaluation of a [[generative-ai|generative AI]] enabled blended course in Information Theory and Coding, a mathematics-intensive [[engineering-education|engineering]] subject, taught to 48 second-year [[undergraduate-education|undergraduates]] in China. The authors built the course on an outcomes-based architecture with pre-class, in-class and post-class stages, in which students used large language models for concept clarification, derivation prompts, code debugging and simulation, while structured [[scaffolding|scaffolds]] and verification checkpoints required them to check what the tool produced. The design aimed at [[critical-thinking|critical thinking]], [[academic-integrity|academic integrity]] and [[metacognition|metacognitive]] awareness, with [[formative-assessment|formative assessment]] feeding back into teaching. Analysis combined pre and post tests, a questionnaire, LMS records, observation, journals and teaching logs. Scores rose on all intended learning outcomes, and students who planned and then verified AI output performed better than those who relied on it passively, with the advantage clearest for stronger students. The authors read this as productive friction and discuss [[equity-in-ai-education|equity]] concerns about unequal use. The single-cohort design without a control group supports association, not causal claims.

## Key Findings
1. Students improved on every intended learning outcome after the AI-enabled blended course, with the largest gains in conceptual understanding and problem solving.
2. Students who planned their use of the tool and then verified its output outperformed peers who relied on AI passively.
3. The benefit of that planning and verification pattern differed by prior proficiency, consistent with a productive friction mechanism.
4. Engagement peaked during in-class activities and remained above its pre-class baseline afterwards.
5. Structured templates and reflective tasks were associated with more explicit reasoning and clearer separation of AI-generated content from students' own work.
6. Journals and dialogue logs showed students catching incorrect AI outputs, such as fake theorems or wrong inequality signs, and revising misconceptions about coding trade-offs.

## Course design and study evidence

The course enrolled 48 second-year Electronic Information Engineering students (28 male, 20 female), taught in [[online-teaching-and-learning|blended]] mode on a localized learning management platform (Yuketang). Students chose among DeepSeek, Zhipu AI (GLM), Ernie Bot and Tongyi Lingma for concept exploration and code debugging, guided by a CRIS prompt structure and a closed loop of platform guidance and outside practice. AI-assisted creation logs were submitted for each task. Four intended learning outcomes organized the course: conceptual understanding, skills and application, problem solving and innovation, and ethics and professionalism. Evidence came from pre and post tests, assignment and project scores, a 24-item questionnaire, LMS records, classroom observation, reflective journals and teaching logs. A G*Power 3.1 analysis set the minimum sample at 44 for a medium effect d = 0.5, and tests used parallel forms with blinded grading.

## Outcomes, engagement and usage patterns

All four outcomes improved, with the largest effects for problem solving and innovation (Cohen d = 0.65) and conceptual understanding (Cohen d = 0.63), followed by skills and application (Cohen d = 0.59) and ethics and professionalism (Cohen d = 0.52); all reported p values remained significant after Bonferroni correction at 0.05/4 = 0.0125. A high pre-test mean of 76.2 (SD = 8.4) suggested a possible ceiling, but gains concentrated on medium and difficult items, where the average rose from 52.3 to 68.7. Engagement rose from a pre-class mean of 75 (SD = 8) to 87 (SD = 7) in class and settled at 80 (SD = 9) post-class, with in-class exceeding pre-class (Cohen's d = 1.58) and post-class (Cohen's d = 0.88). The authors report no correlation between instructor intervention and engagement (r = 0.13, p = 0.36). A two-way ANOVA found a significant interaction between usage pattern and proficiency on post-test scores [F(2, 42) = 4.42, p = 0.017, ηp2 = 0.17]. Active planners and verifiers scored higher at every level, with mean scores around 75 for the low-proficiency group, 85 for the medium group and nearly 90 for the high group.

## Productive friction and what the study adds

The qualitative strand explains the pattern as [[student-ai-interaction|use]] in which students asked the tool for an outline and then checked derivations against textbooks, simulations and counterexamples, an instance of [[desirable-difficulties|desirable difficulties]]. One journal described finding that the model missed an edge case, with the discrepancy, rather than the explanation, producing the learning. Reflective journals showed a reduction in [[misconceptions|misconceptions]] about redundancy, coding rate, code distance and noise and recorded more systematic decoder derivations, which the authors read as conceptual reorganization and better near-[[transfer-of-learning|transfer]]. Triangulated logs and journals showed pre-class quizzes driving access to introductory videos and in-class group work producing peer explanation and error identification. Verification checkpoints, attribution checks and rubrics weighted toward validation also supported academic integrity: students distinguished generated content from their own work. Two tensions remain. The design couples many elements, so the active ingredient cannot be isolated, and the largest benefit went to high-proficiency students, which complicates the claim that such scaffolds simultaneously help at-risk learners and extend advanced ones.

## What this means for practice

- **Instructors.** Require students to submit a plan and a verification trace, not just an answer, and count that trace in grading.
- **Curriculum designers.** Build the course around intended outcomes and map each AI-supported activity and its check onto one outcome.
- **Assessment designers.** Use parallel pre and post forms, blind grading, and rubrics that score the provenance and checking of AI use.
- **Educational technology developers.** Keep prompts, logs and verification inside the LMS loop so that activities return evidence for teaching.
- **Researchers.** Apply experimental or quasi-experimental designs and track which tools and prompts students use.

## Limitations

- The study used a single cohort without a control or comparison group, so it supports association rather than causality.
- The sample of 48 students from one class and one institution limits generalization.
- Usage patterns, ethics awareness and perceived outcomes rely partly on self-report, despite triangulation with logs and blinded grading.
- Students chose freely among several AI tools, so tool-specific effects and the fidelity of the CRIS prompt are not isolated.
- The paper reports no long-term retention or far-transfer data.

## Citation

Yang, X., Chen, R., & Chen, Z. (2026). [AI-enabled blended teaching in Information Theory and Coding: an outcomes-based mixed-methods approach](https://doi.org/10.3389/feduc.2026.1752893). Frontiers in Education, 11, 1752893.
