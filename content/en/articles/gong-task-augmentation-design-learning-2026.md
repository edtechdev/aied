---
title: "Task augmentation and formation concerns in generative AI-assisted design learning: a task–trajectory perspective"
created: "2026-12-18T09:35:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Gong, W.", "Huang, M."]
published: "2026-12-16"
venue: "Frontiers in Psychology 17:2018930"
source_url: "https://doi.org/10.3389/fpsyg.2026.2018930"
doi: "10.3389/fpsyg.2026.2018930"
sources: ['raw/papers/gong-task-augmentation-design-learning-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: [design education]
level: [higher ed]
audience: [instructors, curriculum designers, researchers]
foundations: [design-thinking, human-ai-collaboration]
pedagogy: [creativity, professional-training]
technology: [generative-ai]
methods: [quantitative-research]
contributors: [editor]
source_depth: full text
verified: [citation, links]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
---

> **Synthesis:** Gong and Huang (2026) report a [[quantitative-research|quantitative survey]] of 290 [[design-education|design students]] in China about their most recent GenAI-assisted course task, arguing that [[generative-ai|generative AI]] raises two distinct concerns that prior work has folded into one. AI-output uncertainty (AUP) asks whether generated material is reliable and suitable for the task. [[formative-assessment|Formative]]-practice compression concern (FPCC) asks whether the iterative [[design-thinking|design thinking]] work through which judgment develops — framing, sketching, critique, revision — has been shortened or bypassed. Using covariance-based structural equation modeling, the authors report that the two concerns are empirically separable and that FPCC is associated with design-identity threat more than three times as strongly as AUP, a contrast that holds under every adjustment they test. Enthusiasm and worry coexisted: 61.0% of students scored above the midpoint on both exploration-oriented positive experience and FPCC. The authors read this as a duality between the task horizon, where students appraise [[creativity|creative]] assistance, and the trajectory horizon, where they appraise their formation as [[professional-training|design professionals]]. Their proposals pair verification activities with protected independent attempts, and they leave the effect of both on independent performance for future [[human-ai-collaboration|human–AI collaboration]] research.

## Key Findings

1. **Two concerns, not one.** Worry about unreliable AI output and worry about losing formative practice formed distinct constructs; a one-factor model fit the items worse.
2. **Formation concern tracks identity threat.** FPCC was associated with design-identity threat more than three times as strongly as AUP, and the gap held under every adjustment.
3. **The difference survives conservative checks.** Under the most conservative marker-adjusted correlation, FPCC remained the largest identity-threat correlate while AUP fell near zero.
4. **Enthusiasm and concern coexisted.** 61.0% of students scored above the midpoint on both exploration-oriented positive experience and formative-practice compression concern.
5. **Output uncertainty worked through task pressure.** AUP was associated with AI-related pressure and anxiety, but its direct path to identity threat was not significant.
6. **Task-horizon appraisals went with exploration.** Positive AI appraisal and retained design authority were each associated with exploration-oriented positive experience.
7. **Authority was not a simple buffer.** Retained design authority went with more exploration but also more AI-related pressure, and neither path survived marker adjustment.

## A task horizon and a trajectory horizon

The framework applies the learning–performance distinction to students' appraisals of one AI-assisted episode. At the **task horizon**, students judge what GenAI helped them accomplish: positive AI appraisal (PAA) covers assistance with starting ideas, meeting alternatives, and advancing the task; exploration-oriented positive experience (EOPE) covers willingness to experiment; retained design authority (RDA) covers a student's [[agency|learner agency]] in the work, defining the problem, explaining acceptance or rejection, and keeping key choices. At the **trajectory horizon**, they judge what the episode means for becoming a designer: AI-output uncertainty (AUP) is the task-bounded worry that generated material is unreliable or ill-suited; formative-practice compression concern (FPCC) gathers reports of skipped steps, reduced motivation to keep sketching and refining, and worry that training will shrink to choosing generated results. AI-related pressure and anxiety (AIA) covers the burden of rapid output, choice, and evaluation; design-identity threat (DIT) covers reassessment of personal value, uncertainty about which abilities are one's own, and doubt about one's role. Identity-threat theory links that worry to a valued [[learner-identity|professional identity]]; it sits close to [[deskilling]], though the items measure concern, not skill.

## What the survey asked and what the model showed

Data came from an anonymous online questionnaire administered in China in June 2026 through a WeChat link. Of 309 eligible responses, screening removed 19 for inattention or implausible patterns, leaving 290 students across seven specialties. Seven constructs were each measured with four study-written items on a seven-point scale anchored to the most recent GenAI-assisted course task, plus three neutral daily-routine marker items.

The measurement model fit well; the structural model explained 57.8% of the variance in DIT. FPCC was strongly associated with DIT (β = 0.506, p < 0.001), while AUP–DIT did not reach significance (β = 0.148, p = 0.055); the direct difference was 0.358 (p = 0.018, 95% bootstrap CI 0.066 to 0.667). PAA was associated with RDA (β = 0.667) and EOPE (β = 0.565), and RDA with EOPE (β = 0.241). Both concerns were associated with [[anxiety-and-stress|AI-related pressure and anxiety]] (AUP β = 0.225; FPCC β = 0.396), which in turn was associated with DIT (β = 0.190). The exploratory RDA–AIA path was positive (β = 0.237).

## Two concerns that behave differently

A one-factor test checked whether the eight AUP and FPCC items were one construct; the two-factor model fit better (Δχ²(1) = 224.52, p < 0.001), and merging them worsened RMSEA from 0.018 to 0.197. The focal gap survived covariate adjustment for GenAI-use frequency and final-solution participation (95% CI 0.065 to 0.675) and both marker-variable specifications (0.342 and 0.339). Under the most conservative correlation-level adjustment, FPCC–DIT remained positive (r_adj = 0.181) and the largest adjusted association with DIT, whereas AUP–DIT was near zero (r_adj = −0.023); the difference was 0.204 (95% CI 0.032 to 0.360). Marker adjustment also removed significance from AIA → DIT, RDA → EOPE, and RDA → AIA, leaving AUP → AIA at the threshold; the authors tie identity threat to appraised formative practice, not task strain.

Exploration and concern were not opposing groups: EOPE and FPCC correlated at 0.641, and 177 students (61.0%) fell in the high–high midpoint cell while 48 (16.6%) were low on both. The authors stress these cells are descriptive classifications of scale means, not learner types.

## What the authors propose for design teaching

Two instructional directions follow. Verification activities ask students to compare alternatives, surface unsupported assumptions, and explain why they accepted or rejected generated material, leaving a record of weaknesses, checked assumptions, and revised proposals. The second builds an independent first attempt before AI-assisted comparison, then stages sketching, critique, and revision so students can explain how their framing changed and which criteria guided it. [[assessment]] would examine problem framing, revision logic, and decision justification alongside final-output quality, connecting the argument to [[critical-ai-literacy|critical AI literacy]]. The authors note that retained authority can involve very different amounts of reasoning, since choosing among outputs and constructing one's own criteria both keep the final choice; distinguishing them would need process evidence. They present these course designs as proposals still to be evaluated.

## What this means for practice

- **Instructors.** Treat output checking and practice protection as separate problems: have students compare alternatives, name unsupported assumptions, and explain why they accepted or rejected AI material, keeping that record as evidence of judgment.
- **Curriculum designers.** Build an independent first attempt before students see AI-assisted alternatives, then stage sketching, critique, and revision so the change in framing is visible and assessable.
- **Instructors.** Grade problem framing, revision logic, and decision justification alongside final-output quality, since a polished artifact can hide thin formative work.
- **Researchers.** Measure output uncertainty and practice concern separately in new surveys, and validate item wording before reuse; these scales were written for this study.
- **Faculty developers.** Do not read enthusiasm for AI-supported exploration as a sign of security: most students reported high exploration and high practice concern at once.

## Limitations

- Cross-sectional self-report of one recent task at a single time point, with no process records, unaided performance, or transfer task; concern-to-capability links are unobserved.
- The 290 students in China were recruited through an openly circulated link, so the response rate and number of institutions could not be determined.
- The 28 substantive items were newly written and all keyed in the same agreement direction; the authors call for balanced keying, response-style models, and independent validation of the FPCC scale.
- The AUP–DIT path was non-significant in the primary model (p = 0.055) and AUP → AIA sat at the threshold under marker adjustment, so the claim that output uncertainty is not tied to identity threat rests on a non-significant coefficient, not a null.
- Retained design authority could not distinguish selecting among AI outputs from constructing one's own criteria, and its links to exploration and pressure did not survive marker adjustment.

## Citation

Gong, W., & Huang, M. (2026). [*Task augmentation and formation concerns in generative AI-assisted design learning: a task–trajectory perspective*](https://doi.org/10.3389/fpsyg.2026.2018930). *Frontiers in Psychology, 17*, Article 2018930.
