---
title: "TiBOT AI, A Custom GPT to Support Competency-Based Learning: A Design Case"
authors: ["Jafar Tavakoli", "Holly Fiock Brown"]
venue: "International Journal of Designs for Learning, 17(3)"
published: "2026"
doi: "10.14434/ijdl.v17i3.42603"
source_url: "https://doi.org/10.14434/ijdl.v17i3.42603"
created: "2026-12-18T06:05:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
sources: ['raw/papers/tavakoli-tibot-custom-gpt-competency-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [design case]
research_method: [system development]
level: [higher ed]
audience: [faculty developers, instructional designers, instructors]
discipline: [teacher education]
pedagogy: [scaffolding, socratic-method, metacognition, self-regulated-learning]
technology: [generative-ai, llm, rag, conversational-ai]
assessment: [academic-integrity, rubrics]
foundations: [teacher-ai-competency, learning-design, agency]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Tavakoli and Fiock Brown (2026) describe how they configured TiBOT AI, a custom GPT for Purdue [[higher-ed|University]]'s self-paced, competency-based TiBOT licensure program, where pre-service [[teacher-role|teachers]] submit artifacts and [[reflection|written reflections]] for ten core competencies. The program serves more than 900 students across four catalog years, and students got stuck interpreting sub-competency criteria or explaining how their work met them. They chose a document-grounded assistant with student-facing reference documents and instructions following a four-step pattern: ask, wait, engage, explain. The design tension is scaffold versus crutch: the assistant should surface evidence and ask questions without choosing artifacts, [[writing-education|writing]] reflections, or evaluating submissions. The case reports configuration choices and [[formative-assessment|formative]] testing with two students, two TAs, and two faculty on three competencies, not an outcome study. TiBOT AI is offered as an optional staff supplement; its value lies in the instructional decisions that turned [[rubrics|rubrics]] into guidance.

## Key Findings

1. **The support gap sat at judgment points.** Students stalled over interpreting sub-competencies, choosing artifacts, and explaining alignment.
2. **Alternatives failed on maintenance or boundaries.** A fixed Q&A plugin needed thousands of authored entries and pushed direct answers; general ChatGPT wrote reflections and misstated expectations.
3. **Rewriting documents was the central design move.** Student-facing references, one per competency, explain expectations and embed integrity reminders; the assistant retrieves them rather than training on them.
4. **Custom instructions define a questioning role.** The GPT stays on TiBOT questions, asks first, waits, engages the interpretation, then explains from documents; platform settings narrow its scope.
5. **Formative testing found drift toward helpfulness.** With two students, two TAs, and two faculty, it usually asked first but sometimes explained too soon or supplied reusable wording.
6. **Testing shifted prompts from suggestions to inquiry.** The team replaced sentence starters with questions, defined ambiguous terms, and repeated boundaries, concluding instructions alone cannot guarantee behavior.

## Why a self-paced program needed an on-demand scaffold

TiBOT prepares pre-service teachers to design technology-integrated instruction for face-to-face, blended, and online K-12 settings. Students demonstrate mastery of ten standards-aligned competencies by submitting artifacts and written reflections, which demands substantial [[self-regulated-learning|self-regulation]] and [[metacognition|metacognitive]] judgment.

The program already supplied Brightspace resources, rubrics, a required orientation, lab hours, and appointments. Students still stalled over sub-competency language, artifact alignment, and surface-level reflections, and asynchronously they often delayed seeking help. The goal was an optional, on-demand [[scaffolding|scaffold]] that neither replaced staff nor took over the decisions that demonstrate competence.

The tension is scaffold versus crutch: the assistant could not choose artifacts, evaluate submissions, or supply copy-ready reflections, and it had to be maintainable by faculty and TAs serving more than 900 [[teacher-education|teacher education]] students across four catalog years.

## What the assistant was built from

A manual WordPress question-and-answer plugin would have needed thousands of vetted entries and pushed exchanges toward answers. General-purpose ChatGPT sometimes completed reflections, misstated expectations, or overstepped, risking understanding and [[academic-integrity|academic integrity]].

The Custom GPT Builder route used ten reference documents, one per competency, uploaded as Knowledge: student-facing explanations with examples aligned to rubrics, prompts, and reminders such as "Do not complete this for the student." Responses draw on them in a [[rag|retrieval-augmented, document-grounded]] configuration, not as training data.

Instructions limited the assistant to TiBOT questions, required a guiding question first, barred it from writing reflections, selecting artifacts, or giving copy-ready explanations, and set a supportive, non-evaluative tone. The four-step pattern was explicit: Ask an open-ended question, Wait, Engage by affirming or gently redirecting the interpretation, then Explain briefly from the documents. This makes [[socratic-method|Socratic questioning]] a [[prompt-engineering|prompt-design]] rule. An orientation video taught students to paste exact sub-competency wording, describe artifacts without identifiers, and name where they were stuck.

## Formative testing and the drift toward answering

Before expanding beyond three difficult competencies, the team tested with two students, two TAs, and two faculty, examining interaction pattern, tone, and integrity boundaries. The assistant often asked guiding questions and stayed on topic, but testers saw it explain too quickly or offer reusable language, the line between scaffolding thought and substituting for it.

Revisions moved from suggestion to inquiry, replacing "You might write..." with "What might you explain to show how your artifact aligns?" The team defined inconsistent terms—student-facing material versus instructor-only plan, design versus implementation, artifact versus description, reflection versus summary—and repeated role boundaries. Repetition helped, yet the need for it showed instructions were not sufficient. The team planned a light Markdown structure and listed future additions: annotated work samples, misconceptions, FAQ clarifications, and finer rubric explanations.

## Boundaries, access, and what the case does not claim

Access varies by account: the public link does not guarantee the same models or limits. The authors did not validate free versus paid tiers and offer it only as an optional supplement to existing program support. Equity also mattered: students who supplied the exact sub-competency, described the artifact, and named their sticking point appeared to get more useful guidance.

Students are told not to enter names, grades, identifiable K-12 information, or confidential school data; a personal GPT setting is not an institutional guarantee, so broader adoption would require Purdue review of consent, retention, and privacy. Guidance limits submissions to a learner's own draft language and brief, non-identifying artifact descriptions, not third-party materials. The case is a design narrative, not an impact evaluation.

## What this means for practice

- **Instructional designers.** Treat the reference set as the design surface: rewrite rubrics as student-facing explanations and questions, keep one document per competency, and embed integrity boundaries.
- **Instructors.** Teach students to paste the exact sub-competency, describe the artifact without identifiers, and name where they are stuck; that framing appeared to help.
- **Faculty developers.** Test the pattern on hard competencies with students, TAs, and faculty; watch for early explanation and reusable wording, then revise.
- **Program leaders.** Name who may revise documents, who reviews changes, and how versions are tracked, and build job aids for future TAs.
- **Administrators.** Treat access tiers, data controls, and permission for third-party content as institutional review questions, not details settled by a link.

## Limitations

- No outcome study: testing involved two students, two TAs, and two faculty on three competencies; the case offers design reasoning, not evidence of stronger learning or submissions.
- No systematic comparison of models or account tiers; hosted configuration may shift, and free and paid access were not validated.
- Document grounding and instructions cannot guarantee behavior: the model may draw on general knowledge, give unsupported answers, leave the questioning pattern, or bypass prompt-based safeguards.
- Proposed reference additions and a revision workflow remain future work; broader adoption requires institutional privacy, consent, retention, and intellectual-property review.

## Citation

Tavakoli, J., & Fiock Brown, H. (2026). [TiBOT AI, a custom GPT to support competency-based learning: A design case](https://doi.org/10.14434/ijdl.v17i3.42603). *International Journal of Designs for Learning, 17*(3), 90–105.
