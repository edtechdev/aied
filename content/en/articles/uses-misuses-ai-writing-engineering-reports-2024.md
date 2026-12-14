---
title: "Uses and Misuses of AI-assisted writing in Engineering Reports"
source_url: "https://peer.asee.org/uses-and-misuses-of-ai-assisted-writing-in-engineering-reports"
created: "2026-12-11T13:57:27-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2024"
sources: ['raw/papers/uses-misuses-ai-writing-engineering-reports-2024.md']
confidence: low
contributors: [editor]
evidence_context: educational
foundations: [ai-literacy]
assessment: [academic-integrity]
discipline: [engineering education, writing education]
level: [higher ed]
methods: [qualitative-research]
research_method: [case study]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Manteufel, Hood, Crom and Karimi (2024) describe what happened when a mechanical engineering course at the University of Texas at San Antonio allowed ChatGPT on a sustainable-energy report in Spring 2023. Instructors judged the prose better: sentences ran longer and paragraphs held together better than in earlier, AI-free semesters. The giveaway was style rather than content, since students produced phrases they would never say aloud. None of it was measured: no blind scoring, no authorship detector at the university, no case ever brought. That is the paper's real finding: the submitted report can improve while the evidence that a student wrote it disappears.

## Key Findings

1. **Permitted AI use improved the writing instructors could see.** Sentence structure and paragraph cohesion in the Spring 2023 reports were rated above what earlier, AI-free semesters produced; the authors call the assisted prose excellent overall, though also redundant and vague in the way student reports always are.
2. **The observable fingerprint was lexical.** Faculty suspected assistance when a report used words absent from the student's spoken vocabulary; the paper's example has costs "disproportionately borne" by low-income households. Because written vocabulary tracks how a student talks, an unexpected register reads as a signal.
3. **Suspicion did not convert into a case.** The authors have pursued dishonesty before, buying Chegg accounts and embedding unique numbers in exam questions, and they say none of it transfers: AI text leaves no second document to compare against.
4. **The tool was strong on prose and weak on quantitative or evidentiary work.** Calculations came back wrong, references were unreliable, figures could not be produced directly, so students did the arithmetic, checked citations and built graphics by requesting code and running it in MATLAB.
5. **Faculty believe the grade can now overstate understanding.** A report reads as competent while the student's grasp of the topic may be thin, since cut-and-paste production leaves the writer's knowledge where it was before the tool was opened.

## Study Design & Method

This is a single-course teaching case from the Mechanical Engineering Department at the University of Texas at San Antonio, reported by the four authors from that department. Most assessed work in the course is worked problems tied to ABET student outcome 1; the report carried outcome 4, which asks students to recognize ethical and professional responsibilities in context. In Spring 2023 each student chose a location and wrote "Sustainable Electricity Generation in ___," covering the current generation mix, trends to about 2050, environmental, economic and societal considerations, and the engineer's duties under the NSPE code. Students were permitted to use ChatGPT and given a suggested outline plus a detailed rubric.

The evidence is instructor observation, not measurement. No enrollment figure, report count, blind rating or scoring protocol appears in the paper, and the comparison is to the authors' recollection of earlier semesters. The only instrument named is the Unicheck similarity detector, run on Spring 2022 reports that predate ChatGPT and therefore say nothing about the assisted cohort. Analysis is limited to excerpts: one Florida paragraph and one MATLAB script.

## Why a prescriptive rubric makes AI prose look like learning

The assignment was built to remove ambiguity, and that design is what made the tool effective. A suggested section order, a defined set of considerations to cover, a named code of ethics and a projection horizon near 2050 handed the model most of the structure it needed. The authors record the consequence: with the report this prescriptive, students had little trouble producing work the faculty judged to be of relatively high quality.

