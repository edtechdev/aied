---
title: "Database education tools in the generative AI era: integration and interactivity"
created: "2026-12-07T09:10:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Zahorodko, P."]
published: "2026-12-06"
venue: "EdArXiv preprint"
source_url: "https://doi.org/10.35542/osf.io/dw6nm_v1"
doi: "10.35542/osf.io/dw6nm_v1"
pedagogy: [scaffolding, problem-solving]
assessment: [feedback]
technology: [generative-ai, llm, intelligent-tutoring]
discipline: [cs education]
methods: [meta-analysis-systematic-review]
research_method: [literature review]
level: [higher ed]
audience: [instructors, software developers, curriculum designers]
page_kind: [evaluation]
sources: ['raw/papers/database-education-tools-genai-era-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Zahorodko (2026) reviews the web tools available for learning database fundamentals in [[engineering-education|software engineering education]]. SQL is one of the subjects where [[generative-ai|generative AI]] can complete a student's assignment outright, yet the tools built to teach it have barely absorbed AI. A Scopus search fed a structured comparison of six publicly available tools, each tested live against criteria drawn from gaps in the literature. The comparison found that [[generative-ai|GenAI]] integration is rare — only CodeChef offered an integrated assistant with task context — that interactivity is mostly hints and correct/incorrect [[feedback|feedback]], and that SQL coverage beyond basic querying is thin. All six tools were free or freemium, and only PostgreSQL Exercises was [[open-source|open source]], with its last commit years old. For [[cs-education|computing education]], the study maps a gap between what [[scaffolding|scaffolded]] practice needs and what the tool market provides. It is a single-reviewer snapshot taken before any later release, so features may already have changed.

## Key Findings

1. **The [[meta-analysis-systematic-review|review]] rests on a small literature.** Twenty-nine studies survived screening and nine were analyzed in full text, a thin evidence base for the criteria used to compare the tools.
2. **Six tools met the selection criteria.** SQLBolt, [CodeChef](https://www.codechef.com), [SQLZoo](https://sqlzoo.net), DataLemur, PostgreSQL Exercises and SQLwak were each tested live against criteria derived from the literature's gaps.
3. **GenAI integration is nearly absent.** Only CodeChef offered an advanced, free assistant integrated with the system and aware of task context; it functioned as a hint system because students could ask for the full solution.
4. **Hints are common; incremental hints are not.** All six tools implement hints, but only SQLBolt revealed more of the solution on each request; the rest offered on-demand or static hints.
5. **Feedback is mostly binary.** Most tools report only correct or incorrect, or display an error message; DataLemur adds explanations for some errors, including database-specific causes.
6. **Coverage stops at querying.** Most tools cover querying only; CodeChef alone adds data manipulation, schema definition and design, so normalization, complex relations and schema work are largely untaught.
7. **Availability improved; openness did not.** Most tools use realistic scenarios and all are publicly available, but only PostgreSQL Exercises is open source and its last commit makes it a reference rather than a current tool.

## How the tools were assessed

Each criterion was tested on the live site. For GenAI, the reviewer inspected the task page for an assistant, then asked it generic questions, asked it to explain the task and the approach, and asked for the solution. Hints were probed by requesting several in succession to see whether the tool revealed more of the answer or repeated the same text. Feedback was tested with a syntax error, a valid query returning a wrong result, and a correct query. Coverage came from the table of contents.

That procedure is a strength for [[teacher-role|instructors]] because it describes what a teacher can expect in a browser, and a weakness for research because it is a single-reviewer snapshot taken in October 2026. A tool that adds GenAI next month would not appear.

## Why the gap matters for AI-era teaching

The literature the review synthesises identifies two persistent gaps — tasks that do not resemble real work, and curricula that omit professional database practice — and adds a third that GenAI makes urgent: if students can generate a working query without understanding it, a teaching tool's value shifts from producing answers to producing explainable [[critical-thinking|reasoning]]. A tool that only says "correct" or "incorrect" gives the student no way to check the model's reasoning, and a tool whose [[intelligent-tutoring|AI assistant]] will simply hand over the solution trains exactly the behavior instructors are trying to prevent.

The design implication is a constrained assistant: one that can explain a query, point to the clause that causes an error and ask the student to predict the result, but cannot produce a full solution unasked. None of the six tools currently does this well, and the paper recommends open-source development that combines GenAI support, richer interactivity and realistic tasks.

## What this means for practice

- **Instructors.** Choose a tool by the feedback it gives, not the topic list. Incremental hints (SQLBolt) or error explanations (DataLemur) support debugging; binary correct/incorrect feedback supports answer-checking only.
- **Curriculum designers.** Do not assume a SQL practice site covers the course. If schema design and data manipulation matter, only one reviewed tool covers them, and it should be paired with instructor-designed tasks.
- **Developers.** Build the open-source, constrained-assistant option the review calls for: task-context-aware help that explains and prompts rather than solves.

## Limitations

- Only 9 studies and 6 tools were reviewed, drawn from one Scopus query in English limited to computer science and social sciences.
- Tool evaluation was performed by a single reviewer with no second coder or inter-rater reliability.
- The comparison is a snapshot from October 2026; features, pricing and availability change quickly.
- Criteria were derived from gaps identified in a small literature, so they may omit dimensions important to instructors.
- The paper is a preprint and has not been peer reviewed.

## Citation

Zahorodko, P. (2026). [*Database education tools in the generative AI era: integration and interactivity*](https://doi.org/10.35542/osf.io/dw6nm_v1). EdArXiv preprint.
