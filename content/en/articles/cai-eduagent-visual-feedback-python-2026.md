---
title: "EduAgent: A Visual Feedback Agent for Teaching Python to Novices"
created: "2026-12-18T09:35:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Cai, J.", "Du, X.", "Yang, G.", "Yang, L.", "Yao, L."]
published: "2026-12-17"
venue: "arXiv (cs.HC)"
source_url: "https://arxiv.org/abs/2612.28067"
doi: "10.48550/arXiv.2612.28067"
sources: ['raw/papers/cai-eduagent-visual-feedback-python-2026.md']
confidence: medium
evidence_context: educational
page_kind: [implementation]
research_method: [system development, user study]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, software developers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [self-directed-learning, scaffolding]
technology: [generative-ai, llm, pedagogical-agent, rag, knowledge-graph, visualization]
methods: [mixed-methods-research]
contributors: [editor]
source_depth: full text
verified: [citation, links]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
---

> **Synthesis:** Cai et al. (2026) describe EduAgent, a [[pedagogical-agent|pedagogical agent]] for teaching Python to first-year [[undergraduate-education|undergraduates]] that tries to preserve the reasoning [[generative-ai|generative AI]] tools often short-circuit. A [[formative-assessment|formative]] study with 40 students found that [[learners|learners]] wanted guided tutoring, structured knowledge, and inspectable evidence, alongside concerns about over-reliance and [[hallucination-risk|hallucination]]. EduAgent therefore withholds direct answers by default, responds with [[scaffolding|scaffolded]] hints and [[learning-by-teaching|teach-back]] prompts, and grounds replies in an 83-concept [[knowledge-graph|knowledge graph]] with traceable [[rag|retrieval-augmented generation]] evidence and [[visualization|visual feedback]]. A six-person pilot examined interaction experience and prototype improvements, not learning outcomes; participants rated the experience positively and identified navigation, intent-recognition, and exercise-targeting issues. The authors frame the work as [[human-ai-collaboration|human-AI collaboration]] for [[self-directed-learning|self-directed learning]] and present a preliminary prototype: a concrete architecture for making an [[llm|LLM]] tutor's grounding inspectable, with an honest account of what the current version cannot yet do.

## Key Findings

1. **The formative study defined the design problem.** Forty students wanted step-by-step guidance, verifiable output, and better integration with their programming environment, but warned that assistants can encourage dependency.
2. **EduAgent withholds answers by default.** It asks learners to attempt a question first, then escalates through diagnostic questions, progressive hints, and teach-back checks instead of supplying a solution.
3. **Grounding is visible inside the tutoring loop.** Questions map to an 83-concept graph in six categories, retrieve Python learning resources, and return a ranked evidence list with a student-visible knowledge path.
4. **The graph supports exploration, not just lookup.** A focus-plus-context view highlights the current concept with its upstream and downstream neighbors, and learners can filter, search, drag, and click nodes to ask questions.
5. **The Test Center adds practice and a cost signal.** Twenty exercise sets cover ten question types, judge answers without revealing standard solutions, and display the remaining direct-answer token budget.
6. **The six-person pilot was positive but preliminary.** Five of six participants rated the interaction positively, all six would use EduAgent again, and comments asked for targeted exercises and clearer graph navigation.
7. **Two goals from the formative study remain unimplemented.** The prototype lacks persistent learner profiles, peer collaboration, and an executable Python environment.

## Formative study: guidance students can inspect

The authors begin with a familiar [[cs-education]] problem: large courses leave staff unable to answer every question promptly, while general-purpose assistants may supply complete solutions before novices understand the concept. A formative study surveyed 40 students, most of them STEM undergraduates who used AI tools frequently. Likert items showed high perceived usefulness (M = 4.32, SD = 0.79) alongside frequent dependency-related behaviors (M = 3.89, SD = 1.11) and moderate perceived negative consequences (M = 3.34, SD = 1.33). Thematic analysis of open-ended responses, part of a [[mixed-methods-research|mixed-methods]] design, described AI as a practical support and conceptual companion but raised concerns about hallucination, accuracy, and skill stagnation; students wanted guidance instead of answers, verifiable output, and awareness of their project context. The paper turns these expectations into five goals covering autonomy, evidence-grounded assistance, interactive tutoring, personalized collaboration, and context-aware integration; only the first three are implemented.

## A constrained pipeline that grounds before it replies

