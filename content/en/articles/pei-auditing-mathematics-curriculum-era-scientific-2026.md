---
title: "Auditing Mathematics Curriculum for AI-Era Scientific Practices: A Generative-AI-Assisted Framework"
created: "2026-12-21T22:45:53-05:00"
updated: "2026-12-21T22:45:53-05:00"
published: "2026-12-18"
type: article
authors: ["Qingyun Pei"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.30135"
source_url: "https://doi.org/10.48550/arXiv.2612.30135"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [quantitative-research, ai-assisted-educational-research]
discipline: [math education]
level: [secondary]
audience: [curriculum designers, researchers, policymakers]
foundations: [curriculum-design, computational-thinking]
pedagogy: [bloom-taxonomy]
technology: [generative-ai, llm, educational-nlp]
assessment: [assessment-validity]
ethics: [hallucination-risk]
institutions: [governance]
sources: ["raw/papers/pei-auditing-mathematics-curriculum-era-scientific-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-assisted-educational-research, assessment-validity, benchmark, bloom-taxonomy, computational-thinking, curriculum-design, educational-nlp, generative-ai, governance, hallucination-risk, human-in-the-loop-ai, learning-analytics, llm, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Pei (2026) reports an exploratory case study that builds and demonstrates a [[generative-ai|generative-AI]]-assisted audit framework for a five-course [[secondary-education|high school]] [[math-education|mathematics]] pathway. Objectives are extracted by deterministic parsing and rule-based [[educational-nlp|educational NLP]], mapped through a frozen ontology with a constrained [[llm|large language model]], and matched to an occupational-skills [[benchmark]] drawn from O*NET Data Scientists profiles, with every derived field tied back to its source text. Pei treats the model as a restricted research instrument rather than an autonomous evaluator, and argues that [[curriculum-design|curriculum design]] and [[computational-thinking|computational-thinking]] researchers gain a traceable procedure for [[quantitative-research|quantitative research]] and [[ai-assisted-educational-research|AI-assisted educational research]] on written curricula while guarding against [[hallucination-risk|hallucination risk]], building in [[governance|human review]], and keeping claims within [[assessment-validity|assessment validity]] limits. Alignment with the benchmark varied sharply across courses and mathematical domains, and [[bloom-taxonomy|Bloom-oriented]] cognitive demand predicted alignment only at the most aggregated level. Because the evidence is the intended curriculum, the author limits conclusions to alignment patterns, not enacted instruction, student learning, or course quality.

## Key Findings

1. **Alignment is uneven across the pathway.** AP Calculus shows the strongest alignment and Geometry the weakest.
2. **Domain analysis sharpens the picture.** Statistics, Calculus and Modeling align strongly; Geometry and Trigonometry align weakly.
3. **Cognitive demand barely tracks alignment at the row level.** Small positive associations did not survive adjustment for course and entity group.
4. **Demand and alignment are not interchangeable.** An analytic objective can address content with no benchmark counterpart; a routine objective can match a skill.
5. **Aggregation level changes the result.** Only the maximum cognitive score, not the mean, was associated with unique skill coverage at the course-entity level.
6. **Raw curriculum text overstates content.** Cross-course standards and instructional language must be filtered before alignment is estimated.
7. **Traceability is not accuracy.** Preserved records make classifications inspectable, but no independent human-coded reference set was used.

## What the audit pipeline does

Pei builds the workflow so the model never writes new labels. Objectives come from deterministic parsing rules keyed to document structure; spaCy dependency parsing and lemmatization then split each into an action verb and a knowledge object. Only the mapping stage calls the model, which receives a frozen ontology of 57 entities in 10 domains, must return one of them, and runs at temperature 0.0. Course-scope validity is decided by a fixed mapping file, and rows mapped outside the focal course are excluded rather than relabeled. Skill matching uses 32 O*NET descriptors and accepts only conceptual, procedural, representational or analytical relationships. Cognitive demand comes from semantic similarity between each action-object pair and [[bloom-taxonomy|Bloom]] anchor verbs. Review is configurable at each stage, so [[human-in-the-loop-ai|human-in-the-loop]] checkpoints can accept or revise records.

## Where alignment sits in the curriculum

After filtering, the primary sample holds 1,463 course-scope-valid Core Math rows, down from 2,708 quality-filtered and 1,655 course-scope-filtered rows, forming 1,203 objective-entity and 154 course-entity combinations. AP Calculus has the highest skill-match rate (0.869) and mean match count (1.863); Algebra II (0.740) and Algebra I (0.735) follow, AP Precalculus sits at 0.693, and Geometry ranks last at 0.491 and 0.865. Domain summaries separate what course labels blur: Statistics reaches 1.000 with a mean match count of 2.404, Calculus 0.967, Modeling 0.839, while Geometry records 0.279 and Trigonometry 0.512. Pei reads Geometry's position as a benchmark property: spatial reasoning, measurement, proof and design may serve practice in ways the data-science profile misses. This is finer than most [[learning-analytics|curriculum analytics]] of written text, and shows why one [[benchmark]] cannot stand for all of scientific practice.

## What cognitive demand explains, and at what level

At row level the Cognitive Score correlates weakly with match count (ρ = .079, p = .003) and any matched skill (ρ = .084, p = .001), yet neither association holds in adjusted models (rate ratio 1.022, p = .378; odds ratio 1.091, p = .421). The four objective-entity adjusted models are null. At course-entity level the mean score is unrelated to unique skill coverage, while the maximum score correlates (ρ = .244, p = .002) and survives course fixed effects plus entity-group clustered standard errors (rate ratio 1.161, p = .025). Pei calls this the only measure to retain significance among the eight adjusted models and resists a causal reading.

## What the study adds and what it cannot show

The contribution is a procedure: constraint-first mapping, preserved source text, and multilevel summaries that expose alignment invisible in course titles. Traceability, though, is not accuracy: no agreement with an independent human-coded reference set was estimated, so mapping accuracy remains unestablished ([[assessment-validity|validity evidence]]).

## What this means for practice

- **Curriculum designers.** Audit alignment by mathematical domain rather than course title, using the pattern to see where data analysis and modeling are explicit and where they remain implicit.
- **Administrators.** Treat weak alignment as a prompt to examine a course's place in the sequence; the findings do not justify adding, removing or replacing courses.
- **Instructors.** Remember the audit scores written objectives only; the same objective can be taught with or without the data practice the benchmark names.
- **Assessment designers.** Do not treat high cognitive demand as evidence of occupational relevance.
- **Policymakers.** Recognize that the O*NET data-science profile is one slice of scientific practice and omits experimental inquiry, argumentation, collaboration, ethics and social dimensions.

## Limitations

- One five-course pathway from a single district; distributions should not generalize to other schools, districts or systems, and the transferable contribution is the procedure.
- The data are the written curriculum, so teaching, student competence, achievement and career outcomes are not measured.
- The O*NET Data Scientists profile is a restricted proxy that does not represent all scientific practices or educational quality.
- Classification accuracy is unestablished: no human-coded reference set, no agreement estimate, no test of stability across prompts or model versions.
- The Bloom-oriented Cognitive Score is an operational demand measure derived from action-object phrases, not full objective complexity; the one significant result is exploratory.

## Citation

Pei, Q. (2026). [Auditing Mathematics Curriculum for AI-Era Scientific Practices: A Generative-AI-Assisted Framework](https://doi.org/10.48550/arXiv.2612.30135). arXiv preprint arXiv:2612.30135.
