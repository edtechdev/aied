---
title: "Learning with large language models: beyond prompt engineering"
created: "2026-12-21T16:52:04-05:00"
updated: "2026-12-21T16:52:04-05:00"
published: "2026-02-28"
type: article
authors: ["Lu Ding", "Robert O’Berry", "Hunter Tallent", "Sanju Gharti Chhetri G C", "Albert Gapud"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13924-2"
source_url: "https://doi.org/10.1007/s10639-026-13924-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [mixed-methods-research]
discipline: [physics education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, instructional designers]
foundations: [ai-literacy, critical-thinking]
pedagogy: [icap-framework, student-ai-interaction]
technology: [generative-ai, llm, prompt-engineering]
assessment: [learning-gains]
ethics: [hallucination-risk]
sources: ["raw/papers/ding-learning-large-language-beyond-prompt-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, cognitive-offloading, critical-thinking, generative-ai, hallucination-risk, icap-framework, learning-analytics, learning-gains, llm, mixed-methods-research, physics-education, prompt-engineering, self-regulated-learning, student-ai-interaction, trust-calibration]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ding et al. (2026) ask whether learning with a [[generative-ai|generative AI]] [[llm|large language model]] requires more than [[prompt-engineering|prompt engineering]]. They propose the HIIC model (Human to Initiate, Interact, and Critique) and use the [[icap-framework|ICAP]] framework to classify the follow-up questions 40 [[undergraduate-education|undergraduates]] in an introductory physics course asked ChatGPT while revisiting missed exam items. Most students stopped after the first answer or asked only surface-level questions, and nearly half offered no source when judging ChatGPT's response. The authors argue that students need explicit training in questioning and verification, since almost none had used the tool before. Students whose questions were more active and constructive showed larger [[learning-gains|learning gains]] than students who stayed passive. The authors frame this as evidence about [[student-ai-interaction|student-AI interaction]] and [[ai-literacy|AI literacy]]: learners need [[critical-thinking|critical thinking]] to manage [[hallucination-risk|hallucination risk]], which prompting skill alone does not supply. The study combines [[mixed-methods-research|qualitative coding with quantitative comparison]] in a small, predominantly female sample new to ChatGPT, and the authors treat the link between question quality and achievement as correlational.

## Key Findings

1. **Most students stopped after the first answer.** No follow-up question was asked for 48.6% of exam items, which the authors coded as passive.
2. **The follow-up questions that did appear mostly sought definitions.** Active-mode questions asked for term definitions or why distractors were wrong without adding the student's own ideas.
3. **Constructive and interactive questioning was rare.** Of 202 analysis units, constructive questions made up about a fifth and interactive questions a small fraction.
4. **Clustering split the class into two engagement profiles.** A predominantly passive group sat beside a group that asked mostly active and constructive questions.
5. **Students who asked deeper questions improved while passive questioners slipped.** Scores in the active and constructive group rose from Exam 2 to the final exam while the passive group declined.
6. **Most students did not verify ChatGPT's answers against course sources.** Nearly half gave no reference, and lecture citations outnumbered textbook citations.
7. **Students agreed with ChatGPT far more often than they disagreed.** Agreement dominated evaluative responses, including those supported only by anecdote.

## From prompting to learning: the HIIC model

The authors separate prompting for learning from prompt engineering on three counts: prompt engineering seeks an accurate output in one round, while learning requires iterative knowledge building and treats errors as material for reflection. HIIC names three competencies, Initiate, Interact, and Critique. Students open the conversation, ask follow-up questions beyond the original item, then judge whether to accept the response. Because ChatGPT can produce plausible but incorrect answers, the burden of gatekeeping shifts to the learner. ICAP gives this a coding handle: active questions request facts, constructive questions add the student's own ideas, interactive questions build on a prior answer. The authors call the model preliminary.

## How students actually questioned the model

Of 383 exam questions, 186 produced no follow-up question, leaving 197 items and 220 questions coded as 202 analysis units. Active units dominated (107, 27.6%), constructive units followed (79, 20.4%), and interactive units were rare (16, 4.1%). A MANOVA confirmed group differences on passive, active, and constructive frequency (Pillai's Trace = 0.874, F(4, 35) = 60.84, p < .001); interactive questions did not distinguish the clusters (p = .341). The authors read the dominance of active questions as a metacognitive ceiling, noting that interactions confined to passive and active modes may encourage [[cognitive-offloading|cognitive offloading]] and weaken [[self-regulated-learning|self-regulated learning]].

## Engagement and exam performance

Group 2 improved from 17.94 on Exam 2 to 19.24 on the final exam, while Group 1 moved from 20.13 to 18.83, a significant time-by-group interaction (F = 4.607, p = .038, η² = 0.108). The passive group started higher and fell. The authors suggest the groups had different reasons for engaging, with lower-scoring students working harder to repair misunderstandings. Because group membership came from observed question patterns and prior knowledge and study time were unmeasured, the result is correlational. For [[physics-education|physics education]], the quality of the dialogue, not its presence, tracks with achievement.

## What counted as evidence

Students justified agreement or disagreement with five source types. No reference was the largest category (182 responses, 49.59%), followed by lecture (60, 16.35%), textbook (49, 13.35%), and multiple sources (18, 4.9%). Anecdotal experience, meaning hearsay, ChatGPT, or personal experience, formed a fifth category. Students agreed with ChatGPT in 324 responses (88.28%) and disagreed in 43 (11.72%). Accepting an answer without checking it reflects poor [[trust-calibration|trust calibration]], and the authors note that LLMs are increasingly treated as epistemic authorities whose confident tone discourages scrutiny.

## What this means for practice

- **Instructors.** Require a follow-up question and a source check before a student accepts an AI answer, since most students here stopped at the first response.
- **Instructional designers.** Build the Initiate, Interact, and Critique sequence into assignments, with question templates that push students from definitions toward "what if" and "how might" prompts.
- **Assessment designers.** Ask students to record the sources they consulted, so verification leaves a trace rather than a claim.
- **Faculty developers.** Prepare teachers to model and scaffold productive student-LLM dialogue instead of assuming students will question an AI on their own.
- **Researchers.** Log full [[learning-analytics|interaction transcripts]] in future studies, because the assignment forms captured only what students chose to submit.

## Limitations

- The analysis relies on submitted assignment forms, so questioning that happened outside the recorded response is invisible.
- ICAP coding classifies the form of a question and cannot establish the reasoning behind it, and the accuracy of ChatGPT's replies was never assessed.
- Engagement groups were observed rather than assigned, motivation and study time were unmeasured, and the HIIC model remains an untested preliminary framework.
- The sample of 40 students was small, predominantly female, drawn from a non-majors physics course, and almost entirely new to ChatGPT, which limits generalization.

## Citation

Ding, L., O’Berry, R., Tallent, H., Chhetri G C, S. G., & Gapud, A. (2026). [Learning with large language models: beyond prompt engineering](https://doi.org/10.1007/s10639-026-13924-2). Education and Information Technologies, 31(9), 2877-2901.
