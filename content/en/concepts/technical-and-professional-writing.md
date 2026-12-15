---
title: "Technical and Professional Writing"
created: "2026-12-11T13:45:00-05:00"
updated: "2026-12-15T17:05:00-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [scaffolding]
assessment: [ai-feedback-quality, academic-integrity]
discipline: [engineering education, writing education]
level: [higher ed]
audience: [instructors, curriculum designers]
connected_concepts: [writing-education, engineering-education, assessment, feedback, academic-integrity, ai-literacy, scaffolding, prompt-engineering, generative-ai]
connected_articles: [student-chatgpt-engineering-report-2024, uses-misuses-ai-writing-engineering-reports-2024, chatgpt-technical-writing-chemeng-lab-2025, student-adoption-genai-technical-communication-2025, adoption-genai-engineering-education-2025, ai-resilient-communication-udl-2026, genai-writing-framework-technical-comm-2025, dialogic-science-communication-llm-2026, chatgpt-software-documentation-audience-2025]
confidence: high
contributors: [editor]
reviewed_by: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent

---

> **Technical and professional writing** — the writing a practitioner does at work: laboratory reports, memos, proposals, instructions, and specifications, judged on accuracy about a system and [[usability-research|usability]] by a named audience. [[generative-ai|Generative AI]] covers the part of that work that needs no external object, such as connective prose, structure, and register, and none of the part that requires verifying a measured value or reading an instrument.

## Questions to Consider

- When a lab report reads well but its references are wrong, which parts of the grade should move?
- If a student can produce a clean memo but cannot explain the process it describes, what has the course certified?
- Which genre conventions in your course could a model satisfy without knowing anything, and which require knowing the system?
- Does permitting AI in a technical course change how much students write, or only how polished the writing looks?
- What would an employer assume about a graduate whose reports were AI-polished for four years?

## Introduction

Technical and professional writing is the writing a practitioner does at work: laboratory reports, design documents, memos, proposals, instructions, specifications, and the science communication that carries findings to non-specialists. It differs from the essay in what the reader is entitled to assume. An essay is judged on argument and expression; a technical document is judged on whether it is accurate about a system, usable by a named audience, and conformant to conventions that reader already holds.

That difference matters for [[generative-ai|generative AI]], because the model is strong at exactly the part of technical writing that needs no external object and weak at the part that does. It can produce connective prose, section structure, register, and genre conventions from a prompt. It cannot verify a measured value, invent a citation that resolves, or read the instrument. The gap between those two abilities is what the studies below measure, and it is narrower than the enthusiasm suggests and wider than the panic does.

The engineering and professional-communication evidence is here; the general case for what AI does to writing instruction sits on [[writing-education|writing education]]; the discipline context sits on [[engineering-education|engineering education]]; the assessment questions it raises belong with [[assessment|assessment]] and [[academic-integrity|academic integrity]].

## What the evidence shows

**A permitted tool produced shorter, cleaner reports.** [[student-chatgpt-engineering-report-2024|Manteufel and Karimi (2024)]] compared thermodynamics reports from Spring 2022, before ChatGPT existed, with Spring 2024, when disclosure was required and use was allowed. The later class submitted 31 reports on 140 pages against 28 reports on 169 pages and 88,389 words, with fewer late submissions, fewer incomplete reports and fewer grammar problems. Sections that needed no external source rated at or above 3.96 out of 5. The reference section rated 2.65, the only one below neutral, and the vocabulary tilted toward "comprehensive", which rose from 2 uses to 76, and "crucial", which rose from 18 to 93.

**Instructors could see style and could not see authorship.** [[uses-misuses-ai-writing-engineering-reports-2024|Manteufel, Hood, Crom, and Karimi (2024)]] describe the Spring 2023 version of the same course, where ChatGPT was permitted on a sustainable-energy report. Faculty judged the prose better than in AI-free semesters, with longer sentences and tighter paragraphs. Their only diagnostic was lexical: phrases no student would say aloud. The paper reports no enrollment, no number of reports and no scoring protocol, and its 3% similarity figure belongs to a Spring 2022 submission, before the tool existed.

**Optional use split the class by prompt quality, not by model.** [[chatgpt-technical-writing-chemeng-lab-2025|Das (2025)]] made ChatGPT optional across two laboratory reports in a 24-student senior chemical engineering course. A third of the class used it on the first report and a larger share on the second, which carried a pharmacokinetic model; 8% did not declare. Three quarters of the A grades went to students who wrote unaided, and no independent writer fell below a B. The differences tracked the specificity of the prompt and the student's grasp of the domain, not the model: 70% used free ChatGPT, 15% a paid tier and 15% Gemini.

**Adoption outran trust.** [[adoption-genai-engineering-education-2025|Ovi, Fierro, and Smith (2025)]] surveyed the whole student body at the Colorado School of Mines twice, 601 students in May 2023 and 862 in September 2024. Never-use fell from 30.8% to 17.9%, and 45.1% were weekly or daily users by the second wave. The dominant uses were interpretive rather than generative: explaining a topic at 62.3%, replacing a search at 55.7%, debugging at 48.4%, against drafting code at 26.5% and producing a first draft at 20%. Support for integrating AI into the curriculum reached 91.9% while 73% named misinformation as a concern.

**A lecture changed how students used the tool, not whether they used it.** [[student-adoption-genai-technical-communication-2025|Lai and Karrobi (2025)]] followed 88 students in a lab-based measurements course at Boston University, with a mirrored pre- and post-course survey around one lecture and workshop on [[prompt-engineering|prompting]]. A fifth had never tried the tool beforehand. By the end, nearly 40% reported no writing use at all while frequent use also rose, so the distribution polarized. The uses that survived were surface ones — editing, 28 mentions, and brainstorming, 27 — while search-engine use collapsed from 15 to 3.

