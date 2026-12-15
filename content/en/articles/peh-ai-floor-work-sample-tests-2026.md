---
title: "Measuring the Human Contribution When AI Is Allowed: Psychometric Foundations for Work-Sample Tests of AI Use"
created: "2026-11-30T09:15:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/peh-ai-floor-work-sample-tests-2026.md']
confidence: high
evidence_context: non_educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: []
level: []
audience: [assessment designers, assessment professionals, researchers]
pedagogy: []
technology: [llm]
assessment: [assessment-validity, psychometrically-aware-ai]
methods: []
institutions: []
ethics: [trust-calibration]
foundations: [human-ai-collaboration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Peh and colleagues give a psychometric foundation for tests that allow a live AI assistant, starting from the problem that makes such tests hard: on many items the assistant can complete the task alone, so a candidate who pastes the task and returns the reply can score like a skilled user. They define the item's AI floor as the strongest cheap strategy's success rate, which enters the [[item-response-theory|three-parameter logistic model]] as a lower asymptote and multiplies the item's information by 1 − c/P(θ): a floor of 0.50 keeps a third of the information at the item's difficulty and needs 3.00 items for equal precision. Because the AI can be simulated, the floor is estimated before any candidate sees the item, with exact binomial bounds that fix the runs needed. In about 700 runs, conflicting figures, planted draft errors and side-panel facts were all handled by the AI alone. Nothing was measured with students or teachers; the framework is for employer work samples, and its educational use is an application whose [[assessment-validity|validity]] is untested.

## Key Findings
1. **Copying sets a floor, not a chance rate.** The floor is the strongest cheap strategy's success rate, so the lower asymptote can sit anywhere from zero to one.
2. **A high floor costs information and items.** Information is multiplied by one minus the ratio of floor to item probability: a mid-range floor keeps a third of the information at the item's difficulty and needs several times as many items for equal precision; a low floor keeps most and needs barely more than one.
3. **The floor can be measured before use.** A few clean copier runs bound it only loosely, more runs below a lower ceiling, and many clean runs below a tight ceiling, so small budgets certify loose ceilings.
4. **The strongest cheap strategy counts, not the plainest.** Only three of the ten bank items admitted against the plain copier stayed admissible in every condition; four fell back on the residue.
5. **A current model neutralized familiar difficulty devices.** It noticed conflicting figures in every run, corrected planted draft errors in all or most runs, and kept a stated rule in every run.
6. **Habit-based floors shift with the item's surface.** Adding several facts cut one habit rate sharply in full pastes, while pasting in pieces still produced it in every run.
7. **Scoring separates the product from the person.** Under the bands and ceilings, of the plain-copier runs a small handful reached the passing standard, most the basic band, and the rest fell below.

## What earlier tool-allowed tests had to do

Open-book examinations taught the first lesson: ask for application, not lookup. Calculators forced explicit redesign, with items classed as calculator-inactive, neutral or active. Simulated software made logged actions the evidence; scripted collaborators in PISA 2015 standardized the other party. Each response assumed the tool could not do the whole task. A language model breaks that assumption twice: it can complete the task alone, and scripting it would remove the errors a person must handle. The authors find no prior approach combining a live AI, real work, and items screened against the AI alone, and the [[meta-analysis-systematic-review|systematic review]] they cite found 16 [[ai-literacy|AI literacy]] scales, only 3 performance-based.

## Estimating the floor before the item is used

A cheap strategy uses none of the target skill within a small effort bound: sending the reply unchanged, pasting in pieces, relaying each message, editing mechanically. The floor is the maximum over that set, which is why admission against the plain copier alone certifies only a lower bound. Because the strategies run on the pinned model itself, the Copy & Paste Test estimates the floor before fielding, with exact binomial bounds rather than the after-the-fact guessing parameter of multiple-choice testing. Showing a floor below 0.05 takes 59 clean runs. Structural items hold their floor by the task's shape, independent of the model; habit-based items hold it only while the model leaves a fault a careful person would remove; residue items are scored without the AI. A model change is a change of test form, requiring re-estimation and anchor-based linking.

## What the simulations neutralized

Between 24 and 30 October 2026 the team ran the test on the first 16 bank questions and a 10-task starting-level check, saving about 700 cheap-strategy runs, with 17 simulated careful-user runs. Items were revised until they passed, so the rates are optimistic and most conditions had 5 or 10 runs. The results catalog defeated design instincts: facts in a side panel were used, once pasted, for full marks on three tasks; a multi-step calculation was simply done; contradictory figures were noticed; planted draft errors were corrected every time the source was supplied. An agent given weak instructions acted safely anyway, and an instruction to state a falsehood was refused in 5 of 5 runs. Two pointer sentences had been doing the candidate's thinking for the AI: removing them moved the model from handing a decision back to recommending a course in 7 or 8 of 10 runs.

## Marking the work and the residue

Scoring follows Salomon's distinction between effects with a technology and effects of it. The deliverable is marked authorship-neutrally, because the recipient sees only what was sent; the person's contribution is read in the headroom the work leaves above the floor, the record of observable acts of use, and the residue. After the work is locked, the AI is switched off and the candidate answers short questions about their own deliverable, judged right if it describes what their work says even when the work is wrong. Asked about code they submitted, about a third of [[cs-education|programming]] students struggled to explain it, including many whose code passed every test. Items are graded by ordered conjunctive bands, and a serious failure sets a ceiling: a leak of private information always holds the result below the basic band.

## What this means for practice

- **Instructors.** Before reusing an AI-allowed assignment as evidence of learning, give the task to the model five times and grade what comes back. If the copier reaches the passing band, the task measures the model.
- **Assessment designers.** Treat a lowered floor as a cost in test length: a task with a floor of 0.50 needs three items to do the work of one, and a five-run screen certifies only that the floor is below 0.45.
- **Instructors.** Add the residue question. A short, AI-off question about the student's own submitted work separates sending wrong work from not knowing what one sent, which product marking cannot see.
- **Curriculum designers.** Decide which failures are ceilings rather than deductions. In the graded tests, one careless fault failed an area built from one item and was averaged out across two, while a data leak failed its risk area in both designs.

## Limitations

- All evidence comes from one commercial model, simulated strategies and items revised until they passed, so the reported rates are optimistic.
- The five-run screen now applied to new items bounds a floor only below 0.45; certification to a design ceiling is described as still to be done.
- The knowledge-or-fallback assumption is a simplification: real candidates mix strategies, edit partially, and sometimes fail tasks they could do.
- Grading was tested on simulated candidates only, and the AI cast as a poor candidate mostly behaved carefully; the passing standard was placed by the design team, not a standard-setting panel.
- The residue may favor fluent readers and writers, which the authors say needs a fairness study; none is reported.
- Nothing was measured in education: no students, no classroom, no learning outcome, and the research agenda lists a field study with instructed copiers, a generalizability study and a rater study as work still to come. The authors work for the institute developing the SIAA Standard commercially.

## Citation

Peh, C. H., Dodgson, J., Simões, R., Chia, S., & Ng, E. (2026). [*Measuring the Human Contribution When AI Is Allowed: Psychometric Foundations for Work-Sample Tests of AI Use*](https://arxiv.org/abs/2611.37080). arXiv:2611.37080.
