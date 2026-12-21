---
title: "School-based STEM projects as an experimental platform for preparing future informatics teachers: evidence from robotics and AI case studies"
created: "2026-12-20T18:56:28-05:00"
updated: "2026-12-20T18:56:28-05:00"
published: "2026-06-04"
type: article
authors: ["Meruyert Serik", "Balgyn Akhmetova", "Sayat Kurymbay", "Umitzhan Kossybayeva", "Akmaral Sadakbayeva"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1780195"
source_url: "https://doi.org/10.3389/feduc.2026.1780195"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study, quasi-experiment]
methods: [mixed-methods-research]
discipline: [stem education, teacher education, cs education]
level: [secondary, higher ed]
audience: [curriculum designers, faculty developers, instructors, researchers, administrators]
foundations: [ai-literacy, teacher-ai-competency]
pedagogy: [project-based-learning, experiential-learning]
technology: [educational-robotics, machine-learning]
assessment: [rubrics]
sources: ["raw/papers/serik-school-stem-projects-experimental-platform-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, collaborative-learning, critical-thinking, cs-education, educational-robotics, experiential-learning, higher-ed, machine-learning, mixed-methods-research, project-based-learning, reflection, rubrics, scaffolding, secondary-education, situated-learning, stem-education, teacher-ai-competency, teacher-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Serik et al. (2026) examine whether two school-based [[stem-education|STEM]] projects can function as an experimental platform for preparing future informatics teachers. The study uses a multiple case study with a quasi-experimental comparison, following 96 senior [[secondary-education|secondary]] students through the Autonomous Firefighting Robot project and MindShield, an early-diagnosis system for Parkinson's disease, while five master's students, mentor teachers, and [[higher-ed|university]] consultants supported and observed the work. Drawing on [[mixed-methods-research|mixed methods]] that combined [[rubrics|rubric-based]] assessments, artifact analysis, classroom observations, reflective journals, and interviews, the authors report substantial gains in students' engineering, digital, and research competencies in the project group. They also describe how [[project-based-learning|project-based learning]] built around [[educational-robotics|robotics]] and [[machine-learning|machine learning]] gave master's students a setting to develop mentoring and pedagogical judgment, and how a four-tier support structure linked these groups. The authors frame this as [[experiential-learning|experiential learning]] for prospective teachers and as a route to stronger [[ai-literacy|AI literacy]] and [[teacher-ai-competency|teacher AI competency]]. The main qualification is design: students were not randomly assigned, both cases came from one STEM-specialized school, and the accuracy figures are proof-of-concept benchmarks rather than deployment claims.

## Key Findings

1. Students in the project group gained more than peers in parallel classes in engineering thinking, [[cs-education|programming]], AI literacy, research skills, teamwork, and presentation.
2. Both projects improved through iterative prototyping, engineering logs, mini-experiments, and error analysis instead of one-shot builds.
3. The robotics case combined a sharp fall in engineering errors with students' growing ability to explain how the vision model worked.
4. The health-AI case developed data handling, model interpretation, and interdisciplinary thinking as students analyzed time-series hand-movement data.
5. Master's students moved from descriptive observation to pedagogical analysis as they mentored, documented student errors, and designed mini-lectures.
6. A four-tier mentoring architecture, spanning school teacher, early-career teacher, master's student, and university consultant, distributed support across the projects.

## How the two projects were organized

The Autonomous Firefighting Robot was an engineering project lasting 10 months in which 24 senior secondary students built a mobile robot able to detect and suppress fire, using Arduino microcontrollers, a YOLOv8 vision model, sensor arrays, and a tracked chassis. MindShield involved 12 senior secondary students over 9 months in an AI system for early detection of Parkinson's disease from hand-movement patterns, using MediaPipe, LSTM networks, Python, and time-series analysis. Teachers, an early-career informatics teacher, master's students, and university consultants shared supervision. Master's students observed project sessions, kept [[reflection|reflective journals]], assessed artifacts with the same rubric, and analyzed student reasoning. The arrangement gave prospective teachers [[scaffolding|scaffolded]] entry into mentoring: they documented student work, interpreted errors, then led explanations with peers and younger learners. Because these were real school commitments with public presentations, students experienced the work as [[situated-learning|situated]] rather than simulated.

## What changed for students and prospective teachers

Rubric scores in the project group rose from a pre-test mean of 2.11 to 3.41, while the observational group moved from 2.08 to 2.56; the project gain of +1.30 points was about 2.7 times the comparison gain of +0.48. The between-group post-test difference was large (t(94) = 10.02, p < 0.001). In the robotics case, the engineering error rate fell from 85% to 14.5%, and the perception module reached 92.7% accuracy. The MindShield model reached 88% accuracy. Students could explain the operating principles of YOLOv8 (9 of 12) and LSTM (10 of 12) in their own words.

Master's students' journals shifted from cataloging events to identifying diagnostic moments: they began to treat errors as teaching opportunities, prepare worked explanations, and discuss AI ethics around medical data. Teamwork changed from fragmented interaction to distributed leadership, which reflects [[collaborative-learning|collaborative learning]]. Written reports grew from descriptive accounts into evidence-based justifications, and public defenses pushed students to explain model behavior to non-specialist audiences. The authors read these shifts as growth in [[critical-thinking|critical thinking]].

## Tensions and what the study adds

The authors describe school-based STEM projects as "living laboratories" for prospective teachers, extending project-based learning from student pedagogy to [[teacher-education|teacher education]]. The four-tier mentoring architecture is the study's main design contribution: it creates complementary roles across those four groups. Three mechanisms recur across the cases: a shift in the master's students' analytical stance, the use of authentic artifacts such as confusion matrices and ROC curves as discussion objects, and the delegation of pedagogical subtasks from school teachers to prospective teachers.

The case for the architecture rests on analytic rather than statistical generalization, and the model accuracies are framed as proof-of-concept benchmarks on school-generated data, not as diagnostic or deployment evidence. Voluntary enrollment and the single-school setting leave selection and transfer questions open. The study adds a documented, multi-strata account of how these projects operate, plus testable design claims rather than causal proof.

## What this means for practice

- **Curriculum designers.** Build real school STEM cases into master's teacher-education courses and use the resulting models, logs, and prototypes for pedagogical analysis.
- **Faculty developers.** Create defined observer and co-mentor roles for prospective teachers, with reflective journals, shared rubrics, and scheduled debriefs.
- **Instructors.** Ask students to explain model behavior and error patterns in their own words, and use confusion matrices and ROC curves to make evaluation concrete.
- **Researchers.** Treat the four-tier model as a design hypothesis to test with randomized or multi-site comparisons and follow-up measures of retention.
- **Administrators.** Protect time for teachers to mentor prospective teachers and coordinate with university consultants.

## Limitations

- The comparison was quasi-experimental, and voluntary enrollment means selection bias cannot be ruled out.
- Both projects took place in one STEM-specialized school, limiting transfer to mainstream schools and other systems.
- The observation covered one to two academic cycles, too short to establish whether competency gains persist.
- Rubric scoring retains subjectivity even with the reported inter-rater agreement.
- The model accuracy figures are proof-of-concept benchmarks on small, school-generated datasets, not evidence of deployment readiness.
- The master's strand included only five students and was analyzed as depth cases rather than a statistical sample.

## Citation

Serik, M., Akhmetova, B., Kurymbay, S., Kossybayeva, U., & Sadakbayeva, A. (2026). [School-based STEM projects as an experimental platform for preparing future informatics teachers: evidence from robotics and AI case studies](https://doi.org/10.3389/feduc.2026.1780195). Frontiers in Education, 11, 1780195.
