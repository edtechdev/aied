---
title: "Vocational Education and Training"
created: "2026-09-17T14:04:23-04:00"
updated: "2026-12-31T13:20:00-05:00"
type: concept
technology: [human-in-the-loop-ai, intelligent-tutoring, simulation]
assessment: [authentic-assessment]
pedagogy: [career-development-and-readiness, professional-training]
discipline: [vocational education]
audience: [instructors, curriculum designers, institutions]
level: [adult learning, higher ed]
confidence: high
reviewed_by: [editor]
connected_resources: [unesco-2026-integrating-ai-in-tvet-guide]
connected_concepts: [professional-training, adult-learning, higher-ed, career-development-and-readiness, simulation, authentic-assessment, intelligent-tutoring, human-in-the-loop-ai, cognitive-offloading, self-efficacy]
connected_articles: [wang-legacy-curriculum-ai-cte-renewal-2026, ai-vocational-education-training-review, ai-ive-pbl-vocational-design-creativity-2026, ai-supported-oral-assessment-tvet-2026, ai-pedagogical-accompaniment-amico, ai-autonomous-learning-accomplishment-2026, astra-atco-training-simulator, crewscaler-ai-upskilling-framework, genai-xr-architectural-design-education-2026, huang-ai-literacy-vocational-problem-solving-2026, cao-ai-curriculum-reform-vocational-2026, setiyawan-understanding-pre-service-vocational-teachers-2026, ying-mediated-feedback-gamified-programming-education-2026, yang-use-artificial-intelligence-higher-vocational-2026, weil-vocational-education-ai-literacy-challenges-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-23"
    agent: hermes-agent
---

> **Vocational education and training** — the segment of education that prepares people for named occupations, trades and technical roles, organized around practice-proximal competence rather than disciplinary knowledge. Where workplace learning describes [[lifelong-learning|upskilling]] for the already employed, VET includes initial preparation for a trade; where [[higher-ed|higher education]] names degree study, VET is often non-degree and framed by national qualification frameworks. Its defining features are that learners are assessed on what they can do with equipment, that instruction happens near the workshop, [[simulation|simulator]] or worksite, and that the human trainers who carry practical instruction are frequently the binding constraint. In AI research VET appears both as a distinct [[learners|learner population]] — one whose academic confidence is tied to demonstrated skill and occupational identity — and as a distinct evidence base, thinner and more fragmented than the school or university literature.

## Questions to Consider

- If a qualification certifies what a learner can do, how much AI-assisted learning counts as authentic practice and how much substitutes for the repetition that builds competence?
- What is lost when an [[agentic-ai|AI agent]] role-plays the counterpart — patient, pilot, client — that a human trainer used to play? Which judgments can a synthetic counterpart not model?
- [[oral-assessment|Oral assessment]] scales poorly with class size. If AI surfaces evidence but does not judge, which parts of [[assessment|assessment]] capacity are relieved and which are merely displaced to the [[teacher-role|teacher]]?
- No study in the AI-in-VET evidence base is set in a workplace, yet VET is defined by work-based learning. What would credible research where the learning happens require?
- The EU AI Act treats AI evaluating learning outcomes in vocational training as high risk, while some jurisdictions have none. Should procurement follow the strictest standard available?

## Introduction

Vocational education and training prepares people for specific occupations — automotive technicians, air traffic controllers, interior designers, care workers — and its currency is demonstrated competence rather than accumulated credit. Assessment tends to be performance-based, instruction is tied to equipment, and the skilled trainers who supervise practice are scarce.

Its neighboring concepts differ chiefly in scope. [[professional-training|Professional training]] covers workplace and corporate upskilling, mostly for people already employed; VET covers initial occupational preparation as well. [[adult-learning|Adult learning]] names learner characteristics rather than occupational specificity. [[higher-ed|Higher education]] names degree-granting study, whereas much VET is organized by qualification frameworks such as NZQA unit standards or the EQF. [[stem-education|STEM education]] and VET overlap in technical domains, but STEM education aims at conceptual understanding while VET aims at usable procedure. [[career-development-and-readiness|Career development and readiness]] names the employability dispositions VET programs are judged by; VET names the instructional system held accountable for producing them.

What is distinctive about AI in VET is a gap between what the sector says it wants and what it builds: [[constructivist|constructivist theory]] is widely espoused while behaviorist drill-and-practice systems dominate and [[agency|learner-agency]] designs remain rare. The recurring design question is not whether AI can deliver instruction, but whether it can absorb the parts of vocational learning that are expensive to staff — realistic scenarios, timely [[feedback|feedback]], role-played counterparts, oral evidence — without displacing the practice that produces competence.

A curriculum that follows whatever the tool now performs risks [[deskilling|deskilling]] the trade it means to modernize.

Cao, Jia and Ye (2026) trace AI curriculum reform through actor-network theory and show that platform routines, dashboards and industry-education interfaces become the carriers of policy, while institutionalization remains provisional and dependent on governance capacity and teacher engagement ([[cao-ai-curriculum-reform-vocational-2026|Cao et al., 2026]]).

Teacher preparation is part of that gap. [[setiyawan-understanding-pre-service-vocational-teachers-2026|Setiyawan et al. (2026)]] surveyed 266 Indonesian pre-service vocational teachers after a hybrid CAD and ChatGPT training program and applied expectancy-value theory. Perceived benefit strongly predicted perceived AI knowledge, value, and cost, with knowledge partly mediating the benefit-to-value path; prior school stream made no difference, but the design was cross-sectional and measured perceptions rather than teaching practice.

## How AI appears in vocational education and training

Higher vocational colleges adopt generative AI unevenly across administrators, teachers and students. [[yang-use-artificial-intelligence-higher-vocational-2026|Yang and Balazon (2026)]] combined a survey of 1,085 participants in private vocational colleges in Sichuan with interviews and observations, using TAM and diffusion of innovations. Most teachers and administrators reported use; student uptake was lower and uncertain, and use clustered around routine tasks and language learning while research use lagged. Formal training was rare, and student use was largely assignment-driven. One province, self-reported utilization and a small qualitative component bound the findings.

- **A young, fragmented and geographically concentrated evidence base.** The first [[meta-analysis-systematic-review|systematic review]] of AI in VET ([[ai-vocational-education-training-review|Deutscher et al., 2026]]) identified 26 empirical studies published 2015–2026 through ERIC, Web of Science and Elicit under PRISMA guidelines: nine technical-domain, nine domain-general, five in business administration and three in health. Settings were six classroom, eight online, four blended and eight simulation-based — and none in a workplace, despite VET's work-based character. Seventeen of the 26 originated in Asia; only nine studies shared at least one reference and none cited each other. Five were randomized experiments and 21 used pre-experimental or quasi-experimental designs, mostly measuring outcomes immediately after intervention, and only three gave learners an active role in an AI-empowered design. The authors warn of an educational "Turing Trap" — using AI to replicate human instruction rather than augment [[human-in-the-loop-ai|human judgment]] — and call for failure cases and boundary conditions in place of the prevailing success narrative.

- **AI literacy in a dual system has no curriculum home.** In Germany's dual VET system, generative AI literacy arrives through pilots, optional courses and extra qualifications, while training regulations and standard curricula do not require it. Because companies and schools adopt AI at different speeds, exposure depends on placement ([[weil-vocational-education-ai-literacy-challenges-2026|Weil et al., 2026]]).

- **Simulation absorbs the scarce role-player.** [[astra-atco-training-simulator|Chew et al. (2026)]] targets a capacity constraint in air traffic control training: *simpilots*, specialized human trainers who role-play both pilots and controllers in a simulated airspace. ASTRA substitutes autonomous [[llm|LLM]]-driven sim-pilots, keeping scenario complexity while removing the staffing bottleneck and enabling [[adaptive-learning|adaptive]] practice at scale. It is a system description rather than an efficacy trial, but it names a mechanism that recurs across AI in VET: where the scarce input is a skilled human playing a counterpart, an agent can hold the role and let practice expand.

- **Immersive, agent-supported project work can raise design ability — selectively.** [[ai-ive-pbl-vocational-design-creativity-2026|Jin et al., 2027]] specifies AI-IVE-PBL, a four-dimension, five-phase model (discovery, envisioning, modeling, communication, refinement) run in VR with an LLM-backed digital-human assistant in a first-year interior design course at a Chinese vocational college. In a 12-week two-group quasi-experiment (63 valid responses; 31 vs 32), the immersive-agent condition scored higher on design ability (η²p = .138) and [[creativity|creative ability]] (η²p = .111) under ANCOVA. Cognitive engagement was d = 0.90, [[student-engagement|behavioral engagement]] d = 0.75, [[motivation|motivation]] d = 0.74, satisfaction d = 0.69, and [[cognitive-load-theory|cognitive load]] lower (d = −0.52). Innovative thinking and affective engagement did not reach significance, attributed by the authors to short-term ceilings on entrenched cognitive patterns. Every outcome is [[self-report-measures|self-report]], with no design artifacts or expert ratings. Read against [[genai-xr-architectural-design-education-2026|Xiao et al. (2026)]], where a [[generative-ai|GenAI]]-plus-XR pipeline produced declining design [[self-efficacy|self-efficacy]] and no blinded-panel advantage, the difference looks less like hardware than like who holds the phase structure and the [[rubrics|rubric]].

- **A staged protocol keeps the first attempt unaided.** Tukeyev, Rysbek, and Mansurova (2026) piloted a Kazakh-language programming sequence in one vocational college with 22 matched students, ordering an unaided attempt, critical verification of an LLM's code, and independent [[transfer-of-learning|transfer]] to a new task ([[kazakh-programming-education-genai-2026|Tukeyev, Rysbek & Mansurova, 2026]]). Officially recorded scores rose 2.50 points, but the periods covered different modules and no concurrent control existed, so the authors present the result as feasibility evidence rather than an effect.
- AI feedback can add value to a fixed game structure. [[ying-mediated-feedback-gamified-programming-education-2026|Ying and Wan Yahaya (2026)]] quasi-experimentally compared 90 first-year vocational students in intact classes using the same gamified Java content, with fixed feedback or AI-mediated hints. The AI group scored higher on programming achievement and reported stronger motivation across all four ARCS dimensions; the short intervention, intact classes, and self-report motivation limit generalization, but the design isolates the feedback layer from game elements.

- **Assessment is where the authenticity problem is sharpest.** [[ai-supported-oral-assessment-tvet-2026|Adams, 2026]] documents AkoVoice, trialled in four Level 3 Automotive and one Level 3 Engineering class, designed so AI surfaces rubric evidence while the human assessor judges. Of 33 surveyed learners, 21 (64%) agreed the voice task was realistic and the same proportion said it gave a clear way to communicate what they knew; none disagreed that speaking in real time suited this [[authentic-assessment|authentic assessment]] better than a written portfolio. Word counts for identical questions varied five- to eight-fold between learners without improving accuracy on fact-based questions, and nine learners answering in 2 to 13 words were all marked correctly, the shortest being two words, "3500 kgs", matched on value. A full cycle of capture, storage, AI judgment drafting and teacher reporting ran offline on one Windows laptop with 8 GB of graphics memory (Mistral 7B via Ollama, faster-whisper, Chatterbox), assessing up to 12 learners at once in a workshop where steel framing defeats wifi, with recordings encrypted and deleted after 90 days. The paper notes the EU AI Act treats AI evaluating learning outcomes in vocational training as high risk, while New Zealand has no sector-specific TVET framework.

- **Bounded accompaniment rather than substitution.** [[ai-pedagogical-accompaniment-amico|Paolo (2026)]] argues that the value of AI in technical and vocational settings depends on accountable [[pedagogy|pedagogical]] mediation rather than human-likeness. Its Amico prototype pairs AmicoMio, oriented to technical clarity and step-by-step task guidance, with AmicoTuo, oriented to reflective dialogue and maieutic questioning. The design principle is a *relational bridge*: interaction deliberately temporary, directional toward human contact, and bounded by safeguards, with adults retaining human-in-command responsibility. Exploratory pilots (N = 30, Italy and China, 20 bounded sessions) found participants treated the system as a bounded support tool, with no reported expectation of substitution or dependency.

- **AI-assisted learning carries a psychological cost when it replaces effort.** [[ai-autonomous-learning-accomplishment-2026|Wang et al. (2026)]] surveyed 1,264 vocational college students in China using structural equation modeling and found AI-assisted autonomous learning negatively associated with hardiness (commitment, control, challenge) and positively associated with reduced academic accomplishment, a [[burnout|burnout]] dimension of negative [[self-assessment|self-evaluation]]. Hardiness partially mediated the relationship. The design is cross-sectional, self-report and single-institution, so causality is not established, but the framing matters for VET: where confidence is built through repeated practice, AI as a substitute may reduce both the disposition to persist and the felt experience of mastery.

- **Accelerating [[curriculum-design|curriculum]] production without surrendering verification.** [[crewscaler-ai-upskilling-framework|Nguyen et al., 2026]] applies AI across all five stages of professional upskilling — knowledge acquisition, content development, review and verification, [[intelligent-tutoring|tutor coaching]] and assessment development — while keeping blueprint design, subject-matter review and [[misconceptions|misconception]] authoring with humans. Its external validation includes NASBA CPE accreditation, three of three learners passing an NVIDIA certification exam using only the framework's own materials, and a 530-question bank tagged to a 53-skill blueprint. It belongs here because it treats verification as a first-class stage: [[hallucination-risk|hallucination]] detection is largely absent from education pipelines, and the paper reports default LLM tutoring reaching only 52–70% correct pedagogical actions.

- **Perceived support is an institutional lever, not a student deficit.** Among 784 students at six Chinese higher vocational colleges, [[huang-ai-literacy-vocational-problem-solving-2026|Huang et al. (2026)]] found [[ai-literacy|AI literacy]]'s link to self-reported [[problem-solving|complex problem solving]] (total 0.480) strengthened with perceived school ICT support: conditional indirect effects rose from 0.117 to 0.176 and 0.038 to 0.127.

- **Curriculum renewal as a continuing obligation, not a periodic review.** [[wang-legacy-curriculum-ai-cte-renewal-2026|Wang (2026)]] identifies five interacting renewal dimensions, occupational transformation, curriculum currency, faculty capability alignment, program architecture and external alignment, and six leadership tests for deciding whether a course should be retained, revised, integrated, replaced or retired.
- **Judgment over output as the vocational competence.** Evaluating AI-generated work against occupational criteria — accuracy, standards, compliance, safety — is where vocational competence becomes observable, rather than in the artifact itself ([[zheng-ai-evaluative-judgement-vocational-2026|Zheng and Tang (2026)]]).

## Implications for Practice

**For instructors**

- Treat workplace-based studies as the missing evidence and design your pilots to include them; classroom gains are necessary and not sufficient for a trade qualification.
- Frame AI tools as bounded equipment rather than as an authority. The pilot evidence suggests learners already approach them this way, and that framing is worth making explicit.
- Keep authenticity checks separate from validity checks: ask what occupational performance the task samples, not only whether students found it realistic.

**For developers**

- Build for bounded, task-scoped assistance with a clear end, which matches how vocational learners actually used the systems in these pilots.
- Design against workplace variation — equipment, safety rules, client interaction — rather than against a lab configuration, since that is where deployment will happen.

**For researchers**

- Field at least some studies in workplaces. A sector defined by work-based learning whose evidence base contains no workplace studies has not yet tested its central claim.

## Common Misconceptions

**"The AI-in-VET evidence base tells us about vocational education."** It tells us about classroom proxies for it, which is a serious gap rather than a detail: **no study in the AI-in-VET evidence base is set in a workplace**, yet VET is *defined* by work-based learning. A finding about an AI tool in a simulated trade task has not yet encountered the conditions that make the sector distinctive — real clients, real safety consequences, real variation in workplace equipment.

**"A significant effect on design or creative ability transfers to occupational competence."** The strongest [[quantitative-research|quantitative]] result here comes from a **12-week two-group quasi-experiment with 63 valid responses (31 vs 32)**. There the immersive-agent condition scored higher on design ability (η²p = .138) and creative ability (η²p = .111) under ANCOVA, with cognitive engagement d = 0.90. Thirty-one students per arm in a classroom task is evidence about that task, and occupational competence is not one of the measured outcomes.

**"Learners will over-rely on AI in practical training."** The pilot evidence points the other way. Exploratory pilots (**N = 30**, Italy and China, **20 bounded sessions**) found participants treating the system as a bounded support tool, with **no reported expectation of substitution or dependency**. That is exploratory and small, and it does suggest that vocational learners' framing of a tool as equipment rather than as an authority is a resource worth designing around.

**"Learner approval of a simulated task means it assessed the right thing."** Of **33 surveyed learners, 21 (64%)** agreed the voice task was realistic and the same proportion said it gave a clear way to communicate what they knew — and none disagreed that speaking in real time suited this [[authentic-assessment|authentic assessment]]. Realism and communication clarity are worth knowing and are not validity: a task can feel authentic and still fail to sample the occupational performance it stands in for.
