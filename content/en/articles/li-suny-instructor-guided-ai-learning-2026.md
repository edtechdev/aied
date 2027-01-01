---
title: "From Student AI Use to Instructor-Guided AI Learning: A Multi-Campus SUNY IITG Collaboration to Support Responsible AI-Enhanced Teaching"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-21"
type: article
authors: ["Li, W.", "Yue, H.", "Yu, N.", "Zhang, J.", "Rich, A.", "Begany, G.", "Zhang, S."]
venue: "Innovations in Learning: A SUNY-Focused Teaching Journal"
doi: "10.69772/iil.33"
source_url: "https://learninginnovations.lib.buffalo.edu/articles/33/files/6b29ae8eed0a7.docx"
evidence_context: educational
page_kind: [design case]
research_method: [survey, design and evaluation study]
methods: [mixed-methods-research]
discipline: [stem education]
level: [higher ed]
audience: [instructors, instructional designers, administrators]
foundations: []
pedagogy: [scaffolding, self-regulated-learning]
technology: [llm]
assessment: [formative-assessment]
ethics: []
sources: ["raw/papers/li-suny-instructor-guided-ai-learning-2026.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Li and colleagues (2026) report a multi-campus State University of New York project that moves AI use from unrestricted chatbots to an instructor-supervised learning environment called EduAlly. The paper is a project report: a baseline survey of 46 students at SUNY Farmingdale, platform development at SUNY Brockport, and course pilots across education, biology, computer science, information systems, and engineering technology. Instructors choose course materials, set feedback and retry rules, and review or correct AI responses. Survey responses showed wide AI use alongside uncertainty about judging AI output and uneven instructor guidance. In the pilots, students valued explanations tied to lecture slides and the chance to retry, while some wanted the correct answer sooner. Evidence is participation records and student feedback, not learning outcomes, so the case describes a design and its reception.

## Key Findings

1. **Course rules did not stop AI use.** Most surveyed students had used AI for difficult material and 46% for answers or assignments, yet only 60% said they avoided AI when it was prohibited.
2. **Students believed they were checking output they could not judge.** Most said they tried problems first and checked answers, yet about half were sometimes unsure how to tell whether a generated answer was correct.
3. **Fewer than half had clear instructor guidance.** Under half reported clear guidance from instructors, more than half wanted more instruction in responsible use, and a small majority preferred course AI tools structured by instructors.
4. **Instructor control was the design move.** EduAlly lets faculty upload their own materials, set hints, retry limits, and whether an answer is ever shown, and review or edit AI responses after release.
5. **Students valued explanation and course links over answers.** Across pilots they praised feedback that said why an answer was wrong, referred back to specific lecture slides, and allowed another attempt.
6. **Enough guidance is a parameter, not a virtue.** Some students asked for the correct answer after an unsuccessful attempt, so the useful setting sits between withholding everything and handing over the answer.
7. **Load exposed the weak point.** During a stress test of one course, students reported slow feedback, freezing, loading failures, and broken retries.

## The baseline survey

The survey was an anonymous, IRB-approved instrument at SUNY Farmingdale with 46 respondents, drawn mainly from mechanical engineering technology courses; each of 14 statements received 43 to 46 responses. The authors describe the results as local context and student report rather than observed use.

Reported use was high despite restrictions: 89% said they had used AI for difficult course material, 46% for answers or assignments, and 69% said they would disclose use when required, while only 60% reported avoiding AI when it was prohibited. Verification was the weak spot: 89% said they tried problems before consulting AI and 83% said they checked answers, but 52% were sometimes unsure how to judge correctness, and 76% said they modified generated content according to their own understanding, which the authors note is not evidence of careful checking.

Awareness of risk was not matched by support. While 84% considered effects on career skills and 89% considered overreliance a risk, only 48% reported clear instructor guidance, 57% wanted more instruction in responsible use, and 56% preferred course AI tools to be guided by instructors. Only 23% agreed that their current tools mainly give answers rather than guide problem solving.

## How EduAlly is built

The project's rationale is that unguided AI use interrupts the loop of [[formative-assessment|formative feedback]] and [[self-regulated-learning|self-regulated learning]], where students attempt a task, receive feedback on gaps, and revise. EduAlly has four parts: a student activity hub for attempting and revising, an [[llm|large language model]] engine that evaluates responses and generates feedback under instructor rules, a vector store of course materials, and an instructor management portal. Instructors upload slides, notes, assignments, and quizzes and organize them into modules that students join with an access code. Generated questions stay pending until the instructor approves them. The portal records questions, attempts, time, generated feedback, performance summaries, and common errors, so an instructor can spot difficult topics and correct a response.

Two connected loops are the design's claim. The student loop is receive feedback, revise, retry; the instructor loop uses student performance and response-quality records to improve materials, activities, and rules. Feedback settings include hints, step-by-step guidance, references to lecture materials, number of permitted attempts, and whether the final answer is shown. The paper offers an example from a heating and ventilation course where the model explained a multiple-choice question using a method not taught in class, and the instructor used the correction feature to point it back to the course method. This is the case's version of [[scaffolding|scaffolding]]: help is tuned to a course rather than generic.

## What the pilots showed

EduAlly ran in seven courses through Spring 2026: two special education courses, computer networks, computer architecture, operating systems, anatomy and physiology, and HVAC systems. Reported participation included 149 students across four offerings of Introduction to Special Education, 246 students enrolled in Anatomy and Physiology II with 120 module participations and 2,094 submissions, 45 students in HVAC, and 30 students in Operating Systems with 96 survey responses collected during a load test.

Feedback was positive on several specifics. In computer networks, 34 students across four modules valued clear explanations, step-by-step guidance, and retry opportunities. In operating systems, students valued exam-style practice and lecture references; in anatomy and physiology, they valued feedback that identified the relevant lecture slide, though the paper notes limited written feedback and a request for the correct answer after an unsuccessful attempt. In special education, 74 participants produced 148 submissions and 888 feedback responses, with students positive about clarity, specificity, and encouragement to elaborate, and asking for easier saving of feedback and better alignment between AI responses and instructor expectations.

The authors note that this is reception evidence. Records cover participation, submissions, and surveys, and do not show whether learning improved; activities and evaluation methods differed by course; and the paper does not report how often instructors checked or corrected AI feedback, or how the platform changed teaching, including instructor time.

## What this means for practice

- **Instructors.** Upload real course materials and set the retry and feedback rules deliberately, since whether a correct answer appears at all is a pedagogical choice the students noticed.
- **Instructional designers.** Let instructors approve generated questions and edit responses after release, because a right answer by the wrong method was a real failure mode in the pilot.
- **Administrators.** Treat low uptake of a policy as a guidance problem rather than a compliance problem, and fund the support and review time instructor supervision actually requires.
- **Researchers.** Measure learning, reasoning, and revision behavior against activity and review logs, and record instructor corrections, so the model can be tested rather than described.

## Limitations

- The baseline survey is a single-campus self-report from 46 students, mostly in one department, and the authors state it is not intended to represent all SUNY students.
- Pilot evidence is participation counts, submission totals, and student feedback; it does not include a control group, pre-post measures, or learning outcomes.
- Activities and evaluation instruments varied across courses, and the summaries do not show how often individual students used the platform.
- The paper is a project report in a new SUNY teaching journal and reads as a design case, not as an independently replicated study.
- Costs, instructor workload, and the frequency of instructor review or correction are not reported.

## Citation

Li, W., Yue, H., Yu, N., Zhang, J., Rich, A., Begany, G., & Zhang, S. (2026). [*From Student AI Use to Instructor-Guided AI Learning: A Multi-Campus SUNY IITG Collaboration to Support Responsible AI-Enhanced Teaching*](https://doi.org/10.69772/iil.33). *Innovations in Learning: A SUNY-Focused Teaching Journal*, 2(1).
