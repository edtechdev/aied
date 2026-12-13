---
title: "Whose Competence? A Theory of Residual Competence and Transfer in AI-Mediated Learning"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-13T08:55:10-05:00"
type: article
authors: ["Temiloluwa Akinlabi Awosiji"]
venue: "Artificial Intelligence in Educational Research"
doi: "10.5281/zenodo.24659191"
published: "2026"
evidence_context: educational
foundations: [cognitive-offloading, theory-development-aied, human-ai-collaboration]
pedagogy: [transfer-of-learning, scaffolding, metacognition, desirable-difficulties, icap-framework]
technology: [generative-ai, intelligent-tutoring]
assessment: [learning-gains, assessment-validity]
methods: []
institutions: []
ethics: [digital-divide, global-south, differential-effects-across-learner-groups]
discipline: [learning sciences]
research_method: [theoretical analysis]
level: [secondary, higher ed]
audience: [instructors, assessment designers, curriculum designers, administrators, researchers]
page_kind: [framework]
sources: ['raw/papers/awosiji-residual-competence-transfer-ai-mediated-learning-2026.md']
source_url: "https://doi.org/10.5281/zenodo.24659191"
source_depth: full text
confidence: low
contributors: [editor]
connected_concepts: [transfer-of-learning, scaffolding, cognitive-offloading, metacognition, learning-gains, assessment-validity, global-south]
connected_articles: [ai-dialogue-overreliance-cognitive-review-2024, appropriate-reliance-ai-advice-2023, ai-induced-deskilling-medicine-review-2025]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
---

> **Synthesis:** Research on [[generative-ai|generative AI]] in education has mostly measured what students can produce with the tool in hand, and Awosiji argues that this is a different educational outcome from what they can do once the tool is withdrawn. The article is theoretical: it reports no sample, no data and no evaluation of its own, and it synthesizes Salomon, Perkins and Globerson's distinction between the effects with and the effects of technology with transfer research, [[scaffolding|scaffolding]] and the assistance dilemma, and work on [[cognitive-offloading|cognitive offloading]]. Its central construct, residual competence, is defined as the knowledge and skill a learner can demonstrate independently after AI-mediated learning, once the AI has been removed. Around that construct the paper builds the Residual Competence Framework: five baseline-referenced quantities, four levels of assessment, four propositions about mechanism, and a separate evaluative principle that not every competence must be residual. The propositions are hypotheses rather than findings, the supporting evidence is small and recent, and the paper is explicit that nothing in it has been tested.

## Key Findings

1. **Residual competence is a baseline-referenced quantity, not a description of performance.** The framework defines it as independent performance after withdrawal and pairs it with baseline competence, assisted performance, residual learning gain (R − B) and the withdrawal gap (A − R).
2. **The withdrawal gap diagnoses dependence; it does not measure learning.** Two learners can show the same 20-point gap while one gains 30 points independently and the other gains 10, so the gap alone cannot tell them apart, let alone rank them.
3. **Residual competence has four levels, and only the outer two are transfer in the strict sense.** Immediate independent performance tests the withdrawal of the tool, retention tests delay, and near and far transfer test application at increasing distance.
4. **Generative processing by the learner is the framework's central mechanism.** Residual gain rises, and the gap narrows, to the extent that the learner rather than the AI does the retrieving, explaining, reasoning, composing and verifying the competence requires.
5. **Fading and monitoring act partly through that mechanism and partly on their own.** Because both return generative work to the learner, the framework predicts that they partly substitute for one another: monitoring should matter most when assistance is learner-controlled and unfaded.
6. **Transfer distance moderates what survives.** Differences between support and substitution that look small on an immediate test should widen on delayed and far-transfer tests, because high-road transfer depends on abstractions that substitution bypasses.
7. **Whether a gap matters is a curricular question and not an empirical one.** The evaluative principle asks educators to declare which competences must stand alone, and it holds that even hybrid competences keep a residual core, since no one can supervise work they could not in principle judge.

## Five quantities, and why the baseline decides the reading

The framework's unit is a difference rather than a score. Baseline competence (B) is the learner's independent performance before AI-mediated learning begins. AI-assisted performance (A) is a property of the human-AI system rather than of the learner alone. Residual competence (R) is independent performance after the AI has been withdrawn, and it can be measured at any of the four levels the paper distinguishes. Two derived quantities carry the argument: the residual learning gain (R − B), which is the change in competence the learner owns, and the withdrawal gap (A − R), which is the share of assisted performance the learner cannot reproduce alone.

The paper's worked example is the clearest statement of why the gap cannot stand in for learning. Two learners both show a 20-point gap. The first moves from 30 to 80 with AI and 60 without; the second moves from 60 to 90 and 70 without. The second ends higher, but the first gained 30 points independently against 10, and the proportion of AI uplift retained, (R − B)/(A − B), is 0.60 for the first and 0.33 for the second. Even that ratio attributes nothing to AI: if comparable learners who began at 30 and studied without AI reached 65, the first learner's gain would be a loss relative to learning without AI.

