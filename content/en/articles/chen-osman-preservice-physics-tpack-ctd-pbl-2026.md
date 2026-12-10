---
title: "Changes in pre-service physics teachers' TPACK and collaborative problem solving associated with an AI-supported CTD-PBL module: A quasi-experimental study"
doi: "10.3390/info17070688"
created: "2026-09-18T05:10:00-04:00"
updated: "2026-09-19T10:43:18-04:00"
type: article
foundations: [ai-literacy, curriculum-design, teacher-role, teacher-ai-competency]
pedagogy: [collaborative-learning, problem-based-learning, scaffolding, self-efficacy, tpack]
technology: [generative-ai, prompt-engineering]
assessment: [formative-assessment, group-work, self-report-measures]
methods: [quantitative-research]
ethics: [guardrails]
research_method: [quasi-experiment]
discipline: [physics education, science education, teacher education]
level: [higher ed]
audience: [faculty developers, researchers, instructors, learners]
sources: ['raw/papers/chen-osman-preservice-physics-tpack-ctd-pbl-2026.md']
confidence: high
---

> **Synthesis:** Chen and Osman evaluated an eight-week AI-supported Collaborative TPACK Competency Development module based on [[problem-based-learning|problem-based learning]] (CTD-PBL) with 130 third-year pre-service physics teachers at a public [[higher-ed|university]] in western China, using an intact-class quasi-experimental pre-test/post-test design (65 participants per condition). [[generative-ai|Generative AI]] functioned as a bounded scaffold inside the module: groups used DeepSeek through task-specific prompt templates for lesson idea generation, resource organization, explanation comparison, feedback [[prompt-engineering|prompting]], and revision planning, and every AI output had to pass human verification before entering an instructional artifact. The CTD-PBL group reported higher post-test [[tpack|TPACK]] and higher perceived [[problem-solving|collaborative problem solving]] process scores than the conventional group, with larger pre-post gains on both outcomes and the clearest dimensional differences in integrative TPACK domains and in collaborative knowledge building and social regulation. The authors frame the results as associations with an integrated instructional condition rather than as evidence that AI alone produced the gains.

## Key Findings

1. Both outcomes favored the AI-supported module with large post-test differences: students rated their TPACK 4.04 against 3.40 for conventional instruction on a five-point scale, and collaborative problem solving showed a similarly wide gap.
2. The module did not merely finish higher: TPACK rose by 1.03 points over the eight weeks under CTD-PBL against 0.24 under conventional instruction, and collaborative problem solving followed the same pattern.
3. Both groups improved on both outcomes, but conventional instruction's gain was small: 0.06 points on collaborative problem solving against 0.50 under CTD-PBL, on a five-point scale.
4. The sharpest TPACK differences sat in integrated knowledge: every domain differed at post-test, with the largest effects for technological pedagogical content knowledge, pedagogical content knowledge and technological pedagogical knowledge — the combinations, not the separate components.
5. Collaborative problem solving differentiated across all five dimensions, from participation to shared knowledge building, with the largest differences in learning and knowledge building and in social regulation — the module's mark was on how groups built and regulated knowledge together.
6. The groups started level on TPACK, collaborative problem solving and every dimension, all 130 matched cases were retained, and fidelity records showed every planned session delivered, from problem launch through presentation and [[reflection|reflection]] — so the gains cannot be explained by baseline differences or attrition.

## How the module was designed and delivered

The CTD-PBL module was developed within a doctoral dissertation project through a systematic design, development and validation process informed by ADDIE, and the paper reports the implementation and outcome-evaluation phases. It ran for eight instructional weeks per group, organized around a problem-based task chain, with six task modules: a safe low-voltage DC power supply box, RC transient and sensor logging, magnetic field and force mapping, electromagnetic induction and energy conversion, AC-to-DC transformation for classroom sensors, and an electromagnetic compatibility survey. Each module required a group output (design plan, data-logging task, mapping activity, demonstration plan, instructional product, or mini inquiry report) plus process evidence such as planning sheets, calibration data, peer-feedback forms and reflection notes.

Because the same instructor taught both intact classes, implementation was spread across 16 calendar weeks with the two groups taught in alternating weeks, so instructor, content and time differences were reduced while each group still received the same eight-week sequence. Six instructional techniques structured the module: [[active-learning|active learning]], [[collaborative-learning|collaborative learning]], [[inquiry-based-learning|inquiry-based learning]], technological integration, [[formative-assessment|formative assessment]], and scaffolded support. Development work included a needs analysis survey, consultation with five physics [[teacher-role|teacher]] educators, and content and language validity checks in which all 33 content-validity items scored at least four on a five-point scale; the resulting revisions fixed ambiguous data-sheet instructions, [[rubrics|rubric]] alignment, tool-selection confusion, terminology inconsistency across modules, and low engagement with peer review.

