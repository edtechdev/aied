---
title: "AI Prompt Architect Pro: Designing a No-Code Tool for Educator-Created Learning Applications"
authors: ["Georgios Korakakis", "Konstadina Dalacosta", "Maria Vlassi"]
venue: "International Journal of Designs for Learning, 17(3)"
published: "2026"
doi: "10.14434/ijdl.v17i3.42810"
source_url: "https://doi.org/10.14434/ijdl.v17i3.42810"
created: "2026-12-18T06:05:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
sources: ['raw/papers/korakakis-ai-prompt-architect-pro-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [design case]
research_method: [system development]
level: [secondary]
audience: [instructors, curriculum designers, educational technology developers]
discipline: [chemistry education, teacher education]
pedagogy: [scaffolding, cognitive-load-theory, game-based-learning]
technology: [generative-ai, llm, prompt-engineering, edtech-platform]
ethics: [universal-design-for-learning, accessibility]
foundations: [teacher-ai-competency, ai-literacy, learning-design]
methods: [usability-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Korakakis et al. (2026) describe AI Prompt Architect Pro, a client-side no-code web tool built with Greek [[secondary-education|secondary]] [[chemistry-education|chemistry]] teachers so that [[teacher-role|educators]] can create interactive learning applications without [[cs-education|programming]]. Three linked modules move from the official Grade 11 chemistry [[curriculum-design|curriculum]], through a menu of 21 pre-validated interaction types, to a prompt studio that configures design and [[accessibility|accessibility]] parameters and can execute the prompt through an optional Gemini API key. The design follows [[tpack|TPACK]]: the tool absorbs the technological knowledge teachers lack while they supply curriculum and [[pedagogy|pedagogy]] through structured selection. Accessibility options are on by default, each option carries a short explanation, and the output is a single HTML file that runs offline, with no student data leaving the machine. The case documents recurring failures in AI-generated code and the prompt rules written to prevent them. A classroom narrative drawn from a pilot with six teachers shows the workflow working, and its friction; the authors report no student outcome data.

## Key Findings

1. **Structured selection replaced free text after teachers' wording was misapplied.** Checkboxes and dropdowns also surfaced options teachers would not have thought to request.
2. **The interaction menu was cut to what the model could build.** It offers 21 types across four categories and omits multiplayer, augmented reality, and particle simulations that generated non-functional code.
3. **Accessibility is the default, not an add-on.** High contrast, keyboard navigation, and screen reader support arrive pre-selected, so a teacher must actively opt out of access.
4. **Prompts are complete documents, not conversation turns.** Context loss and feature regression led the designers to resend every constraint each time, with "MUST INCLUDE" sections and stops before code.
5. **Recurring code faults now carry standing warnings.** CSS variables in JavaScript, mouse-only drag handlers, missing UTF-8 declarations, and skipped scenario phases each got a template rule.
6. **Embedded design education is untested.** Panels explain Nielsen's heuristics and Norman's principles at the point of choice; whether teachers retain them is an open question.

## Curriculum, interaction, prompt: three modules in sequence

The first module presents the Greek Grade 11 chemistry curriculum in its official hierarchy of chapters, sections, subsections, and learning outcomes. Cascading dropdowns show one level at a time, a [[cognitive-load-theory|progressive disclosure]] pattern, and a chosen subsection displays its outcomes and the Ministry's suggested activity type — a specific instructional target. The selection is saved to browser storage so later modules stay aligned.

The second module offers 21 interaction types in four groups: core tools, [[game-based-learning|gamification]], simulations, and advanced options such as adaptive testing; teachers may combine several. The third configures Nielsen's heuristics, Norman's principles, WCAG 2.1 Level AA criteria, style, palette, and scenario count, then assembles the prompt.

## Design decisions fitted to Greek school realities

The tool is a set of HTML files using browser storage: no server, no installation, offline operation, and no student data leaving the machine. Output applications are single HTML files. That rules out databases and servers, but matches how materials move in Greek schools, by USB drive or email on unreliable networks with uneven IT support.

Early prototypes accepted free text, but teachers' wording was misread or applied unevenly; a request for big buttons for students with motor difficulties produced larger buttons on some screens only, or buttons too close together to help. Structured selection exposed options teachers would not have requested and recorded what was asked. Accessibility criteria are pre-selected and all palettes meet contrast requirements, in line with [[universal-design-for-learning|universal design for learning]]. Each option opens a panel with a definition, examples, and a citation, which the authors treat as [[teacher-ai-competency|professional development]].

## Where AI code generation kept failing

Prompts are complete documents, not conversation turns. Iterative requests to add keyboard navigation or a score counter made the model forget earlier requirements; in one case the code reading curriculum data vanished during visual refinements. The fix was to regenerate the full specification each time, with JSON schemas for shared data and "MUST INCLUDE" lists. Feature regression followed the same pattern: adding color-coded feedback broke dragging, and restoring dragging removed the feedback.

Four systematic faults recurred: CSS variables used directly in JavaScript, which fails silently; mouse-only drag handlers, leaving tablets unsupported; a missing or misplaced UTF-8 declaration, garbling Greek text; and ignored stop signals after scenario proposals. Each got a prominent template rule, which reduced but did not eliminate errors. The lesson for [[prompt-engineering]] is that [[generative-ai]] tools need standing countermeasures for [[llm]] faults, not clearer wording.

## The composite classroom use case

The classroom narrative is a composite from six chemistry teachers in initial pilot testing. A teacher in Thessaloniki selects carboxylic acids, adds drag-and-drop sorting and a quiz, and keeps the default accessibility settings because she has a student with low vision. Without an API key, she copies the prompt into Gemini, chooses one of three scenarios, and refines the result after finding that wrong answers say only "Wrong" without explaining why. The next week her students work in pairs on tablets, and keyboard navigation she had not chosen lets a student with a motor impairment take part. The build took about 35 minutes, against the 15–20 quoted for familiar users.

## What this means for practice

- **Instructors.** Choose the curriculum outcome first and judge the generated activity against it. The stated outcome and suggested activity type give you a standard for testing output.
- **Curriculum designers.** Make accessibility the default rather than an option to find. Teachers rarely thought to request keyboard navigation or screen reader support, but kept the settings once they were on.
- **Educational technology developers.** Send the full specification with every request, including requirements that must not regress. Conversational refinement is where requirements disappear.
- **Instructional designers.** Put the explanation at the point of choice. A panel defining a heuristic with a classroom example turns a configuration screen into professional learning.

## Limitations

- No outcome data. The case reports design and development, with no pre/post measure or analysis of student learning.
- The pilot is small and narrative: a composite from six chemistry teachers, without counts, an instrument, or follow-up.
- The same team built and evaluated the tool; three authors, two chemistry teachers, tested their own applications. Independent use is untested.
- One narrow curriculum: Greek Grade 11 chemistry only. Adapting to other subjects or national curricula requires restructuring the curriculum module.
- Output quality stays variable: some generations fail entirely, other bugs surface only in classroom use, and model updates change results unpredictably.
- Integrated execution needs a Google Cloud account and API key, the step pilot teachers found hardest.

## Citation

Korakakis, G., Dalacosta, K., & Vlassi, M. (2026). [AI Prompt Architect Pro: Designing a no-code tool for educator-created learning applications](https://doi.org/10.14434/ijdl.v17i3.42810). *International Journal of Designs for Learning, 17*(3), 32–44.
