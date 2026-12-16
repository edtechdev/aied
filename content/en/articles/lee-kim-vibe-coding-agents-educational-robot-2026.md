---
title: "Vibe Coding AI Agents for an Educational Robot: Teacher Agency in Inclusive Language Education"
created: "2026-11-30T06:20:33-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
authors: ["Lee, S.", "Kim, S."]
published: "2026"
venue: "International Journal of TESOL Studies, 261101"
source_url: https://doi.org/10.58304/ijts.261101
doi: "10.58304/ijts.261101"
sources: ['raw/papers/lee-kim-vibe-coding-agents-educational-robot-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [interviews, thematic analysis]
page_kind: [design case]
level: [higher ed, primary education, special education]
audience: [faculty developers, instructors, researchers]
discipline: [teacher education, english education, language learning]
technology: [vibe-coding, educational-robotics, generative-ai, pedagogical-agent, prompt-engineering]
assessment: [evaluative-judgment]
methods: [qualitative-research]
foundations: [agency, teacher-ai-competency, ai-literacy, teacher-role]
pedagogy: [tpack, scaffolding, reflection]
ethics: [universal-design-for-learning, inclusive-learning]
connected_concepts: [agency, teacher-ai-competency, tpack, universal-design-for-learning, inclusive-learning, vibe-coding, educational-robotics, scaffolding]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Lee and Kim (2026) followed four pre-service [[primary-education|elementary]] teachers in South Korea who spent eight weeks building Gemini-powered conversational agents and then moving selected ones onto a Raspberry Pi 5 robot for [[language-learning|English]] teaching with slow learners; eight interviews afterward totaled 4 hours 12 minutes. Read through [[teacher-role|teacher agency]], [[tpack|TPACK]] and [[universal-design-for-learning|Universal Design for Learning]], their accounts locate [[agency|agency]] in small acts of pedagogical editing: softening corrective feedback, shortening hints, cutting a response to one question, slowing the pace. The authors are explicit that these are retrospective accounts of adaptation inside a supplied design frame, not measured change. That makes the paper a careful description of what design agency looks like and a weak warrant for claiming it developed.

Teacher education now asks pre-service teachers to do more than operate AI tools: they are expected to judge model output, revise it, and justify the revision against a particular learner. Prompt-based coding assistants that generate working software from natural language have arrived faster than evidence about what novices learn while using them, and the [[teacher-education|teacher education]] literature that does exist rarely centers the learners who need the most carefully tuned support. Slow learners, who need sustained repetition, simplified sequencing and closely guided participation, are exactly the population for whom hint size, pause length and feedback tone decide whether a tool helps or excludes.

## Key Findings

- **Agency appeared as small edits, not technical ownership.** Participants revised prompts, shortened hints, split tasks and slowed turn-taking rather than mastering code, and the authors counted a decision as [[agency|agency]] only when a stated pedagogical purpose and an evaluative judgment about AI output were followed by a consequential revision.
- **Technical vocabulary came before critique.** Terms such as API key, prompt and model response gave participants a way to locate a problem, and debugging reframed failure as fixable: one described a single spacing error that halted the system until she traced it step by step.
- **UDL principles were enacted inside a supplied frame, not invented.** The project supplied a UDL-oriented system-prompt reference covering simple vocabulary, short responses, repetition, encouraging feedback and voice options, so the authors claim contextual enactment and adaptation rather than independent creation.
- **The robot was cast as a patient repeater, never a substitute teacher.** Participants valued it for low-stakes, endlessly repeatable practice when classroom time is short, insisted it had to serve a worthwhile task, and treated it as something to customize for a specific learner.
- **[[vibe-coding|Vibe coding]] lowered the barrier and stayed fragile.** Non-programmers could build a working prototype by describing what they wanted, yet the same participants reported intention-output mismatch, unstable behavior and response delay, and one noted that code could look right while doing something different from the goal.
- **Mentoring, not the AI, carried the design decisions.** Two faculty mentors supplied conceptual and technical [[scaffolding|scaffolding]] while an in-service teacher supplied classroom-grounded criteria, and participants described him as the person who made it possible to keep revising.

## How the project was run

Four pre-service elementary teachers volunteered in September 2025 for an extracurricular project at a national [[higher-ed|university]] of education in South Korea; they were selected for interest in AI-supported teaching and [[inclusive-learning|inclusive education]], not for coding experience, and their prior AI use ranged from none to regular. One in-service teacher with five years of experience, mostly in inclusive classrooms with [[special-education|special education]] support, served as pedagogical advisor and was interviewed as context; two professors ran the program and were not interviewed.

The project ran for eight weekly sessions of about three hours. Weeks 1–2 introduced [[teacher-role|teacher agency]], [[tpack|TPACK]] and UDL as design lenses alongside prompt engineering, Gemini 2.5, AI Studio, basic Python, API calling and conversation-flow logic. Weeks 3–5 were prototyping across English, Korean language arts, social studies and mathematics with Gemini 2.5, AI Studio and Cursor. Weeks 6–7 moved selected agents onto a Raspberry Pi 5 robot in a 3D-printed bear enclosure with cameras, microphones, speakers and a seven-inch screen, where participants met latency, sequencing and usability problems. Week 8 was demonstration and peer review.

The analytic corpus is eight semi-structured interviews, a first and a follow-up per participant, each about 30 minutes. Both rounds were conducted after the project ended, so the data are retrospective throughout. Analysis followed Braun and Clarke's six-step thematic analysis on English translations of Korean interviews, with the first author translating and the second reviewing theme-centered passages. The authors state plainly what was not preserved: no baseline or in-process interviews, no prompt-revision histories, no member checking, no coding unit or codebook, and no participant-level agent records. They therefore report interpretations of what teachers said rather than a reconstructed development trajectory.

## Agency as pedagogical editing

The paper's most useful move is the definition it applies to its own data: a revision counted only when a pedagogical purpose and a judgment about the output were followed by action, and neither revision alone nor unexplained change did.

What remains after that filter is a set of adjustments teachers make when a learner cannot absorb what the system produces. Participants rewrote the agent's voice so that a wrong answer drew an invitation to try again instead of a verdict. They reversed the direction of hints, deciding that a stuck learner should be returned to something already manageable rather than pushed toward the next step. They cut multi-part questions to one question at a time and kept trimming responses because, as one put it, being detailed was not always being helpful. None of this required reading code; all of it required knowing what a slow learner would do with the output.

The authors also record where these judgments came from. Participants took the [[prompt-engineering|prompt]] examples and comments of the in-service teacher as traces of classroom experience, used them to specify UDL categories that had stayed abstract when the AI was their only interlocutor, and described him as a relational bridge that made it easier to voice uncertainty. Agency here is distributed across people and materials rather than located in an individual.

## UDL in the prompt, and what the robot exposed

Three design rules recurred. Multimodality was treated as an entry point rather than a feature count, with text and voice offered because different learners respond differently. Sequencing was rewritten around small successes, with fewer items at once and a return to basics instead of acceleration. Pacing became an accessibility property in its own right: participants reasoned that a response arriving too fast, or a follow-up question fired immediately, ends participation before it starts.

Embodiment then made these choices testable. On the [[educational-robotics|robot]], which spoke, listened and waited, timing, turn-taking and multimodal coordination stopped being abstractions and started deciding whether an interaction still made sense. Latency that a screen forgave became a pedagogical barrier in a room. The authors read this as the study's contribution to work on embodied agents: the physical platform did not add realism so much as expose the educational consequences of decisions that screen-based testing leaves invisible.

The same platform carried the paper's clearest constraint. [[vibe-coding|Vibe coding]] let non-programmers build something that ran, and left them responsible for noticing when it ran wrongly. Mismatch, unstable behavior and delay each forced a judgment about whether the output still matched the goal, which is the competence the project was trying to build.

## What this means for practice

- **Faculty developers.** Assess the rationale for a revision, not the polish of the artifact: ask for the learner need, what the agent did instead, and why the change addresses it.
- **Teacher educators.** Pair faculty mentors with a practicing classroom teacher, and let the teacher supply the concrete criteria (tone, hint size, turn length) that abstract UDL guidance cannot.
- **Instructional designers.** Write pacing, hint return points and feedback tone as explicit, inspectable system rules rather than leaving them to model defaults, so a teacher can point to the rule that failed.
- **Program leads.** Budget time and tolerance for breakage: latency, unstable output and mismatch are where the judgment practice happens, and a polished demo hides it.
- **Researchers.** Collect baseline and in-process data, and involve the learners the agents are meant to serve, before claiming that a design project developed [[teacher-ai-competency|AI-integrated teacher competence]].

## Limitations

- Four volunteers in one extracurricular project over eight weeks, with no comparison group and no data collected during the project: both interview rounds ran after it ended, so every claim about change is a retrospective perception rather than an observed trajectory.
- No slow learners, classroom teachers or special educators took part as co-designers, testers or evaluators, so the paper describes design intentions rather than learner experience, classroom feasibility or learning outcomes.
- Records were incomplete: final-agent files, prompt histories and before/after prompt versions were not retained, and the coding unit and codebook were not preserved, with no member checking, which limits auditability.
- Interviews were conducted in Korean and coded in English translation without back-translation, and the analysis concerns tone, register and emotionally supportive language, which is exactly what translation is most likely to alter.
- Complete task-level records were not kept for every prototype across the four subjects, so the cross-curricular examples function as project context rather than as evidence about English learning specifically.

## Citation

Lee, S., & Kim, S. (2026). [*Vibe Coding AI Agents for an Educational Robot: Teacher Agency in Inclusive Language Education*](https://doi.org/10.58304/ijts.261101). *International Journal of TESOL Studies*, 261101.
