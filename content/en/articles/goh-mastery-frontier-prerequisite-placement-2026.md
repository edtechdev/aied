---
title: "Finding Your Mastery Frontier: Prerequisite Graphs for Shorter Cold-Start Placement on Generated Course Ontologies"
created: "2026-12-11T09:14:00-05:00"
updated: "2026-12-21T01:39:46-05:00"
type: article
authors: ["Goh, C. A. D."]
published: "2026-12-10"
venue: "arXiv preprint arXiv:2612.15994 (cs.AI)"
source_url: "https://arxiv.org/abs/2612.15994"
technology: [adaptive-learning, recommender-systems-and-learning-paths, knowledge-graph]
pedagogy: [mastery-learning, prior-knowledge, prerequisite-skills]
assessment: [assessment, automated-question-generation]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructional designers, educational technology developers, instructors, researchers]
research_method: [system development]
page_kind: [design case]
sources: ['raw/papers/goh-mastery-frontier-prerequisite-placement-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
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
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
source_depth: full text
---

> **Synthesis:** Goh (2026) proposes a way to place a new [[learners|learner]] in a course without asking a question about every skill to check [[prior-knowledge|prior knowledge]]. The target is the [[mastery-learning|mastery frontier]]: the set of skills whose [[prerequisite-skills|prerequisites]] are already secure and whose instruction can begin. His selector picks each question by how much its answer would clarify that whole set, so one answer can settle several next-step skills. In paired simulations on three course graphs, this cut the number of placement questions by a quarter to a third against a baseline that chose among eligible skills one at a time, with no meaningful loss in correctly releasing eligible skills. The learners and their answers were simulated, so the savings are an upper-bound estimate rather than a measured reduction in real testing burden. The paper also describes a pipeline that turns lecture notes or a textbook into a source-linked [[knowledge-graph|skill graph]] and [[automated-question-generation|question bank]] for [[teacher-role|instructor]] review. The paper is a design study, not a field trial.

## Key Findings

1. **Placement should produce a set of ready skills, not a score per skill.** The useful output is the frontier of skills whose prerequisites are verified, not a proficiency estimate for every topic.
2. **Frontier-aware questions shortened the diagnostic.** Compared with choosing among eligible skills one at a time, picking questions for their effect on the whole frontier cut simulated question counts by a quarter to a third.
3. **The shorter diagnostic did not release students past unmet prerequisites.** Correct release of eligible skills and recall of the true frontier changed by less than a tenth of a percentage point.
4. **The simulation assumed forgiving learners.** Simulated students answered correctly most of the time when they had mastered a skill and rarely when they had not, with at most four questions per skill.
5. **Document navigation shortened course building.** Following a textbook's section outline cut processing time by about a third on one book, with no structural failures.
6. **Instructor review is part of the method.** In one audit the author kept fewer than half of the proposed prerequisite edges, revised many, and rejected the rest, while retaining most generated questions.
7. **The evidence is synthetic and narrow.** Three courses, one response model, and one reviewer: the paper supports a design idea, not a deployment estimate.

## What the method is trying to do

A diagnostic can fail in two opposite ways. Testing skills one at a time makes the test grow with the course and spends questions on distinctions that do not change what a learner can study next. Releasing skills on sparse evidence does the opposite: it can place a learner past an unmet prerequisite. Goh frames cold-start placement as identification of the frontier set rather than estimation of every skill's mastery.

That objective differs from [[knowledge-tracing|knowledge tracing]], which updates mastery from response histories once practice has begun, and from item-level [[adaptive-learning|adaptive assessment]], which picks the next item for one trait. Placement here runs once, before instruction, and hands the learner a starting position. A question gets value from how many possible next-available skills its answer can rule in or out.

## What the simulations and audit showed

Evaluation used three course graphs from two [[higher-ed|universities]], with 25, 72, and 34 skills. Each course had 1,200 paired simulated learners, and the two selectors shared the same states, answers, question bank, and release rules. The frontier-aware selector reduced average questions from 37.05 to 23.98 on the smallest graph, from 113.20 to 85.96 on the largest, and from 50.49 to 35.78 on the third. Prerequisite-valid release precision and frontier recall changed by less than 0.1 percentage point.

The authoring pipeline was evaluated separately. On one [[machine-learning|machine-learning]] textbook, using the PDF's section outline reduced extraction plus edge-model time from 619.5 to 431.4 seconds, with no schema failures. The semantic audit was more sobering for automation: of 50 proposed prerequisite edges, the author kept 23, revised 11, and rejected 16. Of 40 generated questions, 35 were kept and five revised for missing context.

## Where the approach stops

The learners are [[simulating-students|simulated]], prerequisite-consistent by construction: they never hold a downstream skill while missing its prerequisite, and their answers follow one slip-guess pattern. Real learners guess, tire, disengage, and violate the graph, and real question banks are incomplete. The paper says this directly, so the question counts are a best-case saving, not a forecast. Item calibration and item [[assessment-validity|validity]] sit outside the evaluation.

The review boundary is the other cost. Programmatic checks reject cycles and unsupported claims, but an instructor must still decide whether a skill belongs, whether an edge points the right way, and whether a question is clear. One person did that work here. The public prototype is at [quizvid.vercel.app](https://quizvid.vercel.app), and custom authoring still requires a provider key and model costs.

## What this means for practice

- **Instructional designers.** Settle the prerequisite graph before choosing a [[assessment|placement test]], and plan to review generated edges by hand rather than accepting them.
- **Instructors.** Expect a draft, not a finished course: in one audit the author rejected roughly a third of proposed prerequisite links, so budget subject-expert time for that review.
- **Learning platform developers.** Score a placement question by how much its answer changes the set of next-available skills, especially where one prerequisite feeds several topics.
- **Administrators.** Fund the review and question-bank work, not only generation; the pipeline still needs a subject expert to decide what belongs.
- **Researchers.** Test frontier selection with real learners and imperfect question banks before treating the simulated savings as a deployment forecast.

## Limitations

- Learners and responses were simulated, so the question counts say nothing about real burden, fatigue, guessing, or disengagement.
- Only three course graphs were tested, with one response model and one stopping rule; savings may differ with noisy learners or incomplete banks.
- One author conducted the ontology review, so expert agreement, semantic accuracy, and item quality remain unestablished.
- The navigation result comes from one textbook and measures processing time, not course quality.
- Skills stay local to each course; cross-course use would need a reviewed shared concept layer.

## Citation

Goh, C. A. D. (2026). [Finding Your Mastery Frontier: Prerequisite Graphs for Shorter Cold-Start Placement on Generated Course Ontologies](https://arxiv.org/abs/2612.15994). arXiv preprint arXiv:2612.15994.
