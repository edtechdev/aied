---
title: "Learning Commons"
created: "2026-11-04T17:37:01-05:00"
updated: "2026-12-17T13:51:04-05:00"
type: resource
summary: "Open AI infrastructure for education products: a knowledge graph of standards and curricula, evaluators for scoring LLM output, model-agnostic agent skills for teacher workflows, and Curriculum Sync for loading curricula into a learning management system."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

**Learning Commons** publishes three open tools for putting AI features on top of real curriculum content — a **[[knowledge-graph|Knowledge Graph]]** of academic standards, curricula and learning-science research, a library of **Evaluators** for judging generated text, and model-agnostic **[[agentic-ai|Agent Skills]]** for common teacher workflows — and runs a platform that adds Curriculum Sync for loading curricula into a [[edtech-platform|learning management system]].

## What you can do with it

**Align generated content to a standard.** The Knowledge Graph models standards, [[curriculum-design|curricula]] and research as entities and relationships under one shared schema. A product can look up the standard an item should target, traverse prerequisite relationships, or ground a tutor's content in the curriculum it is supposed to teach, without building and maintaining its own data pipeline.

**Score generated output before students see it.** The **Evaluators** measure attributes of [[llm|LLM output]] — text complexity, [[feedback|feedback]], standards alignment and durable skills — and ship as Python and TypeScript SDKs on npm and PyPI. In practice they work as a regression check when a prompt or model changes, as a comparison across candidate models, or as a filter on generated items and explanations.

**Package a teacher workflow with Agent Skills.** Learning Commons publishes [Agent Skills](https://github.com/learning-commons-org/agent-skills), open, model-agnostic skills that help AI assistants produce standards-aligned K-12 teaching materials by bundling instructions, references, and [[guardrails]] for a specific teacher workflow. The current set covers five jobs: generating a short math check for understanding, auditing and fixing an existing lesson plan against the standards it cites, differentiating a lesson into below/at/above proficiency tiers, creating a standards-aligned lesson plan, and preparing a teacher to anticipate student difficulties in an existing lesson. The skills use the open Agent Skills format — installable with `npx skills add learning-commons-org/agent-skills` and usable in Claude Code, Cursor, or Codex — and can draw on the Knowledge Graph through an optional MCP server. The repository includes evaluation rubrics in `evals/`, and the [documentation](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) explains the skills and use cases; the initial skills and rubrics were co-developed with Anthropic.

**Move a curriculum into a learning management system.** Curriculum Sync is the platform step that turns a standards map into something a course can actually use in the LMS.

## Who it is for

Developers building AI features into curriculum and [[assessment|assessment]] products, and the curriculum or standards teams who supply the data those products align to. [[teacher-role|Instructors]] can use the Agent Skills on their own, but the repository's own framing is infrastructure for people shipping tools.

## Notes and caveats

Being [[open-source|open source]] does not make the data open. The Knowledge Graph and Evaluator code is MIT and Agent Skills is Apache-2.0, while each dataset carries its own access label — Open, Open + Gated, or Gated — and Gated content is not covered by the open licenses the repository cites, so check the dataset catalog before assuming reuse rights. Evaluator prompt content is CC BY 4.0, but the annotated CLEAR and PERSUADE 2.0 corpora it uses are CC BY-NC-SA 4.0. The platform and the datasets behind it need an account.
