---
title: "Using multimodal learning analytics as a formative assessment tool in AI-assisted physical education: a case study of Baduanjin teaching"
created: "2026-12-20T05:03:18-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-03-23"
type: article
authors: ["Guan, T.", "Chew, R. S. Y.", "Wen, X.", "Huan, B."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1744594"
source_url: "https://doi.org/10.3389/feduc.2026.1744594"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, learning analytics designers, researchers]
pedagogy: [embodied-learning]
technology: [learning-analytics]
assessment: [formative-assessment]
sources: ["raw/papers/guan-multimodal-learning-analytics-physical-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [affective-computing, cognitive-load-theory, embodied-learning, feedback, formative-assessment, higher-ed, learning-analytics, mixed-methods-research, quantitative-research, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Guan et al. (2026) examine whether [[learning-analytics|multimodal learning analytics]] can serve as a [[formative-assessment]] tool for [[embodied-learning]] in physical education, using Baduanjin peer coaching as a case. In an explanatory [[mixed-methods-research|mixed-methods case study]], 40 physical education students — 20 [[teacher-role|instructors]] and 20 novices — were purposively assigned to instructional dyads and recorded during a lesson. Three synchronized streams were captured: pose estimation from video, speech transcription, and facial [[affective-computing|emotion recognition]]. Teaching effectiveness was a composite of novice skill gain and expert ratings of instruction. [[quantitative-research|Quantitative]] analysis found that high-fidelity movement demonstration and fluent, concise speech were associated with effectiveness, while frequent corrective [[feedback]] was negatively associated; positive emotion showed no association. A micro-genetic analysis of two cases described a "Precision-Economy" pattern of accurate modeling with strategic silence. The authors are explicit that this is a small, cross-sectional, correlational case in one closed skill, so the signatures are hypotheses about instructional practice, not evidence that analytics improve teaching or learning.

## Key Findings
1. **Accurate modeling was the clearest signature of effective instruction.** Instructors whose movements matched the expert template more closely had higher teaching-effectiveness scores, and the high-effectiveness group outperformed the low-effectiveness group on pose accuracy.
2. **Fluent speech was associated with effectiveness.** Instructors who spoke more fluently, measured as articulation rate excluding pauses, tended to score higher on the teaching-effectiveness composite.
3. **More corrective feedback was associated with lower effectiveness.** The frequency of corrective verbal interventions correlated negatively with the composite, which the authors interpret as possible cognitive-load interference rather than useful correction.
4. **Positive emotion did not separate effective from ineffective instructors.** Facial positive emotion had no significant association with effectiveness; the authors describe affect and skill transmission as orthogonal in this task.
5. **The qualitative cases illustrated the pattern.** A high-effectiveness instructor demonstrated accurately, paused after each attempt, and gave single concise cues; a low-effectiveness instructor gave overlapping, high-energy corrections that appeared to disrupt the novice's movement.

## A small, deliberately constructed peer-coaching case

The study is an explanatory [[mixed-methods-research|mixed-methods case]]. Participants were 40 students at a sports vocational [[higher-ed|college]] (mean age 20.4 years, SD 1.2): 20 third-year students who had completed a traditional Chinese sports module as instructors, and 20 second-year students with no prior Baduanjin exposure as novices. The authors purposively assigned them to 20 dyads, so assignment was not random. All instructors completed a three-hour training session on the second Baduanjin form and reached at least 8.5 out of 10; a standardized goal card fixed three technical focal points.

Each dyad was recorded during a 15-minute teaching window. Audio was transcribed with Whisper; pose was estimated with MediaPipe from 4K video; facial action units were extracted with OpenFace. The composite effectiveness score averaged standardized learner skill gain — pre-to-post scores from two blinded experts, with an intraclass correlation of 0.88 — and expert ratings of instruction on an adapted QualiTePE instrument.

## What the correlations and group comparisons showed

Spearman rank correlations were computed across the 20 dyads. Pose accuracy correlated positively with teaching effectiveness (rs = .52, p = .019), and speech fluency did as well (rs = .47, p = .036). Corrective feedback frequency correlated negatively (rs = −.41, p = .048). Demonstration variability showed a negative but statistically non-significant association (rs = −.28, p = .232), and positive emotion showed a weak, non-significant association (rs = .19, p = .422). The authors treat the null affect result as meaningful: high emotion did not compensate for imprecise modeling.

For the group comparison, instructors in the top 33% of the effectiveness composite (n = 7) were compared with the bottom 33% (n = 7). The high group had significantly higher pose accuracy (U = 8.0, p = .018), with a large rank-biserial correlation (rrb = .67). The high group also gave fewer feedback instances on average (16.4 vs. 26.1; U = 13.0, p = .06). Positive emotion did not differ between groups.

## The Precision-Economy interpretation

The authors name the pattern a "Precision-Economy" instructional archetype: effective peer coaches combined a high-fidelity visual model with economical, well-timed speech. They link this to [[feedback]] timing and to [[cognitive-load-theory|cognitive load theory]]. Their reading of the Guidance Hypothesis is that dense verbal correction delivered while a novice attempts a movement competes for the same limited processing resources as the movement itself; they describe a split-attention effect in which the learner must process speech and visuomotor information at once.

The qualitative micro-analysis illustrates rather than tests this mechanism. In Case A, instructor T18 (skill gain Z = +1.6) showed high pose accuracy and typically paused three to five seconds after a novice attempt before giving a concise cue such as "Sink your elbows, not your shoulders." In Case B, instructor T08 (skill gain Z = −1.4) gave concurrent corrections during movement and showed higher demonstration variability (coefficient of variation 15.8%).

## What this means for practice

- **Instructors.** Prioritize an accurate, stable demonstration and place brief, specific cues after the learner's attempt rather than narrating throughout; the study associates both with higher effectiveness.
- **Faculty developers.** Use synchronized video, audio, and pose data as a [[formative-assessment|formative mirror]] in peer-coaching rehearsals, paired with expert judgment rather than replacing it.
- **Educational technology developers.** The three-stream pipeline is feasible with off-the-shelf tools, but the study validates measurement, not automated coaching; validate against expert ratings and learner outcomes before deploying.
- **Researchers.** Replicate with larger samples, random assignment, open-skill tasks, and retention tests, and test whether coaches change behavior when they receive the analytics.

## Limitations

- The sample is 20 dyads and 40 students in a single 15-minute session on one closed-loop Baduanjin form; assignment was purposive and the design cross-sectional, so generalization is limited and the correlations cannot support causal claims.
- Teaching effectiveness is a composite of learner skill gain and expert rating, and the high and low groups were defined by that same composite; differences between groups describe correlates of the outcome rather than independent predictors.
- AI is used for measurement (pose, speech, and affect), not for instructional feedback; the study does not show that analytics-driven feedback changes teaching or learning.
- The two qualitative cases were selected as high and low examples and do not independently establish the cognitive-load mechanism.

## Citation

Guan, T., Chew, R. S. Y., Wen, X., & Huan, B. (2026). [Using multimodal learning analytics as a formative assessment tool in AI-assisted physical education: a case study of Baduanjin teaching](https://doi.org/10.3389/feduc.2026.1744594). *Frontiers in Education, 11*, 1744594.
