---
title: "Generative AI adaptive narratives to enhance nursing diagnostic reasoning: a classroom innovation"
created: "2026-12-27T04:31:00-05:00"
updated: "2026-12-27T04:31:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/ferreira-diaz-adaptive-narratives-nursing-2026.md"]
authors: ["María José Ferreira Díaz"]
venue: "BMC Nursing"
doi: "10.1186/s12912-026-04359-8"
source_url: "https://doi.org/10.1186/s12912-026-04359-8"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, mixed-methods-research]
discipline: [nursing education]
level: [undergraduate]
audience: [instructors, researchers]
foundations: []
pedagogy: [storytelling-in-education, self-efficacy, experiential-learning]
technology: [generative-ai, simulation]
assessment: [rubrics, self-report-measures]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ferreira Díaz (2026) tested a [[generative-ai|generative AI]] pipeline that expanded twelve authentic coronary patient narratives into adaptive [[storytelling-in-education|narrative learning]] cases for 46 second-year nursing students at the University of Santiago de Compostela. Half the class read one static narrative; the other half worked with two or three AI-generated variations of the same patient and re-mapped NANDA-I, NIC, and NOC labels each time. The adaptive group scored higher on diagnostic accuracy, intervention–outcome coherence, and [[self-efficacy|self-efficacy]]. Because the groups also differed in how much mapping practice they did, the pilot supports narrative variability rather than the model as the active ingredient.

## Key Findings

1. Students who worked with adaptive AI-generated variations scored higher on diagnostic accuracy than students who read one static narrative.
2. NIC–NOC coherence was stronger in the adaptive group, whose mean reached 3.51.
3. Self-efficacy for using standardized nursing language was also higher in the adaptive group.
4. All three outcome differences were large by the study's own effect-size standard.
5. Student reflections described closer attention to cues, repeated revision of diagnoses and care plans, and greater perceived authenticity.
6. Every participant completed the activity, and 91% of the adaptive group rated it useful or very useful.
7. The model only expanded existing patient narratives; it did not generate diagnoses, select interventions, or evaluate students.

## How the adaptive cases were built

The source material came from a previously published qualitative study of twelve coronary patients discussing nutritional risk during cardiac rehabilitation. From those anonymized excerpts the author built a four-step pipeline with a large model based on the GPT-4 architecture, accessed between March and May 2024 through a secure institutional interface. The steps were verbatim reproduction, contextual expansion, controlled variation, and pedagogical structuring. Variation was set in advance along health literacy, emotional tone, readiness for change, and environmental barriers such as vending machines and food insecurity. Prompts forbade new clinical conditions or diagnostic conclusions. Every output was read by the author, a PhD-prepared nurse educator, and checked for fidelity to the patient's voice, coherence, clinical plausibility, and fit with the task; unacceptable text was revised or discarded. No narrative reached students without that review. The model was not fine-tuned, and it produced no NANDA-I label, NIC intervention, or NOC outcome. Students did all mapping with standard reference manuals. This matters for reading the study: the model supplied cue variety for the narrative [[simulation|simulations]], and the reasoning stayed with the learner and the teacher.

## Accuracy, coherence, and confidence

Each group of 23 students attended the same 90-minute seminar with the same instructor, identical objectives, and the same manuals. Both worked with written narratives only. The control group completed one NANDA–NIC–NOC mapping; the adaptive group repeated the mapping across two or three variations. On a 0–4 diagnostic accuracy [[rubrics|rubric]] the control mean was 2.39 and the adaptive mean 3.17, with an effect size of 1.34. Coherence of intervention–outcome mapping rose from 2.74 to 3.51 (d = 1.25), and self-efficacy on a 7-item scale from 3.08 to 3.72 (d = 1.23). All comparisons were reported as significant at p < 0.001. Groups did not differ at baseline in age, gender, or prior exposure to standardized nursing language.

Two features of this comparison limit what it shows. Measurements were taken immediately after the session, so they capture performance on the materials just practiced, not retention. More importantly, the conditions differed in the number of mappings completed, not only in narrative variability. The paper's own comparison table makes this explicit: the control group did a single mapping, the adaptive group repeated it. Time on task and total practice were therefore not equated, and the reported effects combine the variation with extra repetitions.

## What students said they noticed

A reflexive thematic analysis of the 46 written reflections produced three themes: enhanced sensitivity to narrative cues, iterative refinement of reasoning, and perceived authenticity and engagement. Students said the variations made them attend to shifts in emotional tone, health literacy, and environmental constraint, and that a changed tone forced them to reconsider a diagnosis. One quotation captures the mechanism: "When the emotional tone changed, I had to rethink the diagnosis." Another, "It felt like meeting the same patient on different days," describes the authenticity theme, which the authors tie to the cases being grounded in real patient voices. These accounts align with the quantitative pattern, and they are [[self-report-measures|self-report]]: they describe what students noticed and valued, not measured learning. Completion was universal, and 91% of the adaptive group called the experience useful or very useful, with 87% interested in more AI-generated scenarios. Perceived authenticity is also a judgment about the materials, not a measured outcome of diagnostic accuracy. The design does not show whether the students' [[reflection|reflection]] caused the score differences or merely described them.

## What this means for practice

- **Instructors.** Use several variations of one patient to make students re-justify a diagnosis, and keep the number of mappings identical across students if you want to attribute gains to the variation.
- **Instructional designers.** Put every generated case through a named reviewer who checks fidelity, plausibility, and scope before it reaches students, and keep a record of what was revised or discarded.
- **Educational technology developers.** Let the model vary narrative cues only; leave diagnosis, intervention choice, and outcome mapping to students with reference manuals.
- **Researchers.** Treat these results as a feasibility signal and next test equal time on task, a non-AI variation condition, and retention beyond the session.

## Limitations

- The study is a pilot at one university with 46 students in a single 90-minute seminar, without a sample-size calculation.
- The adaptive group completed more mappings than the control group, so practice amount is confounded with narrative variability.
- All outcomes were measured immediately after the activity; retention and transfer to clinical placements were not tested.
- The single author reviewed the AI narratives and analyzed the data, with no inter-rater reliability or external expert panel.
- The coherence rubric and self-efficacy scale were researcher-developed, and the self-efficacy measure is [[self-report-measures|self-report]].

## Citation

Ferreira Díaz, M. J. (2026). [*Generative AI adaptive narratives to enhance nursing diagnostic reasoning: a classroom innovation*](https://doi.org/10.1186/s12912-026-04359-8). *BMC Nursing, 25*(1), 182. https://doi.org/10.1186/s12912-026-04359-8
