---
title: "From theory to practice: design and preliminary evaluation of a multi-component AI chatbot learning environment for digital intelligence education in primary schools"
created: "2026-12-02T09:17:35-05:00"
updated: "2026-12-02T09:17:35-05:00"
type: article
published: "2026"
doi: "10.1186/s40561-026-00479-5"
sources: ['raw/papers/samat-dq-friend-chatbot-digital-intelligence-primary-2026.md']
confidence: medium
evidence_context: educational
page_kind: [design case]
research_method: [case study]
level: [primary education]
audience: [instructors, curriculum designers]
pedagogy: [constructivist, situated-learning, scaffolding, student-engagement]
technology: [conversational-ai, generative-ai, llm]
assessment: [assessment]
methods: [design-based-research, mixed-methods-research]
foundations: [ai-literacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Samat and colleagues designed DQ Friend, a LINE-based [[conversational-ai|chatbot learning environment]] for digital intelligence (DQ) education in Thai primary schools, and tested it with 60 Grade 6 pupils from nine schools over eight weeks. The design operationalizes [[constructivist|constructivism]], [[situated-learning|situated learning]] and cognitive [[sociocultural-learning|apprenticeship]] in six components, with a Gemini 1.5 Flash [[generative-ai|generative-AI]] coach for on-demand explanation and graduated hints for [[scaffolding|scaffolding]]. Pupils improved from 17.9 to 29.5 points on a 40-item DQ [[assessment|assessment]] averaging an 11.6-point gain and completed 94.3% of missions with no decline over the eight weeks, while help requests fell steadily from 2.3 to 0.8 per mission. Because the study used a one-group pre-test–post-test design with the same test twice and no comparison group, the gains are exploratory evidence of feasibility and promise, not proof of effectiveness.

## Key Findings
1. **Gains were large but uncontrolled.** Total DQ scores rose from 17.87 to 29.45 out of 40, a mean gain of 11.58 points worth more than two standard deviations — far beyond conventional thresholds for a large effect.
2. **Gains were widely distributed, not driven by a few pupils.** 59 of 60 pupils scored higher at post-test; the interquartile range of gains was 7–15 points and only one pupil's score fell (by four points).
3. **Lower scorers gained more.** Gain fell steadily with pre-test score: the lowest, middle and highest pre-test tertiles gained 15.6, 12.2 and 6.9 points respectively, so the program narrowed the gap rather than widening it.
4. **Digital communication lagged.** Its gain (2.43 points) was smaller than the mean of the other three areas by 0.62 points, a significant within-pupil contrast that mirrored its lower mission scores (73.2%).
5. **Engagement held across eight weeks.** Pupils completed 1,132 of 1,200 mission instances (94.3%), weekly completion ranged from 91.1% to 96.7% with no downward trend, and the AI coach saw about four turns per mission throughout.
6. **Scaffolding faded as competence grew.** Help-base requests per mission declined monotonically from 2.3 in week 1 to 0.8 in week 8, while every pupil used the expert consultation at least once.
7. **Satisfaction was high but is not evidence of superiority.** The learning-experience mean was 4.68 of 5 and 98.3% chose 4 or 5 on the overall item, but the authors treat this as end-of-program acceptability inflated by novelty.

## Why a chatbot for digital intelligence

Primary pupils now use games, messaging and social media before schools teach them to do so safely, and the DQ Framework — adopted as IEEE Standard 3527.1–2020 — names eight competence areas schools are expected to cover. The needs analysis here, with 145 Grade 6 teachers surveyed and 15 interviewed, found high perceived need in all four target areas (overall M = 4.38 of 5) set against three recurring barriers: no [[curriculum-design|curriculum]] time to reallocate, materials written for older pupils with abstract vocabulary and adult scenarios, and teachers who reported "learning alongside the students" because digital citizenship was never part of their preparation. A prior cluster-[[rct|randomized trial]] of a digital-citizenship curriculum had raised knowledge and [[self-efficacy]] without changing reported behavior, which is why this study targeted authentic decisions rather than rules. The authors are explicit that [[teacher-role|teachers]] remain the facilitators and that the chatbot is meant to carry individualized dialogue outside class time, not to replace instruction.

## What the design actually did

DQ Friend runs on LINE, the messaging platform most pupils' families already use, so no new app had to be installed. It has six coordinated components: problem scenarios that pose an authentic dilemma, 20 learning missions (five per DQ area) that require a decision and its justification, learning resources, a moderated peer knowledge-exchange group, a generative-AI "expert consultation" coach, and a help base with graduated hints and [[worked-examples|worked examples]] that are withdrawn as competence grows. Each component maps to a named [[pedagogy|pedagogical]] principle: constructivism supplies the cognitive conflict and active construction, situated learning the authentic context and peer community, and cognitive apprenticeship the modeling, coaching and fading. The coach was a Gemini 1.5 Flash model constrained by a system prompt to the four DQ areas, simple Thai, short turns and a closing reflective question, with mission content scripted by the research team rather than generated at run time. Five experts rated the environment 4.62 of 5 overall, though the authors warn that experts reviewing a near-final product at the designers' request tend to rate high.

## What the eight weeks showed

Sixty Grade 6 pupils across nine government schools in Nakhon Phanom completed 20 missions over eight weeks, each area occupying two weeks, with a weekly 60-minute teacher-facilitated group session. Scores rose in all four areas, with digital use the largest gain (3.07) and digital communication the smallest (2.43). [[learning-analytics|Learning analytics]] showed steady completion and a stable coach load, and help requests fell as pupils progressed — the pattern the design intended for [[scaffolding|fading scaffolds]]. Gain was only weakly related to the amount of use: the correlation with missions completed was r = .10 and with time on task r = .13, both compatible with zero, and none of the partial correlations controlling for pre-test score and school reached significance. Pupils described scenarios as situations they or friends had experienced ("that happened to my friend on a game app"), and 10–15% reported technical and language-understanding problems.

## What the results can and cannot support

The authors are unusually disciplined about the inference. A one-group pre-test–post-test design is open to maturation, history, testing and regression to the mean, and because the same 40-item assessment was used twice, part of the gain could be practice or test familiarity. They bound that threat with an eight-week separation, constructed-response items, and a dose–response check a pure practice effect would not predict — but the dose–response check came back near zero, and narrower completion limited what it could detect. Novelty plausibly inflated satisfaction and engagement. The four DQ areas are a purposive subset of the eight-area framework, so a change on this assessment cannot be generalized to overall DQ competence, and determining the added value of the generative-AI component would require a dismantling or comparative design, which the authors leave to future work. For [[ai-literacy|AI literacy]] and digital-citizenship programs, the contribution is the explicit theory-to-component design rationale and a documented account of where it did and did not meet teachers' needs.

## What this means for practice

- **Instructors and curriculum designers.** Build digital-citizenship units around authentic dilemmas that require a decision plus a justification, not rule recitation; the scenarios pupils rated as real were the ones drawn from their own messaging and gaming lives.
- **Instructors.** Pair any out-of-class chatbot with a weekly facilitated peer session. The design kept teachers in the loop precisely because the needs analysis found pupils still need adult regulation and supervision.
- **Designers.** Script mission and scenario content and restrict the model to a narrow domain with a system prompt; the authors treated prompt restriction as one safeguard among several, not a guarantee of age-appropriate output.
- **Administrators.** Treat device access, connectivity and language robustness as deployment conditions, not afterthoughts: 10–15% of pupils hit technical or language problems even on a platform already on their phones.
- **Researchers.** Use a comparison or dismantling design before claiming that a generative-AI coach adds value over the same missions without it.

## Limitations

- **One-group design with no comparison.** Participating schools were unwilling to withhold the program, so gains cannot be attributed to the intervention rather than maturation, history or testing.
- **Same test administered twice.** The 40-item assessment was not paralleled, so practice and test-familiarity effects remain a live alternative explanation; the null dose–response result weakens the learning interpretation.
- **Partial DQ coverage.** Only four of eight framework areas were taught (identity, use, safety, communication), so results do not generalize to overall DQ competence.
- **Narrow, non-random sample.** 60 Grade 6 pupils (attrition 6.25%) in nine schools in one north-eastern Thai province, with no a priori power analysis; 64 pupils were enrolled and 60 completed both assessments.
- **[[self-report-measures|Self-reported]] transfer.** Accounts of transfer to pupils' own online practices come from focus groups and interviews, not observed behavior, and the monitoring record does not establish how often chatbot conversations were reviewed or how many responses were flagged.
- **Novelty and satisfaction confounds.** High satisfaction and stable engagement are interpreted cautiously because a novel technology can inflate both.

## Citation

Samat, C., Kanjug, I., Wattanachai, S., Vongthatam, P., Singha, P., & Kwangmuang, P. (2026). [*From theory to practice: design and preliminary evaluation of a multi-component AI chatbot learning environment for digital intelligence education in primary schools*](https://doi.org/10.1186/s40561-026-00479-5). Smart Learning Environments. https://doi.org/10.1186/s40561-026-00479-5
