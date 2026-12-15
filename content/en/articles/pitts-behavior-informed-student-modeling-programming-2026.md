---
title: "Behavior-Informed Student Modeling in Programming Practice"
created: "2026-12-09T09:06:54-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
authors: ["Pitts, G.", "Mamidala, A.", "Pandya, A.", "Akram, B."]
published: "2027"
venue: "SIGCSE TS 2027 (ACM Technical Symposium on Computer Science Education)"
source_url: "https://arxiv.org/abs/2612.12297"
doi: "10.1145/3857223.3863170"
technology: [knowledge-tracing, student-modeling, learning-analytics]
discipline: [cs education]
level: [higher ed]
audience: [researchers, instructors]
research_method: [secondary analysis]
page_kind: [evaluation]
sources: ['raw/papers/pitts-behavior-informed-student-modeling-programming-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Pitts, Mamidala, Pandya, and Akram (2027) ask whether the behavioral traces a [[cs-education|programming]] environment already records, such as compile errors, time between submissions, and code edits, improve a [[knowledge-tracing|deep knowledge tracing]] model beyond the usual sequence of problems and right-or-wrong outcomes. Using a public dataset of 912 CS1 students learning Java across two semesters, they compare two encodings of behavior: attempt-level signals that summarize the student's current state, and sequential behavior patterns mined from recurring submission sequences. Attempt-level signals gave the largest gain and held up across semesters, while sequential patterns helped most when predicting a student's first compilable submission. Because these [[student-modeling|student models]] feed problem selection and targeted help, the result matters less for accuracy than for timing: the same behavioral evidence is informative at one point in a problem and noisy at another.

## Key Findings

1. **Attempt-level behavior improved prediction more than sequential patterns.** Adding attempt-level signals raised AUC from 82.14 to 83.51 across semesters, the largest gain of any condition, and it transferred in both directions between the Spring and Fall semesters.
2. **Sequential patterns added a small but real gain on their own.** Mined patterns lifted AUC to 82.29, a modest improvement over the 82.14 baseline that reached significance but did not approach the attempt-level result.
3. **Combining both representations was worse than the best one alone.** The combined model reached 83.23, which is 0.28 AUC points below attempt-level signals alone, a difference the authors say reflects redundant or noisy information.
4. **The two representations help at different moments in a problem.** On first compilable submissions, sequential patterns beat attempt-level signals by 0.27 AUC points and adding them to attempt-level signals gained 0.40; on later submissions attempt-level signals beat patterns by 2.70 points.
5. **Evidence about progress is what makes a first submission hard to predict.** Before a student produces anything that compiles, the model has little information about the current problem, so recurring behavioral history carries more of the signal.
6. **Prediction gains were small in absolute terms and came from an existing [[edtech-platform|course platform]].** The full improvement over baseline was on the order of one AUC point, measured on auto-graded Java exercises from CodeWorkout, not in a live intervention.

## What the behavioral signals contain, and what they added

The attempt-level representation concatenates seven features onto the standard [[knowledge-tracing]] input: time since the previous submission, recent and total compile errors, the fraction of unit tests passed, attempts on the current problem, code line edits, and compile errors carried over from the previous problem. Every feature uses only information available at the moment of prediction, which is why it can be deployed inside a live tutor rather than computed after the fact. The sequential representation is mined with SPAM over spans of up to four attempts at five percent support, so a pattern such as a compile error followed by a resubmission within thirty seconds becomes a binary indicator on the current problem. Models were trained with student-disjoint five-fold cross-validation, repeated under two seeds, and evaluated with paired student-level bootstrap tests, and the cross-semester transfer setting excluded the test semester from training, early stopping, and pattern mining.

## Why the same evidence helps and hurts at different points

The second research question holds the more useful finding for [[learning-analytics]] design. First and later submissions are different prediction problems: first-submission targets numbered 39,129 and later ones 76,901. On first submissions the mined patterns outperformed the summary features, and the combination improved on either. On later submissions attempt-level signals dominated by a wide margin, and adding patterns actively reduced accuracy by 0.76 points. The authors read this as evidence that behavioral information has to be incorporated selectively, because a student revising a solution is already emitting the code changes and errors that describe their state, whereas a student who has not yet compiled anything is described better by what they habitually do.

## What this implies for adaptive programming support

For anyone building [[student-modeling]] into a programming course, the practical claim is narrow and defensible. The traces most courses already log carry usable signal about the next attempt, and the cheap summary features are the ones worth adding first; the expensive pattern mining earns its place only in the first-submission setting, and it should not be stacked on top of the summary features without testing. The authors argue this opens a further question they did not test: whether behavioral evidence from interactions with [[generative-ai]] tools or peers, such as [[help-seeking]] and dialogue, adds information that submission logs alone cannot. Prediction quality was also not connected to any learning outcome in this study, so a better next-attempt estimate is a modeling result, not yet evidence that students learn more.

## What this means for practice

- **Instructors.** Treat submission logs as evidence about process, not only about correctness: a run of compile errors and fast resubmissions says something a grade cannot.
- **Learning analytics designers.** Start with attempt-level features, which are cheap and transfer across semesters, and test sequential patterns only for first-submission prediction rather than adding both by default.
- **Researchers.** Report where in a submission sequence a model is used; an AUC quoted for next-attempt prediction conflates first attempts, where patterns help, with revisions, where they do not.
- **Educational technology developers.** Keep behavioral features computable at prediction time from data the platform already records, since offline-mined features cannot be served inside a live tutor.

## Limitations

- The paper is a two-page extended abstract, so the method and result reporting is compressed and several design choices are described only in passing.
- The data are auto-graded Java exercises from one platform in 2019, before students commonly worked with generative AI assistants, so the behavioral traces describe solo programming.
- The analytic sample kept 912 of 919 students and restricted prediction targets to compilable submissions, leaving compile-error trajectories themselves unmodelled as outcomes.
- Gains are reported as AUC differences between model variants, with no test of whether the improved predictions change problem selection, help delivery, or learning.
- The paper models an existing dataset rather than deploying the model, so nothing here shows the features behave the same way in a live course with the model driving decisions.

## Citation

Pitts, G., Mamidala, A., Pandya, A., & Akram, B. (2027). [Behavior-Informed Student Modeling in Programming Practice](https://arxiv.org/abs/2612.12297). In Proceedings of the 58th ACM Technical Symposium on Computer Science Education V.2 (SIGCSE TS 2027). https://doi.org/10.1145/3857223.3863170
