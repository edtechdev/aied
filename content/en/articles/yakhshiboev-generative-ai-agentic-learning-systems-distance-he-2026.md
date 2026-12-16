---
title: "From Generative AI to Agentic Learning Systems: A Human-AI Collaboration Framework for the Future of Distance Higher Education"
created: "2026-12-03T06:18:50-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
published: "2026"
sources: ['raw/papers/yakhshiboev-generative-ai-agentic-learning-systems-distance-he-2026.md']
confidence: low
evidence_context: educational
page_kind: [framework]
research_method: [literature review]
discipline: []
level: [higher ed]
audience: [administrators, policymakers, instructional designers]
pedagogy: [online-teaching-and-learning, self-directed-learning]
technology: [llm, pedagogical-agent, intelligent-tutoring]
assessment: []
methods: []
institutions: [governance, educational-policy-ai, institutional-ai-infrastructure]
ethics: [trust, ai-use-disclosure]
foundations: [agentic-ai, human-ai-collaboration, theory-development-aied, curriculum-design]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Yakhshiboev (2026) proposes a way for a distance university to decide, task by task, how much autonomy an [[agentic-ai|agentic AI]] system should hold and who remains accountable. The framework sets five levels of AI agency, from tool to autonomous system, and caps each of nine [[online-teaching-and-learning|distance learning]] tasks on three criteria: the stakes, whether errors can be reversed, and the strength of the controlled evidence. Tutoring and formative feedback may reach the tutor-agent level under [[teacher-role|teacher]] oversight; grading, progression, and admission stay with named people. The result is a [[human-ai-collaboration|human-AI collaboration]] framework built as design science from a purposive review and Uzbek enrollment data. It reports no new data and no field test.

## Key Findings

1. **Constrained AI tutoring produced the largest gains in the record; unconstrained access produced losses.** A GPT-4 tutor built on expert-written solutions raised [[learning-gains|learning gains]] well above in-class [[active-learning|active learning]] among 194 Harvard physics students. Among about a thousand Turkish high school students, a standard chat interface raised practice scores but exam scores later fell, while a tutor version largely avoided the harm.
2. **A better product did not mean more learning.** With 117 university students, [[generative-ai|ChatGPT]] support improved essay scores more than a human expert but did not improve knowledge gain or transfer, a pattern the authors call "[[metacognition|metacognitive]] laziness." A survey of 319 knowledge workers found greater confidence in AI associated with less [[critical-thinking|critical thinking]].
3. **Student use is close to universal while training is not.** In the United Kingdom, 92% of full-time undergraduates used AI at the end of 2024, up from two-thirds a year earlier, and only 36% reported [[ai-literacy|AI skills]] training. Among Uzbek samples, most students used AI academically and a majority at three universities used it frequently.
4. **The distance system is too large for individual attention.** Correspondence and distance students make up about a third of enrollment, with dozens of students per teacher; a single consultation hour per student each month would require far more hours than every teacher in the country could provide.
5. **No task is given full autonomy.** Of nine tasks, two reach the tutor-agent level, one reaches the orchestrating level and one only for alerts, four are capped at the assistant level, one stays a tool, and none reaches autonomous; all three EU AI Act high-risk groups sit at level 2 or below.

## How the framework was built

The study follows design science methodology (Peffers et al., 2007). The output is an artifact for allocating tasks rather than a test of a hypothesis, which places the work in [[theory-development-aied|theory development in AI education]].

The knowledge base came from an integrative, explicitly not systematic, review of 2019 to October 2026 material. Searches covered Google Scholar, publisher databases, arXiv, and agency sites; studies qualified if they used a control group or surveyed at least 100 respondents, and retraction status was checked. The result was four controlled or large-sample studies, five surveys, and eight policy and legal documents, with enrollment figures from HEMIS data published in October 2026.

Development ran in four steps. Levels were defined by aligning Molenaar's (2022) six automation levels with Parasuraman et al.'s (2000) four automated functions and Sapkota et al.'s (2026) distinction between single agents and multi-agent systems. Tasks came from Zawacki-Richter et al.'s (2019) four application areas plus administration, proctoring, and admission, then rated on stakes, reversibility, and evidence. Four rules set ceilings: record decisions at level 2 with a named signatory; constrained reversible tasks at level 3 if unassisted performance is measured; low-stakes administration at level 4 with periodic audit; nothing at level 5. Evaluation was analytical, against the reviewed evidence and the regulatory classification.

## Dividing responsibility between people and agents

