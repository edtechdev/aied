---
title: "Multilingual Gen-AI simulations for social-emotional learning in teacher education: a cross-cultural pilot study"
created: "2026-12-20T17:39:24-05:00"
updated: "2026-12-20T17:39:24-05:00"
published: "2026-07-14"
type: article
authors: ["Ronen Kasperski", "Merav Esther Hemi", "Maria Laura Angelini", "Dorota Chimicz"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1874639"
source_url: "https://doi.org/10.3389/feduc.2026.1874639"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study, interviews]
methods: [qualitative-research]
discipline: [teacher education]
level: [graduate, higher ed]
audience: [instructors, researchers]
foundations: [human-ai-collaboration]
pedagogy: [social-emotional-learning]
technology: [generative-ai, simulation]
ethics: [multilingual-learning]
sources: ["raw/papers/kasperski-multilingual-gen-simulations-social-emotional-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [desirable-difficulties, experiential-learning, generative-ai, human-ai-collaboration, multilingual-learning, prompt-engineering, qualitative-research, simulation, social-emotional-learning, teacher-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Kasperski et al. (2026) report an exploratory design study of a multilingual [[generative-ai]] [[simulation]] developed for [[social-emotional-learning]] in [[teacher-education|teacher education]] and examined across three countries and languages. The authors analyze the construction prompt as a bounded design artifact and pair that reading with end-of-semester group interviews involving 20 in-service and 66 pre-service teachers in Israel, Spain and Poland, analyzed inductively in the tradition of [[qualitative-research]]. The architectural finding is a gated [[human-ai-collaboration]] in which the model scaffolds design while the educator retains authority, followed at runtime by a role-bound character that withholds advice until the participant ends the dialogue. Participants described rapid emotional activation, difficulty and uncertainty, slowed and regulated responding, reconstruction of responses, and professional reflection. Even so, the experiential pattern converged across sites, and differences in professional status and exposure confound the cross-cultural comparison. The study contributes a mechanism account that links prompt-level constraints to reported experience, while the evidence remains self-reported, retrospective and unevenly dosed across the three [[multilingual-learning]] cohorts.

## Key Findings
1. A gated human-AI co-design sequence requires the educator to confirm each design stage before the model may advance.
2. At runtime the prompt binds the model to one character and forbids advice or analysis until the participant ends the dialogue.
3. Participants across all cohorts reported emotional activation, treating the exchange as a real professional encounter.
4. Moments of blockage and uncertainty pushed participants to revise their stance instead of defending their first response.
5. The written format slowed the exchange and opened a space for rereading, revising and softening tone.
6. Participants weighed competing responses and described the simulation as a mirror of their habitual professional reactions.
7. The environment was judged bounded, with missing nonverbal cues, limited escalation and generic feedback named as constraints.

## A gated co-design and a role-bound runtime
The construction prompt walks the designer through delimited sections: background elicitation, character construction, operation rules, and termination and reflection design. It asks the model to finish each section, obtain confirmation, and only then proceed. The scaffolding that supports authoring is withheld from participants, so design-time support and runtime behavior stay separate. Where the designer reports difficulty, the model may propose options, but selection remains with the educator. Authorship is distributed and asymmetrical: the model organizes, while epistemic authority over the dilemma stays human.

At runtime the separation tightens. The prompt restricts the model to the character, permits short turns of approximately two to five lines, forbids analysis or meta-commentary, and blocks any shift to the neutral facilitator until an explicit stop. Reflection is displaced rather than embedded: an open dialogue asks one question at a time for a maximum of two to three turns, then a standardized questionnaire presents four questions in sequence. The prompt also bars advice, and if a participant asks what they should have done, the model deflects to the human instructor. The authors read this as engineering a space where uncertainty is sustained, connecting it to [[desirable-difficulties]] and reflection-in-action.

## Slowed interaction and the unlearning sequence
Across cohorts the experiential pattern ran from emotional activation, through disruption and re-adjustment, to slowed responding, reconstruction of responses and reflection on the professional self. In Spain and Poland activation came quickly, often after initial detachment; in Israel it took the form of cumulative interactional pressure across four class sessions. The written medium did much of this work. Participants deleted and rewrote responses, and noted that a live exchange would have demanded an immediate reply. These accounts fit [[experiential-learning]]: the simulation supplies a shared reference point that group discussion then interrogates.

The authors interpret the sequence through unlearning, treating discomfort as a threshold that makes habitual frames available for revision. The AI's persistence mattered, because repeated failure of familiar moves forced a search for new ones. Experience moderated the pathway rather than the sequence: pre-service teachers met uncertainty as an emerging communicative stance, while practicing teachers were disrupted mainly when established routines stopped working.

## Where the design runs out
Participants named the absence of nonverbal cues as the clearest limit, though the authors note that much teacher-parent communication now runs through text anyway, so the loss may isolate wording. Further constraints were internal to the model: escalation stayed narrow because the system avoids insult or harm, characters held one line without the sudden shifts of real people, and the reflective phase tended toward affirmation and generic guidance. One participant reported a drop in response quality after a paid subscription expired, a reminder that [[prompt-engineering]] cannot fully control the system underneath. The authors add that without co-design with local teacher educators, such environments may reproduce dominant cultural models of teaching.

## What this means for practice
- **Instructors.** Use the simulation as a shared reference point for debriefing, and keep facilitation in the room rather than inside the model.
- **Curriculum designers.** Treat the gated construction sequence as the artifact: one decision per confirmed stage, with the dilemma and stopping rules fixed before enactment.
- **Educational technology developers.** Build for tone variability, realistic escalation and multimodal channels, and log dialogues so reflective claims can be checked against what was said.
- **Researchers.** Treat transcripts as a separate analytic layer; this account rests on retrospective report and cannot show transfer to classroom conduct.

## Limitations
- Data are retrospective self-report from end-of-semester group interviews, so recall and social desirability shape accounts; no in-situ logs or classroom follow-up were collected.
- Exposure was uneven, with four class sessions in Israel and one session in Spain and Poland, and the in-service cohort differed in professional status, so cohort differences cannot be attributed to cultural-linguistic context.
- The study was not designed to isolate cohort differences, and the themes derive only from active contributors; passive focus-group attendees produced no coded text.
- All cohorts used one LLM platform and model version, yet generative stochasticity means the architecture may behave differently elsewhere, and quotes were translated into English for reporting.

## Citation

Kasperski, R., Hemi, M. E., Angelini, M. L., & Chimicz, D. (2026). [Multilingual Gen-AI simulations for social-emotional learning in teacher education: a cross-cultural pilot study](https://doi.org/10.3389/feduc.2026.1874639). Frontiers in Education, 11, 1874639.
