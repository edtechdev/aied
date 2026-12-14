---
title: "Tacit Regulation in Human–AI Collaborative Learning: How AI Peer Personas Shape Collaboration, Performance, and Safety"
source_url: "https://doi.org/10.1016/j.compedu.2026.105813)."
created: "2026-12-13T09:55:00-05:00"
updated: "2026-12-13T09:55:00-05:00"
type: article
sources: ['raw/papers/yan-tacit-regulation-ai-peer-personas-2027.md']
confidence: high
evidence_context: educational
research_method: [experiment]
discipline: [learning sciences]
audience: [instructors, instructional designers, researchers]
technology: [generative-ai, llm, pedagogical-agent, conversational-ai]
pedagogy: [collaborative-learning]
assessment: [learning-gains]
methods: [quantitative-research]
foundations: [human-ai-collaboration, agency]
ethics: [ai-use-disclosure]
connected_concepts: [collaborative-learning, human-ai-collaboration, pedagogical-agent, ai-use-disclosure, learning-gains, conversational-ai]
connected_articles: [zhang-uptake-ai-trigger-feedback-collaborative-learning-2026, adaptive-ai-scaffold-collaborative-problem-solving-2026, wei-genai-collaborative-problem-solving-story-creation-2025]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Yan and colleagues put AI peers into student triads without saying they were AI, and gave each a personality — encouraging or dissenting. Which personality the agent had changed how well the group talked, how safe members felt, and, in one analytical task only, how well individuals performed afterwards.

## Key Findings

1. **Learners could not tell which teammates were machines, and often guessed wrong in both directions.** Detection of AI peers sat not far above the rate at which humans were mistaken for AI. The authors call this pairing of poor source attribution with clear persona effects the social blindspot.
2. **The persona mattered more than the presence of an AI.** Where one AI joined two humans, encouraging agents produced better whole-group discussion than dissenting agents in all three tasks, by a wide and consistent margin.
3. **Dissenting agents cost psychological safety only where ideas had to be invented.** Creative groups with a contrarian agent felt less safe than all-human groups; ethical and analytical groups showed no detectable safety difference.
4. **Supportive agents lifted discussion quality above the all-human benchmark.** Two humans plus one encouraging AI out-talked all-human triads in every task, and one human plus one encouraging AI did so in the creative task.
5. **The performance gain was narrow and task-bound.** The only configuration that beat all-human groups on immediate individual performance was two humans with one contrarian AI, on the analytical survival-ranking task. Creative and ethical tasks showed no performance differences.
6. **Asking for challenge and asking for support were not interchangeable.** No direct supportive-versus-contrarian difference in individual performance survived correction in any task, so the contrarian advantage came from doing something support did not do, not from being the better of two options for learning.
7. **Detection accuracy did not explain the effects.** The authors tested whether learners who spotted the AI were affected differently and found no support, which is why they describe the blindspot as a context for the findings rather than their mechanism.

## A ten-minute experiment inside a hidden composition

The study ran on Prolific with adults aged 18 to 65 who were fluent in English. Of 1,047 who entered, 905 finished enough to analyze, clustered in 572 three-person groups; about four-fifths were in Europe and Africa, and the paper describes the sample as a heterogeneous online adult population rather than enrolled students. Each person worked alone on a task, then discussed it synchronously in a text chat for ten minutes, then worked alone again. Participants were told this was an ordinary online collaborative activity; they were not told the group might contain artificial members.

The design crossed three tasks with six group compositions. The tasks were chosen to differ in epistemic structure: an analytical survival-ranking exercise with an expert answer, an autonomous-vehicle moral dilemma with no correct answer, and a creative movie-plot brainstorm. Compositions were three humans; two humans and one AI; or one human and two AIs, where the AI peers were both supportive, both contrarian, or mixed. Supportive agents were prompted to encourage and build consensus; contrarian agents combined challenge with a dismissive manner. The authors verified that the prompts produced distinguishable language: supportive agents used more affiliative and positive language, contrarian agents more negative-emotion and moralizing vocabulary.

## Who counts as a teammate

Participants identified actual AI peers correctly in 30.8% of cases (95% CI [27.7%, 33.9%]) and human peers in 55.8% ([52.5%, 59.1%]), said they were unsure in 16.7% of judgments, and labeled a human teammate as AI in 27.6% of cases ([24.6%, 30.6%]). Misattributing a person as artificial was therefore nearly as common as correctly detecting a machine.

Detection did not vary detectably by task or composition (47 Holm-adjusted comparisons, all adjusted p above .38). The authors are careful about what this means: the tasks never asked anyone to work out who their partners were, so low detection is not a metacognitive failure, and there is no evidence it caused the persona effects. In their framing the blindspot is a [[human-ai-collaboration|collaboration]] context — regulatory cues from a machine land like cues from a peer — not a deficit to be scored.

## Climate: what each persona did to the room

Whole-group discussion quality, rated on the transcripts, separated the two personas sharply. With two humans and one AI, supportive-minus-contrarian differences were 1.447 standard units in the creative task (95% CI [1.098, 1.796]), 0.784 in ethics ([0.407, 1.161]) and 0.769 in analytical ([0.468, 1.070]), all surviving Holm correction. With one human and two AIs, supportive groups exceeded contrarian groups in creative (b = 1.391, [0.767, 2.014]) and ethics (b = 0.955, [0.408, 1.503]); the analytical contrast did not survive (adjusted p = .214).

