---
title: "Questions awaiting answers: Interaction with agentic AI in distance education"
source_url: "https://etmaedu.com/index.php/education/article/view/323"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
sources: ['raw/papers/oncu-agentic-ai-distance-education-interaction-2027.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [theoretical analysis]
page_kind: [framework]
level: [higher ed, adult learning]
audience: [instructors, instructional designers, administrators, researchers]
discipline: [learning sciences]
foundations: [agentic-ai, theory-development-aied, human-ai-collaboration, agency]
pedagogy: [online-teaching-and-learning, student-ai-interaction, self-directed-learning]
technology: [pedagogical-agent, human-in-the-loop-ai, conversational-ai]
assessment: [feedback, ai-feedback-quality]
methods: [research-methods-aied]
connected_concepts: [agentic-ai, human-in-the-loop-ai, pedagogical-agent, student-ai-interaction, online-teaching-and-learning, self-directed-learning, theory-development-aied, feedback]
connected_articles: [yakhshiboev-generative-ai-agentic-learning-systems-distance-he-2026, agentic-ai-pedagogical-best-practice-2026, lock-integrating-ai-online-learning-higher-ed-2025]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Öncü et al. (2027) observe that the interaction theories shaping [[online-teaching-and-learning|distance education]] assume a person writes every message and the interface merely carries it. [[agentic-ai|Agentic systems]] break both assumptions: an agent can start an exchange, choose a reading, draft [[feedback|feedback]] and pass output to another agent before any [[learners|learner]] sees it. Working from theory rather than data, the authors read Moore's transactional distance, learner–interface interaction, guided didactic conversation and the equivalency theorem against work on delegated machine action and answerability. Their framework keeps Moore's three interaction types and places the interface beneath them as the layer that arranges exchanges and may write part of each message. Its central distinction, the locus of initiative, separates who starts an exchange, which bears on learner [[agency|autonomy]], from who writes its wording, which bears on dialogue. Because Moore defined dialogue as interpersonal, the authors expect agent-written messages inside preset boundaries to supply responsiveness without dialogue.

*This is a conceptual study, not an empirical one: it has no data, and its illustrative designs are proposals.*

## Key Findings

1. **The interface is no longer just a channel.** It selects what is offered and when, routes a message to a party, and sometimes writes part of it.
2. **Who starts an exchange and who writes it are separate questions.** Initiative bears on learner autonomy; authorship bears on dialogue, and the two vary independently.
3. **Agent-written messages can feel responsive without being dialogue.** A learner gets an answer tuned to what they did, with no person behind it holding the purpose of the exchange.
4. **Answerability is graded by authorship.** An instructor's message is fully answerable; a draft approved by an instructor is partly so; a message sent under standing authorization has no author who chose the words.
5. **Current measures may undercount the distance that remains.** [[self-report-measures|Surveys]] ask how responsive exchanges feel, so they can read agent-written messages as dialogue.
6. **Oversight has to be set function by function.** Copilot mode keeps the course team choosing each occasion, with approval for individual messages; bounded autopilot acts under a standing authorization.
7. **Contracts decide what can be audited.** Institutions need an exportable orchestration record — who initiated, who wrote, which rule authorized it — because [[edtech-platform|platform]] defaults are fixed at procurement, not at [[learning-design|course design]].

## What the paper does

The authors call the [[research-methods-aied|method]] [[theory-development-aied|theory adaptation]]. They take four established theories of distance education — Moore's transactional distance with its dialogue, structure and autonomy; Hillman and colleagues' learner–interface interaction; Holmberg's guided didactic conversation; and Anderson's interaction equivalency theorem — and stand them next to work on delegated machine action, [[human-ai-collaboration|hybrid human–AI]] [[regulation|regulation]] and answerability. Then they ask, for each theory, which question it can no longer answer as written.

The premise is [[human-in-the-loop-ai|human-in-the-loop]]: a person stays between agent and learner. The paper does not claim agents replace teaching; it claims the unit of analysis must change, from the message to the exchange that produced it and from general responsibility to who started and who wrote each message.

## Where the theories break

For transactional distance, the break is measurement: a message in an agent-started exchange may lower learner autonomy even when well addressed, and an agent-written message may add responsiveness without dialogue. Perceived responsiveness and residual distance come apart, so a survey of how responsive exchanges feel can report progress that is not there. For learner–interface interaction, the skill shifts: directing an interface that acts, and questioning what it produces, is closer to [[ai-literacy|AI literacy]] than to operating menus. For guided didactic conversation, the simulated half once written into texts can now be generated for each learner during study, moving the question to whether tutor exchange keeps pace. For the equivalency theorem, agents cut the instructor time an exchange requires, so equivalence becomes something to test at each degree of answerability.

The framework counts automated replies as learner–instructor interaction, not as content substituting for an instructor, because the agent speaks for a course team that stays accountable.

## Two designs and the record

Both designs use systems already reported. In a forum copilot, an [[pedagogical-agent|agent]] summarizes the week's thread, drafts a question, checks it against the team's rules and posts it at points the team fixed while an instructor monitors; replies to a learner are drafted by the agent and approved by the instructor. In a feedback autopilot, an agent assembles weekly practice, groups learners by shared [[misconceptions|misconception]] and reports each group to an instructor who replies. Authority and authorship invert: the autopilot has wider authorization yet delivers human-authored material, while the copilot writes its own questions under narrower authority.

Observability is the weak point. Agents can pass output to each other, and a checking agent can stop an error or let it through, leaving no trace unless the interface logs it. The proposed orchestration record would hold agent identity, trigger and timing, author and approval, the authorizing rule, addressee and visibility, and an escalation route. It would let a learner see who raised a question and who wrote it, though not why the words were chosen.

## What this means for practice

- **Instructional designers.** State each agent function's authorized range and oversight mode before the course is built, and reserve help requests for learners to start.
- **Instructors.** Keep approval of every message addressed to an individual learner, and count that approving as instructional labor. Ask for the orchestration record when a message you approved is contested.
- **Administrators.** Put record export, data terms and retention into the procurement contract, and budget supervisory time. If a supplier will not export a log, limit agentic use to tools learners start themselves and label the replies anyway.
- **Researchers.** Code the initiator and the author of every message alongside the addressedness learners report; that pair is what makes the framework's claims testable.
- **Faculty developers.** Treat labeling as part of the [[curriculum-design|curriculum]]: show learners which messages an agent wrote or drafted, and whether a person approved them.

## Limitations

- No data are reported: the framework and its illustrative designs have not been tested, so whether it improves learning or how learners experience graded answerability remains open.
- The scope is [[higher-ed|higher education]] and [[adult-learning|adult learning]] where people keep final authority over high-stakes decisions; fully autonomous advising is outside it.
- The learner's side is left open, and the authors note their own position in open and distance education may foreground the instructor's perspective.
- The evidence base is English-language scholarship with few evaluations of agentic systems in education, so the designs lean on adjacent work.
- The advice depends on leverage over suppliers; where a contract cannot require an exportable record, it shrinks to limiting agentic use, turning a design question into an [[equity-in-ai-education|equity problem]].

## Citation

Öncü, S. E., Yardım Eray, G., & Bozkurt, A. (2027). [*Questions awaiting answers: Interaction with agentic AI in distance education*](https://etmaedu.com/index.php/education/article/view/323). *Education@ETMA*, *6*(1), Article 323. ISSN 2583-3928.
