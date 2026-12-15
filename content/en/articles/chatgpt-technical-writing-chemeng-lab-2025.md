---
title: "Work-in-Progress: Leveraging ChatGPT to Support Technical Communication Skills (Writing) in a Senior Chemical Engineering Laboratory Course"
source_url: "https://peer.asee.org/work-in-progress-leveraging-chatgpt-to-support-technical-communication-skills-writing-in-a-senior-chemical-engineering-laboratory-course"
created: "2026-12-11T13:57:27-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
published: "2025"
sources: ['raw/papers/chatgpt-technical-writing-chemeng-lab-2025.md']
confidence: medium
contributors: [editor]
evidence_context: educational
pedagogy: [scaffolding]
discipline: [engineering education, writing education]
level: [higher ed]
methods: [mixed-methods-research]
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

> **Synthesis:** Das (2025) reports what happened when 24 senior chemical [[engineering-education|engineering students]] could choose to use [[generative-ai|ChatGPT]] while [[writing-education|writing]] two laboratory reports in a fall 2024 course. Use was optional, untaught and disclosed: students who used a [[conversational-ai|chatbot]] appended their prompts and a note on how the output was used, and those who declined said so. A third of the class reported using AI on the first report, and the share rose on the second, which added a two-compartment pharmacokinetic model. Most users asked for grammar, flow and organization fixes, not analysis. Students who earned an A had mostly written unaided, and no unaided writer finished below a B. Das reads the pattern as compensatory — the tool is reached for when an assignment outruns a student's confidence — and ties good assisted outcomes to detailed, well-structured prompts. It is one course, with self-selected users and letter grades only, and the author teaches it and reports the work as in progress.

## Key Findings

1. **AI use was optional, and uptake tracked difficulty.** A third of the class reported using a chatbot on the first report; the share rose on the second, which required a pharmacokinetic model.
2. **Editing, not thinking, was the dominant use.** Grammar and writing enhancement was the most reported category, with nearly every user asking for corrections to grammar, flow and organization.
3. **Unaided writers took the top grades.** Three-quarters of the students who earned an A had written without AI help, and no independent writer finished below a B.
4. **Free ChatGPT dominated.** Most students who used AI chose the free version, a smaller share paid for ChatGPT 4.0, and a similar small share used Google Gemini.
5. **Outcomes separated on the prompt, not the product.** Students who earned high grades after using AI generally wrote detailed, structured prompts; vague prompts paired with a shaky grasp of the engineering produced weak reports.
6. **The prompt log made the reasoning visible.** Requiring prompts and a note on how output was used let the instructor tell an edit to the prose from a substitution for the thinking.

## What the course allowed and asked

The course is a senior chemical engineering laboratory at the [[higher-ed|University of Maryland, Baltimore County]], in fall 2024, with 24 students, a weekly lecture and a four-hour lab. Six experiments ran; two open-ended ones were studied — dye-sensitized solar cells and dye release from alginate beads. Reports were drafted, scored on a standard [[rubrics|rubric]], and any report below 80 percent had to be revised against instructor comments and regraded; about 80 drafts and finals were examined.

Students could use a chatbot at any stage or decline. Users appended their prompts and a note on how the generated text was incorporated; non-users declared the work independent. No prompt training was given, and each student chose a model.

## What students used it for, and who used it

A third of the class reported using a chatbot on the solar cell report; the share rose on the drug-release report, which Das credits to the pharmacokinetic model students had to build. Eight percent never declared. Among users, most chose free ChatGPT, with smaller shares on paid ChatGPT 4.0 and Gemini. Grammar and writing enhancement was the most frequent category, with nearly every user asking for grammar, flow and organization fixes; smaller groups asked for concept explanations, plotting code, source-finding and section structure.

Grades did not converge between users and non-users. Three-quarters of the A grades went to students who wrote unaided, and no independent writer fell below a B. Two readings survive: strong writers do not need the tool, or the tool does not manufacture the competence that earns an A. The second fits what students asked for. Surface repair improves readability; it does not supply a defensible interpretation of a current-voltage curve.

## What the prompt log reveals

Where assisted reports earned high marks, Das reports that students had written well-structured, detailed [[prompt-engineering|prompts]]. That bounds the mechanism the paper can support: output was limited by the specification the model received, and the specification by what the student understood about the experiment. A student who can name the audience, the section's job and the constraint gets usable prose; one who asks for "a discussion of my results" hands over the part of the work not yet done. Poor outcomes clustered where vague prompts met thin domain knowledge, and Das adds a second failure: unreflective acceptance of whatever came back.

The disclosure appendix is the quiet methodological find. Requiring the prompt made the student's reasoning auditable, and the audit is what let the instructor separate an assist to the prose from a substitution for the thinking. The design is not [[scaffolding|scaffolding]]: a chatbot a student summons, prompts and accepts does not calibrate or withdraw. It is a single course with self-selected users, and grades are letter grades only.

## What this means for practice

- **Instructors.** Require the prompt log and read it as [[formative-assessment|formative]] evidence, not a compliance artifact; it is the cheapest window onto whether a student used the tool to edit prose or to avoid thinking.
- **Instructional designers.** Teach specification directly in course materials — audience, the section's job, the constraint, and what the model must not invent. Students arrived without it, and the reports show the cost.
- **Laboratory course coordinators.** Attach the AI-permitted submission to the experiment with the most modeling, not the least, and pair it with a short [[oral-assessment|oral defense]] of the analysis.
- **Writing center staff.** Offer prompt review beside draft review; a badly specified prompt is diagnosable in minutes and predicts what comes back.
- **Program directors.** Read rising disclosure rates as a signal about assignment difficulty and student confidence, not as evidence of declining [[academic-integrity|integrity]].

## Limitations

- Work in progress with no control group and no random assignment; students chose whether to use AI, so users and non-users differ by construction.
- One course of 24 students at one institution; about 80 reports are repeated observations from the same students.
- AI use is [[self-report-measures|self-reported]], with eight percent undeclared, and usage categories were generated by prompting ChatGPT with students' responses before the author verified them.
- Only letter grades are reported; the promised comparison of content and depth has no rubric sub-scores, so depth was asserted rather than measured.
- No prompt instruction was given, so prompt quality reflects prior habits rather than what teaching would produce.
- Failure cases are described but not shown, the author having cut examples for space.

## Citation

Das, G. K. (2025). [*Work-in-Progress: Leveraging ChatGPT to Support Technical Communication Skills (Writing) in a Senior Chemical Engineering Laboratory Course*](https://peer.asee.org/work-in-progress-leveraging-chatgpt-to-support-technical-communication-skills-writing-in-a-senior-chemical-engineering-laboratory-course). ASEE Annual Conference & Exposition 2025, Paper ID #46722.
