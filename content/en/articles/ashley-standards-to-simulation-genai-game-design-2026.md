---
title: "Generative AI for Educational Game Design: Integrating Gemini Notebook and Perplexity AI to Prepare Preservice Teachers for Certification Exams"
created: "2026-12-09T12:40:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Ashley, M."]
published: "2026"
venue: "Contemporary Issues in Technology and Teacher Education, 26(4)"
source_url: "https://citejournal.org/volume-26/issue-4-26/current-research/generative-ai-for-educational-game-design-integrating-gemini-notebook-and-perplexity-ai-to-prepare-preservice-teachers-for-certification-exams/"
technology: [llm]
methods: [design-based-research]
foundations: [ai-literacy]
pedagogy: [scaffolding, self-regulated-learning]
assessment: [formative-assessment]
institutions: [governance]
level: [higher ed]
audience: [faculty developers, administrators, educational technology developers]
research_method: [theoretical analysis]
page_kind: [framework]
discipline: [teacher education]
sources: ['raw/papers/ashley-standards-to-simulation-genai-game-design-2026.md']
confidence: low
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Ashley (2026) proposes the Standards-to-Simulation (S2S) framework for using two [[generative-ai|generative AI]] platforms together in [[teacher-education|educator preparation programs]]: Perplexity AI as the analyst that ingests state certification blueprints and emits competency-tagged question banks, and Gemini Notebook as the synthesis space that turns those items into study notes, podcasts, video scripts and game scenarios. The framework runs in five stages — standards ingestion, analytic extraction, multimodal design, faculty validation, deployment and iteration — with backward design deciding what counts as acceptable evidence before any AI output is accepted. A worked example follows an eight-week TExES Pedagogy and Professional Responsibilities seminar from manual upload to Kahoot and Genially review games to mixed-reality vignettes in TeachLivE and SchoolSims. For [[teacher-ai-competency]] and [[game-based-learning]], the contribution is a workflow that keeps a documented trail from each item back to a licensure standard while treating every generated asset as a draft a [[teacher-role|faculty member]] must validate. Ashley reports no outcome data, and the anticipated benefits are attributed to other studies rather than measured.

## Key Findings

1. **The two platforms are assigned different jobs, not used interchangeably.** Perplexity AI performs analytic extraction: it reads uploaded preparation manuals and web sources and produces draft question banks tagged with competency and Depth-of-Knowledge references. Gemini Notebook then organizes that material into integrated study ecosystems — explanatory notes, two-voice podcasts, video scripts and [[scaffolding|scaffolded]] tasks.
2. **The framework has five stages with a human gate in the middle.** Standards ingestion feeds analytic extraction, which feeds multimodal design, which is followed by faculty validation before anything reaches deployment and iteration. Faculty validation is a stage rather than a closing caveat: accuracy, cultural and contextual fit, [[accessibility|accessibility]] and game-readiness are checked together.
3. **Backward design sets the order of operations.** Ashley builds the workflow on Understanding by Design, so faculty identify desired results and acceptable evidence before selecting content or activity. AI-generated items are mapped to competencies and depth-of-knowledge expectations first and developed into assets second, which is the framework's main defense against coverage-driven content.
4. **Standards alignment is what makes the workflow auditable.** Every generated question, scenario and media asset is meant to be traceable to an uploaded blueprint, manual or program outcome, so a revision to the exam specifications can be re-run through the same pipeline rather than triggering a manual rebuild.
5. **The worked pathway is concrete enough to copy.** In the TExES PPR example, weeks 1–2 upload the revised manual and generate a tagged item bank, weeks 3–4 pull items into Gemini Notebook for a ten-minute podcast on classroom environment and export the round into Genially or Kahoot, weeks 5–6 turn the most-missed items into vignettes for mixed-reality rehearsal, and weeks 7–8 reuse Perplexity to rewrite ambiguous items using game analytics.
6. **The framework names [[cognitive-offloading|overreliance]] as a design risk.** Because generative systems can misread standards language or produce plausible but inaccurate items, Ashley requires candidates to critique generated explanations, compare solution paths and design their own items, so the tools become an object of inquiry rather than an oracle.
7. **The benefits are anticipated, not demonstrated.** Efficiency gains, reduced [[anxiety-and-stress|exam anxiety]] and deeper conceptual change are supported by citations to other studies; the framework itself reports no cohort, no comparison and no outcome measure.

