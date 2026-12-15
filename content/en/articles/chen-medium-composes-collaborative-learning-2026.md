
---
title: "When the Medium Composes: Generative AI and the Substrate of Collaborative Learning"
created: "2026-12-15T10:02:30-05:00"
updated: "2026-12-15T10:35:30-05:00"
type: article
published: "2026"
authors: ["Chen, B."]
venue: "International Journal of Computer-Supported Collaborative Learning (accepted manuscript)"
sources: ['raw/papers/chen-medium-composes-collaborative-learning-2026.md']
confidence: medium
evidence_context: educational
page_kind: [commentary]
research_method: [theoretical analysis]
audience: [researchers, instructors, instructional designers]
level: []
discipline: [learning sciences]
technology: [generative-ai, llm]
pedagogy: [collaborative-learning]
assessment: []
methods: []
foundations: [human-ai-collaboration, theories-and-frameworks]
ethics: []
institutions: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Chen (2026) argues that [[generative-ai|generative AI]] changes the substrate of [[collaborative-learning|collaborative learning]], not merely the tools around it. For two decades, CSCL studied media that held and structured what learners contributed while leaving interpretation and formulation to people. A [[llm|language model]] now also interprets and formulates inside the medium, which Chen calls a composing substrate; treating AI as a participant or teammate captures only one surface of that change. Drawing on [[theories-and-frameworks|theories and frameworks]] from the [[learning-sciences|learning sciences]], Chen examines five core CSCL constructs — positive interdependence, intersubjectivity, transactivity, socially shared regulation and collective cognitive responsibility — and shows how each can be destabilized when the medium supplies domain knowledge, syntheses, arguments, process cues or rapid ideation. Reframing the problem as [[human-ai-collaboration|human–AI collaboration]] rather than tool use, the paper argues the design response is not rejection: anchor interdependence in local evidence, treat model output as material for critique, and let learners keep the interpretive work. A research agenda asks where group boundaries fall and which distributions of agency build durable capacity. No learning outcomes are measured; the proposals are arguments, not tested interventions.

*No new data: this is a conceptual analysis of CSCL constructs.*

## Key Findings

1. **The medium now composes, not just holds.** Earlier CSCL technologies structured what learners contributed; generative AI also interprets and formulates ideas inside the medium, so collaboration occurs in a composing substrate rather than only around tools.
2. **Treating AI as a participant misses most of the shift.** A model can sit between a group and domain content, inside dialogue, or alongside discourse as an observer; each is a surface of one composing substrate, not a new teammate.
3. **Peer interdependence can give way to model dependence.** When a model supplies background knowledge on demand, jigsaw-style informational asymmetries weaken; designers can instead anchor interdependence in local evidence and personal commitments that models cannot fulfill.
4. **Fluent model text can fake mutual understanding.** Model-supplied framings help novice or interdisciplinary groups find common ground, but polished prose may produce alignment on surface coherence rather than substantive intersubjectivity.
5. **Transactivity may become operating on model arguments.** Learners can use model-supplied propositions and counterarguments to aid stalled discussion, or accept them in place of the peer exchange through which transactivity develops.
6. **Shared regulation and collective responsibility shift too.** Ambient monitors can raise process awareness yet take over diagnosis, while rapid model synthesis widens inquiry and adds composed ideas that a community must still vet.
7. **Automation's irony applies to collaborative capability.** Language models readily summarize views and structure arguments — the same activities through which learners develop collaborative capacity — risking fluent performance without durable group competence.

## From holding ideas to composing them

CSCL has long studied technologies that hold and structure what learners contribute — shared text, scripts, dashboards — while interpreting and formulating remain the students' work. Chen draws on Merlin Donald's (1993) account of external symbolic storage, in which exograms such as tallies, diagrams and documents are durable records readable only by the individual mind, and on human–computer interaction's notion of an information substrate: a computational medium that holds information, applies constraints, reacts to changes and generates information for other substrates (Beaudouin-Lafon, 2017). In both accounts, people interpret the stored material and decide what to add.

