---
title: "Examining Temporality in Self-Regulated Writing Relative to Learners' Own Pace"
created: "2026-12-20T02:47:48-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Borchers, C.", "Ramazan, O.", "Li, T.", "Li, X.", "Raković, M.", "Gašević, D."]
published: "2026"
venue: "arXiv preprint (cs.HC; accepted at LAK27)"
source_url: "https://arxiv.org/abs/2612.21212"
doi: "10.48550/arXiv.2612.21212"
sources: ['raw/papers/borchers-writer-relative-pace-srl-writing-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [secondary analysis]
discipline: [writing education]
level: [secondary]
audience: [researchers, instructors, learning analytics designers]
pedagogy: [self-regulated-learning]
technology: [learning-analytics]
methods: [quantitative-research, research-methods-aied]
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Borchers et al. (2026) ask whether the pace of a writing episode is local to the episodes around it. In [[writing-education|writing education]], [[learning-analytics|learning analytics]] usually summarizes time on task or average episode duration, collapsing how a session unfolds. Using 3,360 writing episodes from 407 [[secondary-education|secondary school]] [[learners|learners]], the authors compare each episode's duration with the same writer's typical pace, then compare the observed sequence with within-session random order. Nearby episodes are more similar in pace than chance, but the signal weakens quickly: it is strongest one and two episodes apart and gone by four or five. The pattern survives adjustment for common [[self-regulated-learning|self-regulated learning]] process patterns and session position. The study is an observational [[quantitative-research|quantitative research]] analysis with no learning outcome or intervention; it offers a short-horizon signal for [[research-methods-aied|research methods]] and adaptive support rather than a claim that slow episodes mean struggle.

## Key Findings

1. **Writing pace is locally clustered.** Episodes close together in a session tend to have more similar writer-relative pace than the same episodes placed in random order.
2. **The clustering is short-range.** Similarity is strongest between adjacent episodes and two positions apart; it weakens by three and shows no reliable evidence by four or five.
3. **The pattern is not just process order.** It remains after accounting for common sequences of rehearsing, assembling and translating, and for where an episode sits in the session.
4. **Learners tend to speed up across a session.** Later episodes are often faster than earlier ones relative to the learner's own average, but that drift does not explain the local clustering.
5. **A single slow episode is weak evidence of need.** The practical unit is a short recent run of episodes read alongside what the learner is doing, not total time or one outlier.
6. **The study does not tie pace to learning.** No intervention or outcome was tested, and the authors are explicit that duration alone cannot distinguish effort, difficulty or disengagement.

## How the study built a writer-relative measure

In [[writing-education|writing education]], the data came from a browser-based multi-source writing environment used in classroom deployments in Australia, Brazil, China, India and the United Arab Emirates. Students in Grades 7–10 wrote a 45-minute essay about how AI may affect medicine, using source navigation, a planner, annotations, a timer and an editor. The raw trace was segmented into writing episodes: contiguous runs of writing-related events, separated by non-writing activity such as task monitoring. After filtering, 3,360 episodes from 407 learners remained; the median learner contributed eight episodes, and the median episode lasted 72.6 seconds (IQR 16.1–168.5).

Rather than compare raw durations, the authors log-transformed each episode, subtracted that learner's mean log duration and divided by the learner's standard deviation. The resulting score is writer-relative pace: positive values mean slower than the writer's usual pace, negative values faster. For each learner-session, they paired episodes one through five positions apart and averaged the absolute difference in this score. To ask whether nearby episodes were more alike than chance, they shuffled the pace values within each learner-session 5,000 times, keeping the same set of values and the same number of episodes. They used a one-sided test and Holm adjustment across the five lags.

## What the permutation test found

Adjacent episodes were 8.3% closer in writer-relative pace than the random-order benchmark (observed mean absolute distance 1.026 versus 1.120; p = .001, Holm-adjusted). Episodes two positions apart were 6.6% closer (1.044 versus 1.117; p = .001). The third lag was smaller — 2.7% closer (p = .045) — and lags four and five showed no reliable evidence. After removing the modeled effects of the common process-order pattern and normalized session position, the short-range effects remained: 7.7% at lag one, 5.3% at lag two and 3.0% at lag three. The pattern held across thresholds for pooling rare process patterns and across minimum episode thresholds of three and seven episodes. Writer-relative pace also tended to decrease later in the session, meaning episodes became faster than the learner's own average as time passed.

## Why the short horizon matters

For [[learning-analytics|learning analytics]], the result shifts the unit from total time on task to the local sequence. Two sessions can have the same total time or overall average while one contains a run of unusually slow episodes and the other spreads those slow episodes across the session. Here, the dependence extends only about one to two episodes; after that, the observed order is no more informative than a random shuffle. That horizon is a boundary for adaptive systems: a check-in or prompt triggered by a single slow episode may be reacting to noise, whereas a short run of recent pace values may be a more defensible input when combined with process and task evidence.

The authors explicitly avoid assigning a psychological meaning to slow episodes. A long episode could reflect revision, difficulty, a pause or distraction; the paper has no measure of effort, cognitive load, uncertainty or productive struggle. Its claim is about temporal structure, not about diagnosing a learner's state. For [[self-regulated-learning|self-regulated learning]] research, the study argues that nearby episodes should be examined as a local context rather than treated as independent observations or collapsed into a session average.

## What this means for practice

- **Instructors.** Use a short recent run of writing episodes, not one slow episode or total time, as a prompt to check in; pair timing with what the student is producing and revising.
- **Learning analytics designers.** Compute episode duration relative to the learner's own baseline, and use a short window of roughly one to two prior episodes when deciding whether to surface support.
- **Educational technology developers.** Do not trigger intervention from duration alone; combine recent pace with process, revision and source-use evidence, and show learners that the signal is uncertain.
- **Researchers.** Test whether the one-to-two-episode horizon predicts outcomes or improves the timing of support, and whether it survives alternative episode definitions.

## Limitations

- The analytic sample was 407 learners who had at least five valid episodes, so it may not generalize to writers with fewer or longer episodes.
- Episode boundaries depend on the COPES process labels and bridge-event rules; another segmentation scheme could change the estimated lag horizon.
- The study tests no learning outcome or intervention, and its timing signal cannot by itself establish effort, difficulty or disengagement.
- The process-order adjustment was coarse and the dataset lacked a validated local text-change measure, source-complexity measure or revision-quality measure.
- The data came from multi-site deployments in several languages and instructional settings, so temporal dependence may differ across sites and contexts.

## Citation

Borchers, C., Ramazan, O., Li, T., Li, X., Raković, M., & Gašević, D. (2026). [*Examining Temporality in Self-Regulated Writing Relative to Learners' Own Pace*](https://arxiv.org/abs/2612.21212). arXiv preprint.
