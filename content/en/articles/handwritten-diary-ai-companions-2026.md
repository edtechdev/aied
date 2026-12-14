---
title: "Enhancing Elementary Students' Writing Habits with Generative AI: A Study of Handwritten Diary and AI Companions"
source_url: "https://www.jowr.org/jowr/article/view/1749"
created: "2026-12-11T14:41:53-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/handwritten-diary-ai-companions-2026.md']
confidence: low
contributors: [editor]
evidence_context: educational
discipline: [writing education]
level: [k 12, primary education]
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

---

> **Synthesis:** Liao (2026) followed 32 third- to fifth-graders in suburban Taiwan through a semester of handwritten Chinese diaries — four weeks without AI support, twelve with a GPT-3.5 companion that read photographed entries and offered at most three suggestions. The AI weeks produced more than twice as many entries as the baseline weeks, and mean entry length and idea units rose; curiosity, immersion, and meaningfulness rose, while long-term interest development did not. The diary stayed handwritten throughout: the model talked, the child wrote, and nothing it produced entered an entry except through the student's own hand.

## Key Findings

1. **Output rose.** The same students produced 46 entries in four baseline weeks and 110 in twelve AI weeks, with mean length and idea units rising modestly; the paper reports no significance test for either.
2. **Gains were uneven by grade.** Third-graders' entries grew by about a quarter, fourth-graders' by less, and fifth-graders' entries grew most in word count, though that class had only seven students.
3. **Situational interest moved; interest development did not.** Curiosity, immersion, and meaningfulness each rose slightly on five-point scales, while interest development slipped slightly and was reported as not significant.
4. **Third grade carried the interest result.** Third-graders rose on all four dimensions; fifth-graders rose only on meaningfulness and fell on immersion and interest development.
5. **Students credited the companion and their own choices.** Most interviewees named the AI as the engaging part, others the freedom to pick topics, fewer handwriting itself.
6. **Entries were already falling off with grade.** Third-graders averaged more entries at shorter intervals, and fifth-graders the fewest at wider intervals — with zero variance in the fifth grade.

## Study Design & Method

Thirty-two students in three intact classes — 13 third-graders, 12 fourth-graders, and 7 fifth-graders — at one elementary school in a suburban district of Taoyuan, northern Taiwan. The diary was an out-of-school task, handwritten in Mandarin Chinese at home or on holidays, with teacher encouragement during class.

Weeks 1–4 were baseline: free topic choice, no AI, the interest questionnaire as pretest. A 50-minute session in week 5 introduced the companion, built on GPT-3.5 with retrieval over a curated prompt bank, plus an Azure OCR step that turned photographs of entries into text the model could read. Through week 16 the AI was optional, capped at three suggestions per request, with teachers asked to encourage independent brainstorming first. The posttest repeated the questionnaire, added an activity questionnaire, and interviewed 16 students.

The instrument held 24 items across four dimensions. Idea units were coded by two raters blind to phase on a quarter of entries. Comparisons were paired t-tests on a single group; the authors call the study exploratory and decline causal claims.

## The model talked and the child wrote

The architecture is the most transferable thing in the paper, and it reads as a technical detail. Every step ran one way: paper, photograph, OCR, suggestion, and back to paper through the student's own hand. Nothing the model emitted could reach the diary without being rewritten, and the model saw only what the student had already written. That constraint does more integrity work than most disclosure policies: it removes the ghostwriting surface entirely. A tool that cannot produce the artifact is a prompt, not a co-author, which is roughly how students described it: "The AI gave me three ideas, and I picked one."

The three-suggestion cap deserves the same attention. An open request for help is the condition that produces writer's block; three options convert it into a choice, and a choice is something a ten-year-old can make in a minute. Student accounts are choice language, not content language — picking a topic, taking a character, choosing an angle. The cap holds the model's influence at the level of the subject, away from the level of the prose. Whether three is the right number is untested; what to carry is the principle that a bounded menu preserves agency better than an open assistant.

What moved fits that reading. Entry length and idea units both rose, and three of four interest dimensions moved up by a fraction of a point, a modest but not trivial shift. What did not move is more diagnostic. Interest development, the dimension measuring plans to keep writing, fell slightly and nonsignificantly. That is situational versus individual interest doing real work: triggering curiosity and sustaining absorption is a far lower bar than internalizing writing as something one values.

The grade pattern sharpens it. The habit framing is weakest where the data are most uniform: every fifth-grader submitted precisely four entries. Zero variance in a voluntary out-of-school task is the signature of a requirement, and those same students lost ground on immersion and interest development. The intervention appears to help children still willing to write and to leave untouched those who have filed diary keeping under homework. That is a narrower claim than "writing habits," and a more useful one.

## Connection to the broader knowledge base

Writing-education research is weighted toward higher education and toward tools that operate on text a student has already typed — revision assistants, essay scorers, drafting chatbots. This is one of the few elementary studies in the writing-education literature, and unusual in that the AI is structurally barred from the artifact — a counterexample to the [[generative-ai|generative AI]] literature's assumption that assistance means intervention in the draft.

It also gives the [[motivation|motivation]] material a clean pre-post on situational interest without overclaiming the dispositional side. For [[k-12|K-12]] decisions, the weight sits in the constraint: capping suggestions, leaving transcription with the child, placing the tool at the moment of being stuck. The teacher's mediating role — suggestions are to be evaluated, adapted, or rejected — is [[ai-literacy|AI literacy]] taught in the act rather than as a separate curriculum.

## What this means for practice

- **Elementary teachers.** Cap what the assistant offers. Three options at the point of being stuck preserve choice; an open-ended assistant invites students to hand over the decision.
- **Curriculum designers.** Place the AI at topic selection and vocabulary retrieval, where these students actually stalled, not at drafting or revision.
- **Tool developers.** Keep a human transcription step between the model and the artifact: a companion that cannot write into the diary cannot do the writing.
- **Teacher educators.** Rehearse the mediation script before the tool arrives: name suggestions as starting points, ask why they fit, make rejecting one normal.
- **Program evaluators.** Do not read entry length as writing quality: this study counted volume and idea units, not craft, and its authors flag the confound.

## Limitations

- No control group; the authors name the alternatives themselves: heightened focus on diary writing, ordinary maturation, tool novelty, and uncontrolled differences in teacher guidance.
- One school, 32 students, 62.5% boys, seven fifth-graders, no standardized writing measure, no baseline proficiency control.
- The method promises paired t-tests and effect sizes for length and idea diversity but reports no test statistic or effect size for either; only the interest dimensions were tested.
- Entry counts do not reconcile: 46 baseline entries described as two each from grades 3 and 4 plus one from grade 5 does not total 46, while per-student semester means imply more than the 156 stated.
- Length is called a word count on Chinese text without saying whether the unit is characters or segmented words.
- Duration is given three ways: 18 weeks in the abstract, 16 in the method, 22 in the participant section, and the statistical note under the interest table conflicts with the reported values.

## Citation

Liao, C. Y. (2026). [*Enhancing Elementary Students' Writing Habits with Generative AI: A Study of Handwritten Diary and AI Companions*](https://www.jowr.org/jowr/article/view/1749). *Journal of Writing Research, 17*(3), 419–451.
