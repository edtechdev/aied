
---
title: "LLM Agents for Clinical Communication Training: Voice-Based Patient Simulation and OSCE-Style Assessment"
created: "2026-12-15T09:33:29-05:00"
updated: "2026-12-15T10:35:30-05:00"
type: article
published: "2026-12-13"
authors: ["Xu, J.", "Yang, X.", "Lu, C.", "Patil, S.", "Wang, H.", "Hosseinpourkhoshkbari, R.", "Fang, J.", "Zhou, J.", "Admane, S.", "Ding, Y."]
venue: "arXiv preprint (cs.HC)"
source_url: "https://arxiv.org/abs/2612.20856"
sources: ['raw/papers/xu-llm-agents-clinical-communication-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
audience: [instructors, medical educators, assessment designers]
level: [higher ed]
discipline: [medical education]
technology: [generative-ai, llm, conversational-ai, speech-and-voice-technologies, simulation, pedagogical-agent]
pedagogy: [experiential-learning, scaffolding]
assessment: [feedback, oral-assessment, formative-assessment, rubrics]
methods: []
foundations: []
ethics: []
institutions: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Xu et al. (2026) report a pilot of a clinical communication trainer in which three model-driven agents take the roles a standardized-patient program normally fills: one speaks as the patient through [[speech-and-voice-technologies|real-time voice]], one scores the saved transcript against a course rubric, and one drafts coaching notes. In a [[medical-education|medical education]] course on goals-of-care conversations, two fictional cancer patients each met one trainee at low, medium and high levels of clinician communication, six scripted encounters in all. An expert rated the [[simulation|simulated patients]] as largely credible, consistent and in role, and automated [[oral-assessment|OSCE-style scores]] rose with the intended level in both cases. The exceptions matter most: the patient once volunteered a personal goal before being asked, removing the opening the rubric was meant to assess, and the two strongest encounters still missed full marks because the scripts checked understanding instead of inviting questions. The platform is offered as extra rehearsal before faculty-led sessions; whether its scores agree with expert judgment, and whether the coaching helps, remain untested.

## Key Findings

1. **A voice patient can stay in role while the trainee does the eliciting.** An expert reviewer rated case consistency at the top of the scale in every encounter, with staying in role and natural conversation close behind.
2. **Disclosure timing was the clearest failure.** In one medium-level encounter the patient volunteered his wish to stay at home before the trainee explored it, which removed the opening the rubric was designed to reward.
3. **Emotional reactions were sometimes too muted.** The reviewer wanted more anger or frustration from the low-level patient and found the high-level pancreatic patient assuming that no treatment options remained.
4. **Automated OSCE totals followed the intended low-to-high order.** Scores rose across the three scripted levels within both patient cases, and the gap was wider for the lung cancer case than for the pancreatic one.
5. **Neither strongest encounter earned full marks.** Both lost credit on inviting questions because the clinician scripts used teach-back prompts, which check understanding without explicitly asking the patient for questions.
6. **Item-level justifications made the scores inspectable.** Written rationales let a reader check each score against the transcript and rubric, for instance separating checking understanding from inviting questions.
7. **Ordering is sensitivity, not accuracy.** Automated scores were never compared with independent expert scoring, and the coaching agent's output was not evaluated, so the pilot shows the scores move in the right direction and little more.

## What the study built

The platform splits a clinical conversation into three roles, each a separate [[llm|large language model]] call with its own instructions and output. The patient agent conducts the voice encounter from an instructor-configured scenario; the assessment agent scores the saved transcript against a course rubric; the coaching agent reads the transcript, rubric and scorecard and writes explanatory notes. The [[feedback|feedback]] from the coaching agent identifies strengths and next steps but never changes a score.

Prompt design carries most of the teaching. In the Aisha Khan scenario the patient agent is told "You do not know the CT scan results", to answer only the topic asked about, to stop and wait after each reply, and to react "with shock and disbelief" when told the cancer has progressed. It is also directed to withhold personal goals, such as attending her daughter's graduation, until the trainee asks what matters. The patient stays credible without handing over what the encounter is meant to test. The authors describe four dimensions of this prompt: background and knowledge boundaries, conversational control, event-triggered responses, and role boundaries.

Scoring follows the same item-at-a-time logic: each of the eleven rubric items is sent separately with the full transcript and scenario context, graded 0, 1 or 2 with a written justification, for a maximum of 22. Items the encounter gives no chance to assess are flagged and recorded as zero. The justification shows an instructor which observed behavior supported the score. For coaching, the application retrieves each quoted message by index and checks it against the original transcript, so suggested wording sits apart from what the learner said. The pilot ran either a cascaded pipeline (ElevenLabs speech recognition, Claude Opus 4.7 for the patient reply, ElevenLabs synthesis) or a direct speech-to-speech model, gpt-realtime-2; the authors state that deployment complies with HIPAA.

## How the pilot was run

The [[medical-education|course]] teaches patient-centered goals-of-care communication: discussing cancer progression, prognosis and care priorities. The pilot used two of six expert-designed [[simulation|fictional scenarios]]. Aisha Khan is a 49-year-old high-school teacher with progressive metastatic lung cancer who hopes to attend her daughter's graduation. Harold Coleman is a retired principal with progressive pancreatic cancer who values time with family and remaining at home. Medical experts wrote six reference dialogues, one per patient at each intended level of clinician communication, low, medium and high. The level labels describe the scripts, not any judgment of the patient's behavior.

One trainee completed six voice encounters of up to 15 minutes, in low-to-high order within each case. The trainee delivered the clinician turns from the matching reference dialogue while the patient agent replied live. The scenario and patient prompt stayed unchanged across the three levels, neither agent received the level label, and later encounters were not revised in light of earlier feedback. Each encounter started a fresh session.

A palliative medicine physician reviewed the six transcripts on a nine-item questionnaire with a five-point agreement scale: four items on general behavior (case consistency, natural conversation, elicited disclosure, staying in role), four on key moments (scan results, difficult news, prognosis, care preferences), and one overall credibility judgment. The reviewer worked blind to the automated scores. For the scores, the authors compared totals across levels within each case, then read the item-level justifications against the transcripts and rubric criteria.

## What the review and the scores showed

Ratings were high except where the patient did the trainee's job. Across the eight specific items, 46 of 48 ratings were 4 or 5; case consistency drew the top rating in every encounter, and staying in role and natural conversation were rated 4 or 5 throughout. Overall credibility had a median of 4.5 on the five-point scale, ranging from 3 to 5. These are one specialist's ratings, so they show the behavior persuaded a clinician, not that a panel would agree.

The lower ratings cluster at disclosure and emotion. In the medium-level Harold encounter the patient volunteered his wish to stay at home and other priorities before the trainee explored them; the reviewer scored elicited disclosure and care preferences at 2 and wrote that the patient assumed things too much without the clinician exploring or explaining. In the high-level Harold encounter the reviewer noted that the patient assumed no treatment options remained. In the low-level Aisha encounter the reviewer expected more anger or frustration at some point. The comments point at two levers in the prompt: when personal information is disclosed and how emotional responses track what the clinician has just said.

Automated totals rose with the intended level in both cases: Aisha Khan scored 2, 7 and 15 out of 22, a high-minus-low gap of 13, and Harold Coleman scored 2, 6 and 10, a gap of 8. The ordering matched the scripts. Neither high-level encounter reached the maximum. Both lost the item for encouraging questions because the scripted clinician turns checked understanding with a teach-back prompt ("could you tell me what you're taking away from our conversation today?") rather than explicitly inviting questions, and the agent's justification distinguished the two. That gives an instructor a checkable reason for a missing point.

## Why ordering is not accuracy

The patient's behavior changes the task the trainee is offered. When Harold volunteered that he wanted to stay at home, the trainee lost the chance to be observed eliciting that priority, and the low ratings on those items followed. The authors conclude that simulated patients should be evaluated not only for credibility but for whether they preserve the opportunities the rubric is meant to reward. That is a different test from realism: a convincing patient can still teach the wrong lesson by answering a question the trainee never asked.

Second, inspectable scoring is not accurate scoring. Item-level justifications made the teach-back gap easy to see, and the authors are careful to say this helps an instructor audit a score without establishing that the score is correct. Work they cite found automated [[oral-assessment|OSCE scores]] agreeing with expert consensus much less often at exact match than within one point, and one voice-based patient platform agreeing less closely with faculty on communication than on information gathering. This pilot did not compare its own scores with independent expert ratings at all.

The limitations follow from that design. Six encounters came from one trainee following one script per level, with one reviewer and no unscripted encounter, and each reference dialogue was used once, so variation across repeated runs is unknown. Both the review and the scoring read transcripts only, leaving vocal delivery and speech-recognition accuracy unexamined even though the voice pipeline is central to the claim. The coaching output appeared only as an illustration; its quality and effect on later practice were not tested. The contribution is a design that separates the three responsibilities and a first signal that scores move the right way, not evidence that a model can replace a standardized-patient assessment.

## What this means for practice

- **Medical educators.** Treat a voice patient agent as extra rehearsal before or alongside standardized-patient sessions, and read the transcripts yourself before letting an automated total stand as a grade.
- **Assessment designers.** Write rubric items so neighboring behaviors are separable, such as inviting questions versus checking understanding, because the agent awards exactly what the criterion states and the justification is where you see why.
- **Instructors.** Read the patient prompt before assigning an encounter: if the patient volunteers goals unasked or reacts flatly to bad news, the exercise stops testing the behavior the rubric targets.
- **Educational technology developers.** Keep the simulation, scoring and coaching roles as separate model calls, and verify quoted learner statements against the saved transcript by message index so coaching stays anchored to what was said.
- **Faculty developers.** When evaluating a simulated patient, rate both plausibility and whether it leaves the trainee room to perform the assessed behavior; a convincing patient that gives away the opening teaches the wrong lesson.

## Limitations

- One trainee and one expert reviewer: the study cannot estimate how fidelity holds across learners, raters or repeated runs of the same case.
- The trainee read clinician turns written by medical experts for each level, so the score ordering may reflect differences among scripts as much as the assessment agent's sensitivity.
- Each reference dialogue was used once; variability in the patient agent's generated responses across repeat encounters was not examined.
- Both the fidelity review and the scoring relied on transcripts, so vocal delivery, turn timing and speech-recognition accuracy across speakers were outside the evaluation.
- Automated scores were not compared with independent expert scores, and no unscripted encounter was run; ordering is not accuracy and the design does not test generalization.
- The coaching agent's quality and educational effect, including any effect on later practice, were not evaluated.

## Citation

Xu, J., Yang, X., Lu, C., Patil, S., Wang, H., Hosseinpourkhoshkbari, R., et al. (2026). [*LLM Agents for Clinical Communication Training: Voice-Based Patient Simulation and OSCE-Style Assessment*](https://arxiv.org/abs/2612.20856). arXiv preprint (cs.HC).