EduAgent is a constrained [[llm|LLM]] agent. A learner's message passes through learner-context construction, responsible grounding and teaching decision, and guided response with visual feedback. Context combines the question, recent dialogue, a memory store with decay-inspired retention scores, and topic state. The question is mapped onto concepts in the [[knowledge-graph|knowledge graph]], which returns a path from upstream foundations to downstream extensions. Retrieval runs over four Python learning resources before a pedagogical-policy skill is selected; candidates include a hint ladder, teach-back, error coaching, a confidence check, and a retrieve-first gate. The reply carries the retrieved evidence and the knowledge path that shaped it.

This is where [[intelligent-tutoring|intelligent tutoring]] and [[explainable-ai|explainable AI]] meet. In dialogue, the agent withholds the answer by default. For an IndexError, it asks the learner to identify the relevant code, then separate the relevant sections, then attempt a smaller example, keeping help at a high-level hint. A guardrail controls whether a complete solution can be shown, and teach-back checks whether the learner can explain the idea rather than copy a correct answer. For evidence questions, the system maps the query to graph concepts before semantic retrieval and reranking, then displays ranked, traceable evidence next to the local knowledge path. Coupling pedagogical guidance with inspectable grounding, rather than showing each component separately, is the authors' stated distinction.

## Knowledge worlds and the Test Center

The graph holds 83 beginner-level concepts curated from official Python documentation and grouped into six categories: Program Foundations, Types and Values, Collections and Access, Control Flow, Functions and Modules, and Errors, Files and Classes. Relations were extracted automatically from four Python learning resources with source evidence, and key prerequisite and semantic relations were manually curated.

A focus-plus-context view enlarges the current concept in orange, renders upstream concepts in gray and downstream concepts in green, and lowers the opacity of first-hop neighbors. Learners move among a Knowledge World overview, a focused overview, and a detailed network; they can search nodes, filter relations by type, scale, translate, and drag the map, and click a node to ask a question when they lack the terminology.

The Test Center adds exercises across ten question types: multiple choice, terminology, syntax, code reading, output prediction, fill-in-the-blank, scenario, debugging, correction, and transfer. It judges answers directly and does not provide standard solutions after an incorrect response. Progress bars show completion across 20 exercise sets. A separate display assigns each participant a direct-answer token budget of 24,000 tokens per 24-hour cycle, shown on a five-step color scale from green at 100% to red at 0%.

## The pilot and what the prototype cannot yet do

The pilot was exploratory. Six undergraduates (three in computer science, two in other STEM fields, one in business) completed a pre-questionnaire, two guided tasks, and post-task ratings; four reported low familiarity with Python. In the first task they examined a list-indexing question, submitted a prepared prompt, held two rounds of self-directed dialogue, and inspected the knowledge path and nodes in Knowledge World; the second repeated the procedure for an IndexError. Ratings captured [[self-report-measures|self-reported]] [[student-experience|interaction experience]], not learning.

Five of six participants found the agent's explanations clear and adaptive, and all six found the graph useful for concept association and organization. Five of six agreed the agent guided their thinking before giving an answer; all six agreed it helped them assess explanation reliability and understand programming concepts or errors. Five rated the interaction positively, and all six said they would use EduAgent in future learning. Comments credited the agent with helping them build a knowledge system (P1, P3, P6) and understand concepts (P1–P6). Improvement requests included targeted exercises tied to the current error (P1), better interpretation of follow-up questions (P3), section labels and visual guides in the graph (P6), consistent language switching, and clearer confidence questioning.

## What this means for practice

- **Instructors.** Withhold answers by default and climb a hint ladder toward a smaller example; use teach-back to check understanding rather than accepting copied solutions.
- **Software developers.** Show the knowledge path, ranked evidence, and source links beside each reply, and gate complete solutions behind a visible guardrail.
- **Curriculum designers.** Curate a beginner concept graph with prerequisite and extension relations, label sections, and let learners click unfamiliar terms.
- **Researchers.** Treat this pilot as a feasibility check and test the design with longer exposure, a comparison condition, and learning outcome measures.

## Limitations

- The pilot had six undergraduates recruited through the authors' networks, 15-to-18-minute sessions, and no control group or learning outcome measure.
- Results rest on self-report ratings and open-ended questions rather than observed learning or debugging performance.
- EduAgent has no user accounts or permanent server storage; memory lives in the browser, and peer collaboration and teacher visibility into common mistakes are unsupported.
- The prototype has no built-in Python interpreter or development environment, and context understanding is limited.
- The knowledge graph's completeness and relation correctness were not validated by independent experts, and the paper is an arXiv v1 preprint that has not undergone peer review.

## Citation

Cai, J., Du, X., Yang, G., Yang, L., & Yao, L. (2026). [*EduAgent: A Visual Feedback Agent for Teaching Python to Novices*](https://doi.org/10.48550/arXiv.2612.28067). arXiv:2612.28067v1 [cs.HC]. (Preprint.)
