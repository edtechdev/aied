---
title: "Uses and Misuses of AI-assisted writing in Engineering Reports"
source_url: "https://peer.asee.org/uses-and-misuses-of-ai-assisted-writing-in-engineering-reports"
created: "2026-12-11T13:57:27-05:00"
updated: "2026-12-15T02:10:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Manteufel et al. (2024) describe what [[teacher-role|instructors]] in a mechanical [[engineering-education|engineering]] course at the [[higher-ed|University]] of Texas at San Antonio saw when [[generative-ai|ChatGPT]] was allowed on a sustainable-energy report in spring 2023. The prose got better: sentences ran longer, paragraphs held together, and key terms recurred in ways earlier semesters lacked. What flagged AI use was not content but style, phrases such as "disproportionately borne" that a student would not say aloud. The paper is a record of observation rather than a measurement: no blind scoring, no authorship detector available at the university and no dishonesty case brought. Its practical point is that a report can improve while the evidence that a student wrote it disappears, so a grade earned on the text alone certifies less than it did. For faculty deciding what to do next, the paper's value is what it concedes about evidence: the usual signals of authorship and the usual [[ai-detection|detectors]] do not work here.

## Key Findings

1. **The [[writing-education|writing]] improved.** Sentences were longer, paragraphs cohered and technical terms appeared more consistently than in the same assignment in past semesters without AI, and instructors judged the prose excellent.
2. **Style was the tell, not the content.** Unusual phrases that did not match a student's spoken vocabulary suggested ChatGPT; otherwise the reports read as solid engineering work.
3. **AI was weak at calculations and figures.** Models gave wrong arithmetic and code, so students did the maths and built graphics themselves or through a multi-step code route.
4. **References from AI could not be trusted.** Students checked citations, found errors, and many corrected or deleted the AI-generated entries themselves before submitting their reports.
5. **The university had no authorship detector.** A plagiarism checker run on older reports found almost nothing, and AI-authorship tools were not available to instructors at the time.
6. **Dishonesty cases were not pursued.** The authors say AI-assisted writing cannot be matched one-to-one to a source, making proof of copying very hard in practice.
7. **The risk is understanding left behind.** A student who pastes AI sections can submit prose that outruns their grasp of the topic and of the calculations behind it.

## The assignment

The course is a mechanical engineering class whose report assignment asked students to choose a location and analyze how electricity is generated there, how the mix is changing toward 2050, and the environmental, economic and societal considerations, with a section on the engineer's ethical role. The brief, outline and grading [[rubrics|rubric]] were detailed and prescriptive.

## What the instructors saw

ChatGPT was allowed in spring 2023, within months of its release, when few students had experience of it. Instructors noticed that students had little trouble using it to draft a report that met the rubric. Compared with previous semesters without AI, sentence structure and paragraph cohesion were above average, sentences were longer, and key words were carried through the text. The prose was judged excellent. What stood out as non-natural was vocabulary: "disproportionately borne" in a paragraph on Florida's energy policy was the example the authors give of a phrase no student would use in speech. Redundancy and vagueness appeared, but no more than in historical student reports. AI was unreliable for equations, calculations and graphics; students either did those by hand or asked the [[conversational-ai|chatbot]] for code, pasted it into Matlab and produced a unique figure that way. References were also unreliable: most students checked them and many made corrections or deleted the AI-supplied entries.

## What the observations show, and what they do not

The paper is an instructor narrative, not a study. There is no comparison group, no blind rating, no count of how many reports were affected and no authorship check; "above average" is an impression against remembered semesters, not a measured baseline. The assignment was designed to be prescriptive, with an outline and a rubric, which is exactly the shape of task a model can fill; the same features that make a rubric easy to grade make it easy to satisfy without the understanding a rubric is meant to certify.

Two of the authors' observations are useful beyond the anecdote. First, students learned quickly that the tool was bad at numbers and citations and adjusted, which suggests they were checking outputs they had reason to doubt. Second, the traditional tools the authors had used to catch [[academic-integrity|cheating]] — posted solutions on a homework-help site, individualized exam numbers, a plagiarism checker — do not apply to text with no single source. They report having no cases to prosecute and doubt a case could be proven. The positive side they concede is real: the tool helped students get past a blank page and produced fewer grammatical errors.

## What this means for practice

- **Instructors.** Grade the working, not just the report: calculations, figure code, references and a short [[oral-assessment|oral defense]] make understanding visible where the prose cannot.
- **Instructional designers.** Ask for a local dataset or a calculation a model cannot supply, and require annotated references that students have verified.
- **Administrators.** Build a [[educational-policy-ai|policy]] now; this department had none when the tool arrived, and detection was not available afterwards.
- **Researchers.** Instructor impressions are a starting point; blind scoring and authorship data are needed before claims about AI's effect on writing quality.

## Limitations

- One course, one semester and one assignment, described from the instructors' own teaching.
- No measured comparison, no blind scoring, no detector and no count of how many reports showed AI use.
- The cue used to infer use — unnatural vocabulary — is a judgment about style and could misfire on students who write formally or have had editorial help.
- The authors brought no dishonesty cases, so nothing here tests whether a case could be proven.
- ChatGPT was new and its capabilities have changed; the observations describe early-2023 models.

## Citation

Manteufel, R. D., Hood, R. L., Crom, A. D., & Karimi, A. (2024). [*Uses and Misuses of AI-assisted writing in Engineering Reports*](https://peer.asee.org/uses-and-misuses-of-ai-assisted-writing-in-engineering-reports). Proceedings of the 2024 ASEE Gulf-Southwest Annual Conference, Paper ID #44730.
