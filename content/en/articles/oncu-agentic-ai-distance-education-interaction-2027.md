---
title: "Questions awaiting answers: Interaction with agentic AI in distance education"
source_url: "https://etmaedu.com/index.php/education/article/view/323"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-14T18:05:00-05:00"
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
verified: [citation, numbers]
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Öncü, Yardım Eray and Bozkurt (2027) observe that the interaction theories shaping [[online-teaching-and-learning|distance education]] assume a person writes every message and the interface merely carries the exchange. [[agentic-ai|Agentic systems]] break both assumptions. An agent can post a question to a forum, choose the next reading, draft [[feedback|feedback]] and hand its output to another agent before any learner sees the result. It is a theory-adaptation study, not an empirical one: it reads Moore's three types and transactional distance, Hillman et al.'s learner–interface interaction, Holmberg's guided didactic conversation and Anderson's interaction equivalency theorem through method theories about delegated machine action, hybrid human–AI regulation and answerability, then records the question each theory now faces. The result is the Interface-Orchestrated Interaction framework, which keeps Moore's three types and places the interface beneath them as the layer that arranges exchanges and may write part of them. Its central construct, the locus of initiative, separates who starts an exchange, which bears on learner autonomy, from who writes its wording, which bears on dialogue. Because Moore defined dialogue as interpersonal, the authors expect agent-written messages inside preset boundaries to supply responsiveness without dialogue — Holmberg's simulated conversation, now produced per learner at the moment of study. No data are reported, and the illustrative designs are offered as buildable sketches rather than evaluated interventions.

## Key Findings

1. **The interface stops being a channel.** The framework keeps Moore's learner–content, learner–instructor and learner–learner types and places the interface beneath all three as the layer that selects what is offered, times it, routes it to a party and sometimes writes part of it. Hillman et al.'s fourth type survives as a precondition rather than a type of its own: counting the handling of the medium as a form of interaction would make a condition of interaction one of its forms.
2. **Initiative and authorship are separate facts about the same message.** The locus of initiative names the actor who decided that an exchange should happen, when, and on what existing material, and separately the actor who wrote its wording. The initiator bears on autonomy and the author on dialogue, and the two vary independently of how much automation a course uses.
3. **Well-addressed agent messages buy responsiveness without dialogue.** A message can answer what this learner has said or done and still have no person behind it who holds its purpose or can take up the reply. Read against Moore's definition, such a message takes part in dialogue only to a degree, so a course can feel addressed while the interpersonal exchange Moore treated as dialogue is missing.
4. **Answerability is necessary for dialogue but not sufficient.** The authors grade messages by authorship: an instructor-written message is fully answerable, and so is one a person wrote and an agent delivered; an agent's draft approved by an instructor is partly answerable; a message written under a standing authorization has nobody who chose its wording, though accountability for the agent's action stays with those who set its boundaries. An answerable practice item prepared for a whole cohort is still not addressed to what any one learner did.
5. **Current measures may undercount the distance that remains.** Instruments that ask learners how responsive their exchanges are can read agent-written messages as dialogue, while agent-started exchanges remove the occasions on which learners act on their own. Distance may therefore fall less than perceived responsiveness suggests.
6. **Oversight has to be designed function by function, and the record is the instrument.** Copilot roles keep the course team setting each occasion, with approval for messages to individual learners and monitoring for group prompts; bounded autopilot roles act under a standing authorization that human-in-command oversight bounds. Because supplier terms and defaults are settled at procurement, the paper asks institutions to contract for an exportable orchestration record rather than a summary dashboard.
7. **The floor for responsible use is modest and specific.** Human-in-the-loop approval for every message addressed to an individual learner, a visible label on agent-written and agent-drafted messages, a stated oversight mode for every other agent function, and supervision time written into workload models.

## Two variables where the field assumed one

Moore's transactional distance ran on dialogue, structure and autonomy, with less structure and more dialogue narrowing the distance between learner and teacher. Hillman and colleagues added a skill: manipulating the tools that carry an exchange, which learners have to master before the other three types work for them. Holmberg separated real conversation with a tutor from the simulated conversation a course author wrote into pre-produced texts. Anderson's theorem held that one type of interaction offered at a high level can support deep learning, with instructor time as the scarce resource.

Agentic systems disturb each theory in a specific place. For transactional distance the disturbance is measurement: a message in an exchange an agent started may lower learner autonomy even when it is well addressed, and an agent-written message may add responsiveness without adding dialogue, so perceived responsiveness and residual distance come apart. For learner–interface interaction the skill itself may change: directing an interface that acts and questioning what it produces is closer to [[ai-literacy|AI literacy]] than to operating menus. For guided didactic conversation, the simulated half can now be generated for each learner while that learner studies, which turns the open question toward the real half — whether exchange with a tutor keeps pace, which is where Garrison located what a teacher who knows more can supply. For the equivalency theorem, agents cut the instructor time an exchange requires, so equivalence stops being a single verdict and becomes a question to test at each degree of answerability. The framework also files automated replies as learner–instructor interaction rather than as learner–content interaction substituting for an instructor, on the ground that the agent speaks for the course team, which stays accountable for what it says.

