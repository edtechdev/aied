---
title: "Exploring Students’ Epistemic Framing During AI-Supported Collaborative Animated Storytelling Design: Association with Mechanistic Reasoning and Creativity"
created: "2026-12-27T04:31:00-05:00"
updated: "2026-12-27T04:31:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/yusuf-epistemic-framing-animated-storytelling-2026.md"]
authors: ["Abdullahi Yusuf", "Mohammad Hamad Al-khresheh", "Mayez Almayez", "Amal Abdullah Aboras", "Hamida Riahi"]
venue: "Journal of Intelligence"
doi: "10.3390/jintelligence14120351"
source_url: "https://doi.org/10.3390/jintelligence14120351"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study, network analysis]
methods: [mixed-methods-research]
discipline: [design education]
level: [undergraduate]
audience: [instructors, researchers]
foundations: [human-ai-collaboration]
pedagogy: [storytelling-in-education, collaborative-learning, creativity]
technology: [generative-ai]
assessment: [rubrics]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Yusuf et al. (2026) analyzed video, screen captures, and [[student-ai-interaction|AI interaction]] logs from 72 Nigerian university students in 24 teams who spent eight weeks building 3D [[storytelling-in-education|animated stories]] about AI ethics in Alice 3D with ChatGPT and Meta AI. Coding of 720 instances identified three epistemic frames: authoritative, evaluative, and exploratory. Teams showing more evaluative and exploratory framing relative to authoritative framing scored higher on mechanistic reasoning and on all four [[creativity|creativity]] dimensions; the balance between the two active frames did not predict creative performance. Sub-scene differences confound task content with fixed order, so they are not developmental.

## Key Findings

1. Coders identified three epistemic frames in teams' talk: authoritative, evaluative, and exploratory.
2. Authoritative framing was the most common, accounting for 43.9% of coded instances.
3. Authoritative framing was prominent in initial ideation, while evaluative and exploratory framing occurred more in certain later sub-scenes.
4. Authoritative and exploratory framing co-occurred most strongly, meaning reliance on AI output often sat beside testing and extending it.
5. Transitions among frames recurred in both directions, refuting any simple shift from authority to inquiry.
6. Teams with more evaluative and exploratory framing relative to authoritative framing had higher mechanistic reasoning and creativity scores.
7. The relative balance between evaluative and exploratory framing was unrelated to creativity and only weakly related to mechanistic reasoning.

## Framing shifted with the task, not with time

Twenty-four [[collaborative-learning|collaborative]] teams of three third-year computer science education students at a Nigerian university built short 3D animations about ethical AI use for incoming undergraduates, over eight weeks, inside a competency-based [[design-education|design education]] curriculum. Narrative content was fixed across four sub-scenes: transparency, bias and fairness, hallucination and reliability, and human agency and responsibility. Students wrote the prompts and decided what to keep, so AI output was advisory material rather than authored content. All teams used free versions of ChatGPT and Meta AI, and the authors report that model versions could not be verified afterward.

Across 720 coded instances, authoritative framing was the most frequent (43.9%), followed by exploratory (34%) and evaluative (22.1%). Authoritative framing, in which students treated AI output as a source of correct answers, dominated initial ideation; evaluative and exploratory framing were more frequent in certain later sub-scenes.

A Markov analysis of 624 transitions found recurrent movement rather than a one-way shift. Authoritative framing persisted most often (0.469), evaluative framing was likelier to move to exploratory (0.411) or authoritative (0.397) framing than to persist (0.191), and exploratory framing moved to authoritative (0.378) about as often as it stayed (0.373). Because the four sub-scenes ran in a fixed order with different topics, content and elapsed time are confounded. The authors read the pattern as context-dependent rather than as growth in epistemic autonomy.

## Frames, mechanistic reasoning, and creative products

