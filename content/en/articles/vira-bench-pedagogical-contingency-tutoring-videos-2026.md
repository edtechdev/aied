---
title: "VIRA-Bench: Diagnosing Pedagogical Contingency Understanding in Online Tutoring Videos"
created: "2026-10-22T09:23:20-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [teacher-role, interpreting-and-applying-aied-research]
pedagogy: [pedagogical-patterns, video-education]
technology: [multimodal, educational-nlp]
methods: [benchmark, ai-ed-evaluation]
research_method: [design and evaluation study]
audience: [researchers, educational technology developers]
page_kind: [evaluation]
sources: ['raw/papers/vira-bench-pedagogical-contingency-tutoring-videos-2026.md']
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-10-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Wang, Gu, Liu, Zhang, Gu, and Lu (2026) built a diagnostic [[benchmark|benchmark]] for a narrow capability they call visually grounded [[pedagogy|pedagogical]] contingency: reading a short tutoring exchange, not just naming its events. From a corpus of more than a thousand recorded one-to-one online English tutoring sessions they assembled over a thousand short clips and 1,322 four-option questions across Observable Evidence Grounding, Interaction Contingency Reasoning, and Support-Response Modeling, anchored in the Initiation–Response–Follow-up structure of classroom [[pedagogical-patterns|discourse]]. Across 11 [[multimodal|multimodal]] models the best, Gemini 3 Pro, reaches just over 60% overall against a human reference of about 91% on a stratified subset, a gap of roughly 30 points. The released clips span learners and teachers, with every face blurred before distribution. Removing video lowers grounding most and disrupting event order lowers contingency reasoning most, which the authors present as distinct behavioral dependencies rather than one aggregate video-QA score.

## Key Findings
1. **A gap of roughly 30 points separates the best model from the human reference.** Gemini 3 Pro reaches 61.3% overall against 91.0% for experts majority-voting on a stratified subset of the questions.
2. **The leading models cluster rather than rank cleanly.** The top group falls between 55.9% and 61.3% with overlapping confidence intervals, while the rest range from 20.3% to 43.0%, so the authors report layer profiles rather than ranks.
3. **Contingency reasoning is the weakest layer.** Every top-tier model orders the layers SRM > OEG > ICR, and the human reference follows the same order at uniformly high accuracy.
4. **Video removal hits grounding hardest.** Dropping the video but keeping the transcript lowers OEG by 12.7–22.0 points across the representative models, and ASR-only overall accuracy sits in the mid thirties to high forties.
5. **Order disruption hits contingency reasoning hardest.** Permuting visual segments with ASR held fixed lowers ICR by 11.9–19.1 points, all surviving Holm correction.
6. **Answer format does not explain the pattern.** Free response lowers overall accuracy by about 12 points, and a stem-plus-options condition collapses well below the with-video baseline.

## The exchange, not the event
The construct is deliberately relational. A clip is scored as an exchange in which a [[teacher-role|teacher]]'s visible move elicits a learner response and the teacher then adjusts; the question is whether a model can recover that chain rather than recognize each part. Two foundations carry the design: the Initiation–Response–Follow-up structure of Sinclair and Coulthard and contingent teaching theory (Wood et al.; van de Pol et al.), the same evidence-driven adjustment logic that [[scaffolding|scaffolding]] and [[formative-assessment|formative assessment]] describe. Layers separate by cognitive operation, not difficulty. Observable Evidence Grounding asks for answers grounded in screen content, teacher action, or student behavior. Interaction Contingency Reasoning asks whether a response followed, preceded, or merely coincided with an intervention. Support-Response Modeling asks for a predicted response or a judgment of whether support matched the learner state. Eight subtasks split these operations, and each short clip is centered on a single intervention.

## Items built to resist shortcuts
Construction keeps generation and evaluation apart. GPT-4o drafts a structured description of each clip — screen events, student behaviors, teacher speech acts, temporal dynamics, cognitive demand — and researchers audit every description against the video before any question exists, a step that dropped a small share of clips for unrecoverable evidence. GPT-5 then writes candidate items under constraints that hold option length close to the mean, keep distractors concrete, and require that stem plus options be insufficient on their own. Educational-dialogue resources in [[educational-nlp|educational NLP]] typically rely on transcripts, which cannot show the screen operation at all. Two held-out models, GLM-5V-Turbo and Claude-Haiku-4.5, answer each item from stem and options alone; items both answer correctly count as surface shortcuts and are removed, cutting a tenth of candidates, and a full-input pass removed a further third. Three experts then reviewed a pilot set, accepting most unchanged, revising a few, and removing four, with substantial agreement.

