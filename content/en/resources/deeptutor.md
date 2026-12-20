---
title: "DeepTutor"
created: "2026-09-20T17:30:00-04:00"
updated: "2026-12-20T06:55:36-05:00"
type: resource
summary: "Open DeepTutor is a local-first, open-source agentic learning workspace for tutoring, note-making, mastery paths, reading and practice, with inspectable learner memory and multi-engine retrieval."
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
reviewed_by: [editor]
connected_videos: [deeptutor-ollama-lifelong-tutoring, deeptutor-open-source-tutor-checks-work]
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
---

**DeepTutor** — now distributed as **Open DeepTutor** — is the open-source, local-first implementation of the tutoring framework evaluated in [[zhao-deeptutor-agentic-personalized-tutoring-2026|the DeepTutor study]], and it has grown well past that paper's scope into an agent-native learning workspace. The project site is deeptutor.info and the source code is on GitHub. Tutoring, question generation, mastery practice, reading and notebooks share one runtime and one session context, so the learner profile built while solving problems conditions the explanations and practice items that follow.

## What you can do with it

Eight places organize the workspace: Workspaces, Chat, Calendar, Notebook, Learning and Resources follow the active workspace, while Partners and Personalization belong to the account. Chat runs one agent loop across modes that include Chat, Ask Questions, Quiz, Research, Visualize and Solve, using reusable knowledge bases, books, notebooks, question banks, personas and skills. Learning brings Books, Mastery Paths, Reading and Practice together, with conversations tied to the activity and mastery evidence attached to a knowledge-point map. Notebook — the renamed Co-Writer workspace — turns sources into pages and blocks; learners can import Word, Markdown or PDF text, discuss a passage with the in-notebook assistant Dito, insert records from Favorites, and export pages to Markdown or Word or export flashcards to Anki.

Knowledge bases ground answers with source-linked citations. Each base can use LlamaIndex, PageIndex, GraphRAG, LightRAG, LightRAG Server, WeKnora, Tencent IMA, MarginNote 4, Kiwix, or a linked Obsidian vault. Memory is inspectable rather than opaque: L1 traces, L2 facts and L3 synthesis are visible and editable, with a Memory Graph linking each summary to the evidence behind it. Partners and subagents can consult live agents such as Claude Code, Codex and Grok CLI, or run persistent Partners with their own memory, resources and messaging channels. A `deeptutor` binary exposes a terminal REPL and an agent-native interface, and skills can be installed from the EduHub and ClawHub registries alongside personas, MCP services and CLI apps.

## Who it is for

Higher-education instructors, researchers and self-directed learners who want a local-first [[intelligent-tutoring|intelligent tutoring]] workspace with readable learner memory, plus developers building on the same runtime. Institutions that need to keep learner data and model access local can run it with their own provider keys. Source installs use Python 3.11–3.14 and Node.js 22 LTS; desktop builds bundle the runtime, and PyPI and Docker paths are documented at deeptutor.info.

## Notes

Licensed Apache 2.0, at version 1.7.7 as of December 2026 (released December 12), with the project site reporting roughly 68,000 GitHub stars. The 1.7 series added modular installation, the refreshed learning workspace, notebook blocks with Dito, narrated video lessons, cited-PDF previews, follow-up queues and Markdown/PDF import into notebooks. The published evaluation behind it — 10.8% average improvement on personalized metrics over strong baselines and 29.4% stronger general agentic reasoning across five backbone models, on the TutorBench benchmark — is summarized on [[zhao-deeptutor-agentic-personalized-tutoring-2026|the article page]], whose limitations apply here too. As with any open-source AI stack, you supply model provider keys; desktop preview builds for Windows are unsigned and may trigger a SmartScreen warning, and the maintainers say there is no paid online product.
