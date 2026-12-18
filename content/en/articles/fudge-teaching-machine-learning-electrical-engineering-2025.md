---
title: "Teaching Machine Learning to Undergraduate Electrical Engineering Students"
created: "2026-12-17T05:53:13-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Gerald Fudge", "Anika Rimu", "William Zorn", "July Ringle", "Cody Barnett"]
venue: "Computers"
published: "2025"
doi: "10.3390/computers14110465"
evidence_context: educational
foundations: [computational-thinking, curriculum-design, ai-literacy]
pedagogy: [active-learning, project-based-learning, experiential-learning]
technology: [machine-learning, generative-ai, llm]
assessment: [formative-assessment, learning-gains]
discipline: [engineering education, cs education]
level: [undergraduate, higher ed]
audience: [instructors, curriculum designers, faculty developers]
page_kind: [design case]
research_method: [case study]
sources: ["raw/papers/fudge-teaching-machine-learning-electrical-engineering-2025.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Fudge et al. (2025) present a multi-year design case on rebuilding an undergraduate electrical [[engineering-education|engineering]] curriculum at East Texas A&M University so that students learn [[machine-learning|machine learning]] and its computational math foundations, framed through a human factors lens. It asks what sophomores need for internships and careers, and which teaching strategies work for a student body in which over 50% are underrepresented minorities, many first-generation, low-income, or commuting. The authors argue that proficiency rests on probability, linear algebra, transforms, and coding, and that instruction must manage cognitive load without removing productive difficulty. They describe successful and unsuccessful strategies—interleaved hands-on activities, physical demonstrations of histograms and convolution, correction and resubmission policies, oral midterm corrections, and templates for reports and code—and argue that [[generative-ai|generative AI]] should be taught as a tool whose output must be verified, not avoided. Normalized final exam scores rose after the course launched in 2021 even as class sizes grew, though most evidence is anecdotal. It serves as an implementation guide for [[curriculum-design|curriculum design]] in a resource-limited program.

## Key Findings

1. **Proficiency spans more than ML algorithms.** The industry-derived list includes probability, linear algebra, the Fourier transform, convolution, optimization, sampling, digital logic, and embedded implementation.
2. **The curriculum, not one course, carries the content.** Skills from Intro to Engineering & Technology return in Computing for Electrical Engineers and recur in later courses.
3. **Lecture must be interleaved with hands-on work.** Students tune out after about 15 minutes; physical activities such as forming histogram bins with their bodies succeeded where diagrams failed.
4. **Error correction is built into grading.** Homework can be resubmitted at a 10% penalty per resubmission, and written and oral midterm corrections are averaged with the original midterm.
5. **The written final exam is the strongest evidence.** Normalized median scores trended upward after the course launched in 2021 while the teacher-to-student ratio declined.
6. **Generative AI is a tool to be verified.** Reports use templates and may be AI-improved if cited, while oral exams and problems beyond current AI capability check understanding.
7. **Student coauthors reshaped the course.** Three student authors reviewed the Fall 2024 materials and recommended fewer new elements in the first assignment and less syntax lecture.

## A human factors frame for hard content

Human factors engineering optimizes performance in complex systems; applied to teaching, it treats demographics, cognitive factors, techniques, and perspectives as design variables. The authors combine it with cognitive load theory: machine learning carries high intrinsic load because it couples several math domains with code, while extraneous load can be cut through multimodal explanation and interfaces matched to students' mental models. They favor [[experiential-learning|experiential learning]] and [[project-based-learning|project-based learning]] for a Gen Z population that prefers video and wants immediate feedback, and they review the frame yearly with an industry advisory board.

## A curriculum that reinforces computation across courses

An EE section of Computing for Engineers, first taught in Fall 2021 and retitled Computing for Electrical Engineers for Fall 2026, replaced a legacy Excel course. It starts in MATLAB, then Python with Jupyter Notebooks for matrix math, visualization, time-frequency analysis, and introductory ML. Because it runs before Linear Algebra and Engineering Probability and Statistics, it teaches basic matrix math itself. Intro to Engineering & Technology supplies unit conversion, estimation, and trigonometric projection; Digital Circuits has students correct a faulty AI-generated Karnaugh map. A use-modify-create pattern makes [[computational-thinking|computational thinking]] concrete, though the first month ramps up too quickly.

## Assessment routines that lower the cost of being wrong

Homework can be corrected and resubmitted at a 10% penalty per resubmission. A written midterm is followed by written and oral corrections; the oral part is closed-book, and a completed corrections grade is set to 100% and averaged with the midterm. The instructor solves problems from scratch, makes occasional errors, and displays prior homework for peer review. The authors present these as [[formative-assessment|formative assessment]] routines that reduce anxiety, though oral exams take time. Evidence is uneven: homework is resubmittable, projects vary, and midterms change each semester; the comprehensive written final, aligned to ABET Student Outcome 1, is the key measure because its point totals permit difficulty normalization.

## Teaching generative AI as a tool to be verified

The industry advisory board expects graduates to use generative AI, so the authors teach its strengths and weaknesses rather than ban it. Reports moved from one grammar-heavy team report to several short individual template-based reports; students may use AI and earn an improved grade if they cite it. Code assignments supply templates, demonstrate use-modify-create, and require testing of AI-generated code. With [[llm|large language models]], experience has been mixed: in Spring 2025 the authors saw students skip verification under deadline pressure and use AI when a direct solution would be simpler. Oral exams with handwritten code and problems beyond current AI capability are the countermeasures.

## What this means for practice

- **Instructors.** Interleave short lecture blocks with hands-on work, solve problems from scratch in front of students, and make correction cheap through resubmission and oral explanations.
- **Curriculum designers.** Map where each computational skill is introduced and reused, teach matrix math where prerequisites are out of order, and slow the first month's ramp.
- **Faculty developers.** Adopt the human factors and cognitive load vocabulary, and help instructors use generative AI before asking them to teach verification.

## Limitations

- Design case, not a controlled experiment: no screened participants, control groups, randomization, or control variables.
- Data reflect a bundle of strategies, so no single strategy can be credited with the gains; most evidence is observational.
- Only the written final exam is strong empirical evidence; homework is resubmittable, projects vary, and midterms change each semester.
- One university, including over 50% underrepresented minorities, and an inaugural cohort of 17 students.
- The student evaluation came from three student coauthors who are insiders; generative AI observations are recent and anecdotal.

## Scope and open questions

The paper does not settle which strategies produced the rise in normalized final exam scores; the authors call for a longitudinal experimental design with control groups and formal assessment of individual strategies.

Transferability is untested: the authors expect most strategies to travel to other engineering programs and perhaps to non-engineering writing instruction. The generative AI work is in progress, and students' verification habits under deadline pressure remain unresolved.

## Citation

Fudge, G., Rimu, A., Zorn, W., Ringle, J., & Barnett, C. (2025). [*Teaching Machine Learning to Undergraduate Electrical Engineering Students*](https://doi.org/10.3390/computers14110465). *Computers, 14*(11), 465.
