---
title: "From Practice Partner to Co-Learning: Designing Role-Fluid AI Partnership for Skills Development"
created: "2026-11-30T06:20:33-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Ke, F.", "Zhang, N.", "Kim, C.", "Barrett, A.", "Shin, R.", "Mondol, T. C.", "Yuan, X.", "Whyte, J."]
published: "2026"
venue: "Proceedings of the International Conference of the Learning Sciences 2026, 1728-1732"
sources: ['raw/papers/ke-role-fluid-ai-partnership-skills-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [case study, system development]
page_kind: [framework, implementation]
level: [higher ed]
audience: [instructors, faculty developers, instructional designers, researchers]
discipline: [teacher education, nursing education, learning sciences]
technology: [generative-ai, llm, rag, simulating-students, simulation, virtual-and-augmented-reality]
assessment: [learning-gains, self-report-measures]
methods: [mixed-methods-research, qualitative-research, usability-research, ai-assisted-educational-research]
pedagogy: [pedagogical-partnerships, experiential-learning, professional-training, self-efficacy]
foundations: [human-ai-collaboration, cognitive-offloading, learning-design, theory-development-aied]
ethics: [trust-calibration]
connected_concepts: [human-ai-collaboration, simulating-students, pedagogical-partnerships, professional-training, self-efficacy, cognitive-offloading, trust-calibration, learning-design, mixed-methods-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Ke and colleagues propose ALPHA, a [[learning-design|design model]] for an AI partner that changes stance mid-encounter: sometimes the virtual student or patient a novice works on, sometimes a co-analyst who asks the novice to explain their reasoning. The model couples LLM-generated personas with agent-based modeling and was instantiated in three settings — a multiuser teaching [[simulation|simulation]], a VR transitional-care simulation, and collaborative coding of a multimodal [[qualitative-research|qualitative]] dataset. Only the teaching case tested outcomes: 37 [[teacher-education|preservice teachers]] gained on a 10-item scenario-based knowledge and skill test and more on teaching [[self-efficacy|self-efficacy]] across two sessions. That supports feasibility with preliminary gains, not an effect against a comparison condition, and the distinction is what the paper is most useful for.

Research on [[human-ai-collaboration|human–AI collaboration]] has mostly been organized around decision support: how a person and a model divide an analytical task, and how the person calibrates dependence on the answer. What an AI partner should be when the target is the novice's own skill rather than the quality of the joint product is a separate design question, and a harder one, because it cannot be answered by measuring task output alone. Tutoring systems generally hold one stance for the duration of a session — instructor, assistant, or tool — while [[professional-training|professional preparation]] asks a learner to move between being corrected, being practiced on, and reasoning as a peer.

## Key Findings

- **The contribution is a model, and only one of its three instantiations was tested for outcomes.** ALPHA — Adaptable (AI) Learning Partner for Human Advancement — has three modules: domain-specific adaptation that fine-tunes pretrained models such as GPT-4 and Gemini 2.5 on curated transcripts and persona libraries; roles-and-traits modeling; and dynamic state tracking across iterations. Of the three domains, only teaching has pre/post data.
- **Preservice teachers improved on a scenario-based test, and improved more on confidence.** 37 preservice secondary mathematics and science teachers completed two sessions of about two hours each in a multiplayer OpenSimulator world populated by [[simulating-students|virtual student agents]]. On a 10-item scenario-based teaching knowledge and skill test they gained modestly, and on a teaching self-efficacy survey the gain was larger.
- **Talk moves shifted toward the target practices, without a reported effect size.** Behavioral analysis against benchmark datasets from expert in-service teachers showed participants enacting and refining productive discourse strategies with the agents.
- **The nursing case produced usability evidence, not learning evidence.** Four practicing nurses took part in an initial user test of the VR transitional-care simulation: a one-hour session with observations and pre- and post-session reviews, analyzed thematically. Perceptions of the virtual standardized patients were positive, and participants asked for clearer patient-analytics presentation and a more intuitive interface to support reflection in action.
- **In the coding case the AI partner was stable where humans are flexible, and rigid where humans adapt.** Three student researchers and their AI partners coded the same benchmarking subset independently, then explained their reasoning and reconsidered their codes after seeing a peer's. AI coders standardized coding segments instead of ranging from phrases to extended passages, and struggled to shift interpretive perspective between a focal participant and their interlocutor. They were more systematic in inductive and deductive coding, brought in broader contextual knowledge, were less influenced by others' codes, and revised their initial decisions less often.
- **Participants named the channels the simulations lack.** The virtual students had no nonverbal cues, restricted short-term memory in extended conversations, and no agent-to-agent interaction, which ruled out simulating a group discussion.

## Three cases, three different claims

The teaching case reports t(35) = 2.40, p = .02, Cohen's d = 0.40 on the scenario-based test (α = 0.79) and t(35) = 4.48, p < .001, d = 0.74 on the self-efficacy survey (α = 0.90).

A multiple-case, [[mixed-methods-research|mixed-methods]] design buys breadth of context at the cost of depth in any one. The three instantiations differ not only in domain but in what was measured: a pre/post test in teaching, a usability test in nursing, and an agreement-and-revision analysis in qualitative coding. Read together they support a claim about feasibility — that a role-fluid partner can be built and run in three very different practice settings — and a narrower claim about gains, confined to the one case with an outcome instrument.

That instrument is a 10-item scenario test, which registers a shift in facility with the scenarios it samples and cannot say much about whether responsive teaching transferred to a classroom. The self-efficacy gain, d = 0.74, is close to twice the knowledge and skill gain, and it is [[self-report-measures|self-reported]]: the familiar pattern in which a novel rehearsal experience raises confidence faster than competence. A reader who takes the larger number as the headline is measuring the wrong thing.

The design also has no comparison condition. Two sessions of simulated practice, with or without role fluidity, would be expected to move a pre/post score; the study cannot separate the model's contribution from rehearsal, test exposure, or the expectation of improvement that comes with being studied.

## Where role fluidity met its limits

The model's central move is that the partner's stance is not fixed. It can be a practice partner, holding a role the novice must respond to and giving real-time feedback inside the encounter, or a learning partner, navigating the same problem collaboratively. That fluidity is expressed through style, tone, content, and behavioral focus, and each case operationalized it differently: trait and state variation in the virtual students (baseline understanding, affective states from bored to fed up, and memory decay as a forgetting rate); patient attributes retrieved from a curated case library in the VR simulation; and inductive, deductive and analogical reasoning types in the coding agents.

The [[pedagogical-partnerships|partnership]] is meant to work against [[cognitive-offloading|cognitive offloading]] rather than enable it, which is where the [[trust-calibration|appropriate reliance]] literature enters. The partner is supposed to prompt the novice to explicate knowledge, articulate reasoning, and reflect on a decision, so that reliance stays calibrated to what the novice can actually judge. Case 3 is the clearest instance of that principle becoming a procedure: code independently, explain your reasoning, see a peer's codes whether human or AI, then reconsider without coercion.

The result complicates the design story. The AI coders' reluctance to be moved by a peer's rationale is a defense against drift and, at the same time, a limit on co-learning: an agent that will not revise is not learning with you, however knowledgeable its first pass. The authors read this as complementary, with the AI as a stable, knowledge-rich reference point against human adaptability. It reads equally well as a warning that the co-learning half of the model is the half current models do poorly — they select an interpretive frame badly and defend it well. That reading fits the design needs the authors draw out: greater interactional realism, adaptive reasoning flexibility, and interpretable feedback.

## What this means for practice

- **Instructors and simulation designers.** Budget repeated sessions rather than a single demonstration. The one case with measured gains used two sessions of roughly two hours, and the qualitative data suggest the agents' short memory made long conversations degrade — plan a scenario length the agent can hold.
- **Teacher educators.** Treat the virtual student as rehearsal for discourse moves, and review the talk-move data afterward. The benchmark comparison is what turned a simulation session into evidence about practice rather than a feeling of having practiced.
- **Designers of AI co-analysis tools.** Build the explain-then-see-a-peer's-codes step into the workflow. It is cheap, it is where appropriate reliance was actually operationalized, and it leaves a record of reasoning a supervisor can review.
- **Clinical and professional educators.** Run the small usability test before the outcome study. The nursing case produced its most actionable findings — patient analytics and interface clarity — from four practitioners in a one-hour session.
- **Evaluators.** Report which instantiation was measured and with what instrument. A pre/post gain in one of three cases is a feasibility signal, and labeling it as an effect invites a replication that will not arrive.

## Limitations

- The teaching case is a single-group pre/post design with no comparison condition and no delayed post-test, so gains cannot be attributed to role fluidity rather than to rehearsal, test exposure, or expectancy.
- The 37 preservice teachers came from two public state [[higher-ed|universities]]; nothing in the design supports generalization to other preparation programs.
- The 10-item knowledge and skill test has limited resolution, and the self-efficacy measure is self-report, so the two outcomes are not equally informative about teaching capability.
- The nursing case rests on four practicing nurses in one-hour sessions and reports perceptions and usability, with no learning outcome.
- The coding case had three student researchers, and the paper describes the agreement, disagreement and revision analyses qualitatively rather than reporting their coefficients, so the stability claim rests on description.
- Role fluidity is specified in the architecture and observed in implementation but never manipulated, so the central design proposition — that shifting stance produces learning that a fixed-stance partner would not — remains untested inside this study.

## Citation

Ke, F., Zhang, N., Kim, C., Barrett, A., Shin, R., Mondol, T. C., Yuan, X., & Whyte, J. (2026). *From Practice Partner to Co-Learning: Designing Role-Fluid AI Partnership for Skills Development*. *Proceedings of the International Conference of the Learning Sciences 2026*, 1728–1732.
