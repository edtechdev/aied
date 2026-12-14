---
title: "Discriminating original from outsourced writing using automated quizzing software under controlled laboratory conditions"
created: "2026-12-14T04:58:00-05:00"
updated: "2026-12-14T05:01:00-05:00"
type: article
authors: ["Budhiraja, A.", "Wong, K.", "Quesnel, M.", "Stoesz, B."]
published: "2026"
venue: "International Journal for Educational Integrity"
source_url: "https://doi.org/10.1007/s40979-026-00245-7"
doi: "10.1007/s40979-026-00245-7"
assessment: [assessment, ai-detection, academic-integrity]
foundations: [reducing-ai-misuse]
sources: ['raw/papers/budhiraja-automated-quizzing-outsourced-writing-2026.md']
confidence: medium
source_depth: full text
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-14"
    agent: hermes-agent
page_kind: [evaluation]
research_method: [experiment]
discipline: []
level: [higher ed]
audience: [instructors, assessment designers, researchers]
methods: [quantitative-research]
---

> **Synthesis:** Budhiraja and colleagues tested Auth+, a commercial tool that generates six quiz questions about a submitted text and scores the submitter's familiarity with it, in two laboratory experiments with 36 undergraduate participants each. Participants wrote short responses themselves, or submitted another participant's writing (Experiment 1) or ChatGPT 3.5 output (Experiment 2), then took the quiz with or without five minutes of study first. Mean scores separated own writing from outsourced text, but individual scores were misclassified in every condition: sensitivity was 0.71 and specificity 0.79 in Experiment 1, and 0.81 and 0.73 in Experiment 2. The authors conclude that automated quizzing can screen for outsourcing but cannot establish authorship, and that a failed quiz is not evidence of misconduct on its own.

## Key Findings
1. **Quiz scores separated own writing from outsourced text on average.** Scores were higher for participants' own text in both experiments, and the gap was widest without study: in Experiment 1 the unstudied outsourced condition averaged below the pass mark, the studied one above it.
2. **Five minutes of study erased much of the signal.** In Experiment 1, 20 of 36 participants (55.6%) who studied another participant's writing passed, and that condition's mean score sat above the cut score of 5.
3. **Own writing failed the quiz too.** In Experiment 1, 8 of 36 studied-original submissions (22.2%) and 7 of 36 unstudied-original submissions (19.4%) failed; in Experiment 2, 14 of 35 unstudied-original submissions (40.0%) failed.
4. **Generated text was caught less reliably once studied.** In Experiment 2, 12 of 35 GenAI submissions (34.3%) passed after study and 23 (65.7%) failed, against 1 of 35 (2.9%) passing when the text was unstudied.
5. **Screening accuracy was moderate, not diagnostic.** Experiment 1 reported sensitivity 0.71, specificity 0.79, positive predictive value 0.77 and negative predictive value 0.73, from 51 hits, 21 misses, 15 false alarms and 57 correct rejections; Experiment 2 reported sensitivity 0.81, specificity 0.73, positive predictive value 0.75 and negative predictive value 0.80.
6. **The pass mark has no published validation.** Auth+ labels scores of 5 or higher as passed and 4 or lower as failed, and the developers have published nothing on that threshold's validity; the authors used it because instructors would.
7. **At a realistic prevalence, the wrongly accused outnumber the missed.** In the paper's illustration, a class of 50 with 15% contract cheating holds 8 outsourced submissions, 3 of them missed, and 9 of the 42 students who wrote their own work would be falsely accused on quiz failures alone.

## What the quiz asks that writing cannot show

Auth+ builds six questions in three categories, style, content and memory, from the submitted text and a stored corpus, allows 30 to 60 seconds per question, and reports the number answered correctly as a Familiarity score. The construct is recall and recognition of a specific text, not comprehension of the ideas in it, which is one reason working memory capacity correlates with quiz scores. The consequence is visible in the data: five minutes of reading lifted another person's writing above the pass mark, because familiarity can be acquired in one session.

The instrument therefore cannot separate the two histories it is meant to distinguish. A student who wrote a paper and a student who read the same paper closely last week present the same score, and the second is precisely the one the tool should catch. The authors place quizzing in the same family as [[oral-assessment|oral assessment]], which asks a student to defend a submission in conversation, and present automation as the cheap, scalable version of that idea. A viva can probe reasoning a six-item recall quiz cannot reach, and its weakness is examiner time rather than construct coverage.

## Why a laboratory condition overstates classroom performance

