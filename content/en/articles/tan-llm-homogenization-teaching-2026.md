---
title: "LLMs and the Homogenization of Teaching"
created: "2026-12-13T20:55:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
authors: ["Tan, M.", "Nam, H.", "Subramonyam, H.", "Demszky, D."]
published: "2026-11-10"
venue: "COLM 2026"
source_url: "https://arxiv.org/abs/2611.14828"
doi: "10.48550/arXiv.2611.14828"
foundations: [ai-education, teacher-role, limitations-in-aied-research]
pedagogy: [pedagogical-patterns, problem-solving]
technology: [generative-ai, llm]
assessment: [feedback, ai-feedback-quality, automated-question-generation, formative-assessment]
methods: [quantitative-research]
research_method: [secondary analysis]
discipline: [math education, writing education]
level: [k 12]
audience: [instructors, curriculum designers, educational technology developers]
page_kind: [evaluation]
sources: ['raw/papers/tan-llm-homogenization-teaching-2026.md']
confidence: high
source_depth: full text
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Tan and colleagues (2026) find that generated math problems and generated essay [[feedback|feedback]] are more alike than the human materials they imitate, and the repertoire they narrow to is the least ambitious part of each. Comparing six models with human-authored reference sets, the authors find model outputs far more similar on lexical and embedding similarity, with math problems collapsing into computation and feedback collapsing into corrections and commands. Two prompting methods built to increase diversity and supervised or preference post-training move the surface — vocabulary, numbers, phrasing — without restoring the underrepresented instructional forms, and post-training costs acceptability. The finding matters for [[teacher-role|teaching as a profession]]: if the material that fills a curriculum is generated, the routines easiest to automate become what teaching looks like.

## Key Findings

1. **Homogeneity holds across six models and both tasks.** Directly prompted outputs from frontier and small models were more similar to one another than human-authored material was, on both lexical and embedding measures.
2. **Masking superficial variation makes the gap wider, not narrower.** After masking numbers, entities and other surface tokens, the feedback gap rose, which the authors read as models deriving more of their apparent diversity from surface features than human authors do.
3. **Math generation collapses into computation.** Compute problems were about half the human-authored set but four-fifths under direct prompting, and analyze and connect each fell below 1%, with create barely registering.
4. **Feedback collapses into correction.** Comments asking students to perform mechanical fixes, direct corrections, and commands were far more common in model comments than human ones; requests to interpret, evaluate or connect ideas were rare.
5. **Diversity prompting improves scores more than instruction.** The two prompting methods cut lexical and embedding similarity, but outputs stayed more homogeneous than human text, and analyze, connect, and create stayed where they were.
6. **Post-training helps small models on the metrics and hurts acceptability.** SFT and DPO cut similarity, yet outputs remained substantially more homogeneous than human content, and a sizable share of outputs were not solvable, understandable or accurate.
7. **The intervention reproduces the routine it was trained on.** After SFT, feedback contained more questions than human training data while vocabulary shrank and stock prompts repeated.

## What the study actually tests

The design is a corpus comparison, not a classroom trial. Human references are 1,477 practice problems drawn from 20 units of Illustrative Mathematics (grades 6 through Algebra II, via the MathFish release) and 3,021 inline comments written by 61 experienced U.S. middle and high school English teachers on 448 essays for 18 assignments. Models generated matched samples under three conditions — direct prompting, verbalized sampling or negatively correlated sampling, and SFT or DPO for the two small open-weight models — and each output was scored on lexical similarity, embedding similarity, and a codebook of instructional forms.

The third measure is the one that carries the argument. [[automated-question-generation|Item generation]] and [[ai-feedback-quality|feedback generation]] are scored by what the output asks a student to do: a math task type (compute, construct, interpret, analyze, connect, evaluate, create) and, for feedback, a revision type plus a rhetorical strategy. Codes came from an LLM judge with published agreement against human annotation in a stratified sample of 100 outputs per task.

What it does not test is whether homogenized material teaches worse. No students, no achievement outcome, no comparison of learning under generated versus human-authored tasks. The claim is about the distribution of opportunities in the material, and the paper is explicit that the concern is what students are invited to do.

## Why the intervention does not fix it

The result that should shape practice is the pattern across the three interventions: every method that raised diversity did so along the axis it could see. Vocabulary grew for interpret and evaluate tasks while those types stayed under 5% of generated problems. Insertions from open-weight models under diversity prompting ran longer than human ones and rewrites twice as long — more text, not more kinds of work.

That is consistent with the authors' explanation: models learn the modal routine of a corpus, and a corpus of teacher demonstrations is mostly routine because routine is most of what teaching looks like on any given day. Post-training on human demonstrations therefore teaches the surface of expert practice rather than the judgment that decides when to depart from it. The paper's own proposal follows from that: richer instructional data, and investment in teachers' capacity to make the departures, rather than a better sampler.

## What this means for practice

- **Instructors and curriculum designers.** Read generated items and comments for the *kind* of work they request, not their polish. A generated problem set that is entirely computation has quietly deleted the interpretive and structural tasks from the unit, and a generated comment set that is all corrections has deleted everything that asks a student to think about their own argument.
- **Anyone using generation to scale feedback.** Ask for a revision type explicitly and check the output against a codebook, because the default is correction and command. The paper's own numbers give a baseline: expect roughly three-quarters of generated comments to be mechanical fixes unless something forces otherwise.
- **Educational technology developers.** Surface-diversity tricks — varied wording, varied numbers, longer outputs — do not move the instructional distribution, and a diversity score can improve while the repertoire narrows. Evaluate against the distribution of instructional forms, not a similarity metric alone.
- **Institutions and quality review.** Treat generated material as a curriculum decision with a deskilling risk: the routines that are easiest to hand over are the ones that then become the visible definition of the subject. Acceptability checks pass outputs whose instructional value is thin.
- **Teacher educators.** The competence the paper identifies as missing from models is the adaptive judgment to depart from routine. That is teachable in people and currently not transferable to a model trained on demonstrations alone.

## Limitations

- The human reference corpora are U.S. K–12 math (Illustrative Mathematics) and U.S. middle and high school ELA feedback; other subjects, grades and national curricula may have different modal routines, and the size of the diversity gap is not established outside these two tasks.
- Instructional-form labels came from an LLM judge calibrated on 100 outputs per task, so the category percentages carry the judge's error rate rather than human coding of the full corpus.
- Post-training covers only two 7–8B open-weight models and a subset of units for training, so the acceptability losses are evidence about this setup, not about fine-tuning in general.
- The study measures material, not learning: no student outcome, no classroom comparison, and no test of whether a broader repertoire of tasks would in fact produce broader thinking.
- "Diversity" is operationalized through lexical and embedding similarity plus a subject-specific codebook; a different measure of instructional breadth could rank the conditions differently.

## Citation

Tan, M., Nam, H., Subramonyam, H., & Demszky, D. (2026). [*LLMs and the Homogenization of Teaching*](https://arxiv.org/abs/2611.14828). Proceedings of the Third Conference on Language Modeling (COLM 2026).