**The assignment, not the policy, decided what could be delegated.** [[ai-resilient-communication-udl-2026|Cavanaugh (2026)]] built a technical and professional communication course around three steps: a human draft before any AI exposure, an unedited AI draft of the same task, then a structured comparison. For an external press release, 20% preferred the AI version, 48% their own and 32% a hybrid. For an internal memo to the student's own team, nobody preferred the AI version, 68% preferred their own and 32% the hybrid. The same tool, the same course, and a different verdict once the audience became relational.

**Practitioners draw the automation boundary at judgment, not at task type.** [[genai-writing-framework-technical-comm-2025|Getto, Kelley, and Vance (2026)]] turn the question into a procedure: inventory the documentation task, run it past four diagnostic questions, then place it on a boundary between rote work a model can own and specialist judgment it cannot. Their suitability tables put documentation at four on a six-point scale, research at five and teaching at six, which is a practitioner judgment rather than a measured one. The framework's value is that it makes the boundary explicit before a prompt is written, and its limit is that nothing in the paper tests whether the boundary holds.

**Training the dialogue, not the monologue, is where the measurable gain sits.** [[dialogic-science-communication-llm-2026|Yacobson, Baram-Tsabari, and Amir (2026)]] built a science-communication course around a model that plays an interlocutor, with 37 participants practicing question-and-answer exchanges. Expert-rated performance rose from 0.20 to 0.30 on a three-point scale; interpersonal rapport rose from 0.18 to 0.33, perspective-taking and listening from 0.09 to 0.25, and content from 0.42 to 0.49. Integrity and humility did not move, from 0.11 to 0.13. That is the pattern a cooperative partner predicts: the dimensions a willing interlocutor can reward improve, and the one that requires being challenged does not.

**Adapting a document for a named reader is the thing the model does well, and simplification is the price.** [[chatgpt-software-documentation-audience-2025|Bala, Sahling, Haase, and Mendling (2025)]] rewrote three [[open-source|open-source]] documentation sets with ChatGPT-4, once for managers and once for developers, then had 25 practitioners rate all three versions. Manager-adapted text was rated far better for managers — 4.75 against 2.75 for the Amazon original on a five-point item — and clearly worse for technical readers, which is what the prompt asked for. The developer-adapted versions were rated at or above the original for technical readers on two of three documents, so the paper's own claim that developer adaptation partly failed is not what its table shows. The readability indices do not distinguish the two adaptations at all, and the survey's questions about factual errors were never reported.

## Why the genre decides what the tool can carry

Read together, these studies locate the model's competence precisely. It holds the conventions of a genre and the connective tissue between claims. It does not hold the object the document is about. That is why a thermodynamics report gets cleaner in the sections that describe method and worse in the section that cites sources, and why the effect appears in the prose a rubric weights most.

The rubric is the mechanism. Technical report [[rubrics]] reward organization, clarity, completeness and format — the four things a model supplies most cheaply. They reward accuracy and evidential support, which the model cannot supply and which are harder to score at scale. When instructors grade the visible layer, better visible prose reads as better work, and the grade stops evidencing the engineering behind it. Manteufel's reference score of 2.65 is what happens when a rubric does reach the layer the model cannot touch.

Cavanaugh's result adds the second half: delegability is a property of the success criterion, not of the tool. A press release is judged against conventions a model has seen thousands of times, so an AI draft is competitive. A memo to your own team is judged on a relationship and a situated judgment, so the same draft is not. The instructional move that follows is to write criteria that are relational or evidential, not merely formal, and then to test whether students can tell which of their criteria survived delegation.

The uncertainty is in the design of the evidence. Six of these nine studies are single-course or single-organization cases with no control group, one is a repeated cross-section at one institution, one is a framework with no evaluation at all, and one is a document experiment rated by 25 practitioners. None reports a blind score of report quality across conditions. The strongest claim the literature supports is about where the gains and losses land, not how large they are.

## Implications for Practice

- **Laboratory instructors.** Weight references, uncertainty and data interpretation above format in the report rubric. Those are the sections AI cannot fill, and raising their weight is what restores the grade as evidence.
- **Course coordinators.** Require a human draft before AI exposure, as Cavanaugh does, and collect the comparison. The [[reflection|reflection]] is where students show whether they can tell which decisions were theirs.
- **Program directors.** Audit which genres your curriculum sends to industry. Memos, instructions and specifications are the ones employers read, and they are the ones where AI drafts are least adequate.
- **Writing center and [[feedback|feedback]] staff.** Ask for the prompt before the draft. Prompt specificity separated the strong from the weak users in Das's class more than model choice did.

## Where the evidence is thin

No study here blind-scored report quality, and none followed students into professional practice. The [[self-report-measures|adoption surveys]] measure what students say they do, not what their documents show. The professional-communication literature that would carry the rhetorical side — audience theory, technical editing, instruction design — is cited in the field's journals but has not been ingested here.

## Common Misconceptions

**"If the report reads well, the student learned the material."** The evidence separates those two things. Clean prose in a section that needs no evidence is the cheapest thing a model produces.

**"AI cannot help with technical writing because it gets facts wrong."** It helps substantially with the layer that carries no facts, which is most of a report's word count. That is the problem, not the reassurance.

**"Banning the tool restores the old evidence."** Students arrive having used it elsewhere. The workable move is designing criteria the tool cannot satisfy and testing for them.

**"[[ai-detection|Detection]] will settle it."** None of these studies found a reliable signal beyond vocabulary, and one of them found even that signal needs a baseline of the student's own speech.
