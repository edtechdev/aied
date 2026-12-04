---
title: "edrys-Lite"
created: "2026-12-01T17:50:00-05:00"
updated: "2026-12-01T18:30:00-05:00"
type: resource
summary: "An open-source, browser-based classroom for remote laboratories: students join by link, share real equipment at a station, and work together in rooms, with a local development server that lets an AI agent build the lab and a tutor agent answer students during it."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
---

**edrys-Lite** is a remote-laboratory classroom that runs entirely in the browser. A [[teacher-role|teacher]] writes a class as a `lab.yml` file naming its rooms, stations and modules; students open a link, and whoever holds the station shares real equipment — an Arduino, a robot, a serial instrument — with everyone in the room over a peer-to-peer connection. There is nothing to install on a server, no database, and no account: identity is a key pair generated in the browser, and the class state is synchronised with a CRDT so two students editing the same code do not overwrite each other.

Where WebRTC is blocked by a network, the class can fall back to a WebSocket relay instead, which is the one piece of infrastructure an institution may need to run itself.

## What you can do with it

A **station** is a browser tab attached to hardware. A **room** groups students and can be moved, split into breakouts, or locked so only the teacher moves people between them. A **module** is a pane — an editor, a terminal, a serial plotter, a video surface, a quiz — and modules talk to each other through a small real-time API, so a station's measurements can appear in a student's chart and a student's code can run on the station's board. The project ships a library of modules and lab templates: embedded systems for a TU Bergakademie Freiberg course, ROS2 robotics, a web-serial starter, an Arduino Alvik template.

This makes it a [[virtual-labs|remote laboratory]] for the classes that actually have hardware but not enough of it, rather than a [[simulation|simulator]]. The apparatus stays real; what moves online is the bench, the queue and the room.

### The two agents

The project added an AI layer in late 2026, and the two agents are deliberately asymmetric.

**A teacher agent** runs in the local development server (`edrys-dev`) and is your own coding agent — Claude Code or Copilot — connected over MCP. It edits `lab.yml` and your modules from a chat panel docked next to the live class, and it can read the running class: rooms, users, which module sent what message, and the errors from your own code. An "Execute" button wired to nobody becomes visible as a message that never arrived, rather than a guess from the configuration.

**A [[pedagogical-agent|tutor agent]]** is offered to students with a button in the class bar. It answers questions about the lab in the student's language, giving hints rather than solutions, reading the current `lab.yml` and whatever the modules in that student's room share. A `tutor.md` beside the lab file steers it — "task 2 is about the delay values, don't give the numbers" — and students never receive that file.

Every question starts a separate process with no tools, no MCP servers and none of your settings, in an empty folder, so a student cannot reach your files or your shell through the tutor. For agents without a single "no tools" switch, the server disables each tool and discards any answer that used one anyway. Rate limits apply per student per hour and per class, the chat is encrypted between browser and teacher tab, and students are told an AI answers and that the teacher can read the conversation.

## Who it is for

Courses that already own apparatus and cannot seat everyone at it: embedded systems, robotics, control and instrumentation, and the school version of the same problem where a single Arduino serves a class. It is also for developers who want to build lab modules rather than a platform — the modules are ordinary web components, and the class file is a short YAML document.

## Notes and caveats

The software is free under the Mozilla Public License 2.0. **The agents are not free in the same sense**: every question spends credit on whichever account the agent is signed in to, and answering a class on a personal Claude or [[generative-ai|ChatGPT]] plan may breach its terms, so a class wants an API key. The tutor needs Node.js 20 or newer and a local coding agent, which means the teacher's machine is part of the classroom — the tab must stay open while students work.

The limits are honest ones. The tutor cannot see a student's screen or terminal, so it asks them to paste output. `tutor.md` is not a secret store, because a determined student may talk the tutor into repeating it. Both agents make mistakes, and the project says so: try the lab as a student in a second browser first, read any code an agent wrote before it runs at a station, and watch the questions during the first sessions.

The platform itself is described in a conference chapter — Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). That chapter is not open access, so everything above comes from the project's own documentation, repositories and blog; its abstract describes the same architecture — WebRTC for transport, Yjs for distributed state, the serverless design argued as scalability and resilience, and module sharing as OER.

## Why it belongs next to virtual and remote labs

It is a concrete implementation of the arrangement that literature keeps describing and rarely builds: real apparatus, remote access, several students on one rig, no server to maintain. It also carries the [[pedagogy]] the same way a lab bench does — the design work is in the class file and the tasks, not in the platform — which is the gap the [[meta-analysis-systematic-review|scoping review]] on remote laboratories names. And it puts [[llm|LLM]] assistance where that literature is thinnest, inside the laboratory session rather than beside it, with an explicit split between the agent that builds and the agent that helps.
