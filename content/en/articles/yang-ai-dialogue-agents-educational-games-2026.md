---
title: "Interacting with AI dialogue agents in educational games: Chinese college students' behavioral intention based on an extended TPB model integrating AI awareness, evaluation, aesthetics, and perceived strengths"
created: "2026-12-20T08:13:48-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
published: "2026-12-18"
authors: ["Yang, S.", "Zhang, X.", "Qiao, Y."]
venue: "Frontiers in Psychology"
source_url: "https://doi.org/10.3389/fpsyg.2026.2035701"
doi: "10.3389/fpsyg.2026.2035701"
sources: ['raw/papers/yang-ai-dialogue-agents-educational-games-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, researchers]
technology: [conversational-ai, pedagogical-agent]
pedagogy: [game-based-learning, theory-of-planned-behavior]
assessment: [self-report-measures]
methods: [quantitative-research]
foundations: [theories-and-frameworks]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
---

> **Synthesis:** Yang, Zhang, and Qiao (2026) surveyed 408 Chinese [[higher-ed|university]] students about whether they intend to use [[conversational-ai|AI dialogue agents]] in [[game-based-learning|educational games]], extending the [[theory-of-planned-behavior|theory of planned behavior]] with four AI-specific beliefs: awareness of AI, [[ai-ed-evaluation|evaluation of AI]], aesthetics, and perceived strengths. Participants first spent up to an hour with the dialogue agents in Aivilization, a social-simulation game, then rated the constructs on a questionnaire analyzed by covariance-based structural equation modeling. Attitude, subjective norms, and perceived behavioral control still predicted intention, but the added beliefs split along different routes: awareness of AI lifted perceived control and intention without changing attitude, while evaluation of AI and perceived strengths reached intention only through attitude and perceived control. The sharpest result was experiential — students' judgment of the agent's appearance and interaction quality was the strongest direct predictor of intention to use it. The mediation models accounted for about a fifth of the variance in intention, and female students reported more favorable ratings on most constructs. The authors read the pattern as a design signal: how an [[agentic-ai|AI agent]] looks and feels can matter more than what students know about it.

## Key Findings

1. **Aesthetics predicts intention more strongly than the theory's own levers.** Students who rated the agent's appearance and interaction quality highly were the most willing to use it, ahead of attitude and perceived behavioral control.
2. **Awareness of AI works through confidence, not attitude.** Knowing what AI dialogue agents are raised students' perceived behavioral control and intention to use them, but did not change how favorably students judged them.
3. **Evaluation of AI and perceived strengths act indirectly.** Beliefs about what the agents can do reached intention only through attitudes and perceived behavioral control.
4. **Subjective norms reached every pathway.** What students believed peers, teachers, and society expected shaped their attitudes, perceived control, and intention directly.
5. **The classic beliefs still predicted intention.** Attitude and perceived behavioral control each carried a significant direct path to intention, as the theory expects.
6. **The model leaves most intention variance unexplained.** The mediation models explained about a fifth of the variance in intention, so the added beliefs are partial contributors rather than a sufficient account.
7. **Women reported stronger intentions and more favorable beliefs.** Female students scored higher on AI evaluation, subjective norms, perceived strengths, aesthetics, attitudes, and intention.

## The game, the sample, and the model

Yang, Zhang, and Qiao (2026) collected responses from 451 Chinese undergraduates recruited through online platforms from universities in Hunan Province, and retained 408 after excluding responses with implausible completion times, missing answers, or patterned responding. Almost all (391) had prior experience with AI dialogue agents. Before answering, each participant spent up to 60 minutes in Aivilization (https://aivilization.ai/), a social-simulation game in which users create an AI character, issue three to five commands, and hold a dialogue with the agent; screenshots verified completion before the 27-item [[self-report-measures|survey]] was unlocked. The questionnaire adapted established scales for eight constructs on a seven-point Likert scale, adding awareness of AI, evaluation of AI, aesthetics, and perceived strengths to the attitudes, subjective norms, perceived behavioral control and behavioral intention of the standard model. Measurement checks were adequate (Cronbach's alpha above 0.8, KMO = 0.876, HTMT 0.208–0.526), and the structural model fit well (χ²/df = 1.792, RMSEA = 0.044, CFI = 0.962). Twelve of 17 hypotheses held.

## Which paths carried the intention to use an agent

The core [[theory-of-planned-behavior|theory of planned behavior]] paths did what the theory predicts: attitudes (β = 0.110) and perceived behavioral control (β = 0.133) predicted intention, and subjective norms reached intention directly (β = 0.151) as well as through attitudes and control. The added beliefs operated differently. Awareness of AI predicted perceived behavioral control (β = 0.241) and intention (β = 0.149) but had no significant relation to attitudes (β = −0.020). Evaluation of AI predicted attitudes (β = 0.133) and perceived control (β = 0.194) but not intention directly (β = 0.088); perceived strengths did the same (attitudes β = 0.243, control β = 0.227, intention β = −0.003). Bootstrap tests put significant indirect effects on intention for both through attitudes and perceived control.

## The aesthetic path, and what else moved

The predictor that stood furthest out was aesthetics: students' rating of the agent's appearance and interaction design had the strongest direct coefficient on intention (β = 0.315, p < 0.001) while showing no significant path through attitudes or perceived control. Read alongside the mediation results, the model suggests two distinct routes to use — a deliberate evaluative route, in which beliefs about AI worth, capability and social expectation feed attitude and control, and an immediate experiential one. The authors also report significant gender differences: female students scored higher on evaluation of AI, subjective norms, perceived strengths, aesthetics, attitudes and intention, with the largest gaps on attitudes and intention; no such differences appeared for awareness of AI or perceived control.

## What an intention survey can and cannot settle

The design measures a stated willingness after one short session in a single simulation, not repeated use or learning. The model explains around a fifth of the variance in intention in the mediation models (R² = 0.206 and 0.191), so most of the variance sits outside the theory's constructs. The sample is single-region, volunteer, and mostly experienced with dialogue agents, and the platform — a social simulation rather than a subject-matter game — gives students a particular encounter with an AI character. Reading these paths as design guidance is reasonable; reading them as evidence of sustained adoption or [[learning-gains|learning gains]] is not.

## What this means for practice

- **Instructional designers.** Treat the appearance, tone, and interaction quality of an in-game AI character as part of the instruction; in this sample they were the strongest direct correlate of students' willingness to use it.
- **Educational technology developers.** Test the agent's visual and conversational design with students before adding capability, and measure aesthetics and perceived behavioral control alongside usefulness.
- **Instructors.** Introduce AI dialogue agents as part of the game's structure and say what you expect of them, since peers' and teachers' expectations shaped attitudes and intentions.
- **Researchers.** Extend the design to behavior: pair stated intention with logs of actual use and test whether in-game dialogue agents change learning.

## Limitations

- The study is a cross-sectional, self-reported survey of 408 undergraduates recruited online in one Chinese province, so it establishes association rather than causation.
- The outcome is behavioral intention, not observed use: whether the willingness these students expressed survives contact with an actual course is untested.
- The stimulus is a single social-simulation game (Aivilization) and a 60-minute task; a different genre, task or agent design could shift the weight of the predictors.
- The model explains only about a fifth of the variance in intention, leaving likely predictors outside the questionnaire.
- The sample was highly experienced with AI dialogue agents (95.8%), so the findings describe intending users rather than novices.

## Citation

Yang, S., Zhang, X., & Qiao, Y. (2026). [*Interacting with AI dialogue agents in educational games: Chinese college students' behavioral intention based on an extended TPB model integrating AI awareness, evaluation, aesthetics, and perceived strengths*](https://doi.org/10.3389/fpsyg.2026.2035701). *Frontiers in Psychology, 17*, 2035701.
