---
title: "Level Up Learning: Evaluation of Support Provided by Embodied Artificial Intelligence in a Gamified 3D Educational Environment"
created: "2026-12-22T06:03:28-05:00"
updated: "2026-12-22T06:03:28-05:00"
published: "2026-12-19"
type: article
authors: ["Niki Eleni Ntagka", "Konstantinos Sakkas", "Christos Notis", "Vasileios Aspiotis", "Nikolaos Giannakeas", "Alexandros T. Tzallas", "Andreas Miltiadous"]
venue: "Electronics, 15(24), 5972"
doi: "10.3390/electronics15245972"
source_url: "https://doi.org/10.3390/electronics15245972"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, rct]
discipline: [learning sciences]
level: [primary education]
audience: [instructors, researchers, educational technology developers]
pedagogy: [scaffolding, game-based-learning]
technology: [conversational-ai, pedagogical-agent, generative-ai]
assessment: [learning-gains]
ethics: [privacy]
sources: ["raw/papers/ntagka-embodied-ai-gamified-3d-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
connected_concepts: [conversational-ai, game-based-learning, generative-ai, intelligent-tutoring, learning-gains, pedagogical-agent, privacy, quantitative-research, rct, scaffolding, self-report-measures, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ntagka et al. (2026) ask whether access to an ecosystem of four [[conversational-ai|embodied conversational AI agents]] changes what sixth-grade students achieve and report in a [[game-based-learning|gamified 3D environment]]. In a [[rct|randomized two-group comparison]], 40 students aged 11 to 12 answered the same 200 mathematics and language questions across 20 levels, with one group able to talk to [[pedagogical-agent|pedagogical agents]] built on [[generative-ai|generative models]] and the other working in an otherwise identical environment. Accuracy was higher with AI access, yet after adjustment the advantage held only in Levels 7 through 10 and came with longer response times. The AI group rated perceived usefulness and engagement more highly, although the study's own scales showed low internal consistency and no pre-test or retention test was administered. The authors present the result as support for task performance under [[scaffolding|scaffolded]] guidance, not evidence of [[learning-gains|learning gains]], and their [[quantitative-research|quantitative]] design, including [[privacy|privacy]] provisions for minors' voice data, is as informative as the effect itself.

## Key Findings
1. Students with access to the agent ecosystem answered more questions correctly overall than students without agents.
2. The adjusted accuracy advantage appeared only from Level 7 onward, not on Levels 1 through 6.
3. The pattern held in both mathematics and language, with no significant condition-by-domain interaction.
4. Students with AI access took longer to answer, and the gap opened at the third level.
5. Quiz-assistant use was optional and self-selected, so the trial tested access to the ecosystem rather than the effect of talking to an agent.
6. Students with AI access rated perceived usefulness and engagement higher; ease of use, enjoyment, and satisfaction did not differ.
7. Open-ended comments differed: the no-AI group praised the game, the AI group praised help and social presence.

## What the randomized comparison showed
The trial ran in one Greek [[primary-education|primary school]], one desktop session per child. Both conditions shared the 3D space, question bank, scoring, and progression, so unlike most [[intelligent-tutoring|intelligent tutoring]] trials the only difference was access to four agents: a navigation guide, two subject tutors, and a quiz assistant. In the binomial GEE the condition-by-level interaction was significant (χ2(9) = 77.34, p < 0.001): adjusted contrasts were null at Levels 1 through 6 and favored the AI group at Level 7 (OR = 1.96, 95% CI [1.29, 2.96]), Level 8 (OR = 2.14, 95% CI [1.44, 3.17]), Level 9 (OR = 1.83, 95% CI [1.25, 2.68]), and Level 10 (OR = 2.44, 95% CI [1.61, 3.67]). A cross-classified model with participant and item intercepts and 100,000 participant-level randomization tests reproduced these contrasts. Mean accuracy was 71.05% versus 78.80% in mathematics, 68.70% versus 78.50% in language, and response times were longer at Levels 3 through 10.

## How the agents were designed to help
The characters ran on the Convai SDK with Gemini 3.1 Flash-Lite, Deepgram speech recognition, and Greek output, with long-term memory disabled. Students began each exchange by approaching a character and pressing a key, then steered it, asking for repetition, simpler wording, or another example. The quiz assistant is the pivotal case: it could explain concepts, pose guiding questions, and give analogous examples, but was instructed not to reveal the answer, solve the active exercise, or confirm a choice before submission. That is an attempt at [[scaffolding]] inside a [[game-based-learning|game loop]], keeping the answer with the student while making help available at the point of difficulty. Supervisors observed no breaches, though conversations were not recorded or audited. Only quiz-assistant use was logged, in 1089 of 4000 AI-condition responses (27.23%); accuracy was higher with recorded use (84.66%) and without it (76.40%) than in the no-AI records (69.88%), so the authors warn this gain cannot be read as the assistant's effect.

## What students reported, and how far it can be trusted
Perceptions came from a study-specific instrument of 19 common items on a five-point scale plus five items for the AI group; its reliability is why the authors call these results exploratory. Perceived usefulness rose from 3.45 to 4.08 (Hedges' g = 1.36) and engagement from 3.53 to 4.06, but Cronbach's alpha reached only 0.699 for engagement and 0.602 for usefulness, with enjoyment at 0.396; on these [[self-report-measures|self-report]] dimensions the usefulness gap is not a difference in a reliably measured construct. The five agent-specific items, answered only by the AI group, averaged 3.99 (SD = 0.60), alpha 0.792, and the single-coder reading of open-ended answers matched: 8 of 20 no-AI students named play and gamification, while 8 of 20 AI-supported students named help and hints. Because both groups used the same gamified shell, the authors suggest this may explain the flat enjoyment and satisfaction ratings. Nothing here separates avatar presence from guidance, and no headsets were used, so [[virtual-and-augmented-reality|VR]] claims remain outside the evidence.

## What this means for practice
- **Instructors.** Offer agents as a supplementary layer of hints, keep the obligation to answer with the student, and budget extra time.
- **Instructional designers.** Write the ban on answer disclosure into the agent's role and place help where tasks get hardest.
- **Educational technology developers.** Log each agent's use and response latency separately, and give teachers a dashboard showing where help was sought, which [[educational-technology-developers|teams building educational tools]] should document.
- **Assessment designers.** Report quiz accuracy as task performance only; without pre-test and delayed measures it cannot carry a learning claim.
- **Researchers.** Compare embodied with text-only and human-guided conditions, and use validated perception scales.

## Limitations
- The sample was 40 students from one Greek school, with no baseline assessment, so chance imbalances in prior achievement cannot be excluded.
- There was no pre-test, post-test, or delayed test, so performance differences cannot be read as retention.
- The four agents were evaluated as one ecosystem, with no text-only or human-guidance comparator, so embodiment is untested.
- Response time bundled thinking, speaking, waiting for the model, and listening, and agent latency went unrecorded.
- The questionnaire was newly written with weak internal consistency, the qualitative coding had one rater, and trust and overreliance were not measured.

## Citation

Ntagka, N. E., Sakkas, K., Notis, C., Aspiotis, V., Giannakeas, N., Tzallas, A. T., & Miltiadous, A. (2026). [Level Up Learning: Evaluation of Support Provided by Embodied Artificial Intelligence in a Gamified 3D Educational Environment](https://doi.org/10.3390/electronics15245972). Electronics, 15(24), 5972.
