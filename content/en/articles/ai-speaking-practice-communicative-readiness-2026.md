---
title: "AI-Assisted Speaking Practice and Human-Directed Communicative Readiness: Survey and Scenario Evidence on Anxiety, Self-Efficacy, and Evaluation Pressure"
created: "2026-09-30T12:56:30-04:00"
updated: "2026-09-30T15:10:00-04:00"
type: article
sources: ['raw/papers/10.3390_bs16101770.md']
confidence: high
published: "2026"
doi: "10.3390/bs16101770"
page_kind: [evaluation]
research_method: [survey]
discipline: [language learning, english education]
level: [higher ed]
audience: [instructors, researchers, assessment designers]
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [anxiety-and-stress, self-efficacy, student-engagement, scaffolding, transfer-of-learning]
technology: [speech-and-voice-technologies, conversational-ai, generative-ai]
assessment: [oral-assessment, self-report-measures, summative-assessment]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-30"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Wang and Li ran two studies asking whether AI-assisted speaking practice is associated with readiness to speak with humans rather than with AI. Study 1 was a cross-sectional survey of 708 [[multilingual-learning|English learners]]; Study 2 was a 2 × 2 scenario comparison with 726 participants, who imagined preparing with an AI [[speech-and-voice-technologies|voice assistant]] or a smartphone recording for a human group discussion that was either formally graded or ungraded. In the survey, more AI-assisted speaking practice went with greater willingness to communicate with people and lower foreign-language speaking anxiety, and anxiety carried part of that association. The voice-assistant scenarios drew lower anticipated anxiety and higher anticipated willingness, but the tool contrast bundled AI identity with dialogue, responsiveness and feedback, and neither study observed actual human speaking.

## Key Findings

- **AI-assisted speaking behavior tracked human-directed readiness in the survey.** Among 708 learners, more AI-assisted speaking practice went with greater willingness to communicate with people and lower foreign-language speaking anxiety, accounting for roughly 15% of the variation in willingness.
- **Anxiety carried a positive indirect association.** Anxiety stayed negatively related to willingness even when AI-assisted practice was controlled, and the route through anxiety was positive: more practice went with less anxiety, and less anxiety went with more willingness.
- **[[self-efficacy|Speaking self-efficacy]] changed the anxiety–readiness link, with an upper-tail crossover.** The interaction held: for students with low speaking self-efficacy, more anxiety went with less willingness, while for the most confident students the link turned positive.
- **The crossover was concentrated in a small upper tail.** The reversal appeared only above a high self-efficacy threshold, in fewer than one in ten participants, so it marks an edge of the distribution rather than a general pattern.
- **In the scenarios, the AI voice assistant was associated with lower anticipated anxiety and higher anticipated willingness.** Both differences were large, and formal evaluation pushed both outcomes the other way.
- **The tool gap widened under evaluation.** The AI advantage over recording was larger when the discussion was graded than when it was not, for both anxiety and willingness, and the willingness gap was already large without evaluation.
- **Willingness and speaking-initiation tendency diverged.** The AI-without-evaluation cell was the least anxious and most willing, recording-with-evaluation the most anxious and least willing; yet the AI advantage in actually starting to speak was larger without evaluation than under it.

## What the two evidence types each support

Study 1 is a one-time questionnaire: recent AI-assisted spoken English behavior (AISB) over the preceding four weeks, [[anxiety-and-stress|foreign-language speaking anxiety]] (FLSA), speaking self-efficacy (SSE) and human-directed willingness to communicate (HWTC), each on five contextualized items (α = 0.847, 0.834 and 0.833). The three-factor model fit well (χ2 (87) = 115.31, CFI = 0.993, RMSEA = 0.021, SRMR = 0.024), HTMT values ran 0.485 to 0.511, but HWTC's AVE was 0.499 — borderline against the conventional 0.50 [[benchmark|benchmark]], which the authors flag. All of these associations rest on [[self-report-measures|self-report]], and the design cannot establish temporal order. Demographic adjustment left the pattern essentially unchanged (AISB→HWTC B = 0.357, β = 0.382; FLSA→HWTC B = −0.312, β = −0.324; adjusted indirect association 0.126, 95% CI [0.078, 0.182]), and an unmeasured latent method factor sensitivity model produced materially stable estimates (AISB→FLSA moved from −0.429 to −0.428, FLSA→HWTC from −0.496 to −0.491, the indirect estimate from 0.213 to 0.210), with modest method loadings (range −0.265 to 0.212, mean absolute 0.099).

