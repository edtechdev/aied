---
title: "Crediting assisted work inflates mastery: a preregistered comparison of evidence rules in intelligent tutoring logs"
created: "2026-09-23T09:16:41-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026-09-18"
sources: ['raw/papers/crediting-assisted-work-inflates-mastery-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [secondary analysis]
discipline: [math education]
level: [k 12]
audience: [instructors, researchers, educational technology developers]
pedagogy: [mastery-learning, help-seeking, prior-knowledge]
technology: [knowledge-tracing, student-modeling, intelligent-tutoring, learning-analytics]
assessment: [assessment-validity, educational-measurement, learning-gains]
methods: [quantitative-research, benchmark, research-methods-aied]
ethics: [ai-use-disclosure]
foundations: [limitations-in-aied-research, interpreting-and-applying-aied-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Srivastava (2026) reports that four [[knowledge-tracing|knowledge tracing]] update rules ran over identical event sequences in the public ASSISTments mathematics logs from an [[intelligent-tutoring|intelligent tutoring]] platform, differing only in how they score assisted rows. Crediting any completion as a success predicted later unaided performance worst, barely above a constant that knows only skill difficulty, and declared almost every student–skill pair mastered against under three-quarters under a rule that reads assisted rows as failed first attempts. Across a large multistudent corpus, all four preregistered predictions held, and pairs the lenient rule declared early went on to lower unaided accuracy than pairs where the rules agreed. Which rule produced a [[mastery-learning|mastery]] claim decides what it means.

## Key Findings
1. **The rule that reads only first attempts predicted unaided work best.** Strict reached the highest pooled AUC on the confirmatory half, ahead of crediting any completion and the skill-difficulty constant.
2. **Crediting completions declared almost every pair mastered.** Face_value first declared over nine in ten student–skill pairs mastered, against under three-quarters under strict.
3. **Pairs the lenient rule declared early performed below average.** Among lenient declarations with a later scored event, only a majority had also reached mastery under strict; the groups went on to differ substantially in accuracy, below the base rate.
4. **Discarding assisted rows was worse than reading them as failures.** unaided_only scored below strict, because most failed first attempts sit inside assisted rows.
5. **Reaching criterion with a hint predicted weaker later work.** Hinted pairs went on to lower unaided accuracy, and holding path length fixed halved the gap.
6. **The ordering survived parameter sensitivity.** Fixed priors lowered every rule without changing the order, and conventional slip and guess took the completion-based rules below the constant.
7. **All four preregistered predictions held.** Every interval was clear of zero, and each confirmatory value sat very close to its exploratory counterpart.

## Four rules over one set of rows
Each model steps through the same student–skill event sequence, ordered by timestamp, and updates a mastery posterior in a Bayesian [[knowledge-tracing|knowledge tracing]] step with one parameter set per skill. Only the treatment of assistance varies. Strict reads a hinted or retried row as a failed first attempt, face_value credits any completion, tempered down-weights assisted completions by level, unaided_only drops them, and base_rate updates nothing. The setup is a [[quantitative-research|quantitative]] log analysis behind a fence: the rules were developed on one hash-split half of the students, and the runner refused the confirmatory half unless a file holding the registration's public URL existed, denying five earlier attempts to read it. The fence checked for the registration file, not a clean working tree, so the tagged run used four files later corrected.

## What each rule predicts
Prediction was scored on the confirmatory half with pooled AUC as the primary statistic. Strict led, ahead of unaided_only, tempered, face_value, and the skill-difficulty constant; within skills the gaps roughly doubled, and every registered contrast excluded zero. The middle of the ranking matters: reading an assisted row as a failure beat dropping it, because most failed first attempts sit inside assisted rows. Only a tiny fraction of assisted rows were correct on a first attempt, while unaided rows made up most scored events and were overwhelmingly correct: discarding assistance loses a substantial share of the failure evidence. Sensitivity checks kept the order: fixed priors lowered every rule slightly, and conventional slip and guess took the three completion-based rules below the constant.

## Who gets declared mastered, and what follows
[[mastery-learning|Mastery]] was defined as the posterior first reaching the mastery threshold. Under face_value most pairs got there — over nine in ten — against under three-quarters under strict, a large gap in share; tempered and unaided_only fell between. The correlation between hint intensity and the final posterior flips sign across rules: positive under face_value, negative under strict. Among lenient declarations followed by a scored event, the strict posterior had also reached mastery in a majority of cases, and those groups went on to lower accuracy — below the population base rate. A progression gate built on the lenient rule certifies learners whose later unaided work sits below average — an [[assessment-validity|assessment validity]] question, not a data limit.

## What this means for practice
- **Instructors.** Read a mastery badge as a claim about unaided work: when progress rests on hinted completions, check the learner can do the skill cold before treating the unit as finished.
- **Program designers.** Record the assistance level on every performance and say whether a mastery claim rests on unaided evidence — a schema change, not a new model, and the kind of change [[educational-technology-developers|educational technology developers]] deliver.
- **Administrators.** Audit any progression gate for the rule behind its mastery estimate: the lenient rule certified over nine in ten pairs here and its early declarations performed below average.
- **Researchers.** Test the criterion result where hints teach a skill rather than reveal the answer, and repeat the comparison under individualized, dynamic Bayesian and deep tracing models.

## Limitations
- Hint use is chosen by learners, so the design is observational; the strata control path length and not [[prior-knowledge|prior knowledge]] or motivation, and nothing here shows hints cause weaker performance.
- The outcome is proximal — later unaided items in the same skill, not a transfer or delayed test — and the first-attempt flag is both the outcome and the variable strict updates on.
- The data come from one platform and one school year, all of it mathematics, with a hint design that reveals the answer in steps; one model family was used.
- The author is CEO of the company whose production weights the tempered rule uses, and the paper states that the result is unfavorable to it.

## Citation
Srivastava, K. (2026). [Crediting assisted work inflates mastery: a preregistered comparison of evidence rules in intelligent tutoring logs](https://osf.io/wzbqa). EdArXiv preprint.