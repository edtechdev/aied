---
title: "Orchestrating scaffolding AI agents: How delivery order shapes learning in problem-solving tasks"
created: "2026-12-04T08:02:18-05:00"
updated: "2026-12-04T08:02:18-05:00"
type: article
published: "2027"
doi: "10.1016/j.compedu.2026.105802"
sources: ['raw/papers/kozachek-orchestrating-scaffolding-ai-agents-order-2027.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
discipline: []
level: [higher ed]
audience: [instructors, instructional designers, researchers]
pedagogy: [scaffolding, metacognition, problem-solving, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
assessment: []
methods: [quantitative-research]
institutions: []
ethics: []
foundations: [theories-and-frameworks]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Kozachek and colleagues randomized 192 [[higher-ed|higher education]] students and recent graduates into a single concept-mapping session on a fictional market-entry standard. One group worked with a generic [[agentic-ai|AI agent]] answering questions directly; two others worked with a four-agent [[scaffolding|scaffolding]] system delivering the same conceptual, procedural, strategic, and metacognitive support, differing only in whether the [[metacognition|metacognitive]] scaffold opened or closed the sequence. Only the metacognitive-first order raised test scores above baseline, and metacognitive-last did no better than the plain [[conversational-ai|chatbot]]. With intensity, turn limits, and adaptivity constant across both orchestrated arms, the authors locate the difference in when support arrived, not how much.

## Key Findings

1. **Only the metacognitive-first order produced measurable learning.** Mean gain was 0.61 points on the six-item test, against 0.06 with metacognition last and 0.03 with the generic agent, with no significant pre-test difference between groups.
2. **Metacognition last was indistinguishable from no scaffolding.** Four specialists in that order added nothing over a chatbot answering questions.
3. **The contrast held intensity fixed.** Both orchestrated arms ran the same four agents at the same high intensity, for four rounds, with the same turn ceiling.
4. **Reported cognitive load did not move.** Intrinsic, extraneous, and germane load were statistically indistinguishable, so the gain reflects neither harder work nor easier processing.
5. **Novices carried the effect.** Participants with two or more wrong pre-test answers gained more than the rest everywhere, and by the widest margin under metacognitive-first.
6. **Map output and tested knowledge came apart.** In the metacognitive-last arm, learners who added more concepts also learned more; under metacognitive-first the two were unrelated.

## What the study actually measured

The experiment enrolled 192 adults aged 18 to 29 (mean 24.9), recruited through Prolific and randomized by hash to three arms of 64. Six three-option items, given before and after the mapping rounds, produced the outcome: post-minus-pre gain. Pre-test scores ran high, with 23 to 30 participants per arm at the maximum beforehand.

The task was concept mapping in a scenario built for the study: a German software startup entering a foreign market under "Adaptive Market Gatekeeping," a fictional construct no outside source could supply. Participants built maps with labeled nodes, edges, and at least six connections, over a baseline round with no agent and four rounds of up to five exchanges. A lead agent fixed which mechanism ran in which round; four sub-agents held conceptual, procedural, strategic, and metacognitive roles, writing each reply from the current map and from an expert-map comparison. The control was a [[rag|retrieval-augmented]] agent answering questions from the same materials. Intensity stayed high in both orchestrated arms.

Analysis of variance on gain gave F(2, 189) = 4.113, p = .018, ηp² = .042. Tukey comparisons put metacognitive-first 0.58 points above the generic agent (p = .031, d = 0.44) and 0.55 above metacognitive-last (p = .044, d = 0.41); metacognitive-last and generic did not differ (p = .990, d = 0.03). Metacognitive-first also began from the lowest pre-test mean, leaving regression toward the mean as a rival account of the raw gain; an item-level mixed-effects logistic model adjusting for pre-knowledge and [[item-response-theory|item difficulty]] returned OR = 1.62 against the generic agent (p = .007), OR = 1.88 against metacognitive-last (p < .001), and OR = 0.87 for metacognitive-last against generic (p = .38). Paired tests showed pre-to-post improvement only under metacognitive-first, t(63) = 3.303, p = .002.

## Why sequencing rather than intensity is the variable that moved

Scaffolding research usually treats support as a dial: high intensity means directive steps, medium means general prompts, low means open questions; [[adaptive-learning|adaptive learning]] research mostly concerns turning that dial down as competence grows. Here it was pinned at the top in both orchestrated arms, and every reply was regenerated from the learner's map state. Only the order of one agent among four moved.

If splitting support into four specialists were the active ingredient, metacognitive-last should have beaten the chatbot, since it had all four. It did not; the mechanism set, in the wrong order, performed like generic [[generative-ai|generative AI]] assistance.

The obvious rival is attention: whoever speaks first gets heard, and the first agent in each arm did produce the largest concept-map growth (2.84 concepts under metacognitive-first, 2.53 under metacognitive-last). Yet gains appeared only where that first voice was the metacognitive one. That rules out pure first-position salience, though not placement generally, since "metacognitive first" and "metacognitive not last" are the same condition when only two orders are run.

## What a metacognitive-first order implies about how learners spend effort

In the metacognitive-first arm, the opening turn asks about process: how the learner's thinking has changed, where confidence is thin, what shift they have noticed. The conceptual agent at high intensity points at a missing relation and asks how it fits. A learner meeting the process question states criteria before being told what is wrong; one meeting the map-gap question is handed a to-do list.

The authors' reading follows [[self-regulated-learning|self-regulated learning]] research: planning and monitoring prompts set goals that later content help can be judged against, so the same conceptual scaffold lands differently once a learner has committed to a standard. That is interpretation, not measurement.

The one empirical trace is a dissociation. In the metacognitive-last arm, concept map growth correlated with knowledge gain (r = .366); under metacognitive-first it did not (r = −.089), while total map output barely differed (11.61 against 10.23 concepts per session). The authors read this as learning coming loose from artifact production. A duller reading also fits: when scaffolds are driven by comparison with an expert map, adding nodes is the visible game, and early process prompts may have pulled effort from volume without deepening anything.

Novices point the same way, out-gaining advanced learners across the sample (Hedges g = 1.301) and most strongly under metacognitive-first (g = 1.633). With 20 to 27 novices per arm and a non-significant interaction, that is a hypothesis about who benefits, not a finding.

## What four role-conditioned prompts can and cannot stand in for

The agents are [[llm|language models]] conditioned on a role, with fixed scope, under a policy that decides order and intensity for them. They do not plan their own sequences or set goals, and the authors say so. That thinness is what makes the design work: had the agents negotiated, order would have been their outcome rather than a variable. Fixing the policy turns a system property into an instructional one, which connects the result to [[intelligent-tutoring|intelligent tutoring]] — it is evidence about an authored tutoring policy, not autonomous [[pedagogy]].

Nor can it say anything about systems choosing their own order, or about whether the four-way split is the right one rather than a convenient one. The comparison agent is stronger than a bare chatbot, retrieval-grounded and aware of the current map, so the contrast is conservative.

## What this means for practice

- **Instructors.** Open an AI-supported task with a short process prompt — what the student already knows, how they will check progress — before content help is turned on, and treat end-of-task reflection as a weaker move.
- **Designers of AI tutors.** Make delivery order a configurable policy that gets tested, not an emergent property of whichever agent activates first.
- **Platform teams.** Log which mechanism spoke at each turn, so an ordering effect can be found in deployment, not only in trials.
- **Researchers.** Counterbalance orderings instead of running the two extremes, and add a delayed post-test; both the mechanism and the durability of the gain remain open.
- **[[teacher-role|Teacher]] educators.** Teach sequencing as part of [[ai-literacy|AI literacy]] for teaching: the consequential decision here was not which support to offer but when to offer it.

## Limitations

- One 45-minute session with an immediate post-test and a paid Prolific panel rather than a course cohort; retention is untested.
- Six items with pre-test scores near the ceiling leave little headroom, so gain scores turn on a handful of items.
- Most participants reported low or very low confidence with concept mapping, and the fictional scenario blocked outside knowledge; internal validity is protected at the cost of generalization.
- Only two orders were run, so the metacognitive mechanism cannot be separated from the first position it held; the authors name the missing design, a Latin square across the 24 orderings.
- The agents instantiate a deliberately simplified notion of agency, so results speak to delivery policy, not to systems that decide their own sequence.
- The novice analysis rests on 20 to 27 learners per arm with a non-significant interaction; the study was powered for medium overall effects, not subgroup differences.

## Citation

Kozachek, D., Göldi, A., Janson, A., Li, M. M., & Leimeister, J. M. (2027). [*Orchestrating scaffolding AI agents: How delivery order shapes learning in problem-solving tasks*](https://doi.org/10.1016/j.compedu.2026.105802). Computers & Education, 258, 105802.
