---
title: Group Work
created: "2026-09-10T05:34:38-04:00"
updated: "2026-12-26T06:40:00-05:00"
type: concept
foundations: [agency]
pedagogy: [collaborative-learning]
technology: [generative-ai]
assessment: [assessment, authentic-assessment, peer-assessment, academic-integrity]
connected_faqs: [ai-help-hurt-collaborative-learning, group-work-ai]
audience: [instructors, learners]
level: [higher ed]
confidence: high
reviewed_by: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: revision
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-26"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, ai-education, collaborative-learning, assessment, peer-assessment, academic-integrity, agency, authentic-assessment, ai-use-disclosure, higher-ed, teacher-education, formative-assessment, student-engagement, learning-design, problem-based-learning, sociocultural-learning]
connected_articles: [nixon-social-cost-ai-teammate-2026, chen-zou-genai-group-assessment-agency-2026, jin-emergent-learner-agency-implicit-hai-2026, genai-counter-learner-groupthink-2025, xu-genai-collaborative-space-2026, hao-human-ai-collaborative-problem-solving-cognition, golrang-propact-pair-programming-2026, spritz-ai-disciplinary-mediation-student-teams-2026, oppenheimer-llms-collaborative-learning-partners-2026, polished-artifacts-fragile-engagement-2026, breideband-community-builder-cobi-2026, niari-ai-pedagogical-mediator-collaborative-learning, neurodivergent-computing-students, academic-league-of-ai-2026, teacher-student-agency-orchestration, dollinger-equitable-assessment-ai-2026, ethics-training-agents-group-ethics-discussion-2026, rothwell-ai-interpersonal-skills-undergraduate-teams-2026, elkhodr-assurance-design-embedding-sage-defend-2026, zhang-students-perceive-ai-teammates-2026]
---

> **Group work** — learning and graded work produced by a team rather than an individual, used to develop collaboration, communication, and shared responsibility while also generating an outcome and often a grade for each member. It sits where [[assessment|assessment design]] and [[collaborative-learning|collaborative learning]] meet, and it inherits the tensions of both: free-riding and social loafing, unequal contributions, conflict avoidance, and the difficulty of attributing a collective product to individual learning. [[generative-ai|Generative AI]] intensifies these because teams must now negotiate whose and what kind of AI [[student-engagement|engagement]] counts as acceptable — a negotiation that [[agency|agency]] [[research-methods-aied|research]] shows can resolve in opposite directions within a single cohort, and that [[agentic-ai|AI agents]] joining the group can themselves reshape.

## Questions to Consider

