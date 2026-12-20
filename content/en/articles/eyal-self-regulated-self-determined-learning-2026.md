---
title: "From self-regulated to self-determined learning: identifying the heutagogical gap and designing GenAI scaffolds in asynchronous higher education"
created: "2026-12-20T17:08:15-05:00"
updated: "2026-12-20T17:08:15-05:00"
published: "2026-08-21"
type: article
authors: ["Liat Eyal", "Inbal Koloshi-Minsker"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1895481"
source_url: "https://doi.org/10.3389/feduc.2026.1895481"
evidence_context: educational
page_kind: [framework]
research_method: [secondary analysis]
methods: [qualitative-research]
discipline: [learning sciences, teacher education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [agency]
pedagogy: [self-regulated-learning, self-directed-learning, scaffolding]
technology: [generative-ai]
assessment: [evaluative-judgment]
sources: ["raw/papers/eyal-self-regulated-self-determined-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [agency, ai-literacy, evaluative-judgment, generative-ai, help-seeking, metacognition, online-teaching-and-learning, prompt-engineering, qualitative-research, scaffolding, self-determination-theory, self-directed-learning, self-regulated-learning, teacher-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Eyal and Koloshi-Minsker (2026) examined how [[teacher-education|preservice teachers]]' reflections on an asynchronous course reveal the transition from [[self-regulated-learning|self-regulated learning]] to [[self-directed-learning|self-determined learning]], and how [[generative-ai|generative AI]] might scaffold that shift. The study is a [[qualitative-research|qualitative secondary analysis]] of 304 meaning units drawn from reflective questionnaires completed by preservice teachers in one asynchronous teacher education course. Using a four-level heuristic of heutagogical gap severity, the authors coded how learners regulated study within an existing structure while still depending on instructors for goals, pathways, products, and [[evaluative-judgment|evaluative criteria]]. Most units showed some gap, but the dominant pattern was mild rather than severe: students could organize, monitor, persist, and seek [[help-seeking|help]] while remaining bounded by course requirements. The analysis distinguishes structural flexibility from pedagogical [[agency]] and uses those patterns to propose the AI-Enhanced Heutagogical Cycle and a repository of [[scaffolding|scaffolding]] prompts. The framework and prompts are presented as an empirically grounded design output, not a tested intervention, and the authors call for validation in future studies.

## Key Findings
1. Most coded reflections showed some heutagogical gap, indicating that self-regulation was present yet bounded by course structure.
2. Mild gaps dominated the dataset, while substantive and critical gaps concentrated in the social and motivational dimensions.
3. Cognitive reflections showed effective organization of materials and time that rarely extended into independent pathway design.
4. Metacognitive monitoring was polarized between independent evaluative judgment and reliance on external confirmation.
5. Help-seeking served some learners as productive peer comparison and left others isolated or dependent.
6. Learners often persisted through difficulty without articulating strategies for managing emotional load.
7. The identified gaps were translated into differentiated GenAI scaffold roles rather than generic assistance.

## What the heutagogical gap captures

The construct names a developmental space: learners regulate learning effectively inside a structure that others define, while showing a need, difficulty, or unrealized potential that calls for support toward self-determined learning. The authors treat the gap as a transition point, not a learner deficit, and separate it from autonomy, agency, [[metacognition]], and scaffolding. Self-regulated learning explains management within a given environment; heutagogy asks how learners define goals, pathways, products, and criteria. [[self-determination-theory|Self-determination theory]] adds the motivational side, since autonomy, competence, and relatedness shape whether online learners experience ownership. The analysis reports that 264 of the 304 meaning units (86.8%) reflected some level of gap, with 150 (49.3%) mild, 108 (35.5%) substantive, and 6 (2.0%) critical; 114 units (37.5%) were substantive or critical. Dimensions differed: the motivational dimension showed the highest rate of any gap at 96.6%, and the social dimension the largest share of substantive or critical gaps at 45.9%.

## How the analysis proceeded

The dataset came from an open-ended reflective questionnaire with ten questions, administered at the end of a compulsory asynchronous course of one semester and 28 academic hours for 75 preservice teachers. The original SRL analysis segmented responses into 1,050 meaning units; this study selected 304 that showed regulation, dependence, agency, reflection, help-seeking, coping, or movement beyond course requirements. Two researchers coded independently after calibration, assigned an ordinal gap level, and resolved disagreements by consensus; unresolved adjacent positive gaps took the higher code. Before consensus, exact agreement was 53.6%, agreement within one point was 93.4%, and quadratic-weighted Cohen's kappa was low (κw = .14). The higher-code rule may have inflated severity classifications, though it did not apply to no-gap disagreements and so could not inflate overall prevalence. Sixteen representative quotations supported deeper analysis of gap type and expected GenAI role. The study used anonymized secondary data under institutional ethics approval.

## From gap evidence to generative AI scaffolds

The second research question produced the AI-Enhanced Heutagogical Cycle, which aligns an SRL dimension, a heutagogical transition, and a pedagogically constrained GenAI role. The mapping assigns a strategic planner to the move from reactive organization to pathway design, a Socratic tutor to monitoring without questioning, a creativity partner to knowledge transformation, a simulated peer to dependence or isolation, and a resilience coach to coping without explicit regulation. Each prompt requires learners to state a goal, justify a choice, compare alternatives, or reflect before receiving suggestions, so the response depends on learner reasoning. This design treats [[prompt-engineering|prompt design]] as pedagogical work and frames the tool as a feedback partner whose value lies in prompting deliberation. The authors connect the model to [[online-teaching-and-learning|asynchronous online learning]] in teacher education, where preservice teachers are both learners and future designers of environments. They also flag risks: fluent but shallow understanding, dependence on AI as authority, and weakened metacognition when the tool plans or evaluates for the learner. The AIHC and repository remain a design synthesis, supported by consistency with students' accounts rather than by outcome data.

## What this means for practice

- **Instructors.** Embed prompts in course modules for planning, monitoring, knowledge transformation, peer dialogue, or coping.
- **Instructional designers.** Pair each prompt with the learner need and SRL dimension it targets, keeping safeguards that require a goal, justification, or comparison.
- **Curriculum designers.** Teach GenAI use as part of [[ai-literacy|AI literacy]], including when to rely on it, how to evaluate outputs, and where its limits lie.
- **Faculty developers.** Prepare teacher educators to model constrained GenAI use so preservice teachers learn responsible AI-supported design.
- **Researchers.** Validate the heutagogical gap through intervention and design-based studies, not as a diagnostic measure.

## Limitations

- The study reanalyzed data collected for self-regulated learning, so it may miss forms the original instrument did not elicit.
- The sample comprised 75 preservice teachers from one institution and one asynchronous course, which limits transferability.
- The anonymized dataset lacked demographic variables, preventing subgroup analysis, and meaning units may have contributed unevenly.
- Retrospective self-reports may be affected by recall bias and social desirability, and the study included no behavioral trace or log data.
- Chance-corrected coding agreement was low, the gap scale remains an emerging analytic tool, and the prompt repository was not tested as an intervention.

## Citation

Eyal, L., & Koloshi-Minsker, I. (2026). [From self-regulated to self-determined learning: identifying the heutagogical gap and designing GenAI scaffolds in asynchronous higher education](https://doi.org/10.3389/feduc.2026.1895481). Frontiers in Education, 11, 1895481.
