---
title: "Use of AI Tools in Learning Software Development Management: A Comprehensive Experience"
created: "2026-11-30T06:20:41-05:00"
updated: "2026-11-30T06:20:41-05:00"
type: article
authors: ["Fontela, C.", "Schenone, M."]
published: "2026"
venue: "(conference/experience report; no venue printed on the PDF)"
sources: ['raw/papers/fontela-schenone-ai-tools-software-development-management-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [case study, survey]
page_kind: [implementation]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, faculty developers, researchers]
discipline: [cs education, engineering education]
technology: [generative-ai, llm, human-in-the-loop-ai, prompt-engineering]
assessment: [process-oriented-assessment, oral-assessment, authentic-assessment]
pedagogy: [project-based-learning, active-learning]
methods: [quantitative-research, qualitative-research]
foundations: [agentic-ai, cognitive-offloading, ai-literacy, curriculum-design, human-ai-collaboration]
ethics: [automation-bias, hallucination-risk]
connected_concepts: [cs-education, engineering-education, agentic-ai, human-in-the-loop-ai, prompt-engineering, cognitive-offloading, automation-bias, project-based-learning]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Fontela and Schenone describe a semester of GDSI, a mandatory 96-hour software development management course in the [[cs-education|computer engineering degree program]] at the Universidad de Buenos Aires, where teams ran a seven-sprint MVP with free choice of AI tools and had to justify every tool choice, absorb unannounced change requests at each sprint demo, and defend the whole lifecycle orally. An anonymous end-of-course survey drew 82 responses from 109 enrolled students: 83.8% agreed that effort had shifted toward reading and validating code, and 93.8% agreed that well-defined requirements prevent hallucinations. Those are perceptions from one course, not outcomes — the authors report no grades, velocity, defect or code-quality data and no comparison cohort — but they document what a management course looks like once production is delegated to [[agentic-ai|agents]] and the human work becomes specification and audit.

Agentic coding tools now produce a working first version of most of what a student team would once have typed by hand, so the scarce competence in a software project has moved to specifying what should exist, reviewing what arrived, and answering for it afterwards. [[engineering-education|Software engineering curricula]] still spend most of their hours and grade weight on producing code. The managerial layer of a delivery — picking a tool for each activity, holding an architecture, absorbing a change of scope without losing the system — is what remains irreducibly human, and it is the part a course can assess.

*(Experience report: the evidence is self-reported perception from one course, with no objective performance measure and no comparison cohort.)*

## Key Findings

- **The bottleneck moved to validation.** 83.8% of the 82 respondents agreed that AI shifted effort toward reading and validating code, and the identical 83.8% agreed that AI-generated code was easy to intervene in and refactor.
- **Requirement quality drew the strongest agreement in the survey.** 93.8% agreed that well-defined requirements prevent hallucinations, well ahead of either statement about code-level work.
- **Hallucinated dependencies were the most frequently reported failure.** Assistants produced code referencing missing libraries, invented methods and deprecated endpoints; it looked syntactically correct and failed at compile or run time. Teams answered with strict continuous integration, checks against official documentation, and independent testing of every suggested endpoint.
- **AI solved local problems and broke the architecture.** Several teams reported code that bypassed layer separation — direct database calls from UI components — and accumulating technical debt. The mitigation was [[human-in-the-loop-ai|human review]] of AI-generated pull requests for architectural compliance, plus architectural constraints written into the prompt context.
- **Convincing output invited [[automation-bias|automation bias]].** Subtle logic errors and mishandled edge cases arrived in code that "looks highly convincing"; teams moved to test-driven development, often asking the model to write the unit tests before the implementation.
- **Large refactors lost context.** Models occasionally dropped business logic, deleted functionality or caused regressions; teams narrowed each intervention and leaned on version control to revert.
- **The incidents were real.** The authors list an unprompted deletion of a remote database, functional code destroyed during a merge conflict, and at least one exposed API key.

## How ownership was made testable

GDSI is mandatory, 96 hours, and sits in the professional cycle beside courses on product discovery and requirements and on architecture and delivery. The curriculum skips maturity models such as PMI and CMMI to concentrate on applied management, and teaching is learner-centered on a flipped classroom, with student-led seminars and written midterms replaced by [[project-based-learning|project work]]. Teams deliver an MVP against a scope negotiated with staff acting as Product Owners, over seven one-week sprints, each closing with a demo and a retrospective.