A language model changes that division. It takes a prompt and its context and composes a response token by token, joining learned patterns with what the user supplied. Chen calls the resulting medium a *composing substrate*: interpreting and formulating now happen inside the medium, and its text forms another layer of representation between people and the sources they would otherwise read (Beaudouin-Lafon, 2023). Web search shows the trajectory — engines that once returned links now place generated "AI overviews" above them, inviting users to read a synthesis instead of the documents.

Chen sketches four patterns (Figure 1 and Table 1). In the baseline, technologies structure contributions and people remain the authors of ideas. In the interface pattern, the model sits between the group and a domain, supplying pre-structured syntheses and conceptual framings; Naganuma and colleagues (2026) used an AI theme generator to analyze doctoral students' abstracts and propose cross-disciplinary themes and roles, which students then evaluated and negotiated. In the hub pattern, the model sits inside group dialogue, giving on-demand answers and summaries; in a network analysis of [[problem-solving|collaborative problem solving]], Feng (2025) found students in five of six groups interacted significantly more with a chatbot than with their peers. In the ambient monitor pattern, the model observes discourse and supplies process tracking and [[metacognition|metacognitive cues]]; Edwards and colleagues (2025) designed an agent that prompts groups to raise collective awareness while leaving regulation to learners — though Chen later notes an early prototype did not facilitate shared regulation. These are three of many patterns, serving different pedagogical goals.

## What happens to five core CSCL constructs

Chen asks whether the field's constructs still hold when the medium supplies some of what collaboration used to require of members, and examines five.

**Positive interdependence.** Designs such as jigsaws create informational asymmetries: each member holds a distinct piece. A model that supplies background knowledge or explains concepts on demand alters those asymmetries, and model dependence can displace peer dependence. But the shift also invites designers to anchor interdependence in processes a model cannot perform — interpreting localized evidence and making personal commitments in dialogue.

**Intersubjectivity.** Building shared reference from scratch is demanding for novice or interdisciplinary groups. A model can supply articulate boundary objects and provisional formulations that anchor mutual orientation, as in the doctoral teams Naganuma et al. (2026) studied. Yet because model prose is syntactically polished, groups may feel aligned on surface coherence rather than substantive understanding (Roschelle & Teasley, 1995; Suthers, 2006).

**Transactivity.** Transactivity is discourse in which participants build on, critique and integrate reasoning (Weinberger & Fischer, 2006). Models can enrich discussion with hypotheses or counterarguments when it stalls, but the developmental benefit comes from operating on an idea — assessing premises, weighing alternatives. When the substrate produces coherent arguments directly, learners may use them as an aid or as a replacement for peer exchange. Chen suggests positioning model output as material for collaborative critique.

**Socially shared regulation.** Ambient monitors can ease the load of monitoring joint progress, though the early Edwards et al. (2025) prototype did not facilitate shared regulation. A monitor that consistently detects coordination problems and prescribes fixes may optimize the moment while denying learners practice at diagnosing their own dynamics. Chen proposes framing feedback as diagnostic mirrors rather than prescriptive directives, so groups interpret interaction data and negotiate adjustments.

**Collective cognitive responsibility.** Language models can cluster dispersed notes and map idea threads (Zhang et al., 2020), expanding what a community can investigate. Because fluent syntheses are cheap, keeping mutual ownership of knowledge requires social structures in which members can validate and challenge model-composed ideas (Zhang, 2026); assistance should support rather than outpace collective sensemaking.

Across all five, Chen sees one dynamic: [[sociocultural-learning|cultural tools mediate development]] only when learners actively engage with the semiotic means that organize collective thought (Vygotsky, 1978).

## The irony of automating what builds capacity

The paper applies Bainbridge's (1983) "ironies of automation": the operations a language model performs most readily — summarizing viewpoints, structuring arguments — are often the very activities through which learners develop collaborative capabilities. When interpreting and formulating move into the substrate, more learner effort goes to judging whether composed text is sound, yet the capacity to judge is built by interpreting sources and formulating ideas oneself. Donald held that external media leave the individual mind in control only when it "is in an expressive or actively interpretative role" (p. 373).

