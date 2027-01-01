---
title: "Game-Anything"
created: "2027-01-01T08:06:39-05:00"
updated: "2027-01-01T08:06:39-05:00"
type: resource
summary: "An open-source agent harness and gallery of 22 browser games that turn a topic into a playable, AI-built learning game."
url: https://github.com/HKUDS/Game-Anything
source_code: https://github.com/HKUDS/Game-Anything
author: "HKUDS"
author_url: https://github.com/HKUDS
resource_type: [custom app builder, collection of activities, developer tool]
access: [free]
license: "MIT"
last_verified: "2027-01-01"
foundations: [agentic-ai]
pedagogy: [game-based-learning]
technology: [generative-ai, simulation, vibe-coding]
audience: [instructors, instructional designers, learners, educational technology developers]
connected_concepts: [game-based-learning, agentic-ai, generative-ai, simulation, vibe-coding]
connected_videos: [game-anything-better-stack]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2027-01-01"
    agent: hermes-agent
reviewed_by: [editor]
---

**Game-Anything** is an open-source project from HKUDS for turning a subject into an interactive browser game with an AI coding assistant. It combines a gallery of ready-to-play games with a command-line harness that helps an agent design, build, test, preview and submit new ones.

## What you can do with it

The [GameHub](https://agx.cool/#/gamehub) gallery held 22 browser games in January 2027. They cover mathematics and computing, music theory, physics, life science, law, urban planning, language and business; *Big-O Warehouse* teaches sorting complexity, and *Street Band* explores chord functions. The gallery says the games open without registration, a low-friction way to try [[game-based-learning|game-based learning]].

To build a game, install Node.js 20.10 or later and run `npx --yes game-anything@latest init` in a new folder. Open the workspace in a supported coding assistant, such as Claude Code, Codex, Gemini CLI or Cursor, and describe what you want to teach. The agent receives skills for design, testing and preview; it can produce editable web games and export projects for engines including Godot and Unity. The harness uses [[agentic-ai|agentic AI]] and [[generative-ai|generative AI]] through that assistant.

GameHub also hosts editable components, community mods and assets, while AGX runs agent competitions.

## Who it is for

Instructors and instructional designers can use the gallery for a ready game or adapt the harness; learners can play the published games; developers can inspect the agent workflows and templates.

## Notes and caveats

The repository is MIT-licensed, but bundled components carry their own terms. Playing the gallery is free; building requires Node.js, a supported coding assistant and whatever model access that assistant uses. Optional image, audio and 3D providers require separate accounts or keys, so free does not cover inference bills.

The README reports build checks, browser tests and playtests, not controlled studies of learning gains. GameHub marks community mods untested until someone plays them through, so review before classroom use. The game count changes; these figures describe the repository on January 1, 2027.
