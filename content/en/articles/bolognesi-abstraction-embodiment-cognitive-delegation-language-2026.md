---
title: "Abstraction, embodiment and cognitive delegation to language models"
created: "2026-12-21T20:43:48-05:00"
updated: "2026-12-21T20:43:48-05:00"
published: "2026-12-04"
type: article
authors: ["Marianna Bolognesi"]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.2038980"
source_url: "https://doi.org/10.3389/fpsyg.2026.2038980"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [learning sciences]
audience: [instructors, instructional designers, learners, researchers]
foundations: [cognitive-offloading, cognitive-surrender]
pedagogy: [embodied-learning, prior-knowledge]
technology: [llm]
ethics: [trust]
sources: ["raw/papers/bolognesi-abstraction-embodiment-cognitive-delegation-language-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [cognitive-offloading, cognitive-surrender, distributed-cognition, embodied-learning, llm, metaphors-and-analogies, prior-knowledge, trust, trust-calibration]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Bolognesi (2026) proposes a theoretical account connecting two dimensions of abstraction to [[embodied-learning|embodied cognition]] and to the [[llm|large language models]] that now do much of our explaining. Abstraction, she argues, is itself usually treated as one continuum running from concrete to abstract, but in fact comprises two dissociable dimensions: conceptual concreteness, the perceptual and experiential availability of a referent, and categorical specificity, a concept's level in a taxonomy. Concreteness tracks sensorimotor grounding; specificity is calibrated in interaction against the common ground shared with an addressee. The two interact in how far meaning depends on language, with opposite gradients across domains. Delegating the work of abstraction is therefore a form of [[cognitive-offloading|cognitive offloading]], strongest where meaning lives in language, while delegating evaluation is the step that can slide into [[cognitive-surrender|cognitive surrender]]. The proposal is a hypothesis with a research agenda, and it names [[trust|trust]] in fluent output and [[prior-knowledge|prior knowledge]] as moderating conditions.

*This page summarizes a conceptual paper. It reports no new data: Bolognesi proposes a two-dimensional account of abstraction, a domain-dependent hypothesis about language dependence, and an agenda for testing when cognitive delegation to language models becomes an epistemic risk.*

## Key Findings

1. Abstraction separates into two dissociable dimensions, conceptual concreteness and categorical specificity, rather than one scale from concrete to abstract.
2. Concreteness is anchored in sensorimotor grounding, while specificity is calibrated socially to what an addressee needs and can recognize.
3. Language dependence runs opposite ways by domain: it grows with generality among concrete concepts and with specificity among some abstract institutional ones.
4. The claim is a hypothesis, since specific emotion terms such as fury can be easier to relate to experience than anger.
5. Delegating text production to an LLM delegates the work of abstraction itself: the model selects specificity, examples and analogies.
6. The epistemic risk is conditional: it rises when fluent text is the only channel for checking a claim, as with a legal concept a non-expert can check only against other texts.

## Two dimensions of abstraction

Conceptual concreteness is the extent to which a percept is accessible through experience; categorical specificity is the level at which a concept sits within a category, from animal to beagle. The dimensions come apart: beagle is concrete and specific, animal concrete and general, street art abstract and specific. Bolognesi et al. (2020) proposed this distinction. Specificity is adjusted in communication: a speaker may say dog to a neighbor but beagle to a veterinarian, part of establishing common ground (Clark and Wilkes-Gibbs, 1986). Two qualifications limit the proposal: perjury is a specific kind of lie defined only relative to an oath and court, so the effect is not compositional, and fury can be easier to relate to than anger. The resolving variable is the kind of grounding: sensorimotor distinctions reduce language dependence; social practice increases it.

## Delegation and the Epistemia gap

In explanation, speakers move between general claims and specific instances, choose examples and [[metaphors-and-analogies|analogies]], and decide what must be explicit for an audience. LLMs now summarize, illustrate and adjust the technical level, so what is delegated is the work of abstraction itself. Delegation is risky when unnoticed. Loru et al. (2025) and Quattrociocchi et al. (2025) call the gap between plausible linguistic performance and epistemic evaluation Epistemia: fluency produces an impression of knowledge that generates trust and discourages verification. Two components must be kept apart: the work of abstraction, a form of cognitive offloading and [[distributed-cognition|extended cognition]] (Clark and Chalmers, 1998), and the evaluation of the explanation. Readiness to delegate should depend on whether the words rely on perceptual or language-derived information. Where explanations can be related to familiar experience, users have an evaluation channel fluency does not reach; where meaning depends on linguistic conventions, language is the only channel, so fluency may be read as reliability. A dog owner can check an account of a beagle against experience; a non-jurist can check an account of press freedom only against other texts. Chatbot assistance can improve immediate performance without learning gains (Bastani et al., 2025).

## Testing the proposal

Both components can be measured separately: participants read LLM explanations and then explain the topic to someone else, with abstraction delegation indexed by carryover of wording, examples and specificity, and evaluation delegation by planted-error detection, verification and [[trust-calibration|calibration of confidence to accuracy]]. Concreteness and specificity would be manipulated while controlling fluency, accuracy and informational content, crossing biological taxonomies with legal notions. Asking users to write their own explanation first should help most where embodied resources for evaluation are weakest. Corpus studies could ask whether LLMs favor particular regions of the concreteness and specificity space. Markers of artificiality, including standardized discourse patterns (Muñoz-Ortiz et al., 2024; De Cesare, 2026), may instead trigger distrust and lead readers to resist, check or rewrite synthetic text.

## What this means for practice

- **Instructors.** For institutional or language-bound concepts, give students the source text or rubric before an LLM explanation, and have them explain it first.
- **Instructional designers.** Ask learners to choose and justify a specificity level for a named audience, work that delegation removes.
- **Learners.** Check an account of a beagle against experience, and an account of perjury or press freedom against a named source; fluency is no substitute for [[learners|learners]] checking a claim.
- **Researchers.** Measure the two delegations separately and manipulate concreteness and specificity while holding fluency, accuracy and informational content constant.

## Limitations

- Conceptual paper with no data: the language-dependence gradient and the delegation prediction are hypotheses, resting on prior work (Bolognesi et al., 2020; Lamarra et al., 2026).
- The author names exceptions: fury runs the other way, and compounds such as press freedom may confound specificity with composition.
- Human-human findings on abstract wording and dialogue (Mazzuca et al., 2025) come from different grounding dynamics and cannot be directly extended to human-LLM interaction.
- Trust in AI is broader than the paper addresses, the proposed experiments are not yet run, and linguistic dependence does not mean absence of grounding.

## Citation

Bolognesi, M. (2026). [Abstraction, embodiment and cognitive delegation to language models](https://doi.org/10.3389/fpsyg.2026.2038980). Frontiers in Psychology, 17, 2038980.
