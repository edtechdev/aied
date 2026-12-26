---
title: "CodeSensei: Turning Passive Behavioral Sensing into Adaptive Programming Education with Agentic AI"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/luo-codesensei-agentic-programming-2026.md"]
authors: ["Zeyu Luo", "Yuchao Wang", "Qijia Shao"]
venue: "Companion of the 2026 ACM International Joint Conference on Pervasive and Ubiquitous Computing (UbiComp Companion '26)"
doi: "10.1145/3798063.3839170"
source_url: "https://doi.org/10.1145/3798063.3839170"
evidence_context: educational
page_kind: [evaluation]
research_method: [user study]
methods: [mixed-methods-research, usability-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, researchers, educational technology developers]
foundations: [agentic-ai]
pedagogy: [cognitive-load-theory]
technology: [adaptive-learning, sensor-and-gaze-analytics, llm, rag, student-modeling]
assessment: [process-oriented-assessment, learning-gains]
ethics: [privacy]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Luo et al. (2026) introduce CodeSensei, an IDE-integrated [[agentic-ai|agentic AI]] system that converts passive keyboard and mouse traces into [[adaptive-learning|adaptive]] programming practice. One agent infers minute-level [[cognitive-load-theory|cognitive load]] and anchors effort to programming knowledge components; a second updates a load-aware profile and writes validated exercises through [[rag|retrieval-augmented]] [[llm|LLM]] generation. In a field deployment with 11 learners the classifier reached 88.15% F1, and a controlled comparison of two topics showed exploratory [[learning-gains|learning gains]] for adaptive over fixed sequencing.

## Key Findings
1. **Effort can be inferred from ordinary typing.** A self-supervised encoder and small classifier head reached 88.15% F1 for high versus low load from keyboard and mouse windows.
2. **Correctness alone is weak evidence of effort.** A pass-rate-only model classified load at 56.52% accuracy, against 86.07% for the trace-based model.
3. **Effort was tied to coding concepts.** Edits mapped to 141 knowledge components agreed with expert annotations above 0.95 in most of 51 sessions.
4. **High effort earned less mastery credit.** Down-weighting success under high load kept effortful components in the high-priority band longer.
5. **Generated exercises were machine-checked first.** Candidates had to run, pass their own tests, match the format, and be novel before entering the queue.
6. **Learners found it usable and adaptive.** The average System Usability Scale score was 77.0, above the 68 benchmark, with praise for targeted practice.
7. **Adaptive sequencing raised learning gains.** Expert-graded gains favored the adaptive condition on both topics, though one pairing was not significant.

## Sensing effort from ordinary coding
CodeSensei runs as a PyCharm plugin that captures passive [[sensor-and-gaze-analytics|behavioral sensing]] data (timestamped keyboard and mouse events, cursor positions, typed content, code snapshots) during ordinary practice. Nine derived features become 5-second vectors in a 60-second sliding window, and a self-supervised TS2Vec encoder maps each window to a 128-dimensional state that a small classifier head labels low or high load. Training labels came from a minute-level slider split at its midpoint; deployment needs no reports. On 1,005 knowledge-component samples from 11 learners over 7 to 14 days, the pipeline reached 86.07% accuracy and 88.15% F1 at 1.50 MB, where a pass-rate-only baseline scored 56.52%. Pauses were kept as signal and accuracy rose in higher-pause groups, though a pause may mean thinking or absence.

## From traces to concepts
Behavioral states show when effort occurred; adaptation needs to know what it was about, so the system turns traces into [[process-oriented-assessment|process-level evidence]] about coding concepts. After each session it diffs timestamped snapshots and keeps meaningful edits whose Levenshtein distance exceeds 5. An LLM assigns knowledge components from a fixed inventory of 141 (92 fundamental concepts, 49 data structure operations) drawn from introductory Python materials. For each component it aggregates active edit intervals and takes the peak self-reported load over them. Across 51 sessions the mapping was stable and agreed with expert annotations above 0.95 in most sessions, with a minimum of 0.85. The authors call this a bounded agentic workflow rather than open autonomy: bounded steps keep decisions traceable and put deterministic checks beside generation.

## Closing the loop with generated practice
The Adaptive Practice Agent keeps a scalar mastery score per knowledge component in a [[student-modeling|learner profile]] and updates it after each assessed exercise. Gains scale with pass rate, multiplied by 1.0 after a low-load exercise and 0.3 after a high-load one. Components below 60 stay high priority, 60 to 80 medium, 80 and above low, keeping effortful concepts in remediation longer. When no suitable exercise exists, retrieval supplies validated exemplars from other topics plus the learner's own earlier exercises as negatives. The LLM writes a candidate with a task description, editable region, and test harness; each must run, pass its tests, match the format, and be novel, and failures return as repair prompts. Gemini 3 Flash was chosen from eight candidates, at 11.67 seconds per candidate and 25.27 seconds per validated exercise.

## What the two studies showed
The two studies form a [[mixed-methods-research|mixed-methods]] evaluation. The field deployment ran for 7 to 14 days with 11 volunteers who practiced at least 30 minutes daily, producing 423 exercises; the average [[usability-research|System Usability Scale]] score was 77.0, above the 68 benchmark, and satisfaction was the top-rated Likert item at 8.64. Comments praised targeting, coverage, and pacing, but noted repetition and abrupt difficulty shifts. In the controlled comparison, 24 valid participants practiced one topic under adaptive sequencing and the other under a fixed sequence, counterbalanced and blinded. Components flagged high load showed higher pupil dilation, 0.134 against 0.058, and expert-graded gains were higher under adaptive practice for both linked lists and queues. Pairing mattered: gains were significant when queues were adaptive and linked lists fixed, not the reverse, which the authors read as incomplete calibration.

## What this means for practice
- **Instructors.** Read process effort alongside scores: passing tests can hide high load, so ask for an explanation when traces show sustained struggle.
- **Instructional designers.** Sequence on mastery bands that discount effortful success, and add a calibration phase, since learners reported abrupt difficulty shifts.
- **Researchers.** Treat the gains as exploratory and test the discount rule against retention, not only a post-test right after 40 minutes of practice.
- **Educational technology developers.** Plan for repair latency: 11.67 seconds per candidate and 25.27 seconds per validated exercise, generated asynchronously.

## Limitations
- Small samples: 11 learners in the field and 24 valid participants in the controlled study, so gains are exploratory.
- Load labels are minute-level self-reports split at the slider midpoint, with no physiological benchmark.
- Pauses cannot be separated from absence, and the protocol required participants to stay at the workstation.
- One IDE, one language, and a fixed taxonomy built from introductory Python materials; transfer is untested.
- No delayed retention or transfer measure, and the pairing asymmetry suggests calibration stayed incomplete.
- Traces include typed code and cursor positions; the protocol was IRB-approved and anonymized, but [[privacy|privacy]] safeguards for always-on logging were not evaluated.

## Citation

Luo, Z., Wang, Y., & Shao, Q. (2026). [*CodeSensei: Turning Passive Behavioral Sensing into Adaptive Programming Education with Agentic AI*](https://doi.org/10.1145/3798063.3839170). *Companion of the 2026 ACM International Joint Conference on Pervasive and Ubiquitous Computing (UbiComp Companion '26)*.
