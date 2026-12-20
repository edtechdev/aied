---
title: "Artificial Intelligence in 21st-century education: adaptive learning, intelligent tutoring and human-Artificial Intelligence complementarity"
created: "2026-12-20T10:03:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Raluca Alexandra ALBESCU", "Carmen ROTUNĂ"]
venue: "Revista Română de Informatică și Automatică"
doi: "10.33436/v36i4y202607"
source_url: "https://doi.org/10.33436/v36i4y202607"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers, administrators]
foundations: [ai-literacy, human-ai-collaboration, teacher-role]
pedagogy: [self-regulated-learning]
technology: [intelligent-tutoring, adaptive-learning, generative-ai, knowledge-tracing]
ethics: [ethics]
institutions: [governance]
sources: ["raw/papers/albescu-ai-21st-century-education-adaptive-tutoring-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, ai-education, ai-literacy, ethics, generative-ai, governance, human-ai-collaboration, intelligent-tutoring, knowledge-tracing, llm, pedagogy, personalized-learning, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Albescu and Rotună (2026) present a critical narrative review of [[ai-education|artificial intelligence in education]], organized around [[personalized-learning|personalized learning]], [[adaptive-learning]], [[intelligent-tutoring|intelligent tutoring systems]] and [[human-ai-collaboration|human–AI complementarity]]. The authors searched Google Scholar and Scopus between June and October 2026, sorted the selected literature into four thematic dimensions, and compared conventional, AI-supported and human–AI collaborative models against six analytical dimensions. Their central claim is a distinction that everyday usage blurs: personalization is a [[pedagogy|pedagogical]] objective, while adaptation is only one mechanism for pursuing it, and the two tutor traditions — [[knowledge-tracing|knowledge-tracing]] systems and [[llm|large language model]] assistants — rest on different architectures, data requirements and limits. The review then offers that complementarity as a design principle, assigning computationally intensive work to machines and contextual judgment to [[teacher-role|teachers]]. The authors are explicit that this is a conceptual proposal drawn from the literature rather than an outcome the review measured, and that a narrative search without a predefined screening protocol cannot establish comparative effectiveness.

*This page summarizes a review paper. It reports no new data: its method is a narrative literature search, there is no sample, instrument or result, and every empirical claim in it is cited from other work or asserted.*

## Key Findings
1. **Personalization is a goal; adaptation is a mechanism.** Treating the terms as synonyms hides which learning objective the mechanism serves.
2. **Knowledge tracing is not the same thing as AI tutoring.** Bayesian and deep knowledge tracing are established methods with their own assumptions; generative assistants need not use them.
3. **Complementarity is a proposal, not a result.** The review positions human–AI collaboration as a design principle, not an empirically validated outcome of the study.
4. **Educational functions divide three ways.** Computationally intensive work suits AI, context-sensitive work stays with teachers, and feedback and pathway design are shared.
5. **Automation and augmentation are different asks.** Replacing a task is not collaborating on it, and the distinction is treated as a precondition for any division of labor.
6. **Automated feedback is not self-evidently good feedback.** Systems that reward answer correctness can miss reasoning and context.
7. **Responsible adoption has named conditions.** Bias mitigation, explainability, data protection, learner autonomy and oversight recur as prerequisites.

## Personalization is a goal; adaptation is a method

The review separates four terms. Personalized learning is the broad pedagogical approach that takes account of learners' needs, interests, goals and agency; individualized learning adjusts pace or support; adaptive learning modifies content, sequence, difficulty or feedback in response to performance; and AI-driven personalization uses learner modeling and data analysis to make those adjustments. The learner model — knowledge, motivational state, performance history — is the input. The authors align adaptive systems with Vygotsky's zone of proximal development and with cognitive load theory, then caution that alignment is interpretive rather than evidence that platforms implement those principles.

Two constraints follow. Personalization driven by historical performance data may narrow cognitive engagement when it steers learners down predefined pathways; meaningful personalization, on this account, requires learner choice, metacognitive reflection and contextual relevance. Access is the second constraint: unequal connectivity, devices and infrastructure limit AI-supported systems most in low-resource settings.

## Two tutor traditions, one feedback question

Conventional intelligent tutoring systems, the review notes, have four components: a domain model, a student model, a tutoring model and an interface. Bayesian Knowledge Tracing, introduced in 1994, estimates mastery probabilistically from observed responses; deep knowledge tracing, from 2015, models sequences of interactions with recurrent networks. The two differ in assumptions, interpretability and data requirements, and [[generative-ai|generative AI]] assistants come from a different lineage that may carry no explicit knowledge-tracing model at all. Feedback is where the traditions are compared. The review treats timely, individualized feedback as the genuine strength of AI-supported systems where teachers face workload limits, then adds the counterweight: automated feedback that prioritizes answer correctness can overlook reasoning and the emotional and creative dimensions of learning. It also rejects the assumption that personalization automatically reduces teacher workload.

## Where the division of labor falls

The comparative section sorts educational functions into three groups. Computationally intensive functions — continuous monitoring, pattern identification, content sequencing, immediate feedback at scale — suit machines. Context-sensitive functions — motivation, emotional and social interpretation, unconventional reasoning, cultural context, judging whether a recommendation is pedagogically appropriate — stay with teachers, because that judgment cannot be fully represented in learner data. Shared functions, including personalized feedback, pathway design, formative assessment and identifying learners who need support, are where AI proposes and teachers validate or override. The comparison is a qualitative synthesis, not a ranking of effectiveness.

The [[ethics|ethical]] section is organized around documented risks rather than hypotheticals: algorithmic bias in English-proficiency assessment and dropout prediction, underrepresentation of disadvantaged learners and students with special educational needs in training data, and cultural bias in generative systems. Explainability, transparent data [[governance|governance]] and scrutiny of learner profiling appear as conditions rather than features. The review cites the UNESCO AI competency framework for students — twelve competencies across four dimensions — and guidance that [[ai-literacy]] should let learners engage with intelligent systems without accepting them as authorities. European regulation supplies the boundary conditions: the GDPR for lawful processing and the AI Act, which classifies some educational AI as high-risk.

## What this means for practice

- **Instructors.** Read an adaptive recommendation as evidence about a pathway, not a verdict on a learner, and keep the interpretive work: motivation, context and unconventional reasoning.
- **Instructional designers.** Ask which learner-modeling approach a system uses before calling it adaptive; a platform that adjusts difficulty need not run knowledge tracing.
- **Administrators.** Treat connectivity, devices and data governance as adoption preconditions, not procurement details; the equity and privacy costs fall hardest on students with the least margin.
- **Faculty developers.** Build the capability the review calls AI literacy: understanding limits, evaluating outputs and knowing when to override.

## Limitations

- The review used a narrative, topic-oriented search with no predefined screening protocol, drawing on two databases between June and October 2026; the authors state it does not claim exhaustive coverage.
- It reports no primary data and cannot establish causal relationships or comparative effectiveness.
- The comparison tables are the authors' own synthesis: characteristics are described as potential, not measured differences, and human–AI complementarity is offered as a framework the authors say requires empirical validation.
- The reviewed applications vary in learner age, subject, institution, national system and technology, which limits how far the synthesis generalizes.

## Citation

Albescu, R. A., & Rotună, C. (2026). [Artificial Intelligence in 21st-century education: adaptive learning, intelligent tutoring and human-Artificial Intelligence complementarity](https://doi.org/10.33436/v36i4y202607). *Revista Română de Informatică și Automatică, 36*(4), 97–110.
