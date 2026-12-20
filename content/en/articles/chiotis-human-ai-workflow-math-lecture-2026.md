---
title: "An Empirical Case Study of Human-AI Workflow in Mathematics Lecture Preparation"
created: "2026-12-18T09:35:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Chiotis, D.", "Trachana, M."]
published: "2026-12-17"
venue: "arXiv (cs.AI)"
source_url: "https://arxiv.org/abs/2612.28889"
doi: "10.48550/arXiv.2612.28889"
sources: ['raw/papers/chiotis-human-ai-workflow-math-lecture-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
discipline: [math education]
level: [higher ed]
audience: [instructors, curriculum designers, researchers]
foundations: [human-ai-collaboration, teacher-role, learning-design]
pedagogy: []
technology: [generative-ai, llm, visualization, ocr-handwriting-recognition]
methods: [qualitative-research]
contributors: [editor]
source_depth: full text
verified: [citation, links]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
---

> **Synthesis:** Chiotis and Trachana (2026) report a retrospective case study of how one [[higher-ed|university]] [[math-education|mathematics]] lecturer converted [[ocr-handwriting-recognition|handwritten notes]] into LaTeX Beamer presentations with [[generative-ai|generative AI]], then reviewed and revised the output across six lectures. By comparing initial and final source files, they recorded 174 unique lecturer interventions and classified them by purpose: mathematical, [[pedagogy|pedagogical]], visual and technical. Some revisions served two purposes at once, most often mathematical and pedagogical. Pedagogical, visual and mathematical revisions appeared at comparable rates, while technical fixes were rare. Preserved lecturer–AI conversations show iterative [[prompt-engineering|prompting]], staged answer reveals and direct source editing, with the lecturer retaining the [[teacher-role|teacher role]] of final reviewer. The paper contributes a four-category taxonomy and a proposed review framework for [[human-ai-collaboration|human-AI workflows]] in [[learning-design|instructional design]], offered as a guide for lecturer review rather than a validated instrument. It is evidence about where lecturer judgment enters an AI presentation workflow, not a test of student learning or of AI accuracy.

## Key Findings

1. **Revisions spread across three comparable purposes.** The lecturer made 174 unique interventions across the six lectures, with pedagogical, visual and mathematical changes occurring at similar rates and technical adjustments much less often.
2. **A change can hold two purposes at once.** Almost every intervention assigned two categories combined mathematical and pedagogical aims, such as removing a supplied answer to leave a gap for classroom completion.
3. **Mathematical labels include teaching adaptations.** The mathematics category covered notation, assumptions and arguments, but also decisions about which answers to display and how much explanation to give; the authors caution that these are not counts of established errors.
4. **Technical work was limited.** Only 10 interventions concerned LaTeX packages, document settings and handout configuration, compared with the three larger substantive categories.
5. **Prompting developed over time.** Preserved conversations show the lecturer first specifying staged reveals, then requesting worked examples and graphical support, then questioning calculations and PDF compilation; prompts themselves were not counted.
6. **The categories form a review framework.** The authors propose checking mathematical content, pedagogical suitability, visual appearance and LaTeX functionality, with revisions made through further AI interaction or direct editing.

## Study design and material

The study followed the preparation of six mathematics lectures, each comprising three hours of teaching material, for 18 hours in total. The lecturer's handwritten notes supplied definitions, equations, derivations and worked examples, setting both content and teaching sequence. [[generative-ai|Generative AI]] was asked to convert the notes into editable LaTeX Beamer files; the lecturer then reviewed and refined the slides through further AI exchanges and direct local editing.

The dataset combined the original notes, initial generated Beamer files, final presentations used in teaching, and preserved human–AI conversations. Interventions were identified mainly by comparing initial and final LaTeX source files with Python's difflib; changes caused only by file restructuring or extraction artifacts were excluded, and distinct revisions were recorded in a ledger. Conversations were examined for instructions, revision requests and mathematical questions, a [[qualitative-research|qualitative examination]] that complemented the source comparisons. Prompts were not counted as separate interventions. The [[llm|language model]] used was ChatGPT-6.1 Sol in Light and Medium models.

## What the interventions show

Across the six lectures, 174 unique interventions received 220 category assignments: a revision serving more than one purpose was placed in each relevant category but counted once in the total. Pedagogical interventions were most frequent, with 75 (43.1%), followed closely by [[visualization|visual changes]] with 68 (39.1%) and mathematical changes with 67 (38.5%); technical interventions numbered 10 (5.7%).

The categories name the purpose of a change rather than its surface form. Mathematical interventions covered equations, notation, assumptions and arguments, including added explanations and revised statements. Pedagogical interventions concerned classroom use: leaving answers for students to complete, adding worked examples, and revealing solutions in stages. Visual interventions addressed appearance and readability through layout, spacing, highlighting and wording; technical interventions covered LaTeX packages, settings and handout configurations.

Purposes overlapped. Of 46 interventions assigned two categories, 45 combined mathematical and pedagogical aims, accounting for 60.0% of the 75 pedagogically labeled interventions. Counting each revision once, 97 of 174 interventions (55.7%) involved mathematics, pedagogy or both. Removing a supplied answer to leave a classroom gap, the authors' example, changed both the displayed mathematics and how it was presented for teaching. Mathematical interventions therefore included teaching adaptations and should not be read collectively as corrections of AI errors.

The distribution varied by lecture: visual changes were more frequent in some, mathematical or pedagogical changes in others.

## Prompting and the proposed review framework

The preserved conversations show how requests developed. Initial instructions specified staged reveal through pauses, phantom elements and emphasis; later exchanges requested illustrative examples and graphical support for unboundedness and alternative optima. Further exchanges addressed PDF compilation and questioned the use and accuracy of certain calculations. Earlier presentations served as references, helping the lecturer keep an established format.

From the taxonomy the authors propose a review framework. A lecturer checks mathematical content and notation, the suitability of explanations and activities, the appearance and readability of slides, and the functionality of the LaTeX source. The framework lets one revision serve more than one purpose, and revisions can be made through further GenAI interactions or direct source editing. Recording each revision's purpose, the authors suggest, helps lecturers notice recurring changes and state requirements more explicitly in later prompts. They present the framework as a guide for reviewing and describing interventions: decisions depend on the material and the lecturer's teaching approach, and usefulness across lecturers, subjects and formats remains to be determined.

## What the counts do and do not establish

The counts describe net changes between an initial and a final file set for one lecturer, not an error rate for AI output. Many mathematical interventions were choices about notation, explanation and content rather than corrections, and the study did not independently assess correctness. Classification required judgment: pauses and reveal specifications were counted separately while the main content of an added frame counted once, and comparison scopes differed between lectures, with Lecture 6 using a reconstructed initial baseline.

The study did not measure preparation time, effort, severity or educational importance, and did not evaluate student learning. Because source-file comparison cannot show revisions later reversed, the ledger captures net rather than total activity. It is best read as a descriptive scheme for where lecturer judgment enters an AI-supported preparation workflow, and the authors position it as a starting point for testing across lecturers, subjects and prompting approaches.

## What this means for practice

- **Instructors.** Keep a running ledger of your own revisions by purpose when converting notes with an AI tool, and use recurring entries to state requirements more explicitly in later prompts.
- **Instructors.** Review for classroom use, not only correctness: many revisions here, such as leaving answer gaps or staging reveals, changed how material would be taught rather than fixing a mathematical error.
- **Curriculum designers.** Use the four-category checklist when specifying AI-assisted slide preparation, and log mathematical and pedagogical purposes separately when one change serves both.
- **Faculty developers.** Walk lecturers through the framework as a review of content, explanations and activities, slide readability, and LaTeX functionality, noting that the taxonomy is descriptive and untested across settings.
- **Researchers.** Treat the intervention ledger as a coding precedent and pair source-file diffs with conversation data rather than reading category counts as error rates or learning gains.

## Limitations

- One lecturer preparing six mathematics lectures: initial prompts asked for conversion without a general prompting framework or systematic comparison of alternative prompts, so findings are tied to this workflow.
- Classification involved judgment: pauses and reveal specifications were counted separately from the main content of an added frame, and frequencies were not designed to measure effort, severity or educational importance.
- Comparison scopes differed across the six lectures, and Lecture 6 used a reconstructed initial baseline.
- Source-file comparison captures net changes only and excludes revisions that were later reversed.
- No independent assessment of mathematical correctness, no preparation-time comparison, and no evaluation of student learning was conducted.
- The version analyzed is an arXiv preprint (2612.28889v1) submitted to the IEEE for possible publication.

## Citation

Chiotis, D., & Trachana, M. (2026). [*An Empirical Case Study of Human-AI Workflow in Mathematics Lecture Preparation*](https://doi.org/10.48550/arXiv.2612.28889). arXiv:2612.28889v1 [cs.AI]. (Preprint.)
