---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-16T14:34:11-05:00"
type: resource
summary: "Open-source, self-hosted course builder that turns a topic or uploaded documents into lessons, exercises, a grounded tutor and interfaces generated on the fly with OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
reviewed_by: [editor]
---

**SkillNet** is an [[open-source]] adaptive course system from the ANFAIA project, released under Apache 2.0 and run on your own infrastructure with Docker. You give it a topic or upload PDF, DOCX, Markdown or TXT material; it builds a course with lessons and exercises, staffs it with a tutor that retrieves the enrolled sources and returns provenance, and records enrollments, attempts and mastery. The site labels the release as in development.

## What you can do with it

The distinguishing part is the interface. SkillNet composes each learning experience with [OpenUI](https://github.com/thesysdev/openui), a generative UI framework whose OpenUI Lang is a compact, streaming-first format for model-emitted interface markup; a component library is turned into prompt instructions, and a renderer draws the result as tokens arrive. SkillNet pins the real packages, `@openuidev/react-lang@0.2.9` and `@openuidev/lang-core@0.2.10`, at exact versions, generates the prompt from its own frontend component catalog in a build step, and renders the returned dialect over components it registers itself. Its adaptation doc keeps the reactive layer switched off: no tool provider, no actions, no state updates flowing back to the model, so interfaces vary per learner but do not converse with one another. Learning components come from a pinned subset of Didact, a React component library built for instruction. When providers are configured it also generates podcasts, infographics, slide decks and narrated videos, and a REST API plus optional A2A and MCP adapters let other tools drive it.

## Who it is for

[[adaptive-learning|Adaptive learning]] teams that want to inspect and host the whole stack rather than call an API; instructors and course designers who would rather upload their own materials than start from a blank model; and developers interested in [[generative-ai|generative UI]] as a working pattern, since this is a released learning product that renders model-generated interfaces rather than model-generated text. It also suits organizational onboarding, which the site lists alongside classrooms and individual study.

## Notes and caveats

Self-hosting is the access model: the software is free, but the model inference is yours to pay for, through an OpenAI-compatible provider or a local model. OpenUI is at a 0.2.x API that its own integrators expect to break, which is why SkillNet pins exact versions and keeps a drift test. The reactive layer being disabled is a real limit on [[personalized-learning|personalization]]: the system can change which interface a learner sees, not let them act through it and feed that back. The site's own framing is that generating interactive experiences well is still expensive and slow, and that the earliest examples are demonstrations rather than a general capability.

## Connected Concepts

- [[generative-ai|Generative AI]]
- [[adaptive-learning|Adaptive Learning]]
- [[personalized-learning|Personalized Learning]]
- [[open-source|Open Source]]
