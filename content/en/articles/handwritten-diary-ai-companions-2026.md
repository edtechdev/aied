---
title: "Enhancing Elementary Students' Writing Habits with Generative AI: A Study of Handwritten Diary and AI Companions"
source_url: "https://www.jowr.org/jowr/article/view/1749"
created: "2026-12-11T14:41:53-05:00"
updated: "2026-12-18T15:17:04-05:00"
type: article
published: "2026"
sources: ['raw/papers/handwritten-diary-ai-companions-2026.md']
confidence: low
contributors: [editor]
evidence_context: educational
discipline: [writing education]
level: [k 12, primary education]
technology: [ocr-handwriting-recognition]
methods: [mixed-methods-research]
research_method: [quasi-experiment]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
---
> **Synthesis:** Liao (2026) followed 32 third- to fifth-graders in one suburban Taiwanese [[primary-education|elementary school]] through a semester of handwritten Chinese diaries: four weeks with no AI support, then twelve weeks with a [[generative-ai|generative AI]] companion that read photographs of entries and offered at most three suggestions per request. Students wrote more than twice as many entries during the AI weeks and their entries grew longer and carried more ideas. Curiosity, immersion and perceived meaningfulness rose modestly, while plans to keep writing did not. The design had no control group, so novelty, maturation and extra teacher attention could account for part of the rise. The portable lesson is structural: the model talked and suggested, the child wrote by hand, so nothing generated could enter the diary except through the student's own hand.

## Key Findings

1. **AI weeks produced more writing.** Students wrote more than twice as many entries during the AI-supported weeks as in baseline, and their entries grew longer and carried more ideas.
2. **Gains were uneven by grade.** Third-graders' entries grew about a quarter in length and by more ideas, while fourth- and fifth-graders improved by less; the fifth-grade class was small.
3. **Interest in the moment moved; long-term interest did not.** Curiosity, immersion and perceived meaningfulness each rose slightly, while plans to keep writing slipped slightly and were reported as not significant.
4. **Third grade carried the interest result.** Third-graders rose on all four interest dimensions; fifth-graders rose only on meaningfulness and fell on immersion and interest development.
5. **Students credited the companion and their own choices.** Most interviewees named the AI as the engaging part, others the freedom to pick topics, and fewer handwriting itself.
6. **Writing was already falling off with grade.** Third-graders wrote most often at the shortest intervals and fifth-graders least often at the widest, and every fifth-grader submitted exactly four entries.
7. **The tool could not write into the diary.** Suggestions passed through text, a teacher's framing and the child's hand, which removed the ghostwriting surface entirely.

## What the study did

Thirty-two students in three intact classes took part: one class each from third, fourth and fifth grade at an elementary school in a suburban district of Taoyuan, northern Taiwan. The diary was an out-of-school task, handwritten in Mandarin at home or during holidays, with [[teacher-role|teachers]] encouraging daily writing in class. The first four weeks set a baseline: free topic choice, no AI, and a writing-interest [[self-report-measures|questionnaire]]. In week five a 50-minute session introduced the companion, a GPT-3.5 system with a curated prompt bank and an [[ocr-handwriting-recognition|optical character recognition]] step that turned photographs of entries into text the model could read. Through the following twelve weeks the AI was optional, capped at three suggestions per request, and teachers were asked to encourage independent brainstorming before students consulted it. Students were told the suggestions should be evaluated critically, which is [[ai-literacy|AI literacy]] taught in the act rather than as a separate [[curriculum-design|curriculum]].

At the end students filled in the same questionnaire, answered an activity questionnaire and sixteen were interviewed. The analysis was a single-group pre-post comparison, with pairing rather than a control; the authors call the study exploratory and decline causal claims. The duration is described several incompatible ways in the paper, and the entry counts in its tables do not reconcile, so treat the totals as indicative.

## The model talked, the child wrote

The architecture is the most transferable thing in the paper. Every step ran one way: paper, photograph, text extraction, suggestion, and back to paper through the student's own hand. Nothing the model emitted could reach the diary without being rewritten, and the model saw only what the student had already written. That constraint does more [[academic-integrity|integrity]] work than most disclosure policies: it removes the ghostwriting surface entirely. A tool that cannot produce the artifact is a prompt, not a co-author, which is roughly how students described it: "The AI gave me three ideas, and I picked one."

The three-suggestion cap deserves the same attention. An open request for help is the condition that produces writer's block; three options convert it into a choice, and a choice is something a ten-year-old can make in a minute. Student accounts are choice language rather than content language: picking a topic, taking a character, choosing an angle. The cap holds the model's influence at the level of the subject, away from the level of the prose. Whether three is the right number is untested, but the principle to carry is that a bounded menu preserves [[agency|agency]] better than an open assistant.

## What moved, and what did not

Entry length and idea units both rose, and three of four interest dimensions moved up by a fraction of a point. What did not move is more diagnostic. Interest development, the dimension measuring plans to keep writing, fell slightly and non-significantly. That is situational interest doing real work without becoming individual interest: sparking curiosity and sustaining absorption is a much lower bar than internalizing writing as something one values.

The grade pattern sharpens the limit. Every fifth-grader submitted exactly four entries, with zero variance in a voluntary out-of-school task. Those same students lost ground on immersion and interest development. For [[k-12|K-12]] decisions, the intervention appears to have helped children still willing to write and to have left untouched those who had filed diary keeping under homework. That is a narrower claim than "writing habits" and a more useful one: the gain is in participation and momentary interest, not in whether the AI improved the writing itself.

## What this means for practice

- **Elementary teachers.** Cap what the assistant offers. Three options at the moment a child is stuck turns a blank page into a choice; an open-ended assistant invites the student to hand over the decision.
- **Instructional designers.** Place the AI at topic selection and vocabulary retrieval, where these students actually stalled, not at drafting or revision.
- **Tool developers.** Keep a human transcription step between the model and the artifact: a companion that cannot write into the diary cannot do the writing.
- **Teacher educators.** Rehearse the mediation script before the tool arrives: name suggestions as starting points, ask why they fit, and make rejecting one normal.
- **Programme evaluators.** Do not read entry length as [[writing-education|writing quality]]: the study counted volume and idea units, not craft, and the authors flag the confound.

## Limitations

- No control group; the authors name heightened focus on diary writing, ordinary maturation, tool novelty and differences in teacher guidance as alternatives.
- One school and one small sample of third- to fifth-graders, with only a handful of fifth-graders, no standardized writing measure and no baseline proficiency control.
- The method promises significance tests for entry length and idea units but reports none; only the interest dimensions were tested.
- Entry counts and study duration do not reconcile across the paper's tables and text, so the totals should not be quoted as precise.
- Length is called a word count on Chinese text without saying whether the unit is characters or segmented words.
- Teachers actively mediated and students were told to evaluate suggestions critically, so the result may depend on that framing rather than on the tool alone.

## Citation

Liao, C. Y. (2026). [*Enhancing Elementary Students' Writing Habits with Generative AI: A Study of Handwritten Diary and AI Companions*](https://www.jowr.org/jowr/article/view/1749). *Journal of Writing Research, 17*(3), 419–451.
