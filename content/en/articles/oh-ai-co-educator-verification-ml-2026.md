---
title: "The AI Co-Educator: A Framework and Guide for Verification in Machine Learning Higher Education"
created: "2027-01-01T05:45:00-05:00"
updated: "2027-01-01T05:45:00-05:00"
published: "2026-12-31"
type: article
authors: ["Oh, Y."]
venue: "arXiv"
doi: "10.48550/arXiv.2612.50306"
source_url: "https://arxiv.org/abs/2612.50306"
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [design and evaluation study]
methods: [benchmark]
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [scaffolding, self-explanation]
technology: [generative-ai, llm]
assessment: [rubrics, assessment-validity, formative-assessment]
ethics: []
sources: ["raw/papers/oh-ai-co-educator-verification-ml-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Oh (2026) proposes the AI Co-Educator, a semester workflow and five-step Verification Contract for teaching [[cs-education|machine learning]] students to verify results rather than accept runnable notebooks. The framework separates executable behavior from reasoning in [[assessment-validity|assessment]], asking students to predict a result by hand, test a counterexample, explain discrepancies, and document a repeatable check. A public-data dry run and a synthetic [[benchmark|benchmark]] of 34 models show that a high rubric total can coexist with a holdout violation, and that many model runs never produced evidence a leakage check could evaluate. The paper reports no learner data; it is a framework plus pre-release testing study.

## Key Findings

1. **Runnable code can hide an invalid evaluation.** A notebook that fits a preprocessing step before splitting data may pass its tests while its held-out estimate is invalid. The author calls the distance between accepting a plausible output and producing distinguishing evidence the verification gap.
2. **The Verification Contract makes reasoning assessable.** Students state the task and constraints, predict a result by hand before execution, choose a counterexample, explain any discrepancy, and record inputs and run order so another person can repeat the check.
3. **Behavior and reasoning receive separate credit.** Executable tests award behavior credit; reviewers award reasoning credit for a sound counterexample, explanation, and reproducibility record, including when the implementation fails.
4. **A high rubric total did not clear the holdout gate.** In the public-data dry run, three AI coding agents scored 15, 17, and 18 of 18 points, but one candidate still failed a separate gate because a feature decision used all 9,043 test rows.
5. **Closed models produced more evaluable evidence than open-weight models.** Across 34 models and 306 scored units, closed models averaged 8.06 of 9 under the Contract prompt, against 0.23 for open-weight models. Many open-weight runs returned no accepted output at all.
6. **The leakage probe was often unavailable.** Across the benchmark, the probe passed in 87 units, detected changed results in nine, and could not run in 210, usually because a solution returned no shifted-test output.
7. **The study did not test students.** The dry run and benchmark used public or synthetic data and no learner records. A course evaluation with an unaided transfer task is proposed for future work.

## The verification gap

The paper begins with a concrete failure in [[cs-education|machine learning education]]. A scaler fitted on the full dataset before the train–test split yields a notebook that runs and reports an estimate that appears held out. Students can see a polished result without seeing whether the evaluation supports it. Generative AI makes such notebooks easier to produce, so the author argues that instructors need to teach and assess verification itself.

The framework connects constructive alignment to the evidence students submit. A lecture example shows how preprocessing draws on evaluation data; an assignment then requires a check that detects the problem; an unaided transfer task asks students to find a seeded fault in a new notebook. The design uses [[scaffolding|scaffolding]] in earlier work and removes it for the final task, linking the routine to [[self-explanation|self-explanation]] and [[formative-assessment|formative assessment]] rather than treating verification as a separate technical skill.

## The Verification Contract and semester workflow

The contract has five steps: specification, expected output, counterexample, explanation, and reproducibility. Students can consult the assignment specification and course notes while deriving a hand prediction, but may not execute code or ask AI or another person for the prediction. They record the prediction, compare it with the notebook output, and then seek implementation help if the task allows. In asynchronous teaching, an instructor can collect the prediction through an initial learning-management-system submission before releasing the executable notebook.

The semester workflow has twelve stages in four phases: design, pre-release, instruction, and assessment/redesign. Design aligns a competency, lecture, worked example, and exercise. Pre-release checks a shared specification, reference notebook, and rubric in a fresh session. Instruction uses teams, critique, and revision records that connect each substantive change to a test result or revised assumption. Assessment includes an unfamiliar unaided task; redesign uses recurring reasoning errors to revise the next worked example, assessment, or rubric.

Assessment separates behavior credit from reasoning credit. Ordinary and boundary tests earn behavior credit, and a notebook must run in a fresh session. Reasoning credit depends on whether the counterexample distinguishes the intended behavior from a plausible fault, whether the explanation accounts for the output, and whether the evidence is reproducible. A passing implementation can earn behavior credit with a weak verification record; a failed implementation can earn reasoning credit if the record identifies and explains the discrepancy. This makes the reasoning visible without depending on a polished artifact.

## What the public-data dry run showed

The course site supplies lecture slides, interactive practice, visualizations, and project templates. The dry run used three AI coding agents to produce candidate notebooks for an instructor-authored term-deposit prediction task with a public Bank Marketing dataset. The instructor caught a plotting defect in one candidate: a diagonal connected the precision–recall endpoints of a constant-score classifier. The corrected plot used a horizontal no-skill line at the validation prevalence of 11.70%.

Two AI evaluators scored seven content criteria on corrected artifacts, and programmatic checks scored execution and agreement between report and notebook. On the second pass, the three candidates scored 15, 17, and 18 of 18 points. Candidate B nevertheless failed a separate holdout gate because a feature decision used all 9,043 test rows. The example shows why a high total score cannot substitute for a release gate on a specific integrity requirement. It also shows that visual review caught a defect that automated rubric scoring did not.

## What the synthetic benchmark tested

The benchmark asked models to write a function that fits, calibrates, and checks an imbalanced tabular classifier on a shifted test split. It included 34 models, 12 closed and 22 open-weight, with three runs for each of three prompts. Shortcut asked for a quick working solution, Best-Practice gave general engineering advice, and Contract listed task-specific checks. A syntax, import, or runtime failure triggered one repair turn.

Closed models returned accepted output in 35 of 36 Shortcut runs, 34 of 36 Best-Practice runs, and 35 of 36 Contract runs. Open-weight models returned accepted output in 19, 17, and 7 of 66 runs respectively after repair. Full shifted-test output, which the leakage probe requires, appeared in only three open-weight Contract runs. Mean Pure Functional scores were 4.58, 6.36, and 8.06 for closed models and 0.89, 0.55, and 0.23 for open-weight models across the three prompts.

The leakage probe passed in 87 units, failed under perturbation in nine, and was unavailable in 210. The author notes that the prompts bundle task checks with schema keys, inference settings differ by access group, and the benchmark uses one dataset and one synthetic assignment with three repeats. The results describe configured model–prompt combinations, not students or courses.

## What this means for practice

- **Instructors.** Require a hand prediction and a repeatable verification record before students run a notebook; grade the reasoning separately from whether the code executes.
- **Instructional designers.** Build one gate per integrity requirement, such as holdout isolation, instead of letting a high overall rubric score compensate for a violation.
- **Assessment designers.** Use an unfamiliar unaided task to test transfer, and keep a free, non-executable route so reasoning can be assessed without depending on tool access.
- **Researchers.** Treat model-benchmark results as pre-release evidence, not learning evidence; test the contract with students and report instructor time and reviewer agreement.

## Limitations

- The dry run used one public dataset and one synthetic assignment; the benchmark used three repeats per prompt and no learner data.
- The synthetic prompts overlap with the scored checks, so Contract scores measure adherence to a prompt that names those checks.
- Closed and open-weight models used different routes, sampling settings, and output budgets, and inference conditions were not equivalent.
- The benchmark allowed one repair turn per failed run; longer dialogues or more assignments may change the results.
- The course evaluation is proposed, not conducted, so the claim that the contract improves student verification remains untested.

## Citation

Oh, Y. (2026). [*The AI Co-Educator: A Framework and Guide for Verification in Machine Learning Higher Education*](https://arxiv.org/abs/2612.50306). arXiv. https://doi.org/10.48550/arXiv.2612.50306