Chen also notes a tension in the evidence. Individual use of AI shows a withdrawal effect when assistance is removed (Bastani et al., 2025); CSCL should test group-level equivalents, asking what a group retains after working amid model-composed material — shared norms of epistemic vetting, coordination routines, regulatory habits. The design question is therefore not whether AI enters the environment but how to improve assisted performance while building enduring collaborative competence.

## A research agenda when the medium composes

Chen sets out three directions.

*Who constitutes the group?* Group cognition locates the unit in small groups of mutually answerable participants (Stahl, 2006); knowledge building locates it in a broader community (Scardamalia, 2002). Both bound collaboration by mutual accountability, assuming material was authored by participants or designers. When the substrate composes, interpretation and formulation also happen outside those relations; whether human–AI dialogue counts as joint knowledge construction is open (Cress & Kimmerle, 2023). Design can draw the boundary differently: presenting model output as a conversational turn invites treating the system as a collaborator, whereas a movable, annotatable artifact positions composed text as material for object-oriented inquiry (Paavola & Hakkarainen, 2021). Researchers need instruments that capture how model output participates in discourse — for example, how transactivity schemes code peer exchange mediated by model inference.

*Which distributions of agency build capacity?* A distribution that puts more interpreting and formulating in the medium can improve the group's work now while leaving fewer occasions to build capacity. The individual withdrawal finding (Bastani et al., 2025) invites group-level tests; outcomes should extend beyond recall to sustained transactivity, autonomous shared regulation and collective epistemic judgment about promising ideas (Chen et al., 2015). CSCL's traditions of [[scaffolding|scaffolding]] and fading, collaboration scripts and regulation models offer ways to sequence when and how much the substrate composes; [[productive-failure|productive-failure]] work found groups that struggled with ill-structured problems later outperformed individual peers from well-structured conditions (Kapur & Kinzer, 2009). Assessment can change in parallel, evaluating collaborative trajectories rather than only final artifacts, and transfer designs can withdraw support and retest groups (Barron, 2003; Borge & White, 2016).

*What can CSCL contribute to society?* The substrate change now reaches workplaces, civic platforms and public life, where joint meaning making, productive friction and shared regulation are at risk. A model that favored one side of a public issue shifted users' views toward it (Jakesch et al., 2023); in work teams, an assistant's language shaped what members attended to and how they aligned (Riedl et al., 2025); reliance on a few models can homogenize beliefs and create illusions of consensus (Burton et al., 2024). CSCL can bring its constructs into general-purpose environments through structured prompts, output constraints and lightweight reflective wrappers (Wise & Schwarz, 2017), and can test whether its designs hold outside formal education.

## What this means for practice

- **Instructors.** Ask groups to articulate and negotiate their own accounts before consulting composed text, and treat model summaries as artifacts the group must critique rather than answers it can accept.
- **Instructional designers.** Present model output as a movable, annotatable knowledge artifact rather than a conversational turn, and show members what a composed text was built from.
- **Administrators.** Check whether a group's capability holds without the model: withdraw assistance and reassess the same group, and recognize collaborative trajectories rather than only final artifacts.
- **Faculty developers.** Use the five constructs to review AI-supported group tasks: which construct does the tool supply, and which learner work does it displace?
- **Researchers.** Adapt transactivity coding to model-mediated turns and build transfer designs that withdraw support and retest groups on sustained transactivity and shared regulation.

## Limitations

- The paper is conceptual: it reports no new data and measures no learning outcomes, so the risks it names and the design responses it proposes remain hypotheses.
- Its examples are illustrative — doctoral teams using an AI theme generator, one network analysis of chatbot-supported problem solving, one early ambient-agent prototype — not a systematic review of how AI enters CSCL environments.
- The patterns are offered as three of many, and the paper does not establish how common they are or whether they produce the displacements it anticipates.
- The individual withdrawal effect (Bastani et al., 2025) is cited as an analogy; group-level equivalents are proposed for study, not demonstrated.
- Open questions about group boundaries and coding model-mediated transactivity are acknowledged as unresolved, so the research agenda does not yet supply a settled unit of analysis or instrument.

## Citation

Chen, B. (2026). *When the Medium Composes: Generative AI and the Substrate of Collaborative Learning*. International Journal of Computer-Supported Collaborative Learning (accepted manuscript).