Four measurement requirements follow, and they are the part a study can fail on its own terms. Assisted and independent performance need parallel forms scored by blinded raters, or a common scale built by equating or [[item-response-theory|item response theory]]; the order of forms needs counterbalancing so practice is not mistaken for AI's effect; timing must be explicit, because immediate and delayed tests answer different questions; and time limits, resources and stakes must match apart from the presence of the tool.

## What the four propositions predict, and where they interact

Proposition 1 makes generative processing the proximal mechanism. Residual gain increases and the gap narrows to the extent that the learner, rather than the AI, carries out the retrieving, explaining, reasoning, composing and verifying the target competence requires. The paper aligns this with the [[icap-framework|ICAP]] prediction that constructive and interactive engagement outperforms passive and active engagement, and with two empirical contrasts it leans on: the GPT-4 tutor in Bastani et al. (2025) largely removed the learning harm once it withheld direct answers, and Lehmann et al. (2025) found that substitutive use of a language model harmed understanding while complementary use helped it.

Propositions 2 and 3 treat [[scaffolding|designed fading]] and [[metacognition|metacognitive monitoring]] as antecedents that act partly through generative processing and partly through direct paths: fading creates occasions for unassisted retrieval, and monitoring lets learners notice a gap before an assessment does. Proposition 4 makes transfer distance a moderator at the point of application rather than a feature of the learning process.

The integration is where the paper claims something the source theories do not supply. Because fading and monitoring both regulate how much generative work stays with the learner, they should partly substitute for one another, so monitoring should matter most when assistance is learner-controlled and unfaded and least when the design itself returns the work. Because distance moderates the effect of generative processing, support-substitution differences that look small immediately should grow on delayed and far-transfer tests. Baseline competence enters at the start, as the reference point for gain and possibly as an influence on use: Lehmann et al. found that model access widened the gap between learners with low and high [[prior-knowledge|prior knowledge]].

## Residual, hybrid, and the obligation to declare

The propositions explain variation in outcomes; they do not say which outcome is good, and the paper keeps that as a separate, normative question. Its evaluative principle holds that whether a withdrawal gap is acceptable depends on whether the competence is meant to be exercised independently or in partnership with AI. Foundational reading, numeracy and the disciplinary knowledge needed to judge AI output must survive withdrawal. Others may remain hybrid, where what the learner must master is the coordination of human and AI contributions, but even hybrid competences have a residual core: a person cannot oversee work they could not in principle judge, so execution may be shared while the evaluative competence stays with the person.

Applied to assessment, the principle asks a course to map each outcome as residual or hybrid and grade accordingly, resting residual outcomes on independent evidence at the level of retention or transfer the outcome requires, and addressing hybrid ones through critique, correction or justification of AI output. The paper's argument for why this is urgent is contextual: 36% of Africa's population used the internet in 2025 against 74% worldwide, so for graduates there the distance between study and work includes a change in available tools that cannot be assumed after graduation. Uneven access also means baseline competence and AI use vary together within a cohort, which is exactly the condition under which unmanaged adoption could widen an existing [[digital-divide|divide]]. The remedies it proposes are modest: brief, frequent checks of independent performance during the semester, feasible in large classes, and an explicit residual-hybrid mapping of program outcomes.

## What this means for practice

- **Instructors.** Run brief unassisted probes at intervals, meaning short tasks completed without AI, and let those results rather than success under assistance decide when support is faded.
- **Assessment designers.** Map each learning outcome as residual or hybrid before writing the assessment, and for residual outcomes grade independent evidence at the retention or transfer level the outcome requires.
- **Curriculum designers.** Declare which competences must stand alone and tell students so, instead of permitting AI on some tasks and prohibiting it on others without explanation.
- **Administrators.** When procuring an AI tutor, ask for residual learning gain against a no-AI comparison rather than usage, satisfaction or assisted performance, and require the vendor to state the system's assistance policy.
- **Researchers.** Measure baseline competence, include a no-AI comparison, and report the level, immediate or delayed or near or far transfer, at which residual competence was assessed.

## Limitations

- The article is theoretical: no sample, no data, no intervention and no test of any proposition, so every claim in it is a hypothesis derived from other theories rather than a result obtained in the paper.
- The supporting evidence is narrow and short: mainly secondary mathematics, academic writing, peer feedback and introductory programming, much of it laboratory work, some of it correlational, two sources still preprints, and none of it conducted in sub-Saharan Africa.
- It assumes assisted and independent performance can be put on a common scale, an assumption easier to meet for well-defined tasks than for open-ended competences such as creativity or collaboration.
- It is a cognitive account and says little about motivation, identity or affect, which shape whether learners choose to rely on AI in the first place.
- The evaluative principle is normative and value-laden, and the boundary between residual and hybrid competence will shift as AI is embedded further into professional work.

## Citation

Awosiji, T. A. (2026). [*Whose competence? A theory of residual competence and transfer in AI-mediated learning*](https://doi.org/10.5281/zenodo.24659191). *Artificial Intelligence in Educational Research, 3*(2), 31-43.