## What each platform contributes

The comparison Ashley draws is functional rather than technical. Perplexity AI is positioned as the analyst whose citation-forward output makes verification possible: it returns links to the supporting passage, which matters when an item will later be used to rehearse a licensure competency. Gemini Notebook is positioned as the design space, where a tagged item is rebuilt as a [[multimodal|multimodal]] asset — notes, audio, script — that can be dropped into a game or a [[adaptive-learning|adapted]] sequence.

The division of labor has a practical consequence for [[learning-design]]: the platform that generates content is not the platform that validates it, and neither is the platform that judges whether the item measures what the standard says. Faculty hold the last of those roles, which is why the framework puts their review between design and deployment rather than at the end of the term.

## Why the standards trail carries the argument

Most AI-in-coursework proposals assert alignment. Ashley's version specifies the mechanism: documents are uploaded once into both platforms, items are tagged at generation time with competency and depth-of-knowledge codes, and the tagged set becomes the object that later gets revised. That structure is what allows a program to claim, after an exam blueprint changes, that its review materials changed with it.

The design also borrows the logic of [[assessment|assessment]] [[governance|governance]] rather than merely instructional convenience. Ashley cites the International Test Commission and Association of Test Publishers guidelines for technology-based assessment, which ask for transparent alignment, defensible inferences and continuing expert oversight — three requirements that map onto the framework's tagging, its backward-design evidence checks and its faculty validation stage.

## Where the evidence stops

The framework is a proposal, and Ashley says so: the anticipated outcomes section describes what should follow for faculty and for candidates, and each benefit is attached to a citation rather than to a result. The closest the piece comes to a measurement is the claim that instructors who integrate AI into planning workflows report greater efficiency, which is imported from other studies of faculty use.

That matters for anyone deciding whether to adopt the workflow. What the framework supplies is a defensible sequence and a set of checkpoints; what it does not supply is any evidence that candidates who rehearse through S2S-generated games pass licensure exams at higher rates, retain more, or feel less anxious than candidates who use a static manual. Ashley lists multisite and [[longitudinal-research|longitudinal]] studies as the needed next step.

## What this means for practice

- **Teacher educators.** Treat the two tools as a pipeline rather than a pair of assistants: generate items where citations are visible, then move only the validated items into the multimodal stage. Budget faculty time for the validation stage; it is the stage that makes the rest defensible.
- **Program administrators.** The framework assumes document versioning and an item repository, so an educator preparation program adopting it needs an owner for both before the first upload. Ashley also flags copyright compliance for uploaded manuals and secure handling of gameplay analytics as preconditions, not afterthoughts.
- **Educational technology developers.** The integration points the framework implies are unglamorous — a shared item schema with competency and depth-of-knowledge fields, an audit trail from item to source passage, and an export path into game platforms. Those are the parts that make the workflow repeatable across cohorts.
- **Researchers.** The framework offers a testable structure with no test attached: whether S2S-based rehearsal changes licensure outcomes, [[self-regulated-learning|self-regulation]] or anxiety is an open question, and the design is specified enough to be compared against a static review manual.

## Limitations

- This is a conceptual framework article with no participants, no comparison condition and no outcome data; every claimed benefit is attributed to prior research.
- The worked example is a Texas TExES seminar, and the framework's [[transfer-of-learning|transfer]] to other licensure systems is asserted rather than examined.
- The framework assumes faculty with sufficient [[tpack|technological pedagogical content knowledge]] to judge generated items, and it does not address what happens when that expertise is uneven across a program.
- It relies on two commercial platforms whose features changed during the period described — Gemini Notebook was formerly NotebookLM — so the specific workflow is tied to capabilities that may shift.
- No cost, licensing or data-residency analysis is offered for programs outside the United States, and the [[equity-in-ai-education|equity]] discussion is limited to accessibility checks during validation.

## Citation

Ashley, M. (2026). [Generative AI for Educational Game Design: Integrating Gemini Notebook and Perplexity AI to Prepare Preservice Teachers for Certification Exams](https://citejournal.org/volume-26/issue-4-26/current-research/generative-ai-for-educational-game-design-integrating-gemini-notebook-and-perplexity-ai-to-prepare-preservice-teachers-for-certification-exams/). Contemporary Issues in Technology and Teacher Education, 26(4).
