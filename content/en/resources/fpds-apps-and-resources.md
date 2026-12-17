---
title: "FPDS Apps and Resources"
created: "2026-09-25T18:48:15-04:00"
updated: "2026-12-17T17:48:32-05:00"
type: resource
summary: "The public resource page of Faculty Professional Development Services at Hillsborough College, collecting its AI design coaches, Gemini skills, Canvas courses and accessibility guides in one place."
url: https://fpdshc.github.io/apps/
source_code: https://github.com/fpdshc/apps
author: "Faculty Professional Development Services at Hillsborough College"
resource_type: [collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-12-17"
foundations: [learning-design, educational-development, ai-literacy]
pedagogy: [online-teaching-and-learning]
technology: [generative-ai, open-source]
ethics: [accessibility, universal-design-for-learning]
assessment: [academic-integrity]
audience: [instructors, faculty developers, instructional designers]
level: [higher ed]
confidence: high
connected_resources: [eduprompts, gemini-notebook, liascript, vibe-coding-center]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-25"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-17"
    agent: hermes-agent
reviewed_by: [editor]
connected_concepts: [academic-integrity, learning-design, generative-ai, accessibility, educational-development, online-teaching-and-learning, ai-literacy]
---

**FPDS Apps and Resources** is the public hub for the teaching tools built and curated by Faculty Professional Development Services at Hillsborough College. Twenty entries sit under four headings — AI, Accessibility, Teaching, and Discipline-specific apps — and each one opens the tool itself.

## What you can do with it

The AI section holds the AI-Era Assignment Design Coach, which also exists as a Gemini Notebook, a Playlab version and a non-AI worksheet and treats assignments as a matter of balance rather than of being made AI-proof; the AI Literacy Design Coach, which adapts [[ai-literacy|AI literacy]] to a course; the Academic Habits Coach for students; a Canvas course of ready-made AI literacy materials; the self-paced AI Petting Zoo tour; and this knowledge base. Accessibility is led by the office's own Canvas checklist, which asks what you are working with and walks pages, images, documents, slides, PDFs, video and links before a course-wide sweep; beside it are the college's Pressbooks book on [[universal-design-for-learning|digital accessibility]] and a Gemini Gem that writes alt text. Teaching collects an AI Teaching Coach that pairs what is blocking student success with an evidence-based strategy, an Equitable Teaching Audit Gemini skill derived from a Reimagining UDL Gemini Notebook that asks about materials, students, pacing, LMS and AI access and then offers concrete adjustments, an Online Module Designer Gemini skill that uses Backward Design and evidence-based practices to plan an online module from objectives and assessments to Canvas activities, a handbook course for [[online-teaching-and-learning|Canvas teaching]], a starter kit to copy into your own course, a course of evidence-based strategies with ready-made Canvas items, and an online teaching checklist. A fourth heading, Discipline-specific apps, holds browser-based tools tied to particular courses: Make Learning Yours, a private reflection activity for college success courses; the Clinical Leadership Competency Framework self-assessment; the Family Futures sociology simulation; and the seasonal Holiday Window greeting. The hub is itself a static, vibe-coded site — the pattern the [Vibe-Coding Center](/aied/resources/vibe-coding-center/) documents for teachers building their own: plain HTML, CSS and JavaScript on GitHub Pages, no server, and an MIT-licensed repository a department can copy.

## Who it is for

Instructors and [[educational-development|educational development]] staff at Hillsborough College, and instructors elsewhere looking for a worked example of a small faculty-development site built from static pages that can be copied rather than rebuilt.

## Notes and caveats

Reading needs no account, and the Canvas courses and checklists it links to are public. Playlab coaches, Gemini Gems and skills, and Gemini notebooks are third-party services that do need one. The cards render from `apps.json`, so the full list needs JavaScript and the no-script fallback names twelve of the twenty; the short link `tinyurl.com/fpdapps` and a header QR code open it on a phone. The repository is MIT-licensed software, while the guides it links to carry their own licenses, the Pressbooks book among them under a non-commercial Creative Commons license. There is no publication schedule, so the page changes without notice.