## Eleven models against a stratified human ceiling
All 11 models answered zero-shot with video sampled at one frame per second plus a separate ASR field, with option order shuffled per item. Gemini 3 Pro led at 61.3% and the weakest model trailed at 20.3%, below the 25% random baseline; three models scored below chance, and the authors show this was not a parsing artifact, since predicted labels were spread evenly across the options with zero invalid outputs. The reference came from three experts with graduate training in applied linguistics who answered a stratified subset after watching the clips, reaching 91.0% by majority vote. Because every model answered all the questions while humans answered a subset, the paper warns the subset result "should not be read as a precise human estimate for all" items, though its lower bound still sits about 25 points above the best model. For [[video-education|video in education]], the consequence is blunt: these systems do not yet read the exchange the way a teacher does.

## What the perturbations do and do not show
The controls carry the argument. With video removed, OEG fell 12.7–22.0 points and every OEG decline survived Holm correction, with Action Identification and Content Recognition dropping furthest, while Behavior Extraction fell only slightly because talk carries part of that signal. Under visual shuffle with ASR fixed, ICR fell 11.9–19.1 points, and most OEG and SRM changes were not significant. Shuffling video and ASR together, which preserves local cross-modal alignment, still cost ICR about twenty points for two models while OEG barely moved, so video–text mismatch cannot explain the decline. Surface complexity does not either: ICR stems are the shortest, option lengths match the other layers, and clip durations differ by at most about a second. What the design cannot support is a claim about mechanism or tutoring skill: these are behavioral dependencies on input, and the protocol scores answers about recorded contingency, not the open-ended generation, action, or multi-turn adaptation tutoring demands — a distinction that matters for anyone [[interpreting-and-applying-aied-research|applying these results]] in [[ai-ed-evaluation|evaluation work]].

## What this means for practice
- **Instructors.** Do not read a benchmark score as readiness to delegate tutoring. The best of 11 models answered 61.3% overall against a 91.0% reference set by three experts on a 200-question subset, and on judging whether support matched the learner it sat 29.1 points below that reference.
- **Instructors.** When recorded tutoring video is used for professional learning, keep the judgment with the teacher; the study shows models can be queried about an exchange without showing they can recognize a confused learner in the moment.
- **Educational technology developers.** Publish layer-level scores and perturbation deltas alongside aggregate accuracy. The five leading models span only 55.9–61.3% with overlapping intervals, and one number hides whether grounding, order reasoning, or support judgment moved.
- **Researchers.** Reuse the paired-perturbation design — ASR-only, fixed-ASR visual shuffle, synchronized shuffle — before claiming a model reasons about interaction, and treat the 200-question subset as a reference point rather than a ceiling for all 1,322 items.

## Limitations
- No learners or teachers took part as research participants. The study analyzes 1,005 clips from 72 learners and 22 teachers, recorded by a commercial institution between 2018 and 2021 under a data-sharing agreement, so no new instruction was observed and no learning outcome measured.
- Human verification rests on small expert panels: three auditors judged a 360-item set (300 random, 60 high-risk) at 94.4% direct acceptance with Fleiss' κ = 0.76, and three other experts answered the 200-question stratified subset (25 per subtask) at 91.0% by majority vote, 95% interval [86.2, 94.2].
- Coverage is 15–60 second excerpts of one-to-one online English tutoring with mostly Mandarin-L1 learners; the authors state findings may not transfer to multi-party, cross-domain, or longer-horizon interaction.
- The protocol scores four-option answers, not open-ended generation, action, or multi-turn adaptation, so a high score is not evidence that a model would tutor well.
- The paper reports no evaluation date or collection window, all 11 models are provider-default zero-shot calls at one frame per second, and evidence sufficiency had the weakest inter-annotator agreement of the four audit dimensions (κ = 0.68).

## Citation
Wang, W., Gu, H., Liu, G., Zhang, P., Gu, N., & Lu, T. (2026). [*VIRA-Bench: Diagnosing Pedagogical Contingency Understanding in Online Tutoring Videos*](https://arxiv.org/abs/2610.29428). arXiv preprint arXiv:2610.29428 (cs.HC).