## Copilots, autopilots and what the record has to hold

Both of the paper's illustrative designs can be built with systems already reported. In a discussion-forum copilot, an agent summarizes the week's thread, drafts a focus question, checks it against the course team's rules and posts it at points the team fixed while an instructor monitors; when a learner writes to the instructor, the agent drafts a reply the instructor approves before it is sent. In a feedback autopilot, an agent assembles weekly practice from the team's item bank, groups learners whose answers suggest a shared misconception, and reports each group to an instructor who writes one message to that group.

The pair is the paper's sharpest illustration because the roles invert on the two variables. The autopilot has the wider authorization and still delivers material with human authors; the copilot writes its own questions under narrower authority. Distributing Molenaar's detect, diagnose and act steps across people and systems does not predict who wrote what reached the learner, which is why authorship sits beside control rather than inside it.

Observability is the weak point. Two agents can pass an output between them, a checking agent can stop an error or pass it on, and none of it leaves a trace unless the interface logs it. Commercial systems are closed to the institutions that deploy them, and transparency on its own has been argued not to secure accountability. Hence the orchestration record: agent identity and version, trigger and timing, author and approval, the authorizing rule, addressee and visibility, upstream outputs, alternatives withheld, and an escalation route with a time limit. Those fields hold the facts the locus of initiative depends on, and would let the learner in the paper's opening scene see who raised a question and who wrote it, though not why an agent chose particular words.

## What the propositions would take to test

The paper closes with claims that could be contradicted rather than with results. Holding addressedness constant, a higher share of agent-started exchanges over a course should reduce how often learners start exchanges themselves, with [[ai-literacy|AI literacy]], cognitive load and calibrated trust moderating the effect on outcomes. Discussion that follows a message a person wrote or approved should reach later phases of knowledge construction, coded with Gunawardena's Interaction Analysis Model, than discussion that follows a message no person wrote or approved.

Two expectations concern perception rather than performance. Learners told which messages an agent wrote should rate those messages as less trustworthy even when the texts are identical, and should find agent-written and instructor-written messages equally responsive while reporting fewer chances to negotiate with a person what the message asks of them. A third turns on the record: learners who can see their own entries should calibrate trust better than learners in institutions that keep none, and institutions able to require its export should trace more contested messages to an initiator and an author than those that accept supplier defaults. Initiative and perceived authorship can be tested inside a single course, whereas the record requires comparisons between institutions — which is why procurement sits inside the research agenda rather than beside it.

## What this means for practice

- **Instructors.** Keep approval of every message addressed to an individual learner, and treat approving dozens of drafts a day as instructional labor that has to be counted rather than as oversight that happens by itself. Ask for the orchestration record when a message you approved is contested.
- **Designers.** State, for each agent function, the authorized range of action and its oversight mode before the course is built, and decide which occasions of study — help requests above all — stay reserved for learners to start. Label agent-written and agent-drafted messages in the interface, with a note on whether a person approved them.
- **Administrators.** Put record export, data collection terms and retention into the procurement contract, because platform terms and defaults are fixed there rather than at course design, and budget supervisory time in workload models. Where a supplier will not export a log of agent actions or staff have no paid supervision time, limit agentic use to reactive tools that learners start and label their replies anyway; smaller institutions, with the least power to negotiate, will meet that case most often.
- **Researchers.** Code the initiator and the author of every message alongside the addressedness learners report. That pair is what makes this reading of Moore's dialogue definition testable, and current models of shared control leave it implicit.

## Limitations

- The study reports no data. It is a theory-adaptation argument whose illustrative designs have not been evaluated, so whether the framework improves learning, and whether learners experience the graded degrees of answerability differently, remain open empirical questions.
- The scope is higher education and adult learning, in arrangements where people keep final authority over high-stakes decisions. Fully autonomous assessment or advising is outside it.
- The learner's side is deliberately left open. The authors note that their own position in open and distance education may foreground the instructor's perspective, and they treat learner experience as a question for the propositions rather than a claim.
- The evidence base is scholarship published in English, and published evaluations of agentic systems in education are few, so the designs are drawn from adjacent work on learning-analytics feedback and conversational agents in collaborative learning.
- The value learners place on a human author may differ across cultures and programs. The framework treats that value as a variable to be measured, not as a constant to be assumed.
- The practical advice depends on institutional leverage over suppliers. Where a contract cannot require an exportable record, the recommendation collapses to limiting agentic use, which turns a design question into an equity problem between institutions.

## Citation

Öncü, S. E., Yardım Eray, G., & Bozkurt, A. (2027). [*Questions awaiting answers: Interaction with agentic AI in distance education*](https://etmaedu.com/index.php/education/article/view/323). *Education@ETMA*, *6*(1), Article 323. ISSN 2583-3928.
