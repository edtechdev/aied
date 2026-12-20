---
title: "EmbedMy Lesson"
created: "2026-12-13T09:16:40-05:00"
updated: "2026-12-13T09:17:40-05:00"
type: resource
summary: "An open-source app and connector for ChatGPT, Claude and Grok that turns a described lesson into a playable H5P activity — any of 55 content types — inside the chat reply, and hands back a .h5p file for Moodle or WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

**EmbedMy Lesson** puts H5P authoring inside an AI chat. Describe a quiz, an interactive video or a branching scenario and the reply carries a working activity that plays in place, plus a `.h5p` file to drop into Moodle, WordPress or any other H5P site. It runs as a connector for ChatGPT, Claude and Grok; the address for a chat that takes custom connectors is `https://mcp.embed-my.org/mcp`.

## What you can do with it

**Build a [[formative-assessment|check]] without an H5P install.** An H5P activity normally needs an H5P site to author it on. Here the activity is written by the chat and built in the browser, so a five-question quiz, a drag-the-words task, a set of dialog cards or an interactive book arrives in the reply with nothing to host. The app knows 55 H5P content types, asks for them by name or picks one from a description.

**Turn your own material into an activity.** The starting point can be a topic, pasted text, a PDF or a video from YouTube or Vimeo. For video, the chat does not watch the clip: you state its length and what it says, and it places questions at times you then check by playing the activity through.

**Take the result somewhere else.** Each card downloads a standard `.h5p` package, so an artifact made in a chat can be delivered through the institution's own [[learning-design|course design]] and LMS.

**Iterate by asking.** "Make the second question easier" produces a new card with the changed activity rather than an editor session.

## Who it is for

Instructors and instructional designers who want H5P-style interactivity but not a server, a plugin install or an H5P editor to learn. It also suits anyone who already uses [[generative-ai|generative AI]] for lesson material and wants the output in a portable format rather than a wall of text. A chat app that accepts connectors is the only prerequisite, and that subscription is the real cost.

## Notes and caveats

It is free, MIT-licensed and needs no account; the site says files stay on the device and the server keeps nothing, with details on its privacy page. The efficiency claim — that about 70% of an activity is written by the browser build, 1,730 tokens against 5,680 for the same lesson asked plainly — is the project's own measurement of [[llm|model]] output, useful as a direction rather than a benchmark. The generated questions are the chat's, so every activity needs checking before learners meet it. Packages are built with current H5P libraries and need Moodle 4.5.11, 5.0.7, 5.1.4 or later, or the WordPress H5P plugin 1.17 or later. The site is not affiliated with H5P Group.

## Connected Concepts

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