The conventional group received the regular lecture-based, demonstration-oriented teaching of the same physics content. Its students also worked in small groups with ordinary non-AI resources (online searching, short [[video-education|instructional videos]], peer discussion, instructor consultation), but AI tools were not permitted, which the authors describe as representing regular classroom learning rather than a no-support control.

## What the AI component actually did

DeepSeek was chosen because it was publicly accessible without institutional software, supported Chinese-language interaction, and suited bounded [[scaffolding|scaffolding]] tasks. Participants reached it through the same web interface and worked from task-specific prompt templates rather than unrestricted use. The paper lists five bounded uses: generating initial lesson ideas, refining tasks (missing steps, unclear instructions, feasibility for classroom implementation), producing peer-feedback prompts rather than accepting [[ai-feedback-quality|AI feedback]] as authoritative, organizing resources and background material, and checking [[pedagogy|pedagogical]] appropriateness, including whether an explanation was pitched at learners' [[prior-knowledge|prior knowledge]] or risked creating [[misconceptions|misconceptions]].

The governing rule was that all AI output was provisional and required human verification against four criteria: physics content accuracy, pedagogical appropriateness, classroom feasibility, and ethical or safety acceptability. Unsupported or overly generic responses had to be rejected, revised or verified using course materials, measurement evidence, group discussion, peer review or instructor feedback, and AI use was confined to designated task phases and tied to each module's required outputs. DeepSeek was not used for data generation, statistical analysis, scoring or conclusion-making, and the authors state explicitly that AI was a regulated [[curriculum-design|curriculum]] scaffold rather than an autonomous instructional agent. This boundary is also a limitation: complete raw [[student-ai-interaction|AI interaction]] logs were not systematically archived, so the analysis cannot reconstruct prompt sequences, rejected outputs or revision decisions at the level of individual AI conversations.

## What this means for practice

- **Teacher educators.** Organize AI-supported teacher education around authentic instructional problems instead of isolated tool training, so that pre-service teachers use technology while designing explanations, representations, demonstrations, assessment tasks and revision plans for concrete [[physics-education|physics teaching]] situations.
- **Teacher educators.** Introduce generative AI with explicit pedagogical boundaries, including trained verification against accuracy, suitability, feasibility, safety and ethics, because AI-generated physics explanations can be fluent and still conceptually inaccurate or pedagogically inappropriate.
- **Instructors.** Structure collaborative learning deliberately through role allocation, peer review, shared artifact production and reflection rather than leaving it as informal [[group-work|group work]].
- **Teacher educators.** Supply module materials, prompt templates, verification checklists, assessment rubrics and guidance on [[ethics|ethical AI]] use, [[privacy|data privacy]] and [[hallucination-risk|hallucination]] handling.
- **Teacher educators.** Prepare teacher educators to monitor AI-supported tasks and evaluate artifacts that combine human and AI contributions.

## Limitations

- The design was an intact-class quasi-experiment, so despite baseline comparability and a shared instructor, individual random assignment was not possible and selection effects or unmeasured class-level differences cannot be ruled out; the gains are reported as differential change associated with the instructional condition.
- AI was never isolated as an independent variable, so nothing here separates the contribution of AI from problem-based tasks, structured collaboration, technological activities, instructor scaffolding, [[peer-assessment|peer feedback]] or reflective revision.
- Both outcomes were [[self-report-measures|questionnaire]]-based — TPACK through a 28-item [[self-assessment|self-assessment]] and CPS through perceived processes aligned with the OECD PISA framework — so neither is evidence of demonstrated classroom competence or observed collaborative behavior, and AI process evidence was incomplete.
- The study took place with third-year pre-service physics teachers at one public university in western China, leaving transferability to other institutions, regions, subjects, year levels and [[teacher-education|teacher education]] systems untested; the instruments came from validated sources but were translated into Chinese without construct adaptation and the platform is reported as DeepSeek rather than a fixed model version, which the authors flag as a limit on exact technical reproducibility.

## Citation

Chen, Q., & Osman, K. (2026). [*Changes in pre-service physics teachers' TPACK and collaborative problem solving associated with an AI-supported CTD-PBL module: A quasi-experimental study*](https://doi.org/10.3390/info17070688). *Information*, 17(7), 688.