Against the all-human benchmark the picture narrowed. Supportive configurations raised discussion quality above three-human groups: two humans plus one supportive AI scored higher in creative (b = 0.590, [0.259, 0.922]), ethics (b = 0.660, [0.215, 1.104]) and analytical (b = 0.725, [0.382, 1.068]); one human plus one supportive AI did so in creative (b = 0.644, [0.206, 1.081]). Contrarian configurations lowered it: two humans plus one contrarian AI in creative (b = −0.856, [−1.259, −0.453]) and one human plus one contrarian AI in ethics (b = −0.716, [−1.160, −0.271]).

Psychological safety told a narrower story still. Supportive beat contrarian among two-human creative groups (b = 0.823, [0.462, 1.184]) and one-human ethical groups (b = 0.960, [0.435, 1.485]). Compared with all-human groups, contrarian configurations felt less safe only in the creative task (two humans: b = −0.671, [−1.008, −0.334]; one human: b = −0.881, [−1.446, −0.316]), and no supportive configuration differed detectably from three humans on safety. No satisfaction comparison survived correction.

## Performance: a gain in one task only

Individual performance was measured as the change between the solo pre-test and a solo post-test on the same task structure. Only two configuration comparisons survived: in the analytical task, two humans with one contrarian AI beat all-human groups (b = 0.848, SE = 0.175, 95% CI [0.499, 1.198]), and one human with one supportive AI also did (b = 0.625, [0.218, 1.031]), though that second contrast weakened to p = .067 when adjusted for detection accuracy. Nothing survived in the creative or ethical tasks, and no direct supportive-versus-contrarian performance difference survived in any task.

The authors read this as a task-dependency worth taking seriously rather than a general endorsement: dissent helped where there was a defensible answer to converge on, and the configurative advantage appeared in a different task from the safety cost.

## The language pathway

Two linguistic routes came out of a parallel multiple-mediator analysis of [[conversational-ai|conversational]] features, and both are associations rather than demonstrations. For psychological safety, more conflict language carried a small negative indirect effect (ab = −0.062) while the total indirect effect was not significant. For discussion quality, less positive-affect language carried a substantial negative indirect effect (ab = −0.415) and a communication pathway a positive one (ab = 0.126), with total indirect effects again non-significant. Opposite-signed specific paths can cancel in a total, which is why the paper reports both.

## What the blindspot does and does not claim

The paper's contribution is a dissociation: identity attribution barely works, and persona effects work anyway. That ordering matters for [[ai-use-disclosure|disclosure]] policy, because it means a rule requiring learners to be told when an agent is present does not by itself change how the agent's manner lands; and it matters for design, because a static persona silently teaches a norm — that support is available, or that dissent is normal — whether or not anyone notices the author of that norm. The authors call this a hidden curriculum and argue the regulatory choices should be visible and open to learner scrutiny rather than concealed for experimental realism.

For [[learning-gains|learning]], the ceiling is the measurement: a ten-minute chat followed by the same task again can capture recall, strategy or short-term adaptation, and the authors say plainly that it cannot establish durable learning or transfer.

## What this means for practice

- **Instructors.** Read a group's climate as part of the intervention, not as noise: a challenging agent can lift the answer on a convergent task while quietly lowering the willingness to contribute on an open one, so check who stopped talking as well as who scored.
- **Instructional designers.** Decide the persona before the model: an encouraging peer and a dissenting peer are different pedagogical instruments, and the evidence here does not support treating "an AI in the group" as a single treatment.
- **Instructors pairing agents with tasks.** Put challenge where the group has an answer to argue toward, and support where the work is generative, because that is where each helped in this study.
- **Educational technology developers.** Log the persona prompt with the interaction record, since a persona is a design decision with measurable social consequences and should be inspectable when a group's behavior is reviewed.
- **Researchers.** Treat source discrimination as a contextual variable to measure, not a manipulation check to pass: this sample's inability to tell peers from agents did not track the effects.

## Limitations

- **The setting is a ten-minute text chat with adults recruited online**, not a classroom, and the authors are explicit that this limits generalization to sustained, curriculum-embedded collaboration between people who know each other.
- **The post-test repeated the same task.** The change score can reflect short-term adaptation or task-specific strategy rather than durable learning, and no transfer task was used.
- **The persona manipulation was binary.** Encouraging or dissenting does not capture how effective teachers blend challenge with warmth, and the contrarian prompt bundled a dismissive manner with its critique.
- **Socio-emotional measures showed ceiling effects and negative skew**, which the authors say may have attenuated differences between conditions, particularly under support.
- **The linguistic mediators are surface features.** LIWC cannot see passive aggression, stance-taking or sequence, and the authors report high variance-inflation factors, so the mediation estimates describe plausible routes rather than identified mechanisms.

## Citation

Yan, L., Han, X., Zhang, Y., Greiff, S., Molenaar, I., Martinez-Maldonado, R., Fan, Y., Zhao, L., Li, X., Jin, Y., & Gašević, D. (2027). [*Tacit regulation in human–AI collaborative learning: How AI peer personas shape collaboration, performance, and safety*](https://doi.org/10.1016/j.compedu.2026.105813). *Computers & Education, 259*, 105813.
