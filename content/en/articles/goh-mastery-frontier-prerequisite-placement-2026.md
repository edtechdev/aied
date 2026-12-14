---
title: "Finding Your Mastery Frontier: Prerequisite Graphs for Shorter Cold-Start Placement on Generated Course Ontologies"
created: "2026-12-11T09:14:00-05:00"
updated: "2026-12-11T09:14:00-05:00"
type: article
authors: ["Goh, C. A. D."]
published: "2026-12-10"
venue: "arXiv preprint arXiv:2612.15994 (cs.AI)"
source_url: "https://arxiv.org/abs/2612.15994"
technology: [adaptive-learning, recommender-systems-and-learning-paths, knowledge-graph]
pedagogy: [mastery-learning, prior-knowledge]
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
source_depth: full text
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Goh (2026) treats cold-start placement as a set-identification problem: what a new learner needs from a diagnostic is the mastery frontier, the skills whose prerequisites are already mastered and whose instruction can therefore begin. His uncertainty-minimization question selection picks each question by its expected effect on that whole set, so one answer can settle several downstream skills at once. In paired simulations on three course graphs, it cut the number of questions by roughly a third against a baseline that selected among eligible skills independently, while prerequisite-valid release precision and frontier recall barely moved. The learners were simulated, so real placement burden remains untested. The accompanying authoring pipeline turns lecture notes or textbooks into a source-linked skill graph and question bank for instructor review, and cut extraction time by about a third on one textbook.

## Key Findings

1. **Placement output is a set, not a score.** The actionable result is the frontier of skills available to study next, given which prerequisites are verified, rather than a proficiency estimate per skill.
2. **Frontier-aware selection cut question counts substantially.** Average questions fell from 37.05 to 23.98, 113.20 to 85.96, and 50.49 to 35.78 across the three courses, with 1,200 paired learners per course.
3. **Accuracy did not pay for the savings.** Prerequisite-valid release precision and frontier recall changed by less than 0.1 percentage point in the intended response regime.
4. **The simulation assumed a forgiving response model.** Simulated learners answered correctly 90% of the time when they had mastered a skill and 25% when they had not, with at most four eligible questions per skill.
5. **Document navigation shortened course generation.** Using a PDF's section outline instead of heading-bounded extraction cut measured extraction-plus-edge-model time from 619.5 to 431.4 seconds on one textbook, with zero schema failures.
6. **Instructor review is load-bearing.** Of 50 generated prerequisite edges, one author kept 23, revised 11, and rejected 16; of 40 generated questions, 35 were retained and 5 revised.
7. **The evidence is synthetic and narrow.** Learner states and responses were simulated on three courses, with one response model and one stopping policy.

## Why the frontier is the right output

A diagnostic that tests skills one at a time grows linearly with the course, and in a prerequisite-structured course most of those questions resolve uncertainty that does not change what the learner can study next. The opposite shortcut is worse: releasing skills on sparse or guessed evidence can place a learner deep in a course whose prerequisite was never verified. Framing placement as identification of the frontier set addresses both failures at once, because a question gains value from how many possible next-available skills its answer can rule in or out. That is a different objective from [[knowledge-tracing|knowledge tracing]], which estimates evolving mastery from response histories after practice begins, and from item-level [[adaptive-learning|adaptive assessment]], which selects the most informative next item for a single trait. Goh's placement loop runs once, before instruction, and hands the learner an initial position.

## What the simulation shows, and what it does not

The comparison holds the question bank, response model, and release rules fixed and varies only the selection rule, which is the right way to isolate the frontier objective. On the largest graph, average questions fell from 113.20 to 85.96, a saving that matters for a diagnostic a learner takes once. But [[simulating-students|simulated learners]] are prerequisite-consistent by construction: they never hold a downstream skill while missing its prerequisite, and their responses follow one slip-guess profile. Real learners violate prerequisite structure, guess, fatigue, and disengage, and real question banks are incomplete. The paper says so directly, and the magnitude should be read as an upper-bound estimate of the saving under favorable conditions rather than a forecast. Item calibration, item validity, and mastery inference with real learners are all outside the evaluation.

## From documents to a reviewed course package

The placement method needs a course structure that someone has checked, and the paper's second contribution is a pipeline that builds one. A bounded, POMDP-inspired navigator inspects headings, tables of contents, page offsets, and PDF bookmarks within a fixed action budget, keeping its observations and revising its structural hypotheses when evidence conflicts. Language-model stages then propose skills, prerequisite edges, and questions, preferring questions already in the source and generating only where coverage is missing. Programmatic checks reject cycles and unsupported claims before an instructor reviews meaning, direction of edges, and item quality. The audit makes the review boundary concrete: automated processing organizes candidates, and the human rejects roughly a third of the proposed edges. Skills stay local to each course, and custom authoring still requires a provider key and model costs, both named as adoption barriers. The public prototype at [quizvid.vercel.app](https://quizvid.vercel.app) demonstrates the three evaluation courses, and its source is released at [github.com/davidcagoh/adaptive-learner](https://github.com/davidcagoh/adaptive-learner).

## What this means for practice

- **Course designers and instructors.** Settle the prerequisite graph before choosing a placement test, and plan to review generated edges rather than accepting them; one author rejected 16 of 50.
- **Learning platform developers.** Score a diagnostic question by its expected effect on the set of next-available skills, not by per-skill uncertainty, and expect the largest savings where prerequisites fan out.
- **Administrators.** Budget instructor time for the review step: the pipeline produces a source-linked draft, and its value depends on a subject expert deciding what belongs.
- **Researchers.** Test frontier selection with real learners and incomplete question banks before treating the simulated savings as a deployment estimate.

## Limitations

- Learner states and responses were simulated, so the question counts do not establish real burden, fatigue, disengagement, or response dependence.
- Only three course graphs were evaluated, with 25, 72, and 34 skills, and the representation is subject-agnostic but untested beyond them.
- One response model, one stopping policy, and at most four eligible questions per skill limit how far the savings generalize.
- One author conducted the ontology review, so expert agreement, semantic correctness, and psychometric item validity remain unestablished.
- The navigation efficiency result comes from a single textbook corpus and measures processing time, not course quality.

## Citation

Goh, C. A. D. (2026). [Finding Your Mastery Frontier: Prerequisite Graphs for Shorter Cold-Start Placement on Generated Course Ontologies](https://arxiv.org/abs/2612.15994). arXiv preprint arXiv:2612.15994.