Study 2 does not measure behavior either. Participants read that they would join a five-minute English discussion with two other students after ten minutes of preparation, then reported anticipated FLSA and HWTC. The manipulation checks registered the contrasts (tool interactivity 3.90 versus 2.50, t(707.2) = 23.32, d = 1.74; evaluation pressure 3.90 versus 2.50, t(697.3) = 23.89, d = 1.78), and covariate-adjusted ANCOVAs kept every scenario contrast significant: for FLSA, tool F(1,716) = 204.90, ηp2 = 0.223, evaluation F(1,716) = 95.26, ηp2 = 0.117, interaction F(1,716) = 31.30, ηp2 = 0.042; for HWTC, tool F(1,716) = 140.95, ηp2 = 0.164, evaluation F(1,716) = 57.47, ηp2 = 0.074, interaction F(1,716) = 39.01, ηp2 = 0.052. Because assignment used separate survey links rather than individual randomization, and no preparation was actually delivered, the authors call these controlled scenario-condition comparisons, not treatment effects. Scenario-realism means ran from approximately 3.15 to 3.30, which the authors read as imaginable but not equivalent to a real classroom.

## What this means for practice

- **Instructors.** Treat reduced anxiety as a bridge rather than an outcome. The survey's positive indirect association (0.127) runs through FLSA, and nothing here shows that lower anxiety produces better human speaking.
- **Instructors.** Stage the evaluative load: ungraded interactive rehearsal first, then human peer interaction, then formal grading. In Study 2 the AI × no-evaluation cell still had the lowest FLSA and highest HWTC, so raising evaluative threat is not what the pattern recommends.
- **[[curriculum-design|Curriculum]] designers.** Do not let AI rehearsal substitute for human interaction. Both studies stop at readiness and anticipated affect, and the authors call the transfer pathway a [[pedagogy|pedagogical]] proposal to be tested directly.
- **Assessment designers.** Where high-stakes speaking assessment is unavoidable, use [[speech-and-voice-technologies|voice tools]] as rehearsal and base grades on human performance without AI, rather than assuming AI practice replaces valid evaluation anxiety.
- **Platform designers.** Track process data — practice turns, follow-up questions generated, feedback taken up, re-recordings — so usage intensity can be separated from supportiveness and from human performance.

## Limitations

- Study 1 is cross-sectional and entirely self-report, with no temporal separation, independent data source or marker variable; the ULMC analysis reduced but did not eliminate common-method concerns, and no causal direction is established.
- The shortened FLSA, SSE and HWTC forms were not validated by an independent expert panel or a separate pilot, and HWTC's AVE of 0.499 sits marginally below the 0.50 benchmark.
- Study 2 rests on one-off imagined scenarios assigned through separate survey links rather than individual randomization, so the contrasts are not treatment effects, and the manipulation checks may partly reflect demand characteristics.
- Neither study observed human speaking or measured objective proficiency, and the AI-voice-assistant condition bundled AI identity with dialogic interaction, responsiveness and feedback, so the difference cannot be attributed to AI alone.

## Citation

Wang, R., & Li, J. (2026). [AI-Assisted Speaking Practice and Human-Directed Communicative Readiness: Survey and Scenario Evidence on Anxiety, Self-Efficacy, and Evaluation Pressure](https://doi.org/10.3390/bs16101770). *Behavioral Sciences*, 16(10), 1770.