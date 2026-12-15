---
title: "The Path to Conversational AI Tutors: Integrating Tutoring Best Practices and Targeted Technologies to Produce Scalable AI Agents"
created: "2026-05-11T04:33:04-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, llm, personalized-learning]
assessment: [feedback]
research_method: [literature review]
sources: ['raw/papers/2602.19303.md']
confidence: high
audience: [researchers, software developers]
page_kind: [framework]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Vanacore et al. (2026) synthesize [[intelligent-tutoring|intelligent tutoring systems]] research and [[generative-ai|generative AI]] into a keep/change/center/study framework for conversational tutoring systems, arguing proven ITS [[ai-technologies|technologies]] should anchor generative tutors while centering student meaning-making and agency.

## Key Findings

- The paper synthesizes intelligent tutoring systems (ITS) research and generative AI, proposing a keep, change, center, study framework for designing conversational tutoring systems.
- Keep: proven ITS technologies — knowledge tracing, affect detection, and related [[student-modeling|student modeling]] — remain valuable for diagnosing students' cognitive and emotional states.
- Change: tutoring delivery is transformed by generative AI's capacity for dynamic content generation and dialogic scaffolding, replacing rule-based, limited-scope feedback with flexible open-ended dialogue.
- Center: the student's meaning-making and agency, engaging students' thoughts, questions, and [[misconceptions|misconceptions]] the way high-quality human tutors do.
- Study: the field must test efficacy, [[student-experience|student experience]], and integration, since conversational tutors can now be built quickly and easily but their effectiveness is not yet established.
- Legacy ITS technologies such as Knowledge Tracing, Knowledge Spaces, and Epistemic [[affective-computing|Emotion Detection]] can diagnose states like slips, lack of mastery, or misconceptions; [[llm|large language models]] integrated with structured knowledge representations may identify not just whether an answer is correct but why a student responded that way.

## From Problem Sets to Dialogue

Whereas most current ITS function, in essence, as interactive and adaptive problem sets with feedback and hints, conversational tutors hold the potential to simulate high-quality human tutoring by engaging with students' thoughts, questions, and misconceptions through natural language dialogue. Earlier [[conversational-ai|dialogue systems]] such as AutoTutor and Watson Tutor demonstrated the possibility but were limited by rule-based response generation. Generative AI changes the capacity profile: interactive feedback can encourage constructive behaviors such as self-repair and knowledge construction, and tutorial dialogue can follow up on errors with diagnosis questions, supporting seamless [[formative-assessment|formative assessment]].

## What this means for practice

- **Researchers.** Treat efficacy as an open question rather than a build detail: the framework's study element exists because conversational tutors can now be assembled quickly while their effectiveness is not established, so pair each build with a measured comparison of outcomes.
- **Researchers.** Do not discard the older diagnostic stack — [[knowledge-tracing|knowledge tracing]], knowledge spaces, and epistemic [[affective-computing|emotion detection]] remain the backbone for identifying slips, missing mastery, and [[misconceptions|misconceptions]] — but verify its reach, since current models still diagnose knowledge states unreliably.
- **Designers.** Keep meaning-making central in the interaction: use dialogue to follow up on errors with diagnosis questions and to support self-repair and knowledge construction, the behaviors that separate tutoring from an interactive problem set.
- **Designers.** Design for a maintained learner state across turns rather than a single exchange, wiring [[scaffolding|scaffolding]] to [[formative-assessment|formative assessment]] so that help keeps the learner reasoning instead of supplying the answer.
- **Instructors.** Teach students the tool's boundaries: the paper documents fabricated content, over-helpfulness that may reduce [[metacognition|metacognitive]] effort, and unreliable knowledge-state diagnosis, so keep a human in the loop ([[human-in-the-loop-ai|human-in-the-loop]]) wherever a tutoring decision has consequences.

## Limitations

- This is a synthesis, not a trial: the paper reports no new empirical data, so its keep/change/center/study recommendations rest on extrapolation from earlier dialogue systems such as AutoTutor and Watson Tutor and from existing deployments such as Khanmigo.
- The argument for a delivery shift depends on documented model failure modes — inaccurate or fabricated content ("[[hallucination-risk|hallucinations]]"), tendencies toward over-helpfulness that may reduce students' metacognitive effort, and difficulty managing multi-turn dialogue that requires sustained [[pedagogy|pedagogical]] goals.
- The components it keeps are themselves limited: knowledge tracing and related modeling remain constrained in accurately diagnosing students' knowledge states, which bounds how reliably a generative tutor can adapt to a learner.
- The framework supplies no effect sizes, deployment thresholds, or cost figures, so it can support architecture and [[research-methods-aied|study design]] but cannot tell an institution whether a given conversational tutor will improve learning.

## Citation

Kirk Vanacore et al. (2026). [The Path to Conversational AI Tutors: Integrating Tutoring Best Practices and Targeted Technologies to Produce Scalable AI Agents](https://arxiv.org/abs/2602.19303).
