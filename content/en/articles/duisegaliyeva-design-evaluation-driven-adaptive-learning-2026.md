---
title: "Design and evaluation of an AI-driven adaptive learning platform for pre-service computer science teacher education in Kazakhstan"
created: "2026-12-20T19:04:44-05:00"
updated: "2026-12-20T19:04:44-05:00"
published: "2026-06-04"
type: article
authors: ["Assemkhan Duisegaliyeva", "Akan Mubarakov", "Zhanat Umirzakova", "Aksaule Baibaktina", "Altynzer Baiganova"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1858913"
source_url: "https://doi.org/10.3389/feduc.2026.1858913"
evidence_context: educational
page_kind: [evaluation, design case]
research_method: [design and evaluation study, quasi-experiment]
methods: [quantitative-research, mixed-methods-research]
discipline: [cs education, teacher education]
level: [higher ed, undergraduate]
audience: [instructors, faculty developers, educational technology developers, researchers, administrators]
foundations: [computational-thinking, teacher-ai-competency]
pedagogy: [tpack, self-determination-theory, motivation]
technology: [adaptive-learning, knowledge-tracing, generative-ai, learning-analytics, intelligent-tutoring]
assessment: [automated-assessment, assessment-validity]
sources: ["raw/papers/duisegaliyeva-design-evaluation-driven-adaptive-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, assessment-validity, automated-assessment, computational-thinking, cs-education, human-in-the-loop-ai, intelligent-tutoring, knowledge-tracing, learning-analytics, motivation, quantitative-research, self-determination-theory, teacher-education, tpack]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Duisegaliyeva et al. (2026) report the design and [[quantitative-research|quasi-experimental evaluation]] of NexusAI, an AI-driven adaptive platform for pre-service [[cs-education|computer science]] [[teacher-education|teacher education]] in Kazakhstan, where the curriculum centers on [[computational-thinking]]. The platform combines automated content generation, [[automated-assessment]] with explanatory feedback, [[learning-analytics|learning analytics]], personalized recommendations, and a pathway manager built on [[knowledge-tracing]], all in an open architecture that runs in the cloud or on-premises. Intact class groups completed a semester-long pretest-posttest study with NexusAI against a conventional learning management system. The experimental group outperformed the control group on academic performance, [[motivation|motivation]], perceived effectiveness, feedback quality, and task completion time with large effect sizes, and open responses emphasized time efficiency, personalization, and immediate feedback. The authors interpret the gains through [[adaptive-learning]] principles, the [[tpack]] framework, and [[self-determination-theory|self-determination theory]], arguing that future teachers benefit from experiencing the tool as learners while examining it as prospective professionals. The main qualification is the quasi-experimental design at a single institution and in one subject area, which leaves randomization, generalization, and long-term retention open.

## Key Findings

1. Students in the NexusAI group reached higher post-test performance than the control group, with a large effect size.
2. Gains appeared across all assessed competency areas, with the largest margins in computational thinking pedagogy and programming instruction methods and the smallest in lesson planning.
3. Motivation, perceived effectiveness, feedback quality, and satisfaction were all rated higher by students who used the platform.
4. Students working with NexusAI completed routine pedagogical tasks such as quiz generation, report writing, and lesson planning substantially faster than the control group.
5. Platform effects did not differ between study years, suggesting the adaptive pathway suited mixed experience levels.
6. Qualitative responses credited time savings, instant feedback, and personalization, while a substantial minority found AI suggestions too generic.

## Platform design and adaptive mechanism

NexusAI is a web platform in which AI is a working component of the teaching cycle rather than an add-on to a course page. The authors describe seven modules: content generation at a specified Bloom level and difficulty, lesson planning, analytics that flag at-risk students, adaptive pathway management, assessment, recommendations, and reporting. Generated materials reach instructors as editable drafts, a [[human-in-the-loop-ai]] arrangement justified by hallucination risk and by teachers' reluctance to hand pedagogical decisions to algorithms. The pathway manager updates mastery estimates after each assessment and either issues corrective material or advances the student. The stack is NestJS and TypeScript with PostgreSQL, deployable in the cloud or on-premises, a contrast the authors draw with [[intelligent-tutoring]] systems and with local platforms that offer little personalization.

## Evidence on performance, motivation, and task time

The evaluation used intact third- and fourth-year groups in an "Informatics Teaching Methods" course over 15 weeks; baseline equivalence was checked statistically, and both groups covered five modules with one instructor. The experimental group gained 16.7 points from pretest to posttest and the control group 9.5 points, a between-group difference of 83.1 against 76.1 with d = 1.34. Sub-scores favored the experimental group in every competency domain, most in programming instruction methods (d = 1.47) and least in lesson planning (d = 1.07). Survey scores differed on motivation (4.44 vs. 3.84, d = 1.76) and feedback quality (d = 1.68), patterns the discussion reads through self-determination theory and the feedback literature. Task completion time averaged 11.28 minutes against 17.98 minutes, a reduction of 37.2%; savings were largest for quiz generation (62.5%) and smallest for lesson plan creation (29.1%). Correlations within the experimental group linked posttest scores positively to motivation and satisfaction and negatively to task time (r = -0.73), and open responses echoed efficiency, feedback, and personalization while 30.6% asked for better calibration of AI suggestions.

## What the study adds and where it strains

Three contributions are claimed: evidence that knowledge tracing works in a Central Asian pre-service context, a dual-tier design in which students learn with the platform while studying it as future teachers, and proof an open stack can deliver adaptive features without enterprise licensing. The dual-tier claim is the least tested: professional readiness appeared as a survey theme (43.5%) rather than a measured competency. The effect sizes also deserve scrutiny. They exceed the meta-analytic benchmarks the authors cite, and some are reported inconsistently across the results text and tables, with task time given as d = 1.29 in one place and d = 1.39 in another. The 50-question test, with a reliability of 0.87, draws on the same modules that supplied the instruction and the outcomes, so [[assessment-validity]] remains an open question. No delayed test was run, and the platform bundle was evaluated as a whole, so the contribution of any single module cannot be separated.

## What this means for practice

- **Instructors.** Draft materials and quiz items with the generator, review each draft before assigning it, and show students the pathway decisions behind any change.
- **Faculty developers.** Model the dual-tier use by having pre-service teachers inspect their adaptive traces and critique generated content.
- **Educational technology developers.** Treat editable AI drafts and auditable pathway logs as baseline features, and budget review time for generic suggestions.
- **Administrators.** Weigh adoption against local infrastructure: on-premises deployment answers data residency concerns, but procurement should ask for module-level and delayed-retention evidence.
- **Researchers.** Report effects module by module and add a delayed posttest so retention can be separated from short-term gains.

## Limitations

- The design was quasi-experimental with intact class groups at a single institution, in one subject area and one 15-week course, which limits causal claims and generalization.
- Post-test content overlapped the platform's own modules, and increased familiarity with NexusAI was confounded with subject knowledge.
- No delayed test was conducted, so long-term retention and transfer were not assessed.
- Effect sizes sit above the meta-analytic benchmarks cited and are not reported consistently across the text and tables.

## Citation

Duisegaliyeva, A., Mubarakov, A., Umirzakova, Z., Baibaktina, A., & Baiganova, A. (2026). [Design and evaluation of an AI-driven adaptive learning platform for pre-service computer science teacher education in Kazakhstan](https://doi.org/10.3389/feduc.2026.1858913). Frontiers in Education, 11, 1858913.