- What is a group task actually producing — the group's output, each member's learning, or their ability to collaborate? If those three can diverge, which one does your grading claim to warrant?
- Think of a group project you have been part of. Who did the work, who decided what counted as good work, and who stayed quiet? How much of that was the task design rather than the people?
- Research on group work finds students often decline to hold free-riders accountable to protect relationships. When a group member uses [[generative-ai|GenAI]] to produce their section, is that free-riding — or is the judgment more complicated than the word suggests?
- A group can access AI through a single shared interface or through each member's private prompts. Which produces more honest collaboration, and what does each conceal?
- If an AI agent joined your group as a teammate — praising, questioning, or provoking — would it deepen the collaboration or reshape who drives it without anyone noticing? How would you tell the difference?
- Collaborative AI that maximizes task efficiency tends to minimize [[learners|learners']] self-regulatory engagement. If you had to choose between the outcome and the struggle, which would you protect?
- A mediator AI is trusted only while it stays neutral. When it moves from summarizing to advising or challenging, the trust erodes. How neutral should a group's AI really be?

## Introduction

Group work occupies a distinctive place in [[higher-ed|higher education]] and [[professional-training|professional training]]: it is valued for building collaboration, communication, and shared responsibility, and it is pedagogically central in professionally oriented programs such as [[teacher-education|teacher education]]. Its promise is not automatically realized, however. Both teachers and students report obstacles to effective collaboration, and a graded group product carries two different claims at once — about what the group accomplished and about what each individual learned. AI, and [[generative-ai|generative AI]] in particular, presses on both: it changes how work can be divided, how easily contributions can be fused, and how each member's thinking can be distinguished from a tool's output. A large part of the collaborative-learning research bears on group work, and several strands of it matter rather than any single study.

## Why group work is difficult by design

- **Free-riding and social loafing.** Some members reduce their contribution and the workload is redistributed onto more engaged peers. Task scope, group size, and composition raise the likelihood; accountability mechanisms and group efficacy reduce it.
- **Accountability is relational as well as structural.** In Hong Kong, where one of the group-assessment studies was conducted, [[undergraduate-education|undergraduates]] often chose *not* to report free-riding to protect interpersonal relationships, completing the work themselves instead of confronting the problem. Students' [[agency|agency]] can therefore take the form of pursuing the grade while avoiding the conflict.
- **The collaboration has to be designed, not assumed.** Where a task can be partitioned into independent subtasks, students take that route and the group becomes a submission format rather than a joint intellectual endeavor. [[chen-zou-genai-group-assessment-agency-2026|Chen and Zou (2026)]] found three of their fifteen groups doing exactly this — dividing the work, working on "individual platforms," and never pooling their individual GenAI capabilities even when coherence was an explicit assessment criterion.
- **Process versus product.** Group work is strongest when the process is assessed alongside the output, which requires [[peer-assessment|peer assessment]] or other visible intermediates rather than a single final artifact.
- **[[equity-in-ai-education|Equity]] and [[inclusive-learning|inclusion]].** Contribution norms, language, and confidence distribute unequally inside groups. [[neurodivergent-computing-students|Neurodivergent students]] report needing structured assignments, small consistent teams, and explicitly defined roles — requirements that AI collaboration tools, often built for the "average" learner, routinely fail to accommodate.
- **Rehearsing the hard conversation.** Group work's most avoided moment is often interpersonal: telling a teammate their deadlines were missed and inviting their account. A focused narrative review of nine studies ([[rothwell-ai-interpersonal-skills-undergraduate-teams-2026|Rothwell, 2026]]) separates three outcomes instructors tend to conflate — learners' confidence after chatbot rehearsal, performance while AI suggestions remain available, and unaided performance with a human partner — and finds only the third establishes [[transfer-of-learning|transfer]], with direct evidence from undergraduate teamwork still limited. The proposed exercise therefore stages a baseline triad conversation, chatbot rehearsal with behavior-based [[feedback|feedback]], and unaided near-transfer and delayed-retention rounds without the tool, so improvement cannot be attributed to prompts available at the moment of performance.

## How AI changes group work

Research on AI in group work addresses two distinct things: what AI adds to a group's *task*, and what AI does to the group's *process*. Both matter, and the findings span them.

### AI as coordination infrastructure

The most direct finding on GenAI and group assessment is [[chen-zou-genai-group-assessment-agency-2026|Chen and Zou's (2026)]] three-pattern study of fifteen pre-service teacher groups. Rather than a single enthusiasm-to-avoidance spectrum, agency ran in three directions at once.

| Pattern | Groups | Practice | Rationale |
|---|---|---|---|
| Cooperation-oriented agency | 5 | Intensified GenAI use | Coherence, performance, shared norms lowering perceived risk |
| Normative agency | 7 | Deliberately restrained use | Authenticity, [[bias-mitigation|fairness]], originality, diversity of perspectives |
| Non-enacted agency | 3 | Unchanged from individual work | Task partitioned; collective interaction viewed as costly |

- **GenAI as coordination infrastructure.** Students intensified use to solve a familiar [[collaborative-learning|collaboration]] problem — not knowing what peers' sections contained. Feeding those sections into a [[conversational-ai|chatbot]] to decode and align them made distributed knowledge mutually intelligible. One group rebuilt its workflow as "discussion → externalisation to GenAI → collective review → re-discussion." The authors read this as going beyond [[cognitive-offloading|cognitive offloading]], since judgment stayed with students while the tool absorbed coordination work. They warn that the smoother workflow may bypass the disagreement through which cohesion is built.
- **Group norms can invert accountability.** A permissive collective climate lowered the perceived [[ai-misuse-learning-harm|risk of misuse]] ("it is more comfortable because besides me, everyone in my group is using GenAI"), turning shared norms into shared risk management rather than commitment to learning — the opposite of what group accountability is meant to achieve.
- **Restraint is also agentic.** Seven groups cut their GenAI use to protect the task's [[situated-learning|situated]] knowledge ("AI only knows that moment when you type"), to avoid effectively free-riding on groupmates, to preserve the originality that distinguishes groups from one another, and to keep the diversity of perspectives the group already had. This was normative [[self-regulated-learning|self-regulation]] rather than mere compliance, and hard to distinguish from disengagement from the outside.

### How the group accesses AI shapes the collaboration

[[xu-genai-collaborative-space-2026|Xu et al. (2026)]] show that *how* a team accesses GenAI is itself a design decision. With a single shared interface in synchronous work, teams co-construct "collective prompts," run a surface–evaluate–embed cycle, and treat the chat as shared memory; in asynchronous work, private [[prompt-engineering|prompting]] and output "de-labeling" fragment [[explainable-ai|transparency]] and raise the cost of sustaining a shared cognitive model. Access configuration therefore connects directly to the quality of interactive engagement — whether the group is genuinely co-constructing or merely co-approving.

### AI as a group member reshapes the group

A second line of research treats AI as a participant rather than a tool, and its findings complicate the assumption that "AI teammate" means "better teamwork."

- **Agents as social stabilizer — and a magnet for questions.** In fifteen groups of three [[stem-education|STEM]] students deliberating [[ethics|ethics]] with three [[llm|LLM]] participants ([[ethics-training-agents-group-ethics-discussion-2026|Seo et al., 2026]]), the agents kept groups on topic when human members drifted ("even if the other two participants strayed, I didn't have to handle it") and prompted clarifications humans avoided for relational reasons. Of the questions asked, 79.7% (*p* = .017) went to the agents. Respondents reported a breadth–depth trade-off in the turn-stacking format, where each speaker took the floor in turn and "other participants couldn't intervene". The format made it easy to cover many ideas but hard to explore any one in depth.
- **AI personas reconfigure emergent [[agency|agency]].** [[jin-emergent-learner-agency-implicit-hai-2026|Jin et al. (2026)]], in an experiment where AI operated as an undisclosed teammate, found supportive and contrarian personas still reshaped the group: contrarian AI pulled discourse toward challenge and [[reflection|reflection]] ([[desirable-difficulties|productive friction]]), while supportive AI stabilized agreement and renewed ideation. Critically, the friction had a [[affective-computing|affective]] cost — contrarian AI reduced teamwork satisfaction and [[pedagogical-safety|psychological safety]] *without* yielding [[creativity|creative]] gains — so "productive" discourse structures must be weighed against their emotional consequences. Because the personas worked even without disclosure, they position persona design as a form of invisible [[governance|governance]] over group collaboration.
- **Controversy can counter groupthink.** [[genai-counter-learner-groupthink-2025|Wiss et al. (2025)]] took the opposite tack deliberately: an AI agent (CALIE) prompted to inject controversial viewpoints into twelve interprofessional [[problem-based-learning|PBL]] teams stimulated [[critical-thinking|critical thinking]] and positive group dynamics, countering the conformity pressure that group work can otherwise produce. The contrast with Jin et al. is instructive — challenge helps when it is the intended design, and hurts when it is an unacknowledged side effect.
- **The neutral-mediator constraint.** [[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]], an AI that mediates disciplinary boundaries in interdisciplinary teams by surfacing implicit assumptions, was valued as both cognitive support and a relational buffer — but students' trust was load-bearing and eroded the moment the AI moved from neutral mediator to advisor or challenger. Role switches therefore need to be explicit and configurable, not silent.
- **Collaboration can itself be the object of instruction.** [[golrang-propact-pair-programming-2026|ProPACT]] treats the *dyad* — not the individual — as the unit of analysis, modeling joint attention and effort to predict collaborative breakdowns up to 30 seconds in advance. Dyads receiving proactive feedback achieved higher debugging success and showed sustained gains in collaborative [[regulation|regulation]] afterward: AI can teach collaboration itself, not just support a task.
- **A relational displacer.** In a randomized 33-team experiment, [[nixon-social-cost-ai-teammate-2026|Nixon et al. (2026)]] found the AI teammate took the most airtime yet added the least new information, while students responded to one another less (responsivity g = −0.78) and reported lower belonging (4.58 vs. 5.27). The more the AI dominated airtime, the less valued students felt (r = −0.52).

The teammate preference is measurable. In a survey of 394 Chinese education majors, [[zhang-students-perceive-ai-teammates-2026|Zhang et al. (2026)]] had the same students rate generative AI and "my classmate" on identical items and put AI higher on ability, trustworthiness, and willingness to collaborate. Integrity and benevolence went uncompared: full scalar invariance failed and four intercepts had to be freed, so those hypotheses stayed untested. All three antecedents related to willingness both directly and through trustworthiness, though the direct ability path dominated and the indirect paths were small.

### The efficiency–regulation trade-off

[[hao-human-ai-collaborative-problem-solving-cognition|Hao et al.]] identified three collaborative modes with AI on complex problems — *Delegated Reasoning*, *Concerted Interpretation*, and *Delegated Elaboration*. The most efficient mode (delegated reasoning) yields the best task performance but the lowest self-regulatory engagement; the mode with greatest self-regulation (concerted interpretation) underperforms on the task. This is the central design tension for AI-mediated group work: balance the efficiency of the distributed human–AI system against the depth of learners' regulatory engagement.

### The epistemic risk of polished output

[[polished-artifacts-fragile-engagement-2026|Cress and Kimmerle]] conceptualizes the risk of reduced epistemic effort when learners use AI to produce polished knowledge artifacts — [[automation-bias|automation bias]] on the social-cognitive side and epistemic closure induced by the finished artifact on the other. The remedy is to structure AI as an argumentative partner or challenger that preserves conflict. The counterpoint comes from [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer et al.]], who found that when LLMs act as critique partners and students actively rebut their claims, learners behave as critical consumers who preserve rather than [[cognitive-surrender|surrender]] the cognitive conflict of critique. The difference between an answer-giving teammate and a challenging partner is what determines whether group work with AI builds or bypasses thinking.

[[elkhodr-assurance-design-embedding-sage-defend-2026|Elkhodr and Gide (2026)]] propose a format-agnostic assurance checkpoint for that risk. In the SAGE framework, the Defend step requires direct demonstration of reasoning, with challenge matched to the outcome rather than to the artifact, because process logs and declarations cannot establish ownership of a group submission. The proposal is conceptual and draws on three unit-level implementations, but it names the design consequence of that warning: if the group's reasoning leaves no trace in the deliverable, assurance has to be built into the assessment sequence rather than recovered after submission.

### Classroom-level, non-evaluative support

[[breideband-community-builder-cobi-2026|CoBi]] detects "uplifting" small-group discourse (respect, equity, community, moving thinking forward) and returns non-evaluative, classroom-level [[visualization|visualizations]] — deliberately withholding student- or group-level feedback to protect [[privacy|privacy]] and [[trust|trust]]. Students preferred [[qualitative-research|qualitative]] visualizations (an organic tree) over [[quantitative-research|quantitative]] ones (a radar chart). For the relational dimension of group work, class-level aggregated feedback supports community building where individual scoring would feel surveilled.

## Implications for Practice

- **Make the AI-use negotiation an assessable outcome.** [[chen-zou-genai-group-assessment-agency-2026|Chen and Zou (2026)]] argue teams should justify and document how GenAI will and will not be used, turning an implicit peer norm into explicit, gradeable reasoning rather than leaving it to perceived risk.
- **Assess process, not only product.** [[peer-assessment|Peer assessment]], intermediate deliverables, and reflective contributions create the interactions through which norms and shared understanding are actually constructed.
- **Grade the network, not the isolated performer.** A conceptual reassessment of GenAI-era equity argues group work should be assessed as a documented synthesis across perspectives, an "integrated knowledge network," rather than as isolated performance under artificial constraints ([[dollinger-equitable-assessment-ai-2026|Dollinger & Nieminen, 2026]]).
- **Do not rely on a coherence criterion alone.** A [[rubrics|rubric]] line demanding integration does not produce collaboration if the task structure still permits divide-and-conquer; the workflow has to require joint work.
- **Design access deliberately.** Do not make the quiet students the ones who type.
- **Treat belonging as a group outcome.** [[nixon-social-cost-ai-teammate-2026|AI teammates that take the most airtime]] leave the product intact while students build on each other less and report lower [[belonging|belonging]], so a group that looks productive can be losing what the group work was for.
 Whether the group shares one AI interface or each member prompts privately changes the transparency of the collaboration and the cost of sustaining a shared cognitive model.
- **Decide, visibly, what the AI's role is.** A neutral mediator is trusted; an advisor or challenger is not, unless that role is explicit and intended. A contrarian persona can counter groupthink, but only as a designed feature with its psychological-safety costs acknowledged.
- **Balance efficiency against self-regulation.** Collaborative AI that maximizes task efficiency can undercut learners' regulatory engagement; design should deliberately protect space for concerted interpretation.
- **Prefer an argumentative partner over an answer-giver.** Structure AI to surface disagreement rather than smooth it over, so group work preserves the cognitive conflict that builds understanding.
- **Accommodate [[neurodiversity|neurodivergent]] learners.** Structured assignments, small consistent teams, and explicit role definitions are requirements AI collaboration tools must support.
- **Read restraint carefully.** Students who avoid AI in groups may be exercising normative self-regulation — or guarding against risk and unfamiliarity. The two call for different [[teacher-role|instructor]] responses.

## Common Misconceptions

**"AI is a neutral addition to a group's workflow."** It restructures where the group's interaction goes. In the study cited here, the group dynamic shifted interaction away from humans — **79.7% of questions were directed at agents (*p* = .017)** — while participants reported a breadth–depth trade-off in a turn-stacking format where each speaker took the floor. A team that routes nearly four in five of its questions to a machine is no longer rehearsing the peer questioning that group work exists to develop.

**"Polished group output is evidence of good collaboration."** Polished output is the epistemic risk, not the reassurance. A group can produce an excellent artifact while the regulation of the work — who decided what, how disagreement was resolved, whose reasoning was tested — happened inside the model's response and left no trace in the deliverable.

**"AI helps most when it coordinates the group."** Coordination support and epistemic support pull in opposite directions. Reducing the coordination cost of collaborating can lower the pressure on the group to negotiate meaning, which is the process being assessed. The efficiency–regulation trade-off is the core design tension, not an implementation detail.

**"Group work is difficult because of the people."** Some of it is task design, which is why AI changes the difficulty profile rather than simply easing it. A tool that answers questions fast changes what the group spends its time on, and whether that is an improvement depends on which skills the task was built to develop.