The design problem the authors name is [[cognitive-offloading|cognitive offloading]]: students can generate a complete system without understanding its architecture. Two mechanisms are meant to prevent it. The first is the change request: staff introduce an unexpected requirement at the sprint demo, and a team that does not understand the architecture the agent built cannot absorb it efficiently in the remaining sprints. The second is the [[oral-assessment|oral defense]], where the team defends its lifecycle, architectural decisions, risk management and product evolution, with every member expected to own the whole project though each presents one part. The authors call the change request one of their most effective instruments: generating a working system is easy, and refactoring that system around a sudden pivot is not.

## A free tool choice with a written justification

Students are given a training roadmap rather than a platform: AI-assisted and agentic environments including GitHub Copilot, Google Antigravity, CrewAI and Claude Code, alongside frontier models such as Gemini and Claude. The freedom carries an obligation — teams must explain, in documentation and in the oral defense, the criteria by which a tool was chosen for a particular activity.

The tool-use question shows the stack splitting along the lifecycle. Conversational models dominated the early phases of brainstorming, Lean Inception and requirement gathering; coding assistants such as Copilot and Cursor and agentic platforms such as Claude Code and Antigravity carried development and quality control. Classroom observation adds a division the survey missed: nearly every team used AI for scaffolding and code generation, but the stronger teams pushed it into management work too — user story maps, backlog refinement, risk matrices, KPI visualization, presentation drafting — and students learned that chatbots suit ideation while agentic IDEs hold context across a large codebase. The perceived benefit and cost arrived together: students felt markedly faster to a first release and reported a steep learning curve in debugging AI-generated [[hallucination-risk|hallucinations]] once code crossed multiple files and layers.

## Why requirement quality became the binding constraint

The 93.8% agreement is the paper's through-line. Teams that struggled tended to lack fundamental requirements engineering skill, which produced overengineering, architectural drift and inconsistent business logic — the same three failures the risk question surfaced from the other direction. Read backwards, that inverts the usual story about AI in coursework: the tool does not create the discipline problem, it amplifies the consequence of a weak specification, because an agent will build exactly what was described and nothing that was merely intended.

This is where [[prompt-engineering|prompting]] stops being a trick and becomes a specification practice. The authors connect it to spec-driven development, in which rigorous, unambiguous specifications act as agent-readable contracts that constrain generated output, and report that students said clearly defined requirements reduced hallucinations. Their next steps follow the same logic: move future cohorts to spec-driven development, expose them to multi-agent workflows, and formalize AI-assisted code auditing with peer-review methods and quality metrics aimed at AI-induced vulnerabilities, logical gaps and technical debt. The course's own conclusion is a curriculum claim rather than a tooling one — AI changes what engineers spend their time on, and the underlying engineering principles matter more, not less.

## What this means for practice

- **Instructors.** Put the change request inside every sprint review, not only at the end of term: a requirement nobody planned for, introduced at the demo, is the cheapest available test of whether a team can actually modify what the agent built.
- **Instructors.** Grade the tool rationale, not the tool. Require a written criterion per activity — discovery, planning, coding, quality control, deployment — and ask for it again orally, so the choice is defended rather than defaulted.
- **Assessment designers.** Make the oral defense cover the whole lifecycle with any member answering on any part, and say so at the start of term; that single rule changes how teams divide work long before the defense happens.
- **Program directors.** Instrument the course before claiming it works. The authors' own next step is to compare grade distributions, sprint velocity, defect density and automated code-quality measures against earlier cohorts, the minimum needed to tell a smoother workflow from better learning.

## Limitations

- The evidence is self-reported perception: 82 responses to an anonymous, non-mandatory survey of 109 enrolled students, with no objective performance measure and no comparison cohort.
- It is one course at one institution, taught by the two authors, so the design cannot be separated from its instructors.
- Only three survey questions concerned AI, and the survey served broader course-evaluation purposes, so the AI evidence is a small subset of a longer instrument.
- The questions were aligned with practices the course had established from day one — documented process, tracked AI-generated artifacts, justified decisions at sprint reviews — which the authors name as a possible source of response bias.
- The classroom observations and the open-ended risk question were grouped by the authors' own criteria, with no coding scheme or second coder reported.
- Nothing establishes a baseline: there is no pre-AI cohort and no section without tool access, so reported speed and difficulty cannot be attributed to the tools rather than the course, cohort or novelty of the exercise.

## Citation

Fontela, C., & Schenone, M. (2026). *Use of AI Tools in Learning Software Development Management: A Comprehensive Experience*. Experience report, Facultad de Ingeniería, Universidad de Buenos Aires.