The ladder's logic is that moving up changes what people do more than what the AI does. At level 1 a person formulates every request and judges every output; at level 2 the AI drafts and a person approves or rejects. At level 3 an [[pedagogical-agent|agent]] holds multi-step dialogue inside a scope that a person designs, escalates uncertain cases, and has its samples reviewed: oversight on the loop. At level 4 the system plans and carries out sequences of tasks and keeps memory while a person audits logs.

Applied to nine tasks, the allocation tracks consequence rather than capability. Agents may take the dialogue-heavy and repetitive parts of teaching: explaining content, generating practice items and first-pass formative feedback, drafting writing support, producing [[learning-design|course design]] materials for teacher validation, raising early-warning alerts, and running schedules. They may not take judgment about the student record: [[summative-assessment|summative assessment]] stays at level 2 with the teacher signing the grade and a right of appeal, proctoring at level 2 with a person reviewing every flag, and admission and progression at level 1, where AI supplies information only.

An agent may prepare a decision, but a person takes it, which is why grading is capped even where a model scores essays well. Delegating tutoring is also conditional on measurement: level 3 requires unassisted checkpoints, so the institution can tell whether dialogue produces learning or only better artifacts. In writing support the student remains the author, and [[ai-use-disclosure|AI use disclosure]] is recorded.

## The constraint, not the model, is the design object

The two strongest experiments show the same [[llm|large language model]] improving or damaging later performance according to the prompts and [[scaffolding]] around it. If constraint design is binding rather than capability, the decision is who writes the scaffolds, who checks samples, and how much teacher time those tasks consume.

Placing [[intelligent-tutoring|intelligent tutoring]] at level 3 follows. In Moore's (1993) account, transactional distance depends on dialogue, structure, and learner autonomy, and an agent available at any hour adds dialogue without dismantling structure. The [[community-of-inquiry|Community of Inquiry]] model supplies the counter-argument: an agent that runs a course without the teacher in view may deliver content efficiently while social and teaching presence thin out. Hence a tutor agent may hold the conversation but not the course, which is also what protects [[self-directed-learning|self-directed learning]].

Workload models in [[online-teaching-and-learning|online teaching and learning]] must count that design and review time, or the agent will be configured once and left unattended. At system level the paper argues that [[governance|governance]] is the missing layer: the national AI strategy counts specialists and laboratories but nothing about teaching, and [[educational-policy-ai|AI education policy]] would need indicators for validated agents and unassisted outcomes.

## Why this is weaker evidence than it looks

Evaluation checked each task against the same literature and regulatory classification used to build the ladder, so it is a coherence check that cannot fail in a way the author would notice.

The thresholds inherit two experiments' limits. The 0.73 to 1.3 standard deviation gain comes from a well-resourced residential physics course; the harm and its repair come from Turkish high school mathematics. Neither is distance [[higher-ed|higher education]]. The review base is thin and purposive, with no screening log or quality appraisal, and the ratings were coded by one author with no second rater.

The enrollment figures come from a media report that leaves 28,430 students unexplained between the total and the sum by form of study, so the 32% share and 11.4 hours are estimates. Asking institutions to extend [[trust|trust]] to systems whose behavior in Uzbek is untested is the largest unquantified step in the argument.

## What this means for practice

- **Distance program directors.** Start agents at level 2 or 3 on course materials, cap anything touching the student record at level 2, and require a named signer for every grade.
- **Instructors.** Expect less routine answering and more scaffold writing, sample checking, and escalation handling; put that time in the workload model before launch.
- **Assessment leads.** Require unassisted checkpoints for delegated tutoring, and keep double marking and a right of appeal rather than trusting model confidence.
- **Administrators.** Set retention and access rules for agent memory, require explainable flags with no automatic sanctions, and audit logs monthly as part of [[institutional-ai-infrastructure|institutional AI infrastructure]].
- **Policymakers.** Add validated tutor agents, [[teacher-education|teacher training]], and unassisted outcomes to the national AI strategy, which counts specialists and laboratories but nothing about teaching.

## Limitations

- The article presents no new data: no sample, no instrument, no measured outcome. The framework was evaluated analytically, not in a field experiment, which the author names as the next step.
- The review was integrative and purposive rather than systematic, so the evidence ratings rest on a narrow base.
- The enrollment data come from a media report of HEMIS figures that leaves 28,430 students unexplained between the total and the sum by form of study.
- The rules simplify judgments that need context, and the technology is changing faster than the evidence.
- Tutor agent quality in Uzbek and Russian is untested; the paper sets a local evaluation as a precondition it does not perform.

## Citation

Yakhshiboev, R. E. (2026). *From Generative AI to Agentic Learning Systems: A Human-AI Collaboration Framework for the Future of Distance Higher Education*. *Innovations in Science and Technologies*, 3, 53-66.
