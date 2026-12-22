---
title: "ABii at School: Findings from a Long-Term In-School Field Study with a Commercial Robot-Assisted Learning System"
created: "2026-12-21T20:31:44-05:00"
updated: "2026-12-21T20:31:44-05:00"
published: "2025-12-26"
type: article
authors: ["Lujie Karen Chen", "LeaAnne Daughrity", "Marie Sakowicz", "Foad Hamidi", "Karrie Godwin", "Lin Lin Lipsmeyer"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-025-13865-2"
source_url: "https://doi.org/10.1007/s10639-025-13865-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study, case study]
methods: [mixed-methods-research, longitudinal-research]
discipline: [learning sciences]
level: [primary education, k 12]
audience: [instructors, administrators, researchers]
foundations: [teacher-role, human-ai-collaboration]
pedagogy: [student-engagement, motivation]
technology: [educational-robotics, adaptive-learning, personalized-learning, learning-analytics]
assessment: [assessment]
ethics: [privacy, equity-in-ai-education]
institutions: [educational-policy-ai]
sources: ["raw/papers/chen-abii-school-findings-long-term-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, assessment, educational-policy-ai, educational-robotics, equity-in-ai-education, human-ai-collaboration, intelligent-tutoring, learning-analytics, longitudinal-research, mixed-methods-research, motivation, personalized-learning, privacy, scaffolding, student-engagement, student-experience, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Chen et al. (2026) report a [[longitudinal-research|longitudinal]], [[mixed-methods-research|mixed-methods]] field study of ABii, a commercial [[educational-robotics|robot-assisted learning system]], used by 24 kindergarten and first-grade students in a resource-constrained US public [[k-12|school]]. An eight-week researcher-led phase and a five-month teacher-led phase combined system logs, observation notes and student and teacher interviews. Students sustained interest and engaged with the robot's [[personalized-learning|personalized]] and [[adaptive-learning|adaptive]] lessons, and teachers valued its contribution to [[student-engagement|engagement]] and [[motivation|motivation]]. The authors credit adaptive feedback and social behaviors for that durability, while arguing that [[teacher-role|teachers]] and [[human-ai-collaboration|human-AI collaboration]] remained essential: once teachers controlled scheduling, usage fell below the recommended dosage amid competing district mandates ([[educational-policy-ai|technology policy]]) and thin technical support. Teachers found the [[learning-analytics|learning analytics]] dashboard useful but too coarse for [[assessment|assessment]], and the system's [[privacy|privacy]] design relies on minimal data capture. The study offers an [[equity-in-ai-education|equity]]-minded account of classroom deployment, but it measured no learning outcomes and cannot isolate the robot's contribution from contextual differences between phases.

## Key Findings
1. Students kept their interest in the robot across eight weeks, and end-of-phase interviews stayed positive.
2. Every interviewed student gave ABii the highest liking rating and called it a helpful, fun companion they personified.
3. Teachers valued ABii for engagement, grade-level adjustment and independence, and saw it as a supplement rather than a replacement.
4. First-grade students were rated more independent, focused and interested than kindergarteners, though the differences were not significant.
5. Observers recorded inattention in about 29.4% of sessions, with the robot and the surrounding classroom as common distractors.
6. In the teacher-led phase, use fell below the recommended dosage as district technology mandates, catch-up support and technical problems consumed time.
7. Teachers wanted question-level error reports and attempt counts, and doubted the dashboard's attention scores.

## What the study measured

The study ran during the 2022-2023 school year in a public [[primary-education|elementary school]] where 84% of students were economically disadvantaged. Participants were 24 children (15 in first grade, 9 in kindergarten) from two classrooms; four robots rotated through lessons of about 15-20 min. Phase 1 (November to December 2022) was researcher-directed, with graduate assistants supervising groups of 3-4 students, recording observations and interviewing children. Phase 2 (January to May 2023) gave teachers scheduling and supervision after training.

ABii is a humanoid robot linked to a web-based lesson system aligned to K-5 math and reading standards. The authors describe it as an [[intelligent-tutoring|intelligent tutoring system]] with social behaviors: it recommends lessons from a child's working grade level, runs pre-assessments, launches [[scaffolding|scaffolded]] tutorials after errors, and uses gaze checks to redirect attention or offer a brain break. Its design draws on embodied cognition, ARCS and self-determination theory.

## Sustained engagement and the puzzle of attention

In Phase 1, 352 sessions produced 822 lessons; 21 students used ABii for at least 10 of the 22 days, averaging 2.1 lessons per week (SD = 0.8). Observers noted inattention in 95 of 323 sessions (29.4%). ABii itself was the primary distractor in 23 (24.2 %) and the surroundings in 26 (27.3%), while boredom, tiredness or frustration accounted for six (1.9%).

Robot distraction was common during orientation and declined with familiarity but did not vanish after eight weeks. Interviews help explain this: students called ABii a helpful tool, a source of fun and a personified companion. The authors credit adaptive praise, dances and name use for sustaining [[student-experience|student experience]] beyond novelty.

Physical presence did not guarantee attention. Students disengaged when content was too easy or too hard, and the attention score is a face-detection proxy with limited precision; the authors tie this to curriculum fit.

## Teachers, integration and the dashboard

Two teachers led Phase 2, with over 18 years and 15 years of experience. Usage declined against the Fall 2022 baseline. Teachers said district requirements for other educational technologies consumed personalized learning blocks, some children needed extra support before resuming lessons, and Wi-Fi or robot faults were hard to fix during the school day. Three students stopped participating in spring, for reasons including leaving the school, absenteeism or removal for behavior.

The Phase 1 logs gave teachers different jobs. Low attention with high performance suggested content that was too easy; low attention with low performance, mostly kindergarten students, called for close monitoring; high attention with low performance risked wheel-spinning without supplemental instruction. Teachers wanted finer data, such as missed questions and attempt counts, and one distrusted the attention statistic because camera angle can miss a child.

Drawing on a socio-technical systems frame, the authors argue that people, technology, task and structure jointly determine a robot's survival in a classroom. Physical fragility added pressure: teachers may exclude children with behavioral issues to protect the hardware. With only ad hoc training, teachers became the real integrators, choosing when, for whom and how often the robot was used. [[teacher-role|Teacher judgment]] turns an adaptive tutor into a usable one.

## What this means for practice

- **Instructors.** Start robot lessons early, place robots where they can be monitored, and use dashboard data to adjust assigned grade levels.
- **Administrators.** Protect robot lesson time against competing technology mandates and budget for Wi-Fi reliability and prompt repair.
- **Educational technology developers.** Report question-level errors, attempt counts and validated attention signals, and design for hardware fragility that leads teachers to exclude children.
- **Researchers.** Add comparison groups, validated outcome measures and larger samples before treating liking as evidence of learning.

## Limitations

- Participants were 24 children from two classrooms in one school, self-selected through teacher volunteers and parental consent, limiting generalization.
- The study did not measure learning outcomes, so the link between liking the robot and learning remains unclear.
- The phases differed in frequency, teacher autonomy and technical support, so the robot's effect cannot be separated from context.
- Attention data came from a face-detection proxy with limited precision, and logs were analyzed in depth only for Phase 1.
- Two students were excluded for disruptive behavior and three stopped attending in spring, leaving a selected sample.

## Citation

Chen, L. K., Daughrity, L., Sakowicz, M., Hamidi, F., Godwin, K., & Lipsmeyer, L. L. (2025). [ABii at School: Findings from a Long-Term In-School Field Study with a Commercial Robot-Assisted Learning System](https://doi.org/10.1007/s10639-025-13865-2). Education and Information Technologies, 31(5), 1481-1516.
