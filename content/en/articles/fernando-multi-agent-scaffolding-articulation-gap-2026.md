---
title: "Bridging the articulation gap: A multi-agent conversational AI platform for compassionate scaffolding of technical interview skills"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-11-29T07:00:00-05:00"
type: article
authors: ["Fernando, O. N. N.", "Lai, D. M. X.", "Manoj, S.", "Ong, C. A.", "Merritt, T. R.", "Quek, C. L. G."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: https://doi.org/10.65106/apubs.2026.3135
doi: "10.65106/apubs.2026.3135"
sources: ['raw/papers/fernando-multi-agent-scaffolding-articulation-gap-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [survey, interviews, user study, thematic analysis]
page_kind: [evaluation]
level: [higher ed]
audience: [instructors, curriculum designers, educational technology developers]
discipline: [cs education]
technology: [conversational-ai, pedagogical-agent, llm, affective-computing, adaptive-learning]
pedagogy: [scaffolding, anxiety-and-stress, career-development-and-readiness, empathy, student-ai-interaction]
assessment: [oral-assessment, feedback, ai-feedback-quality]
foundations: [human-ai-collaboration, agentic-ai, cognitive-offloading]
ethics: [equity-in-ai-education, trust, privacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Fernando and colleagues (2026) built AIView, a multi-agent platform that rehearses the spoken side of technical job interviews, and evaluated it with 31 computing undergraduates. Specialist agents ask questions, offer graded hints and monitor think-aloud narration, a webcam-derived affect signal softens the interviewer's tone, and a SOLO-mapped rubric grounds the report. [[scaffolding|Scaffolding]] here targets the moment a candidate falls silent rather than the correctness of their code. Usability reached 73.8 on the System Usability Scale against a benchmark of 68.0, [[trust|trust]] in the [[feedback|feedback]] averaged 3.94 out of 5, and recommendation intent 4.29.

Technical interviews ask for two performances at once: solving an algorithmic problem and narrating the reasoning under observation. Fernando et al. argue these demands collide in working memory, so [[anxiety-and-stress|evaluative anxiety]] consumes capacity the problem needs, and they name the result the articulation gap. Coaching at \$150-\$300 per hour prices out most students, and coding platforms train algorithms in silence. Their alternative is a [[conversational-ai|conversational interviewer]] that speaks when narration collapses.

## Key Findings

- **The design target is the pause, not the answer.** Silence is the diagnostic signal that separates a stuck candidate from an unarticulated one, so the system speaks first.
- **Support is graded so the candidate keeps the problem.** Hints are incremental and anchored to the candidate's own approach; no solution is emitted, so the session stays a rehearsal.
- **Lower pressure did not mean lower demand.** Students rated the session far less stressful than an authentic interview while reporting moderate mental effort: the scaffold removed threat, not the task.
- **Credibility came from evidence rules, not tone.** Forcing the assessor to cite timestamps and code line numbers before judging anything is what produced the trust ratings.
- **Students bring the wrong script to the tool.** Several typed "check my code" instead of narrating, treating an interviewer as a compiler; onboarding must teach the conversational contract.
- **Affect sensing is the contested feature.** Camera comfort had the widest spread in the survey, and camera-anxious students withdrew into minimal text, defeating the verbalization the webcam exists to serve.

## What students used

The workspace pairs a code editor and an audio channel with a LangGraph orchestrator; interviewer turns are voiced and candidate speech transcribed, so the exchange is spoken, not typed. Nodes run on GPT-4o without fine-tuning; differentiation comes from prompts, role decomposition and a shared state holding the problem, the code, the dialogue and the affect signal. Four roles are tabulated: question, guidance, response and off-topic, the last guarding against drift and prompt injection. A verbalization monitor fires after 15 seconds of coding silence and routes to the hint node after 30 seconds with repeated compilation errors. An optional webcam pipeline samples facial landmarks at 2 Hz and, when tension passes a baseline, tells the agent to validate the candidate's direction before naming the boundary condition. Assessment forces timestamp and line-number citation, scores four rubric dimensions, then maps the candidate to one of the five SOLO levels.

## What the evaluation showed

The laboratory study ran with 31 computing students, 14 of them with prior interview experience. Each 60-minute session contained a 30-minute interview, followed by the System Usability Scale, nine custom Likert items (Cronbach's alpha = 0.82) and interviews with 12 participants. Usability reached 73.8 (Mdn = 75.0, SD = 15.4), above the 68.0 benchmark. Recommendation intent was highest at M = 4.29 (SD = 0.74), with 87.1% rating it 4 or 5; trust reached M = 3.94 (SD = 0.77). The stress comparison is sharpest: 83.9% agreed the platform was considerably less stressful than an authentic interview (M = 4.23, SD = 0.88), and among the 14 experienced participants anxiety was lower than recalled interview anxiety (M = 2.26 vs M = 4.10, t(13) = 6.42, p < .001, d = 1.98). Mental effort stayed moderate at M = 2.90 (SD = 0.91): pressure removed, not work removed. Two themes emerged: personalized code-aware feedback (23 of 31) and proactive verbalization prompts (19 of 31), alongside complaints about speech latency (n = 8) and insufficiently adversarial follow-ups (n = 6).

## Where the design strains

The transferable observation is the tool-logic challenge. Voice and proactive cues did not stop some participants from treating AIView as a code checker, so the authors prescribe onboarding that models reciprocal conversational expectations. An agent can only scaffold a practice the student performs. The webcam is the second fault line. Comfort averaged 3.42 (SD = 1.29), with 54.8% finding it unobtrusive or supportive and 32.3% reporting self-consciousness, and discomfort tracked withdrawal into minimal text.

## What this means for practice

- **Instructors.** Assess think-aloud narration as its own skill in oral examinations and capstone defenses, so explanation is rehearsed before a hiring panel demands it.
- **Instructors.** Reproduce the pause rule without the technology: a timer that prompts after a short silence and hints after a longer one carries much of the scaffolding.
- **Instructional designers.** Teach the conversational contract in onboarding; students who treat an agent as a compiler never narrate, and hint quality cannot rescue a silent session.
- **Educational technology developers.** Copy the evidence rule, not the model. Requiring an assessor to cite timestamps and line numbers before judging is cheap, auditable and the source of the trust scores.
- **Administrators.** Fund rehearsal capacity as an equity measure, but do not claim hiring-outcome effects from a 30-minute laboratory study.

## Limitations

- **One institution, one session.** Retention and transfer to real interviews remain unmeasured.
- **Self-selection.** Departmental recruitment may have attracted students already disposed toward technology-mediated practice.
- **Affect inferred, not measured.** Tension came from 2D video landmarks without physiological validation such as skin conductance or heart-rate variability.
- **Narrow task domain.** Both problems were algorithms items; systems design and pair programming were excluded.
- **Internal counts drift.** The text describes five specialist nodes while the table lists four, and ease of use is quoted as M = 4.13 but printed as 4.03; read item statistics from the table.

## Citation

Fernando, O. N. N., Lai, D. M. X., Manoj, S., Ong, C. A., Merritt, T. R., & Quek, C. L. G. (2026). [*Bridging the articulation gap: A multi-agent conversational AI platform for compassionate scaffolding of technical interview skills*](https://doi.org/10.65106/apubs.2026.3135). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 159–168).
