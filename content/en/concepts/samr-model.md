---
title: SAMR Model
created: "2026-09-10T09:50:00-04:00"
updated: "2026-12-21T14:20:59-05:00"
type: concept
foundations: [educational-development, learning-design, teacher-ai-competency]
technology: [ai-technologies, technology-acceptance-model]
page_kind: [framework]
audience: [instructors, curriculum designers, researchers]
level: [k 12, higher ed]
confidence: high
reviewed_by: [editor]
pedagogy: [tpack]
connected_concepts: [ai-education, tpack, technology-acceptance-model, icap-framework, ai-technologies, teacher-ai-competency, educational-development, learning-design, k-12, higher-ed, generative-ai]
connected_articles: [alsheikh-mapping-ai-integration-higher-education-2026, thermomix-genai-education-analogy-2026, rewriting-curriculum-genai-pedagogy-2026, crompton-faculty-technology-integration-standards-2026, elsayed-pedagogical-symbiosis-posthuman-learner, reclaiming-epistemic-agency-co-agency-2026, genai-use-changing-institutional-policy-physics-2026, jita-ai-mathematics-classrooms-inclusion-2026, an-faculty-genai-adoption-samr-2026, levy-nadav-teachers-perspectives-practices-regarding-integration-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
---

> **The SAMR model** — a technology-integration framework developed by Ruben Puentedura that classifies the extent to which a technology transforms learning along four levels: **Substitution, Augmentation, Modification, and Redefinition**. The lower two levels (Substitution, Augmentation) *enhance* an existing task — the technology does what was done before, better or more conveniently; the upper two (Modification, Redefinition) *transform* it — the task itself changes to something not previously possible. In [[ai-education|AI in education]], SAMR is the standard lens for asking whether [[generative-ai|generative AI]] is being used to incrementally improve existing practice or to reconceptualize learning, and it sits alongside [[tpack|TPACK]] as a way of describing how teachers integrate technology rather than why they accept it.

## Questions to Consider

- When AI is introduced into a course, is it a Substitution (a [[conversational-ai|chatbot]] replaces a search box) or a Redefinition (a task becomes possible that was not before)? What determines which level is appropriate — and is transformation always the goal?
- SAMR and [[technology-acceptance-model|technology adoption models]] answer different questions: adoption theory asks *why* a teacher or institution accepts a tool; SAMR asks *how deeply* the tool changes learning. Which question does a given AI-integration study actually answer?
- A [[meta-analysis-systematic-review|systematic review]] of AI integration in [[higher-ed|higher education]] found most uses sat at the Substitution or Augmentation level, with only one study approaching Redefinition. If that is typical, what does it suggest about the gap between AI's potential and its classroom reality?
- SAMR is frequently invoked in [[teacher-education|teacher]] [[educational-development|professional development]] to help educators plan technology use. Does classifying a lesson's SAMR level change what a teacher actually does, or is it chiefly a descriptive label?
- Critics argue SAMR, like [[tpack|TPACK]], rests on a humanist ontology that treats cognition as unchanged by technology, and that it says nothing about power, data ownership, or equity. Is a level-of-integration lens sufficient, or does AI-era integration need a more critical frame?

## Introduction

SAMR describes the depth of technological transformation of learning tasks. Its four levels form an ascending scale from enhancement to transformation: **Substitution** (the tool replaces another with no functional change — a chatbot in place of a search engine) and **Augmentation** (the tool replaces and improves — a word processor's spell-check over a typewriter). **Modification** (the task is significantly redesigned — students collaborate in real time on a shared AI-generated draft) and **Redefinition** (new tasks previously inconceivable become possible — learners co-create with a generative model in ways that have no non-AI analogue). The model is widely used in [[ai-technologies|educational technology]] [[research-methods-aied|research]] and [[educational-development|teacher professional development]] as a vocabulary for planning and evaluating technology integration, and it is a standard companion to [[tpack|TPACK]] and to [[technology-acceptance-model|technology-adoption]] frameworks — though it answers a different question than either.

## What the four levels mean

- **Enhancement (lower half):** Substitution and Augmentation improve an existing task without changing its nature. Most routine AI use — [[automated-question-generation|question generation]], quick text generation, summarization — sits here: it is faster and more convenient but does not alter what the learner is asked to do.
- **Transformation (upper half):** Modification and Redefinition change the task itself. [[vibe-coding|Vibe coding]], real-time co-construction with a model, and adaptive interactive dialogue are tasks that were not possible before generative AI, and represent the transformative end of the scale.

SAMR is frequently paired with the [[icap-framework|ICAP framework]] because the two align: the four cooking-to-learning scenarios in [[thermomix-genai-education-analogy-2026|Rummel, Nachtigall & Panadero (2026)]] map ICAP [[student-engagement|engagement]] modes onto SAMR levels — ICAP *Passive* with SAMR *Substitution*, *Active* with *Augmentation*, *Constructive* with *Modification*, and *Interactive* with *Redefinition* — illustrating a progression from passive delegation to interactive co-construction.

## Evidence from the research

Teachers who adopt generative AI independently may adapt and transform tasks unevenly. [[levy-nadav-teachers-perspectives-practices-regarding-integration-2026|Levy-Nadav et al. (2026)]] interviewed 17 secondary-school teachers and classified their teaching-learning activities with the SAMR framework. Tasks teachers prepared for themselves, such as lesson plans and assessment items, clustered at augmentation, while activities students performed in class appeared at all four levels, including redefinition. Teachers described a role shift toward guidance and mediation, and tied their confidence to prior digital competence acquired independently rather than through formal professional training. The qualitative sample is small and self-selected.

- **AI integration in higher education is largely incremental, not transformative.** [[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh et al. (2026)]], in a PRISMA systematic review of 22 intervention studies screened from 959 records, graded AI integration with the SAMR model and found most studies clustered at the **Substitution or Augmentation** level, with fewer at Modification and only one approaching Redefinition. AI was typically introduced to improve existing practice — dominated by [[automated-assessment|assessment automation]] and [[personalized-learning|personalized-learning support]] — rather than to reconceptualize curricula or [[learning-gains|learning outcomes]].
- **Faculty with AI expertise still mostly augment.** In a survey of 150 U.S. faculty recruited for AI expertise, SAMR coding of their open descriptions put 53.8% of reported uses at Augmentation, 23.7% at Modification and 4.8% at Redefinition ([[an-faculty-genai-adoption-samr-2026|An, Oh & Schlitz, 2026]]).
- **SAMR is a common analytical lens for GenAI-driven [[curriculum-design|curriculum]] change.** [[rewriting-curriculum-genai-pedagogy-2026|Sabani et al. (2026)]] map five curricular shifts (static to dynamic, transmission to capability, local to [[governance|institutional]]) onto established lenses including SAMR and constructive alignment, using the model to clarify the [[pedagogy|pedagogical]] mechanisms by which GenAI reshapes curriculum.
- **SAMR and TPACK anchor teacher-technology integration standards.** [[crompton-faculty-technology-integration-standards-2026|Crompton et al. (2026)]] situate their six faculty technology standards against existing frameworks — [[tpack|TPACK]], RAT, SAMR, SETI — and standards (ISTE, UNESCO, DigCompEdu), most of which target [[k-12]] educators or only the [[teacher-role|teaching]] portion of faculty roles, leaving a gap in higher-education faculty development.
- **SAMR is a target of the posthumanist critique.** [[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed (2026)]] critiques TPACK, SAMR, and [[ai-literacy|AI literacy]] models for sharing a humanist ontology that presumes a bounded learner whose cognition is fundamentally unchanged by technological mediation, arguing these instrumentalist frameworks cannot address AI's constitutive role in cognition.
- **A framework for integration, not a framework for power.** [[reclaiming-epistemic-agency-co-agency-2026|Poudyal (2026)]] evaluates SAMR alongside TPACK and other integration frameworks and finds none address equitable power, data ownership, or accountability, motivating an alternative ecological co-agency framework.
- **Student use maps to SAMR as well, and feedback spans every level.** Coding the GenAI declarations of 31–36 students in a [[physics-education|physics]] unit placed learning at substitution–augmentation, formatting at substitution, and task-doing at modification–redefinition, while [[feedback|feedback]] — checking, clarifying, verifying — appeared at all four levels ([[genai-use-changing-institutional-policy-physics-2026|Quince and Faulconer (2026)]]).
- **Depth and inclusion are separate axes.** [[jita-ai-mathematics-classrooms-inclusion-2026|Jita, Jita & Omoniyi (2026)]] pair SAMR with [[universal-design-for-learning|UDL]] across 38 sources and argue that Redefinition-level tasks can still exclude students whose language, device, or connectivity does not fit the design.

## SAMR, TPACK, and technology adoption: how they differ

Three frameworks are frequently conflated but answer distinct questions:

- **[[technology-acceptance-model|Technology adoption models]]** (TAM, UTAUT) explain *why* an individual or institution accepts and continues using a technology — perceived usefulness, ease of use, and social influence.
- **[[tpack|TPACK]]** describes the *knowledge* a teacher needs to integrate technology effectively — the interplay of technological, pedagogical, and content knowledge, extended in the AI era to AI-TPACK/GenAI-TPACK.
- **SAMR** classifies *how deeply* a technology transforms a learning task, from enhancement to redefinition.

SAMR is best understood as an integration-depth lens used in planning and evaluation, complementing adoption theory (which explains uptake) and TPACK (which explains teacher capability). In the AI era, it is most productively used to ask whether generative AI is being applied to enhance existing tasks or to enable genuinely new ones — a distinction that runs throughout the [[assessment|assessment]] and curriculum research.

## Implications for Practice

- **Use SAMR to ask the depth question, not to prescribe transformation.** Enhancement is not inherently inferior; many routine AI uses are legitimate Substitutions. The model is diagnostic, clarifying what a given use actually changes.
- **Pair it with ICAP.** SAMR describes what the *task* becomes; ICAP describes how the learner *engages*. Used together they distinguish surface substitution from deep interactive co-construction.
- **Complement it with adoption and equity lenses.** SAMR says nothing about why a tool is adopted or who benefits. Pair it with [[technology-acceptance-model|adoption models]] and [[equity-in-ai-education|equity]] analysis to avoid a depth label substituting for a [[critical-thinking|critical evaluation]].
- **Treat evidence of incremental integration as a finding, not a failure.** If most AI integration clusters at Substitution/Augmentation, the design task is not to force Redefinition but to recognize that transformative use requires different task designs, not just better tools.

## Common Misconceptions

**"Higher on SAMR is better teaching."** SAMR is a lens for asking whether AI *reconceptualises* learning or *improves* existing practice; it is not a quality ranking, and Re-definition is not the correct answer for every task. A substitution that removes an unproductive step is a success judged on learning, not on the level it occupies.

**"AI adoption is progressing up the ladder."** The distribution is concentrated at the bottom. A systematic review of AI integration in [[higher-ed|higher education]] found **most uses sat at Substitution or Augmentation, with only one study approaching Redefinition**. SAMR's practical use in this literature is therefore largely diagnostic — it names where the field actually is.

**"SAMR and TPACK are competing frameworks."** They describe different things: SAMR describes the *degree of transformation* in a task, while [[tpack|TPACK]] describes the *knowledge* a teacher needs to integrate technology well. A teacher can be highly TPACK-capable and still operate at Substitution, which is why the two are used together rather than chosen between.

**"A tool that is transformative at one level is transformative at all levels."** The same generative tool can support a Substitution in one course and a Redefinition in another, because the level is a property of the task design rather than of the technology. Attributing the level to the tool produces adoption decisions in place of design decisions.
