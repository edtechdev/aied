---
title: "Revising with AI: aligning feedback technologies with learners’ revision processes"
created: "2026-12-21T17:03:34-05:00"
updated: "2026-12-21T17:03:34-05:00"
published: "2026-02-26"
type: article
authors: ["Gerrit Helm", "Florian Hesse"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1702406"
source_url: "https://doi.org/10.3389/feduc.2026.1702406"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [writing education, learning sciences]
level: [primary education, secondary]
audience: [instructors, curriculum designers, educational technology developers, institutions, researchers]
foundations: [agency, cognitive-offloading, theory-development-aied]
pedagogy: [motivation, self-efficacy, self-regulated-learning]
technology: [conversational-ai, generative-ai]
assessment: [ai-feedback-quality, automated-essay-scoring, feedback, formative-assessment]
institutions: [educational-policy-ai]
sources: ["raw/papers/helm-revising-aligning-feedback-technologies-learners-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [agency, ai-feedback-quality, automated-essay-scoring, cognitive-offloading, conversational-ai, educational-policy-ai, feedback, formative-assessment, generative-ai, metacognition, motivation, reflection, scaffolding, self-efficacy, self-regulated-learning, student-engagement, theory-development-aied, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Helm and Hesse (2026) ask why learners revise so little after receiving AI feedback, and answer by moving the analysis from the quality of [[feedback]] to the demands of revision itself. From process-oriented writing research they derive four sub-processes (developing a willingness to revise, identifying problems, deciding on changes, implementing them) as a [[theory-development-aied|conceptual model]] resting on [[self-regulated-learning]], [[motivation]] and [[self-efficacy]]. They then analyze the feedback practices of two [[generative-ai]] writing tools, Khan Academy Writing Coach and FelloFish, against that model. Both locate problems and propose alternatives, which supplies [[cognitive-offloading|cognitive relief]] while removing the work of building the learner's own model of an ideal text. Their [[conversational-ai|chat-based]] dialogue and criteria-complete [[ai-feedback-quality|feedback]] arrive too soon and too fully for critical distance, and neither tool shows whether a revision improved the text, so [[agency]] weakens. The authors read such tools as descendants of [[automated-essay-scoring]] that have lost their [[formative-assessment]] purpose, and note that [[educational-policy-ai|institutional policy]] shapes willingness. The paper is conceptual and checks two tools against one class of pupil texts, so its claims remain hypotheses for empirical test.

*This page summarizes a conceptual paper. It reports no new data: it derives a four-part model of text revision from process-oriented writing research and applies it to the feedback practices of two AI writing tools.*

## Key Findings
1. Text revision is modeled as four chained sub-processes (willingness, problem identification, deciding on change, implementation) instead of one act of correcting a draft.
2. Willingness to revise comes first and depends on the writing task, prior experience, and whether learners see revision as improving communicative function.
3. Identifying problems requires critical distance plus a learner-held model of an ideal text, against which suggested changes can be weighed.
4. Both AI tools take over problem identification and the search for alternatives, leaving learners to accept or reject a proposed change.
5. Immediate, criteria-complete feedback can be too timely and too extensive for learners to gain distance or rank what matters.
6. Neither tool makes the benefit of a revision visible, so gains in text quality stay hidden and motivation is hard to sustain.

## Revision as a chain of demands

The model, developed in [[writing-education|writing research]], extends Bereiter and Scardamalia's compare-diagnose-operate account (CDO) and adds a step before diagnosis: willingness. Willingness rests on learners realizing that texts can be revised at all, since novices may assume that experienced writers compose in a single draft. It depends further on the task and text type, on earlier success with revision, and, for AI, on whether learners read the tool as cheating. Črček and Patekar found only around 35% of 202 students in Croatia considered proofreading with AI acceptable, against 71% for idea generation. Identifying problems means holding the text against a mental model of an ideal text, which draws on genre and subject knowledge and on the critical distance to read one's own draft as someone else's. Judging whether an edit helped restarts the chain and is [[metacognition|metacognitive]] work.

## What the two tools assume

The authors tested Khan Academy Writing Coach and FelloFish (previously Fiete.ai) on 25 texts from a sixth-grade German class. The task was a letter to the editor on whether school should start later in the day, and texts were digitized and machine-translated for the English interface, which erased German spelling errors. Both tools locate problems, mark where they sit, and offer alternatives, so learners no longer build the ideal-text model that revision presupposes. Writing Coach calls Thesis and Focus excellent yet adds two comments, and FelloFish shows a filled green bar beside a problematized salutation, so the severity of points stays unclear. Writing Coach supplies [[scaffolding|prompts, examples and chat]] for finding alternatives; FelloFish states a replacement. Neither supports implementation: drafting mode in Writing Coach disables the chat, and FelloFish waits for a complete revised text.

## Timing, volume, and the uptake the model predicts

The puzzle begins with the finding that between 48 to 62% of writing learners do not use the AI feedback provided. Jansen et al. counted 14,236 students: 52% submitted a revised draft and 48% did not, even where teachers asked for one. Yu and Xie report the same pattern for teacher feedback (78% versus 70%), with meaning-level comments ignored by around 60% of learners. Immediate feedback can thus be too timely, since problem identification needs a distance that only a pause allows. It can also be too extensive: both tools applied whole criteria catalogs to every text, which Mekheimer links to extraneous load. Revision also needs a communicative situation and a visible gain, which the tools rarely show, so [[student-engagement]] with feedback rests on [[reflection]] learners are not given time for.

## What this means for practice

- **Instructors.** Schedule revision as its own stage: let learners form an idea of a good text and gain distance before AI feedback appears, then discuss the feedback with peers.
- **Curriculum designers.** Give revision tasks a real audience and purpose, because willingness and the ranking of feedback points depend on the task and genre.
- **Educational technology developers.** Delay feedback, ask learners what an ideal version would look like, and report whether an edit improved the text's communicative function; [[educational-technology-developers|teams building educational tools]] should make delay and comparison prompts configurable.
- **Researchers.** Compare immediate feedback, delayed feedback, and delay with reflection on sample texts, measuring uptake and text quality.
- **Institutions.** Treat AI feedback as embedded in writing traditions and local policy, as the zero-AI stance at some universities in Hong Kong shows.

## Limitations

- Only two exemplary applications were analyzed, so no universal statement about AI feedback follows.
- The check used the 25 texts of one sixth-grade class, read only by the authors, who call the test unlikely to be entirely representative.
- English versions were machine translations, so German spelling errors vanished, and free trial accounts fixed the available settings.
- The paper is conceptual and reports no intervention, so claims about delays, ideal-text models and integration remain untested.

## Citation

Helm, G., & Hesse, F. (2026). [Revising with AI: aligning feedback technologies with learners’ revision processes](https://doi.org/10.3389/feduc.2026.1702406). Frontiers in Education, 11, 1702406.
