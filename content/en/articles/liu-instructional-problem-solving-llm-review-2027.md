---
title: "Generative AI in Instructional Problem-Solving Structures: A Systematic Review of LLM-Based Applications Across Well- and Ill-Structured Problems"
created: "2026-11-30T06:56:46-05:00"
updated: "2026-11-30T06:56:46-05:00"
type: article
authors: ["Liu, H.", "Wang, T.", "Shen, J."]
published: "2027"
venue: "The Asia-Pacific Education Researcher, 36:13"
source_url: https://doi.org/10.1007/s40299-026-01159-1
doi: "10.1007/s40299-026-01159-1"
sources: ['raw/papers/liu-instructional-problem-solving-llm-review-2027.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [literature review]
page_kind: [synthesis]
level: [higher ed, k 12]
audience: [researchers, instructional designers, instructors, educational technology developers]
discipline: [stem education, cs education, language learning]
technology: [generative-ai, llm, conversational-ai, multimodal, simulation, prompt-engineering]
assessment: [evaluative-judgment, self-report-measures]
methods: [meta-analysis-systematic-review, qualitative-research, quantitative-research, mixed-methods-research]
foundations: [cognitive-offloading, critical-thinking, teacher-role, limitations-in-aied-research]
ethics: [hallucination-risk, automation-bias]
connected_concepts: [problem-solving, problem-based-learning, scaffolding, metacognition, cognitive-offloading, prompt-engineering, intelligent-tutoring, critical-thinking]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Liu, Wang and Shen synthesized 94 empirical studies published between 2023 and 2025 to ask whether [[generative-ai|generative AI]] does the same instructional work in well-structured and ill-structured problems. It does not. Instructionally configured [[llm|LLM]] approaches dominate both — 71.05% of the 38 well-structured studies and 71.43% of the 56 ill-structured ones — but general-purpose [[conversational-ai|chatbots]] appear in 26.32% of well-structured studies against 3.57% of ill-structured ones, while [[multimodal|multimodal]] production and multi-agent or role-play approaches are nearly absent from the former (0.00% and 2.63%) and common in the latter (12.50% each). The split runs through roles, monitoring demands and reported effects: verification and procedural support on one side, exploration and representation on the other. The argument is that [[generative-ai|GenAI]]'s educational value depends on alignment with task demands, not on model capability.

The learning sciences have separated well-structured from ill-structured problems for decades: clear goals, explicit rules and stable criteria on one side; ambiguous goals, incomplete constraints and shifting solution paths on the other. [[generative-ai|Generative AI]] research has largely ignored the distinction, treating AI-supported [[problem-solving|problem solving]] as one practice with one expected effect. If the distinction is real, it should show in the tools educators choose, the roles the AI plays, and the learning reported.

## Key Findings

- **The unit of analysis is the study, not the learner.** The search returned 821 records from Web of Science, Scopus, IEEE Xplore and ERIC (November 2022 to October 2025); deduplication left 503, title and abstract screening 237, and full-text review 94, of which 38 were coded well-structured and 56 ill-structured.
- **Quality was appraised rather than assumed.** Against MMAT 2018, 69 studies (73.4%) met five of five criteria and two (2.1%) met two; two coders classified problem structure at κ = 0.909 and tool configuration at κ = 0.913.
- **The evidence base is recent and methodologically uneven.** Of the 94 studies, 62 (66.0%) appeared in 2025 against 7 (7.4%) in 2023, and 34 (36.2%) were quantitative non-randomized against 9 randomized controlled trials (9.6%).
- **One configuration dominates both structures; the divergence sits in the remainder.** Instructionally configured LLM approaches — structured prompts, task scripts, scaffolds, customized systems, knowledge-grounded resources — account for 67 of 94 studies (71.28%), split almost evenly: 71.05% of well-structured studies and 71.43% of ill-structured ones. General-purpose conversational LLMs were coded in 10 well-structured studies (26.32%) and 2 ill-structured ones (3.57%); multimodal generative production tools in none (0.00%) and 7 (12.50%); multi-agent, simulation or role-play approaches in 1 (2.63%) and 7 (12.50%).
- **Roles follow the same line.** In well-structured problems GenAI was positioned as a tutor-like support tool, a verifier or a cognitive accelerator, supplying explanation, procedural guidance, error identification, answer checking, stepwise hints and immediate feedback, most often in programming and STEM tasks. In [[problem-based-learning|problem-based]] and design contexts it was positioned as a generative resource, co-design support, reflective [[scaffolding|scaffold]] or context-building resource, supporting idea generation, evidence organization, design revision, multimodal representation, perspective taking and solution elaboration.
- **Cognitive support differs in kind, not only in degree.** Well-structured studies report reduced effort on lower-level procedures and faster rule application, alongside shallow processing and an illusion of competence in programming, where novices overestimate their understanding after receiving executable code. Ill-structured studies report GenAI as a scaffold for organizing information, expanding ideas and building workable representations.
- **Monitoring shifts from checking outputs to steering a process.** In well-structured tasks [[metacognition|metacognitive regulation]] concentrated on whether answers and reasoning steps were accurate, and could stall at verifying final answers rather than examining the learner's own understanding. In ill-structured tasks it concerned tracking goals, judging the relevance of suggestions and revising [[prompt-engineering|prompts]] and strategies mid-task; learners did this more when guided to refine and monitor, and less when they accepted initial outputs.
- **Higher-order thinking takes different forms.** Well-structured studies examined [[critical-thinking|critical thinking]] as spotting logical errors, judging whether solutions met given rules and justifying intermediate steps, with template-based generation associated with reduced originality. Ill-structured studies examined comparison of alternative solutions, multi-agent debate and justification, and reported gains in idea fluency, diversity of solutions and novelty.
- **Reliability failures are structure-specific.** Well-structured tasks surface outputs that look conceptually sound but carry numerical or rule-based errors, and GenAI checks surface answers more reliably than errors in intermediate reasoning. Ill-structured tasks surface hallucinated or fabricated content that novices with limited evaluative expertise struggle to identify.
- **GenAI amplifies differences learners already have.** Higher-performing learners used it iteratively, comparing and revising; lower-performing learners accepted initial outputs with limited revision, and learners with less prior knowledge were more likely to treat it as an authority.

## Why configuration tracks task structure

The near-identical share of instructionally configured LLM use is the finding most easily misread. It does not mean the same intervention appears in both: coding assigned each study its dominant configuration rather than the tool brand, ranking role-play and simulation above multimodal production and both above structured-prompt use, so a ChatGPT role-play counts as multi-agent while a scaffolded ChatGPT activity counts as instructionally configured. The 71% therefore measures design intent — the field has converged on wrapping LLMs in prompts, scripts and scaffolds whatever the task — and the informative variation is what sits outside that wrapper.

The mechanism comes from the task. When goals and criteria are explicit, a learner can check a generated explanation, hint or answer against a known standard, so conversational use is workable and the AI's contribution reads as convergence on a verifiable outcome — close to an [[intelligent-tutoring|intelligent tutoring system]], where prompts and feedback steer a learner toward a predefined goal. When criteria are not defined in advance there is nothing to check an answer against, and the useful contribution shifts to expanding the material a learner can reason over: ideas, representations, perspectives, scenarios. That is why multimodal production and simulated roles cluster in the ill-structured set.

## The cost of convergence

Both structures carry the tension in opposite directions. In well-structured work the risk is substitution: an executable solution or a complete answer removes the reasoning the task exists to produce, which the review reports as [[cognitive-offloading|cognitive offloading]] — shallow understanding, weakened basic skills, inflated confidence — rather than as a performance loss, because performance often improves. In ill-structured work the risk is accumulation: more generated content is not better problem solving, and diverse AI-generated ideas do not by themselves indicate higher-order thinking — that depends on whether learners compare, justify and build original responses rather than selecting and editing templates.

The authors read the chronology as a response to those risks: studies from 2023 tested what LLMs could do and flagged unreliability, work in 2024 embedded structured prompts and scaffolds, and work in 2025 moved into situated designs such as AI-assisted problem-based learning, multi-agent debate and multimodal production — broad tendencies rather than stages.

## What this means for practice

- **Instructional designers.** Choose the configuration from the problem structure, not the tool. Name the cognitive activity the task must produce — checking a procedure, or framing and defending a solution — then decide whether the AI supplies hints, verification, perspectives or production support.
- **Instructors working on well-structured tasks.** Keep the learner responsible for explaining, checking and justifying. Ask for reasoning alongside the answer, and treat complete or runnable output as a signal to probe understanding rather than as evidence of it.
- **Instructors working on ill-structured tasks.** Configure for comparison rather than generation: require multiple alternatives, explicit criteria, and a defense of the chosen path. Volume of AI-generated material is not progress.
- **Educational technology developers.** The differentiator is not the model but the wrapper: hint ladders and verifiers for convergent tasks, scenario, perspective and representation tools for open ones, with prompts pre-structured so learners are not left carrying the [[prompt-engineering|prompt]] burden.
- **Researchers.** Report problem structure as a design variable; a study that pools both structures cannot be compared with this evidence base.

## Limitations

- The review contains no meta-analysis and reports no pooled effect size. Its percentages describe how many studies were coded in each category, so nothing here estimates how much GenAI helps.
- The evidence base is concentrated in higher education: 78 studies (83.0%), against 14 in K–12 (14.9%, of which 2 were at the primary level) and 2 in vocational training (2.1%). The patterns may not hold for younger learners, still developing the evaluative and regulatory capacity the review says the benefits depend on.
- Causal claims are not supported by the design mix: 9 randomized controlled trials (9.6%) against 34 quantitative non-randomized studies (36.2%), 18 qualitative studies (19.1%) and 10 quantitative descriptive ones (10.6%).
- Assigning one primary configuration per study compresses multi-tool interventions, and the precedence rules privilege role-play and simulation over structured-prompt use, inflating that category relative to another coding scheme.
- Reported effects are the reviewed authors' own, synthesized thematically rather than re-analyzed; in a field this young, positive findings may be more visible than methodological constraints, and the authors caution that lower-quality studies should not be weighted equally.
- Many interventions were short term and several relied on self-report rather than behavioral data, so persistence, transfer and novelty effects cannot be separated; the search stopped in October 2025 and covered English-language peer-reviewed work in four databases.

## Citation

Liu, H., Wang, T., & Shen, J. (2027). [*Generative AI in Instructional Problem-Solving Structures: A Systematic Review of LLM-Based Applications Across Well- and Ill-Structured Problems*](https://doi.org/10.1007/s40299-026-01159-1). *The Asia-Pacific Education Researcher*, 36:13.