What rose was the layer the rubric could see — sentence structure, paragraph cohesion, consistent use of key terms — which is also the layer a language model is best at. The content itself was public and descriptive: how a state generates its electricity, what its plan for 2050 looks like, which stakeholders a project affects. Restating that fluently is a composition task, not an analytical one, so the mark measured composition.

Grades had been doing two jobs. They certified that the student could write, and they served as proxy evidence that the student had done the reading and the arithmetic. Once the first job was outsourceable, the second lost its warrant, and the rubric had no column in which to notice.

The tell that remained is a perception, not a measurement. "Disproportionately borne" is visible as foreign only against a baseline of how that particular student speaks. An instructor who has taught someone for a semester can supply that baseline; a large lecture section, or an adjunct meeting the class twice a week, cannot. Nor was there an instrument to substitute, since no one-to-one comparison of writing exists for AI text — precisely what plagiarism procedure depends on. The 3% similarity score from Spring 2022 shows that the pre-AI corpus was clean, not that the assisted one could be checked.

Where the tool failed, the assignment kept its grip: wrong calculations, unreliable references and no direct illustrations meant students did the arithmetic, verified citations and built plots through a code-then-run loop. That division of labor is the useful lesson: quantitative work stayed with the student because the model could not do it, and prose moved to the model because it could. Learning did not vanish so much as migrate into the categories a report rubric weights least.

## Connection to the broader knowledge base

Research on [[engineering-education]] is built mostly from studies that arrive with instruments — attitude surveys, scored rubrics, pre/post designs — so this paper is useful as an outlier: an account of the reports stacked on the desk. Its central problem, that a grade no longer evidences authorship, sits alongside [[assessment]] and [[academic-integrity]], where detection is usually framed as a question of tooling; here the tooling is absent and text comparison cannot stand in for it. [[writing-education]] pages already separate surface delegation from deep delegation and treat the deep kind as the damaging one. This case runs the other way — students kept the data work and handed over the prose — which puts the loss on the grade as evidence rather than on the writer's skill. [[generative-ai]] policy debates gain a documented case of permitted use that improved mechanics while loosening the link between document and understanding.

## What this means for practice

- **Instructors.** Grade what a chatbot cannot fake: the raw data table, the units, sources with access dates, and the script behind each figure. Figures that arrive with runnable code are hard to outsource.
- **Instructors.** Collect one short handwritten paragraph in class, early, on the report's topic. That gives you the lexical baseline this paper's diagnostic needs and turns "this doesn't sound like them" into a comparison you can file.
- **Program directors.** Written reports mapped to student outcome 4 are weak accreditation evidence once the prose is delegated. Add a short oral defense of the environmental and ethical section so the outcome rests on what the student can say.
- **Writing center staff.** Expect polished drafts the writer cannot explain. Ask the student to paraphrase each claim and name its source before touching sentences; the presenting problem looks like style and is usually comprehension.
- **Department chairs.** Do not treat similarity scores as AI evidence. A 3% result on a pre-AI cohort measures the old problem, and a case built on stylometric suspicion will not survive an appeal; require an oral follow-up conversation instead.

## Limitations

- The authors concede that the level of assistance cannot be confirmed in any individual report, that their work is observation rather than analysis, and that they have never prosecuted an AI-related dishonesty case.
- Beyond that: one course, one semester, one institution, no control section and no report count, so nothing separates the tool's effect from cohort or assignment effects.
- Their judgment that prose was above average rests on faculty memory, not scored work.
- The 3% similarity figure describes reports that predate ChatGPT.
- The lexical tell depends on instructors knowing how their students talk, which does not scale to a large lecture section.

## Citation

Manteufel, R. D., Hood, R. L., Crom, A. D., & Karimi, A. (2024). [*Uses and Misuses of AI-assisted writing in Engineering Reports*](https://peer.asee.org/uses-and-misuses-of-ai-assisted-writing-in-engineering-reports). Proceedings of the 2024 ASEE Gulf-Southwest Annual Conference, Paper ID #44730.
