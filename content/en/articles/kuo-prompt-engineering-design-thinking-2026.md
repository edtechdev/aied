---
title: "Aligning prompts with design stages: a testable framework for teaching prompt engineering in generative AI-supported design thinking education"
created: "2026-12-16T13:10:00-05:00"
updated: "2026-12-16T13:10:00-05:00"
type: article
authors: ["Yu-Ming Kuo"]
venue: "Frontiers in Education, 11, 2036047"
published: "2026-12-09"
doi: "10.3389/feduc.2026.2036047"
source_url: "https://doi.org/10.3389/feduc.2026.2036047"
sources: ["raw/papers/kuo-prompt-engineering-design-thinking-2026.md"]
confidence: medium
evidence_context: educational
foundations: [design-thinking, cognitive-offloading, critical-thinking, agency]
pedagogy: [creativity, metacognition, scaffolding, cognitive-load-theory]
technology: [generative-ai, prompt-engineering]
discipline: [design education]
level: [higher ed]
audience: [instructors, curriculum designers, instructional designers, researchers]
page_kind: [framework]
research_method: [literature review, theoretical analysis]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---
> **Synthesis:** Kuo (2026) argues that the contradictory effects of [[generative-ai|generative AI]] in [[design-education|design education]] partly reflect unpedagogized prompting: students are taught to use AI, not how to converse with it. The proposed PECDT framework (Prompt Engineering for [[design-thinking|Creative Design Thinking]]) treats [[prompt-engineering|prompt engineering]] as a teachable competence, classifying learner prompts by cognitive direction and reflective function into exploratory, evaluative and reflective types, then aligning them with the divergent and convergent stages of the Double Diamond. A four-level chain links prompt type to AI response quality, thinking mode and design thinking quality, with [[cognitive-load-theory|cognitive load]] as the hypothesized mechanism. The article adds an alignment matrix with rules for legitimate deviation, a four-phase [[scaffolding|scaffolding]] progression (imitate, modify, create, evaluate), a prompt-quality rubric and six falsifiable propositions with active-control comparisons. It is a framework awaiting test, not evidence of effectiveness: the review synthesizes thirty-six studies published between 2022 and 2026, codes no prompt corpus, and reports no new data.

*This page summarizes a conceptual paper. It reports no new data: there is no methods section, sample, instrument, or result, and every empirical claim in it is cited from other work or asserted.*

## Key Findings

1. **Prompting is the missing pedagogical variable.** Kuo attributes contradictory findings partly to unpedagogized prompting and proposes three teachable types—exploratory, evaluative and reflective—classified by cognitive direction and reflective function.
2. **Stage alignment is the core hypothesis.** Exploratory prompting is primary in divergent stages, evaluative in convergent stages, and reflective throughout, with declared deviations allowed.
3. **Load is the proposed mechanism.** Each type is hypothesized to do distinct cognitive-load work; offloading occurs when the learner stops integrating, judging or reflecting.
4. **Six falsifiable propositions.** Each pairs a comparison condition with measures and effect-size criteria, plus an active control for generic prompt-craft instruction.
5. **An instructional architecture.** An alignment matrix, four-phase fading sequence, four-dimension rubric and failure-mode catalog make the framework teachable.
6. **Nothing has been tested yet.** The review synthesizes thirty-six studies, codes no prompt corpus, and offers only a hypothetical scenario.

## The problem of unpedagogized prompting

Generative AI now appears across the design curriculum, from early ideation in architecture to concept refinement in CAD classrooms. The evidence is mixed: among 121 design undergraduates, use was positively associated with innovative thinking through higher [[self-efficacy|self-efficacy]] and lower anxiety, while in an exploratory comparison of twelve engineering teams, AI-assisted teams explored a narrower design space despite stable self-perceived [[creativity|creativity]]. Kuo treats the contradiction as a clue, not a verdict on the tool.

The under-examined variable, in Kuo's reading, is the dialogue: how learners formulate, sequence and judge prompts may shape whether generative AI widens or narrows the design space. Prompting becomes a learnable competence—knowing what to ask, when, and how to judge what comes back. Creativity support tools have long privileged divergence, and generative AI inherits that bias, leaving novices to judge abundant variations unprepared. No framework specifies which prompt kinds belong at which stage.

## Three prompt types and a causal chain

