---
title: "From dyad to triad: human–AI collaboration and the changing roles of teachers and learners in formal education"
created: "2026-11-29T09:05:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
authors: ["Conrad, M."]
published: "2026"
venue: "Frontiers in Education 11, 2009337"
source_url: https://doi.org/10.3389/feduc.2026.2009337
doi: "10.3389/feduc.2026.2009337"
sources: ['raw/papers/conrad-dyad-triad-human-ai-collaboration-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [theoretical analysis]
page_kind: [framework]
level: [k 12, higher ed]
audience: [instructors, faculty developers, researchers, instructional designers]
discipline: [learning sciences, teacher education]
technology: [generative-ai, conversational-ai, llm]
pedagogy: [scaffolding, metacognition, constructivist, self-regulated-learning, icap-framework, deskilling]
assessment: [formative-assessment]
foundations: [human-ai-collaboration, cognitive-offloading, teacher-role, ai-literacy, theory-development-aied]
ethics: [trust-calibration, ai-sycophancy, automation-bias]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Conrad argues that the educational significance of [[generative-ai|generative AI]] lies less in what it produces than in what its participation does to the structure of instruction, and recasts the teacher–learner dyad as a [[human-ai-collaboration|triad of teachers, learners, and AI]] in which epistemic responsibility stays with the humans. The article builds that claim into an interaction model, two constructs — generative–evaluative reasoning and AI usage competency — and a risk condition the author calls reciprocal AI delegation (RAID), then condenses the argument into four propositions with stated predictions. Its central mechanism is the gap between plausibility and accuracy: fluent output invites acceptance, and learners with thin domain knowledge have the fewest resources for resisting it.

*The article advances a conceptual model and presents no data of its own; the figures reported below are claims it attributes to other studies.*

The paper's starting observation is that most work on AI in education frames the technology either as a tool with functions or as a domain of competencies, and both framings leave the interaction itself unexamined. Once a system generates contextually relevant contributions inside an instructional exchange, the exchange is no longer a two-party affair. Conrad takes school-based teaching as the paradigmatic case, where the interplay is visible and learners are still acquiring the domain knowledge that evaluation would require, and argues outward from there to formal education generally.

The paper is explicit that this is not a closed theory. Its four contributions sit at different analytical levels of one phenomenon, and the closing propositions are offered as orientation for empirical work rather than as findings.

## Key Findings

- **The argument is condensed into four propositions, none of them tested here.** P1 through P4 connect output characteristics, prior knowledge, mode of interaction, learning, and teachers' diagnostic judgments; each carries a prediction, and the author states plainly that the article does not test them.
- **Apparent plausibility, not outright error, is the central hazard.** In the early analysis the paper cites, 55% and 18% of the references in ChatGPT-generated literature reviews were fabricated under GPT-3.5 and GPT-4 respectively — attributed to another study, on models the author himself calls superseded.
- **Sycophancy is treated as a live property, not a legacy defect.** When users challenged answers to mathematical and medical questions, models released in 2024 gave up correct answers in about 15% of cases, and a study of eleven widely used models found they affirmed users' actions more often than humans did, including where deception or harm was involved.
- **Two constructs carry the analytical load.** Generative–evaluative reasoning names the coupling of prompt formulation and output evaluation across three recursive phases; AI usage competency integrates six dimensions — cognitive abilities, AI-related skills, attitudes, motivational readiness, volitional readiness, and social readiness — under an activation relation in which dispositions decide whether available knowledge is actually used.
- **Teachers retain three functions the model makes explicit.** They design tasks that cannot be fully delegated, frame learners' interaction so that adoption, adaptation, and rejection become part of the work, and model epistemic evaluation against sources, domain knowledge, and the learning goal.

## What the triad adds to the didactic triangle

Educational theory already has triads, and the paper marks the difference. In the Didaktik tradition, teaching is a relation among teacher, student, and content; Rezat and Sträßer extended that triangle into a tetrahedron by adding artifacts such as textbooks and digital tools. Conrad's triad does not replace content with AI. Content and the learning task stay at the center, and what changes is how teachers, learners, and the system relate to them and to one another.

The distinction turns on what the third element contributes. In the tetrahedron, technology mediates access to content. A generative system produces dialogically responsive contributions that must themselves be evaluated, so what is mediated becomes a claim rather than a channel. That is why the author separates epistemic authority from responsibility: learners may treat coherent output as a knowledge source alongside the teacher, but responsibility cannot be assigned to a system that cannot be held accountable. The paper also borrows the human-in-the-loop vocabulary — in-the-loop, on-the-loop, out-of-the-loop — for how much critical intervention remains possible, and a contribution continuum from fully human-driven to fully AI-driven activity, with a collaboration zone in the middle where [[scaffolding|scaffolding]] can operate.

Scaffolding is the sharpest test of that zone. Support counts as scaffolding when it is contingent on the learner's current understanding, is withdrawn over time, and transfers responsibility for the task. AI support meets those criteria only by design, not by nature, and adapting it to a learner's understanding requires diagnosing what that learner actually believes — something these systems do poorly, which is where the teacher's role re-enters.

## Why fluent output is an epistemic problem

The mechanism the paper leans on hardest is [[trust-calibration|trust calibration]]. Because model internals are opaque, users judge output by perceptual cues — fluency, internal consistency, apparent plausibility — and processing fluency research has long shown that easy-to-process information is judged more likely to be true. Epistemic vigilance, the machinery humans use to assess communicated information, depends on cues about source and content that generative AI flattens. Trust, in Lee and See's terms, is an attitude; reliance is the behavior of acting on output. The educational damage happens at the translation, when learners adopt text they have not checked, and it is worst for those with the least domain knowledge to check against.

Automation bias research shows operators following decision aids even when wrong, especially when the aids are usually reliable and attention is elsewhere, and explanations do not reliably reduce the effect. Sycophancy compounds it: a learner who brings a misconception into a prompt may receive confirmation rather than correction, so the responsiveness that makes the technology attractive can stabilize misunderstanding. [[anthropomorphism|Anthropomorphic]] framing raises engagement while lowering critical distance.

The outcome evidence is presented as genuinely mixed. Meta-analyses report moderate to large average effects with very high heterogeneity, and many primary studies describe interventions and measures too loosely to attribute gains to the technology. Salomon's distinction matters most here: effects *with* technology — performance while using it — versus effects *of* technology, what remains afterward. The high school field experiment the paper cites found that unrestricted access improved practice performance but reduced performance once access was removed, while a version with pedagogical safeguards largely avoided the drop; a [[higher-ed|university]] study found essay performance improved without knowledge or transfer gains, which its authors called metacognitive laziness. Neither result is the paper's own, and both are reported as such.

## From interaction to competency, and the delegation risk

Generative–evaluative reasoning is the construct that describes the demand inside a single exchange. It is not a stage sequence and not a cognitive capacity: the two functions are analytically distinct but temporally entangled, and the author proposes measuring them as properties of interaction — analyzed dialogues, think-aloud protocols — rather than as a trait. The contrast with dual-process theory and with the Geneplore model of creativity is explicit: here the generative half is partly performed by the system, and the aim is integration into the learner's own understanding, not novelty. In ICAP terms, receptive use is passive or active engagement; this construct describes the constructive and interactive kind that the framework expects to yield deeper learning.

AI usage competency is the dispositional counterpart, built on Weinert's definition of competence and differentiated from AI literacy frameworks that enumerate what a person should know. Its six dimensions are proposed to interact rather than add: the activation relation holds that attitudes, motivation, and volition determine whether knowledge and skills get deployed in a given exchange, and the author labels that relation a postulate consistent with survey evidence but not yet tested directly.

RAID — reciprocal AI delegation — is where the triad turns pathological. AI for task design is common and not in itself a problem; AI for task completion is likewise unremarkable in isolation. The problem is the combination, when teachers design tasks with a system and learners complete them with a comparable one, so that neither side performs the cognitive work the task was meant to structure. Three mechanisms are proposed as plausible rather than established: AI-generated tasks tend to reproduce typical formats and so are readily solvable by comparable systems; they are less tied to the examples and misconceptions that came up in a particular class; and teachers who adopt them understand their intended cognitive demands less well, which weakens their reading of what a learner's product shows. The consequence lands on both sides of the triad — learners bypass the intended activity, and teachers lose the diagnostic signal that products used to provide. A cited study lends plausibility: access to AI ideas raised the rated creativity of individual stories while making them more similar to one another.

## The four propositions and the research they imply

P1 holds that learners judge output on surface cues and adopt it uncritically, more so when prior knowledge is low. P2 holds that knowledge is constructed when learners interpret, evaluate, and integrate contributions rather than receive them, so the learning effect depends on how far learners reason generatively and evaluatively, and should be visible in later performance without AI. P3 extends offloading and desirable-difficulties research: offloading impairs learning when the offloaded processes are the ones the task was meant to develop, and the impairment grows with the share the system performs. P4 concerns teachers: because AI can improve products without improving understanding, those products become a less valid basis for judging what learners know, unless learners explain or defend them.

The grounding is uneven and the paper says so: P1 rests on established fluency findings, P2 on constructive-engagement findings not yet examined for AI interaction, P3 on offloading and scaffolding work, and P4 on judgment-accuracy research plus initial school evidence. The suggested designs are specific: vary fluency while holding content constant, code how often learners question or modify output and relate it to a later unaided task, and compare teacher judgment accuracy for products made with and without AI. All arrows in the summary figure are described as theoretically proposed, not tested.

## What this means for practice

- **Instructors.** Decide which processes a task exists to develop before deciding what AI may do, then say so in the task itself. A task that yields a fluent product nobody can defend has stopped producing evidence, whatever it produces.
- **Teacher educators.** Build the three functions into preparation: designing non-delegable tasks, requiring learners to state what they adopted or rejected, and modeling how output gets checked against a source. General digital competence supplies none of the three.
- **Assessment designers.** Pair written products with an oral or explanatory component. RAID is a design failure, not a student failing; the cheap countermeasure is asking learners to account for their reasoning.
- **Researchers.** Test the propositions separately, and put the effects-with versus effects-of distinction into the outcome measures. A study that speaks to learning rather than task completion needs both.
- **Institutions.** Resist the loop in which task banks and model answers are both machine-made; the framework predicts the diagnostic value of student work degrades there.

## Limitations

- The paper presents no data. The propositions are derived and illustrated, and the author states that they are not examined in the article.
- The evidence base skews away from schools, coming largely from university students, knowledge workers, and adult experiments, and age is never differentiated; developmental differences in epistemic cognition are acknowledged and left unexamined.
- Scope is limited to dialogical chatbots. Adaptive learning systems and increasingly autonomous agents may distribute generative and evaluative activity differently.
- The technology is moving: source citations, visible reasoning steps, and changing error rates may alter the cues on which apparent plausibility depends.
- The analytical distinctions — between phases, between generating and evaluating, between competency dimensions — are heuristic and do not imply separability in practice.

## Citation

Conrad, M. (2026). [*From dyad to triad: human–AI collaboration and the changing roles of teachers and learners in formal education*](https://doi.org/10.3389/feduc.2026.2009337). *Frontiers in Education*, 11, 2009337.
