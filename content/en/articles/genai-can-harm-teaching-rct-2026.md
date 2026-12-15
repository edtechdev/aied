---
title: Generative AI Can Harm Teaching
created: "2026-08-03T04:33:04-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [cognitive-offloading, educational-development, teacher-role, teacher-ai-competency]
technology: [generative-ai, rag]
audience: [faculty developers, instructors, learners]
level: [k 12]
sources: ['raw/papers/genai-can-harm-teaching-rct-2026.md']
confidence: high
page_kind: [evaluation]
methods: [rct]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Sungu, Lira & Duckworth (2026) ran one of the first large-scale [[rct|RCTs]] of a teacher-facing [[generative-ai|generative AI]] tool and found it can *harm* students: providing teachers an AI [[teacher-role|teaching]] assistant **reduced student [[motivation|intrinsic motivation]]** and — among lower-performing teachers — **cut student achievement**. The pattern is a **principal–agent problem**: teachers (agents) gain labor savings from AI delegation while students (principals) bear the cost of displaced relational teaching and [[scaffolding|scaffolding]]. The null average performance effect masks strong offsetting heterogeneity, and the exam had severe ceiling compression that limits power. The belief reversal is striking: it contradicts "familiarity breeds acceptance" and suggests an arc from initial awe at AI's instant responses to awareness of its unintended effects.

## The experiment

- **Hundreds of teachers across dozens of Turkish [[k-12]] schools** randomized at school-department level; analytical sample included hundreds of teachers, thousands of students, and tens of thousands of student-course observations
- Treatment: custom **GPT-4o [[conversational-ai|chatbot]]** with Turkish Ministry of Education [[curriculum-design|curriculum]] database and a short training session (one arm added weekly usage-stat reminders); control = business-as-usual
- pre-registered study; spring 2025

## Results

| Outcome | Average effect | Heterogeneity |
|---|---|---|
| Student intrinsic motivation | **Negative** | Heavy baseline AI users: larger negative; light users: small and non-significant |
| Student confidence | Negative (marginal) | Lower-performing teachers: larger negative; higher: small and non-significant |
| [[learning-gains|Academic performance]] | Near zero (ns, ceiling-compressed) | **Below-median teachers' students: negative**; above-median: small and non-significant |
| Teacher beliefs about AI's effect on learning | Slightly positive (ns) | Heavy prior users became *more pessimistic*; light users *more optimistic* |

The null average performance effect masks strong offsetting heterogeneity — and the exam had severe ceiling compression, which also limits power. The belief reversal is striking: it contradicts "familiarity breeds acceptance" and suggests an arc from initial awe at AI's instant responses to awareness of its unintended effects.

## Why the harm happens: usage patterns

- **Most teacher conversations were teaching-material production** (lecture prep about a third, homework and exams about a fifth, syllabus a tenth); only a small share instructional support; the rest general
- **Shallow use: a median of a couple of prompts, a handful of messages** per session — teachers accepted outputs with minimal iteration
- Interpretation: **task delegation, not [[pedagogy|pedagogical]] collaboration** — the tool was a generator of finished artifacts rather than an iterative partner, limiting the pedagogical [[reflection|reflection]] that separates augmentation from substitution

## What this means for practice

- **Instructors.** Treat the tool as an iterative partner rather than a finished-artifact generator: teacher sessions ran to a median of a couple of prompts, and most conversations were teaching-material production rather than [[pedagogy|pedagogical]] collaboration.
- **Instructors.** Protect the relational and [[scaffolding|scaffolding]] work that AI delegation can displace — motivation fell on average, and confidence fell among students of lower-performing teachers.
- **Faculty developers.** Train for pedagogical collaboration, not just tool access; the one-hour training in this trial did not produce the iterative use that separates augmentation from substitution.
- **Administrators.** Judge teaching-assistant AI by student motivation and confidence, not test scores alone: average achievement was null while motivation declined significantly.

## Limitations

- There was no baseline survey for student motivation or confidence, so those outcomes are measured at endline only and cannot be read as change scores.
- The exam showed severe ceiling compression — control mean in the high eighties, nearly half of control scores at or above the top band, some at the maximum — which limits statistical power on the achievement outcome.
- The trial ran in one country (dozens of Turkish K-12 schools); hundreds of teachers were randomized but the analytical sample was smaller, so attrition shaped the analysis.
- Teacher usage patterns come from the treatment arms' own interaction logs, and teachers' beliefs about AI's effect on learning were [[self-report-measures|self-reported]].

## Citation

Sungu, Lira & Duckworth (2026). [*Generative AI Can Harm Teaching*](https://ssrn.com/abstract=7007339)