The typology crosses two dimensions. Cognitive direction says whether a prompt opens or narrows the design space; metacognitive function, linked to [[metacognition|metacognition]], says whether it addresses the design or the designer's own process. Exploratory prompts open through open-ended questions, analogies and counterfactuals; evaluative prompts narrow through criteria, comparison and feasibility checks; reflective prompts turn the dialogue back on the designer, supporting [[critical-thinking|critical evaluation]] of assumptions. Type is coded from surface features alone by coders blind to model responses, so classification never depends on what a prompt produced. Exhaustiveness is analytic; no prompt corpus has yet been coded.

The typology feeds a four-level causal chain: prompt type, AI response quality, thinking mode and design thinking quality. Response quality is the indispensable middle layer: the response is the proximal environment in which the learner thinks. Exploratory prompts sequence intrinsic load by breaking an ill-structured task into bounded requests; evaluative prompts reduce extraneous load by externalizing criteria; reflective prompts promote germane processing only when the learner does the reflecting. Where the model performs the integration, judgment or reflection, the task has been transferred rather than managed—the boundary between load relief and [[cognitive-offloading|cognitive offloading]] that the propositions make testable.

## From matrix to classroom practice

The architecture is an alignment matrix crossing the three prompt types with the four Double Diamond stages. Exploratory prompting is primary in Discover and Develop, evaluative prompting in Define and Deliver, and reflective prompting is primary in Deliver and secondary in the two middle stages. Evaluative prompting appears only as a secondary strategy during Develop, guarding against premature convergence. The matrix is a default, not a lock: an off-matrix prompt is legitimate when a documented trigger calls for it, is declared in the log and kept short, then followed by a return to the stage's primary type.

The matrix is taught through a four-phase fading sequence: imitate, modify, create, evaluate. Prompt quality is scored on four dimensions—clarity, strategy, alignment and iterativity—the last rewarding follow-up rather than restarts. Deliverables make the work inspectable: a problem map with provenance notes, a problem statement tested adversarially, a concept set with its prompt trail, and a verification log. Kuo names four failure patterns observable in logs—premature evaluation, unbounded divergence, restart churn, delegated judgment—each paired with a repair, and preserves [[agency|learner agency]] through provenance tagging and instructed refusal. A hypothetical module illustrates the architecture but reports no student data.

## What would count as evidence

PECDT is explicitly a research program. Six propositions cover exploratory prompting in divergent stages, evaluative prompting and extraneous load, reflective prompting and schema construction, fading scaffolds, the alignment hypothesis, and behavioral reliance on AI. Each has a comparison condition, measures and an effect-size falsification criterion. Confirmatory tests add an active control: generic prompt-craft instruction matched for time, practice and instructor contact. Kuo's provisional smallest effect size of interest is 0.30, needing about 176 learners per arm in an individually randomized contrast; a single-site course with eight sections of 25 per arm detects only a much larger effect, making null results inconclusive rather than falsifying. Expertise, task complexity, model version and instructional conditions enter as moderators.

The strongest move is reframing the question from whether generative AI helps creativity to which prompts, at which stage, support which thinking mode, letting one framework explain both premature convergence and productive dual-mode support. The weakness is that none of it has been tested.

## What this means for practice

- **Instructors.** Teach the three prompt types explicitly and ask students to name whether a prompt opens, narrows or reflects before sending it; require a declared trigger for off-matrix prompts.
- **Curriculum designers.** Place prompting instruction early, using the imitate–modify–create–evaluate progression, and require dialogue logs with provenance notes as deliverables.
- **Instructional designers.** Build the alignment matrix, rubric and failure-mode repairs into briefs and exemplars, and pair AI dialogue with field data so generated insights remain hypotheses.
- **Faculty developers.** Prepare instructors to distinguish exploratory from evaluative moves themselves before expecting students to do it.
- **Researchers.** Treat the six propositions as a validation agenda: establish the rubric's reliability and coding validity before testing whether alignment predicts outcomes.

## Limitations

- The paper is conceptual: no data, sample, instrument or result, and all six propositions await test.
- The typology's exhaustiveness is analytic; segmentation of hybrid prompts and the validity of surface features as indicators of function remain untested.
- The framework inherits the Double Diamond's stage structure, which Kuo calls a normative idealization; where a course does not impose stages, alignment becomes ill-defined.
- The evidence base is uneven: some load premises rest on preprints, the corpus mixes school-age and higher-education samples, and the worked scenario extrapolates middle-school evidence to undergraduates.
- The rubric has no reliability or validity evidence of its own, and the deviation rules are untested.

## Citation

Kuo, Y.-M. (2026). [*Aligning prompts with design stages: a testable framework for teaching prompt engineering in generative AI-supported design thinking education*](https://doi.org/10.3389/feduc.2026.2036047). *Frontiers in Education, 11*, Article 2036047.
