---
title: "Engaging with fallible and negotiable feedback: Undergraduates revise their proofs after dialogue with an LLM"
created: "2026-12-31T04:07:51-05:00"
updated: "2026-12-31T04:07:51-05:00"
published: "2026-12-30"
type: article
authors: ["Kontorovich, I.", "Wallach, M. N.", "Malek, A."]
venue: "arXiv preprint (math.HO / cs.CY)"
doi: "10.48550/arXiv.2612.48392"
source_url: "https://arxiv.org/abs/2612.48392"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [qualitative-research, quantitative-research]
discipline: [math education]
level: [higher ed]
audience: [instructors, researchers]
foundations: [critical-thinking]
pedagogy: [metacognition, self-regulated-learning]
technology: [llm, generative-ai]
assessment: [feedback, ai-feedback-quality, feedback-uptake]
ethics: [trust-calibration]
sources: ["raw/papers/kontorovich-fallible-negotiable-feedback-proofs-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Kontorovich, Wallach, and Malek (2026) asked first-year [[higher-ed|university]] students to write a proof without AI, discuss an [[llm|LLM]]'s [[feedback|feedback]] on it in dialogue, and revise alone. Across 30 proof pairs, the proofs that began with a validity gap rose from a mean of 4.88 to 6.38 on a nine-point validity-readability-fluency rubric, while mostly sound proofs did not change. The gain came with a catch: students were better at spotting comments that misread their text than comments that were mathematically wrong, and they challenged comments freely, after which the LLM withdrew most of them. Yet when the model held its ground students followed it in most cases, and every validity repair began with the model's critique rather than the student's own reading. The study describes a feedback exchange that is both fallible and negotiable: the comments a student revises against are not fixed, and the final position is not a reliable sign of who was right.

## Key Findings

1. **Validity gaps closed; other proofs did not.** Proofs that began with a validity gap improved substantially on a nine-point rubric, while mostly sound proofs kept their scores and proof language barely changed.
2. **Students caught misreadings more than bad mathematics.** Most invalid comments asked for what the proof already held or misread handwriting, both checkable against the student's own text; wrong-mathematics comments were rare and harder to reject.
3. **Contesting worked, but the model had the last word.** Students challenged 23 comments and the LLM withdrew most, none fully valid; when it held its ground, students followed in eight of nine cases.
4. **Students repaired validity only after a critique.** Every validity repair followed an LLM comment; changes students initiated themselves improved readability and fluency, never validity.
5. **A critique located a gap without closing it.** On the hardest proof step, most revised proofs still did not warrant it, even after the LLM flagged the step or supplied wording students copied.
6. **Praise froze flawed steps in place.** When the LLM praised a flawed step, the flaw usually survived revision; students rarely reopened a step a knowledgeable machine had celebrated.
7. **Negotiation is not judgment.** Pushback could erase a valid comment or leave an invalid one standing, so what students revised against reflects the dialogue as much as their own reading.

## How the study was run

Twenty-seven first-year [[math-education|linear algebra]] students consented to the study; 34 submissions across two proof tasks yielded 30 usable proof pairs. In each task, students wrote a proof without AI, pasted it into their own LLM with a fixed prompt that asked for a lecturer-style critique and a grade out of 10, discussed the comments with the model, and then revised the proof alone. Most proofs were handwritten in Hebrew, and students chose their own tools. Two coders independently scored each proof pair on the rubric (agreement κ .83–.98). Changes were traced one by one to a feedback point, to the dialogue, or to the student's own initiative.

## What changed between drafts

Proofs that began with a validity gap (16 pairs) rose from 4.88 to 6.38 of 9 on the [[rubrics|RVF rubric]] total; proofs that were mostly sound (14 pairs) went from 7.64 to 7.43. The gain came mostly from validity and readability rather than fluency, and the language layer barely moved: breaches of convention fell from 70 to 61 in the gap group after students resolved 34 and introduced 25 new ones. Scoring changes one by one mattered: one student raised a validity score while the underlying error remained, and another repaired the right weakness yet lost three rubric points in the execution. All 29 validity gains were traced to an LLM point, and none of the 24 self-initiated changes improved validity.

## What students did with the comments

Of 83 points in the initial [[feedback|feedback]], 53 were valid or partly valid and 30 invalid: 16 asked for content the proof already contained, 10 misread handwriting, and four rested on incorrect mathematics. Where students rewrote the proof, they acted on 42 of 49 valid or partly valid points and on 12 of 26 invalid ones. Students contested 23 points; the LLM withdrew 14 of them, none fully valid. Whenever the LLM maintained or softened its position, students followed it in eight of nine cases. The LLM offered model text in 85% of exchanges, and students reproduced its wording in about half. Read through learner engagement with feedback: when the provider is fallible, cognitive engagement means judging validity, and when it is negotiable, behavioral engagement includes contesting a comment before acting on it. A count of [[feedback-uptake|uptake]] that ignores validity can score sound rejection as neglect and compliance as engagement.

## What this means for practice

- **Instructors.** Require a short note beside each comment a student acts on, saying whether it is correct and how they checked, so agreement and deference can be told apart.
- **Instructors.** Keep the first draft and the revision independent of AI, and ask students to justify the focal step in their own words; a critique shows where a proof is thin, not the missing reason.
- **Assessment designers.** Count comment uptake as engagement only when the comment's validity is known; otherwise accepting an invalid correction looks as engaged as judging it correctly.
- **Faculty developers.** Coach students to push back with a mathematical reason, and show them that a model may withdraw a sound critique or defend an overstated one.

## Limitations

- The 30 proof pairs came from 27 volunteers in one course with no comparison condition, so links between feedback and revision are associations.
- Students worked at home with their own LLM (19 used Gemini, five ChatGPT) on mostly handwritten Hebrew proofs, producing misreadings they could spot easily.
- The prompt requested a grade out of 10; even though students knew it would not count, they may still have argued for the grade.
- The LLM offered model text in many exchanges and students reproduced its wording in about half of them, so some repairs may reflect the model's text more than the student's own proving.

## Citation
Kontorovich, I., Wallach, M. N., & Malek, A. (2026). [*Engaging with fallible and negotiable feedback: Undergraduates revise their proofs after dialogue with an LLM*](https://arxiv.org/abs/2612.48392). arXiv preprint arXiv:2612.48392.
