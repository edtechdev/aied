---
title: "Debriefing in Virtual Reality Simulations for the Development of Counseling Competences: Human-Led or AI-Guided?"
created: "2026-12-21T19:09:55-05:00"
updated: "2026-12-21T19:09:55-05:00"
published: "2026-01-28"
type: article
authors: ["Dominik Evangelou", "Miriam Mulders", "Kristian Heinrich Träg"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-025-09941-8"
source_url: "https://doi.org/10.1007/s10758-025-09941-8"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [teacher education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
pedagogy: [reflection, self-efficacy]
technology: [virtual-and-augmented-reality, conversational-ai]
assessment: [self-report-measures]
ethics: [ai-sycophancy]
sources: ["raw/papers/evangelou-debriefing-virtual-reality-simulations-development-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-sycophancy, conversational-ai, experiential-learning, metacognition, quantitative-research, reflection, scaffolding, self-efficacy, self-regulated-learning, self-report-measures, transfer-of-learning, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Evangelou, Mulders and Träg (2026) examined whether the reflective work that follows a [[virtual-and-augmented-reality|virtual reality]] counseling simulation depends on who conducts it. A total of 45 undergraduate educational science students at a German [[higher-ed|university]] counseled a scripted virtual client, then completed a structured debriefing led either by a human moderator or by a [[conversational-ai|chatbot]] built on an instruction-based language model. The design is a randomized [[quantitative-research|experiment]] with [[self-report-measures|self-reported]] competence and [[self-efficacy|self-efficacy]] measured before training, after the simulation and after the debriefing. Both formats produced gains, and the hypothesis that human moderation would teach more was not supported: [[reflection|reflection]] carried the learning in either condition. Students still rated the human sessions more highly. The authors read the chatbot as a feasible, scalable complement to expert debriefers, while flagging confirmatory dialogue, a [[ai-sycophancy|sycophantic]] pull in language models and the absence of a learner model as limits on what AI-guided reflection can currently do.

## Key Findings
1. Both debriefing formats raised perceived counseling competence and self-efficacy, with the steepest competence gains appearing after the debriefing.
2. Human moderation produced no measurable learning advantage over the chatbot, so the hypothesis that moderated debriefing would yield superior outcomes was not supported.
3. Students rated the moderated debriefing more positively than the chatbot on every subscale of the evaluation instrument.
4. The rating gap was largest for learning and making connections and for appropriate guidance, and smallest for facilitator skill.
5. Self-efficacy accumulated across the whole sequence while counseling competence jumped after the debriefing, a divergence the authors attribute to critical feedback tempering inflated self-ratings.
6. Equivalence between formats suggests that structured prompts and cognitive engagement matter more than a facilitator's social presence, the explanation the authors favor.

## Why debriefing carries the learning

The study's starting assumption is theoretical rather than technological. In [[experiential-learning|experiential learning]] terms, the VR session supplies concrete experience, while the debriefing supplies the reflective observation that turns it into usable knowledge. The authors borrow Schön's distinction between reflection-in-action during the encounter and reflection-on-action afterward, and cite earlier work in which even realistic simulations fail to produce lasting effects when debriefing is absent or poorly structured. That is why the outcome pattern matters: gains appearing only after the debriefing are the signature of the mechanism being tested. Debriefing is also where [[transfer-of-learning|transfer]] is engineered, through prompts that move from what happened to what would generalize. The authors frame the chatbot's role in the same language of [[metacognition|metacognitive]] support and [[self-regulated-learning|self-regulated learning]], citing work in which prompts activate self-regulation without a human interlocutor and adequate [[scaffolding|scaffolding]] brings self-debriefing to the level of facilitated sessions.

## Two formats, one structure

Comparability was designed in. Forty-six students began, one withdrew for motion sickness, and the remaining 45 were randomized after the simulation: 22 to chatbot self-debriefing and 23 to human moderation. Each participant ran an individual 90-minute laboratory session, counseled the virtual client "Lena" in the social VR platform Engage, and moved straight into the debriefing. Both conditions followed the three-phase structured model of Palaganas et al. (reaction, understanding, summary), shared the same reflection prompts and conversational sequence, and were matched in time; measured debriefing duration averaged 14.48 min overall. Human moderation added adaptive follow-up questions and explicit links to theory and practice. The chatbot ran on Meta Llama 3.1 8B Instruct with temperature and nucleus sampling set to 0.5, a standardized opening message and a printed sheet of five reflection points, developed with four researchers and pre-tested with student assistants.

## Gains without a facilitator

Both outcomes rose over time, and neither rose differently by condition. Paired-samples tests put self-efficacy higher at the third measurement point than the first, t(44) = 3.47, p < .001, and counseling competence higher after debriefing than after the simulation alone, t(44) = 5.56, p < .001. A repeated-measures ANOVA showed a main effect of time for self-efficacy, F(1.38,59.55) = 8.47, p = .002, η2(g) = .020, and for counseling competence, F(1.45,62.40) = 12.20, p < .001, η2(g) = .039, with no main effect of method and no interaction. Descriptively, perceived competence moved from 5.4 to 5.9 on the 8-point scale. The evaluation scale pulled the other way: moderated sessions were rated higher overall, t(39.806) = 3.68, p = .0007, d = 1.10. The authors report that the chatbot was sometimes overly enthusiastic and that its guidance subscale lagged, while transcripts showed tutor-led sessions producing more elaborated and evaluative talk. A model that affirms learner input reduces the cognitive conflict dialogue is meant to create, which is why the authors argue for complementary use rather than replacement.

## What this means for practice

- **Instructors.** Treat debriefing as the assessed part of the sequence. The three-phase protocol, shared prompts and protected time did the work; the chatbot matched the human only while those were held constant.
- **Instructional designers.** Write the debriefing down: phase durations, opening questions and summary prompts, and schedule it immediately after the simulation with roughly the simulation's duration.
- **Educational technology developers.** Calibrate persona and tone, add moves that challenge a learner's account, and expose transcripts to instructors for review; the authors recommend hybrid models with transcript-based meta-reflection.
- **Researchers.** Treat perceived competence as a provisional outcome and add behavioral coding or expert ratings; the equivalence found here concerns two self-report measures.

## Limitations

- The sample was small and homogeneous: 45 students from one German university, 6 male and 39 female, which limits generalization and leaves prior VR experience unexplored.
- One brief laboratory session with a single scripted scenario and no follow-up, so nothing is known about cumulative debriefing or transfer to real counseling.
- Outcomes were self-reported throughout, so the study cannot show whether skill development matched learners' perceptions.
- No control group without any debriefing was included, by explicit ethical and time-on-task choice, so the incremental effect of debriefing rests on the pre-debriefing measure.
- Claims about dialogue quality rest on transcript analyses the authors say are still ongoing.

## Citation

Evangelou, D., Mulders, M., & Träg, K. H. (2026). [Debriefing in Virtual Reality Simulations for the Development of Counseling Competences: Human-Led or AI-Guided?](https://doi.org/10.1007/s10758-025-09941-8). Technology, Knowledge and Learning, 31(2), 1159-1183.
