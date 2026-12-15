---
title: "Design and Implementation of an Artificial Intelligence-Powered Personalized Online Learning Platform"
created: "2026-12-02T03:35:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
technology: [adaptive-learning, intelligent-tutoring, learning-analytics, llm, personalized-learning]
methods: [usability-research]
sources: ['raw/papers/okorie-ai-personalized-learning-platform-2026.md']
source_url: "https://doi.org/10.70112/ajeat-2026.15.2.4387"
doi: "10.70112/ajeat-2026.15.2.4387"
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [system development]
discipline: []
level: []
audience: [educational technology developers, software developers, instructional designers, administrators]
page_kind: [design case]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Chinenye et al. (2026) report that Five researchers at two Nigerian universities built and deployed a personalized learning platform in which Google Gemini supplies every intelligent function: adaptive course content, auto-generated quizzes, a context-aware tutor and progress [[learning-analytics|analytics]]. The paper reports the architecture, a 12-class object model and 8 functional requirements, then spends three sentences on user acceptance testing with student and educator cohorts, giving no sample size, instrument or statistic. It is a [[edtech-platform|platform]] build and demonstration, not an evaluation of learning. Nothing reported here shows that [[personalized-learning|personalization]] improves outcomes; the one effect size in the paper belongs to another study.

## Key Findings

1. **The build is finished and deployed, and that is the paper's firmest result.** The platform runs on Vercel with all 8 core functional requirements met.
2. **One model carries the whole intelligence layer.** Gemini handles content, quizzes, tutoring and analytics together, which the authors present as the defining choice against Khanmigo's GPT-4 supplement.
3. **[[adaptive-learning|Adaptivity]] is produced at request time, not modeled from learner state.** The system prompts Gemini with course and chapter context; nothing in the 12 classes computes mastery, and no [[knowledge-tracing|knowledge tracing]] appears anywhere.
4. **User acceptance is reported as testimony, not measurement.** Cohorts of students and educators "consistently reported" personalized paths, appropriate explanations and calibrated quizzes, with no participant count or scale.
5. **The Nigerian context is addressed in targets rather than tests.** Requirements name 10,000 concurrent users, 99.9% availability, a median page load under two seconds and WCAG 2.1 Level AA, yet none is measured beyond calling page load time "reasonable".
6. **Monitoring is handed to the learner.** The dashboard graphs completion percentage, time on-task and quiz performance for self-monitoring, with no instructor-facing workflow.
7. **The authors' limitations list is sharper than their results.** English-only content, no offline use, a paid third-party API and AI-generated misinformation are each named and left open.

## The build: three tiers, one model

The architecture is conventional: a Next.js 14 and Tailwind client, a Node.js and Express REST layer, and a data-and-AI tier of PostgreSQL on Neon with Clerk for authentication and Gemini for generation. Three actors — Visitors, Learners and Authentication Providers — define the use cases; the class model has 12 classes from Student to LearningAnalytics. The stack is deliberately boring, and that is the transferable part: an [[llm]] product can be built from managed services.

The course-creation path matters more than the screenshots do. An authorized user defines chapters, media and objectives, then asks Gemini to lay out a scaffolded structure around the topic. That is where [[scaffolding|scaffolding]] enters the design, and where downstream quality is set, because the same generated text later feeds the tutor, quiz generator and summariser.

## Personalization without a learner model

The discussion separates the platform from two families of prior system: Moodle and Coursera, which personalise by rules, and [[intelligent-tutoring|intelligent tutoring systems]] such as ALEKS and Carnegie Learning, which model knowledge spaces well but are domain-specific and costly.

What that buys in reach it gives up in mechanism. An ALEKS-lineage tutor estimates what a learner knows and selects the next item from that estimate; this platform asks a general model to regenerate content from the current page and conversation. Without stored mastery, "dynamically calibrated" quizzes depend on what the model infers from the prompt, and difficulty cannot be shown to track a learner over time. The profile stores a [[self-report-measures|self-reported]] "learning styles" field, but the paper never says what the platform does with it.

The AI Summarizer makes the same trade in miniature: it is said to cut cognitive load, though a summary that replaces a reading can equally remove the effort that produces understanding — the [[cognitive-offloading|cognitive offloading]] problem the paper does not raise.

## What the evaluation can carry

Section IV.J runs to three sentences: testing was completed with Nigerian student and educator cohorts, users reported engagement and personalized support, and [[usability-research|usability]] studies confirmed ease of use and reasonable load time across devices. With no participant count, instrument or figure, the defensible reading is that a demo was shown to some students and educators and they responded positively.

The abstract's claim that findings support "effectiveness in enhancing Learning Outcomes" rests on nothing reported. The only effect size present, a 0.31 standard deviation improvement from an AI tutoring intervention across Nigerian secondary schools, is De Simone and colleagues' result, cited as external validation of the context rather than an outcome here. Read as [[ai-ed-evaluation|evaluation]], the paper establishes feasibility and deployment and leaves efficacy open.

## What this means for practice

- **Educational technology developers.** Use the stack as a reference architecture, and budget separately for the evaluation it did not run.
- **Software developers.** Log the prompt, model version and generated artifact for every course, quiz and tutor turn, or a hallucinated answer cannot be traced.
- **Instructional designers.** Treat AI-generated course layout as a draft. Objectives and chapter structure pass through a human author here; that review step keeps generated scaffolding from becoming [[curriculum-design|curriculum]] by default.
- **Administrators.** Price the API before committing. A single external provider is a recurring cost and a single point of failure; the authors name both as sustainability threats.

## Limitations

The evaluation is the weak point. The authors concede a small sample and call for larger randomized trials, but never say how small, and they report no learning outcome, no completion data and no check that Gemini's quiz answers were correct. Subject, level of study and institution are unstated, so the page cannot be filed to a discipline, and the positive reports cannot be separated from politeness toward a demo.

The design carries limits the paper is candid about: English-only content where Yoruba, Hausa and Igbo are widely spoken, no offline use, and no alignment with a national curriculum. The framing overreaches: a deployed system with a positive demo shows build feasibility, not that personalization or LLM tutoring improves learning.

## Citation

Grace Okorie Chinenye, Funmilayo Sanusi Abibat, Grace Alilu Egbi, Akinrinade Eminioluwa Akinjide, and Oluwatukesi Daniel Oluwadarasimi (2026). [*Design and Implementation of an Artificial Intelligence-Powered Personalized Online Learning Platform*](https://doi.org/10.70112/ajeat-2026.15.2.4387). Asian Journal of Engineering and Applied Technology, 15(2), 39–51.