To link framing to outcomes, the authors expressed each team's three frame proportions as two balances: evaluative and exploratory framing relative to authoritative framing, and evaluative relative to exploratory framing. Teams with more evaluative and exploratory framing relative to authoritative framing scored higher on mechanistic reasoning (ρ = 0.94) and on every creativity dimension: flexibility (0.71), elaboration (0.58), originality (0.54), and fluency (0.46). Descriptively, the eight teams with low mechanistic reasoning gave 0.59 of their framing to authoritative talk, against 0.26 for the six high-scoring teams.

The balance between evaluative and exploratory framing mattered far less: its association with mechanistic reasoning was weak (0.43) and it was unrelated to creativity. The authors conclude that the consequential distinction is whether students treat AI output as provisional material to examine and develop, not whether critique or experimentation dominates.

Two cautions travel with these figures. Framing and mechanistic reasoning were coded independently but from the same recordings, so the very high correlation probably reflects overlapping evidence as much as a relationship between distinct constructs. And the design had one group with no comparison condition, so these associations cannot be read as effects. Creative performance came from a study-specific [[rubrics|rubric]] informed by the Figural Torrance Tests, scored across eight tasks by evaluators who agreed on 0.88.

## Tensions that produced reasoning

From a register of 96 conflict episodes, the authors selected 48 four-turn episodes, two per team, in which students explicitly questioned or rejected AI suggestions. Three tensions recurred. Authority–agency tension arose when an AI proposal conflicted with the group's intended narrative. Mechanistic–surface tension arose when an attractive visual suggestion, such as a camera angle or transition, broke the causal or spatial logic of the animation. Ethical–functional tension arose when generated characters, claims, or story elements conflicted with fairness, accuracy, or responsibility.

Negotiation and reframing were the common resolutions within these episodes, with negotiation prominent in the middle of the work and reframing later; acceptance was rare. That frequency cannot be generalized, because episodes were selected for conflict, so acceptance may still be common in routine use. The authors also kept negative cases in which students questioned an output but reached no justification or revision, counting an episode as productive only when it produced a reasoned decision or a defensible change. This is the study's clearest evidence for what productive [[human-ai-collaboration|human–AI collaboration]] looks like in a design task, though it describes selected episodes rather than all interactions.

## What this means for practice

- **Instructors.** Judge the reasoning around AI output, not the polish of the product: ask for the justification behind a kept suggestion and the reason for a rejected one.
- **Instructional designers.** Build tasks that force verification and revision of generated content, since more evaluative and exploratory talk was associated with stronger reasoning and more creative group products here.
- **Educational technology developers.** Expect students to oscillate between trusting and testing an assistant inside the same task; make suggestions easy to inspect, edit, and compare rather than final answers.
- **Researchers.** Treat framing and mechanistic reasoning as potentially overlapping measures coded from one record, and use independent measures or a counterbalanced order of topics.

## Limitations

- One Nigerian university, 72 students in a single computer science education cohort, and eight weeks; no comparison group, so no claim about what AI caused.
- The four ethical sub-scenes ran in fixed order and each carried a different topic, so task content and elapsed time are confounded throughout.
- Framing and mechanistic reasoning came from the same recordings, and no discriminant coding check was run, so the 0.94 correlation is probably inflated.
- The creativity rubric was study-specific rather than a standardized Torrance administration, and originality and elaboration had no numerical anchors.
- Conflict episodes were purposively selected (48 of 96 indexed, 50%), the free AI tools' model versions are unverifiable, and no data track whether framing patterns persisted.

## Citation

Yusuf, A., Al-khresheh, M. H., Almayez, M., Aboras, A. A., & Riahi, H. (2026). [*Exploring Students’ Epistemic Framing During AI-Supported Collaborative Animated Storytelling Design: Association with Mechanistic Reasoning and Creativity*](https://doi.org/10.3390/jintelligence14120351). *Journal of Intelligence, 14*(12), 351. https://doi.org/10.3390/jintelligence14120351