Every condition stacked the odds in the tool's favor. Participants wrote one to two paragraphs to a generic prompt, were quizzed on about 500 words within minutes of finishing, got 5 minutes with the text in the studied conditions, never saw their results, and failed with no consequence. The outsourced text arrived written to the same prompt in the same session, by a peer of similar background or by a model told to sound like one. The tool was asked to notice a swap between two texts still fresh in memory.

Real coursework does not work that way. Assignments run to thousands of words, are written across weeks, and are quizzed long after the ideas were fresh; the authors cite a classroom study in which students complained that details of their own writing were no longer memorable when they were quizzed. Delay cuts both ways: genuine authors forget what they wrote, raising the risk of false accusations, while students who outsourced may remember the text they rehearsed. No condition separated writing from quizzing by more than a session, so the design cannot say how those effects net out.

The outsourced material is the other gap. Experiment 1 used a peer's writing; Experiment 2 used unedited output from the free version of ChatGPT 3.5, prompted for format, length and persona. The origin effect was larger in Experiment 2 (partial eta squared of 0.91 against 0.69), which says as much about how uniform that generated prose was as about the tool. A student who reworks a generated draft produces something no condition tested, and that is the case most [[assessment|assessment]] now has to adjudicate.

## What a detection rate implies for false accusation

Both experiments estimated accuracy where half the observations were outsourced by construction, so predictive values were calculated at a prevalence no classroom approaches. The paper cites contract cheating estimates from 3.5% to 15.7%, and predictive values fall as prevalence falls: with few real cases among many honest submissions, most flags come from the large honest group. In the paper's illustration, a class of 50 at 15% prevalence yields 9 of the 42 original writers wrongly flagged against 3 of the 8 who cheated missed. The wrongly accused outnumber the missed.

That asymmetry is why the authors separate screening from diagnosis, and why they cite 0.90 to 1.00 as the band a conclusive test would need, a question of [[assessment-validity|assessment validity]] rather than tool design. A screening instrument may err in both directions because a human follows up; a diagnostic one may not, because the follow-up is a misconduct allegation. The paper also notes what a false flag lands on: [[ai-detection|machine-aided detectors]] disproportionately target students whose first language is not English, who are neurodivergent, or who are otherwise marked as different. Auth+ quizzes the student rather than the text, but a single score treated as proof inherits the same asymmetry.

## What this means for practice

- **Instructors.** Treat a Familiarity score as a reason to look further, not a finding: sensitivity was 0.71 in Experiment 1, so passing does not clear a submission and failing does not convict one.
- **Instructors.** Use it close to the writing and on the student's own draft, since the laboratory advantage came from a gap of minutes and a text of about 500 words; a term paper quizzed weeks later is a different instrument.
- **Assessment designers.** Ask the vendor for sensitivity, specificity, the prevalence at which they were estimated, and validation of the pass mark, because Auth+'s cut score of 5 has no published evidence behind it.
- **Administrators.** Build a second and third evidence source into the procedure before deployment, and record who reviews a flag and on what basis; the authors' recommendation is triangulation within an [[academic-integrity]] framework, not automated adjudication.
- **Researchers.** Test longer texts, realistic delays, and AI-assisted rather than wholly outsourced writing, since the laboratory compared replacing the whole text with the editing help most students actually use.

## Limitations

- The setting is a laboratory: responses of about 500 words, a quiz within minutes of writing, five minutes of study, no stakes, no feedback. The authors state that generalization to natural teaching and learning is limited.
- Outsourced writing is not AI-assisted writing: a peer's text in Experiment 1, unedited free ChatGPT 3.5 output in Experiment 2, and later models untested. Neither resembles a student revising a generated draft.
- Two samples of 36 undergraduates each from one Canadian university's introductory psychology pool, restricted to students with normal or corrected-to-normal vision and hearing, with neurodivergence unmeasured.
- The samples were largely English-dominant (34 of 36 and 30 of 36 completed high school in English), so the study cannot test the equity concern it raises: detection tools fall hardest on multilingual writers.
- The accuracy figures are point estimates from one laboratory sample, printed without confidence intervals, and the predictive values were estimated where half of all observations were outsourced rather than at classroom prevalence.
- The pass threshold comes from the vendor with no published validity documentation, so sensitivity and specificity inherit a cut score a different threshold would change.

## Citation

Budhiraja, A., Wong, K., Quesnel, M., & Stoesz, B. (2026). [*Discriminating original from outsourced writing using automated quizzing software under controlled laboratory conditions*](https://doi.org/10.1007/s40979-026-00245-7). *International Journal for Educational Integrity*, *22*(32).
