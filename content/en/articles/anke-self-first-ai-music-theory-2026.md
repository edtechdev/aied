---
title: "Self-first plus AI vs. immediate AI access in music-theory learning: unaided near transfer in a five-wave study"
created: "2026-12-29T04:18:56-05:00"
updated: "2026-12-29T04:18:56-05:00"
published: "2026-12-28"
type: article
authors: ["Anke, N.", "Keqi, H.", "Gen, L."]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.2030624"
source_url: "https://doi.org/10.3389/fpsyg.2026.2030624"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [rct, quantitative-research]
discipline: [music education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, curriculum designers, researchers]
foundations: [cognitive-offloading]
pedagogy: [metacognition, self-regulated-learning, productive-failure]
technology: [generative-ai, llm]
assessment: [assessment]
sources: ["raw/papers/anke-self-first-ai-music-theory-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-29"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Anke, Keqi, and Gen (2026) compared three ways to sequence [[generative-ai|generative AI]] support in a five-wave music-theory experiment with 330 higher-education music students in China. One group worked without AI, one could consult AI at any point during the task, and one first worked alone, locked an answer, and then had AI for the remaining 20 minutes. Both AI groups scored higher on supported practice, but on the unaided near-transfer task after each session the self-first group outperformed immediate access by 8.70 to 14.29 points across three waves. The advantage persisted on a delayed test: self-first students outscored the no-AI group, while immediate access did not differ from no-AI. Immediate access also showed more overconfidence and a wider [[cognitive-offloading|performance–learning gap]] between supported and unaided scores. The authors present the result as a comparison of instructional packages, not an isolated effect of working first, and recommend assessing part of learning without AI.

## Key Findings

1. **Both AI packages raised supported practice scores.** Immediate access beat no-AI by 17.77 points and the self-first package by 13.78 points on training tasks, with no reliable difference between the two AI arms.
2. **Self-first sequencing produced better unaided transfer.** On the matched no-AI task right after each session, self-first students scored 8.70 to 14.29 points above the immediate-access group across three waves.
3. **The advantage survived a delayed test.** Two weeks after the last session, self-first students outscored the no-AI group by 6.55 points and the immediate-access group by 5.31; immediate access did not differ from no-AI.
4. **Immediate access inflated confidence more than self-first.** Students with immediate access showed positive calibration bias at all three waves, while the self-first group stayed closer to zero; absolute calibration error showed no stable advantage.
5. **The performance–learning gap was widest under immediate access.** Training scores exceeded unaided transfer scores by 12.99 to 15.32 points more in the immediate-access group than in the self-first group.
6. **Calibration error did not explain the transfer difference.** The prespecified mediation model found all bootstrap intervals including zero, and prior musical knowledge did not moderate the condition effect.
7. **The packages bundled several changes.** Self-first combined an independent attempt, an answer lock, delayed AI access, and 10 fewer minutes of possible AI time, so the study cannot attribute the gain to any one component.

## What the experiment tested

The study ran five waves with 330 adult music students at one [[higher-ed|university]] in eastern China, drawn from vocal music, piano, instrumental performance, [[music-education|music education]], composition, and other majors; 110 were assigned to each arm and 276 completed wave five. After a baseline test of prior musical knowledge, waves one to three each paired a 30-minute training task with a matched no-AI near-transfer task in the same domains, using parallel forms; wave four came 14 days after wave three and was a delayed unaided transfer test. The No-AI group worked the full 30 minutes alone. The AI-Avail group could consult the study's designated system at any point in its 30 minutes, though consultation was optional. The Self-First+AI group worked alone for 10 minutes, locked its answer, and then had the AI for 20 minutes. After each item students rated their confidence from 0 to 100, giving absolute calibration error and directional bias; the performance–learning gap is the paired training score minus the transfer score. The paper notes that the AI platform and model are not recorded in the retained archive, a stated limit carried into the authors' interpretation.

## What the three arms scored

On supported training, both AI arms beat no-AI: 17.77 points for immediate access and 13.78 for self-first at the reference wave, with no significant difference between the two AI arms after Holm correction. Immediate unaided transfer showed the opposite ordering. Self-first exceeded immediate access by 8.70 points at wave one, 14.29 at wave two, and 10.39 at wave three, all surviving Holm correction across 45 planned comparisons. Raw means slightly favored no-AI over immediate access at the first two waves, but those contrasts did not survive correction. At the delayed test, self-first exceeded no-AI by 6.55 points and immediate access by 5.31; immediate access did not differ from no-AI. Weighting for retention kept that pattern, and the per-protocol analysis of 299 participants reproduced the principal directions. The authors describe the contrast as a [[productive-failure|self-first]] sequence in which an initial attempt gives the learner an answer to compare against later AI feedback, but they also caution that the design cannot isolate that mechanism.

## Calibration, prior knowledge, and the gap

Directional calibration bias separated the arms more consistently than absolute error. Immediate access showed 3.33 points more overconfidence than no-AI and higher bias than self-first at all three waves, while self-first did not differ significantly from no-AI. Absolute calibration error showed no stable self-first advantage, and the prespecified mediation test found no pathway from first-wave absolute error to second-wave transfer. Prior musical knowledge predicted performance but did not moderate the condition contrast. The performance–learning gap was largest where training scores were highest: immediate access had gaps 12.99, 15.32, and 14.03 points larger than self-first across the three training waves and larger gaps than no-AI at every wave. The authors read the pattern as treating AI as a comparator, critic, or elaborative feedback partner rather than the source of the initial answer, consistent with accounts of [[cognitive-offloading|cognitive offloading]] that distinguish supporting cognition from substituting for it.

## Why the package contrast is not a pure sequence effect

The paper is explicit that the three features were bundled: self-first paired an independent attempt and an answer lock with delayed access and ten fewer minutes of possible AI time. Because consultation was optional in AI-Avail, some of those students may also have tried first, and because active study time and first-use timing were not recorded at the session level, less exposure or more disengagement could explain part or all of the transfer gap. The design had no matched-exposure arm and no lock-only arm. The retained archive also lacks allocation execution records, platform and model documentation, and completed pilot and form-equivalence evidence, and 35 of 36 objective answer keys are option A. The authors therefore present the estimates as a bounded comparison of instructional packages in one setting and call for factorial or matched-exposure designs before attributing the gain to working first.

## What this means for practice

- **Instructors.** Ask students to commit an answer and a confidence rating before revealing AI feedback, then test a parallel task without AI; the commit step is where the learning gain appears.
- **Curriculum designers.** Write the sequence into the task sheet — attempt, confidence, AI feedback, comparison, revision, unaided transfer — rather than leaving it as advice to try first.
- **Instructional designers.** Build the unaided transfer task into each practice cycle and keep it out of the AI-supported window, since supported scores alone did not predict later independent performance.
- **Researchers.** Record the platform, model, first-use timing, active study time, and randomization execution, and match AI exposure; the current package leaves the mechanism and even the delivered intervention partly undocumented.

## Limitations

- The self-first package combined a 10-minute independent attempt, an answer lock, delayed AI access, and 20 rather than 30 minutes of possible AI time; no matched-exposure or lock-only arm isolates any component.
- One university in eastern China, 330 music students, and researcher-developed criterion-referenced forms; the retained archive lacks pilot, expert-review, CVI, and form-equivalence records, 35 of 36 objective answer keys are option A, and internal consistency is modest in places.
- The archive does not identify the GenAI platform, model, version, settings, or randomization execution records; first-use timing and active study time were not recorded, and consultation in the immediate-access arm was optional.
- Delayed transfer covered 276 of 330 participants, and the outcome measures are structurally matched near-transfer forms rather than [[transfer-of-learning|far transfer]] or long-term retention.

## Citation

Anke, N., Keqi, H., & Gen, L. (2026). [*Self-first plus AI vs. immediate AI access in music-theory learning: unaided near transfer in a five-wave study*](https://doi.org/10.3389/fpsyg.2026.2030624). *Frontiers in Psychology, 17*, 2030624. https://doi.org/10.3389/fpsyg.2026.2030624
