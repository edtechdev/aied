---
title: Virtual and Remote Labs
created: "2026-12-01T17:45:00-05:00"
updated: "2026-12-15T07:57:47-05:00"
type: concept
pedagogy: [experiential-learning, active-learning]
technology: [simulation, virtual-and-augmented-reality, llm]
foundations: [learning-design]
audience: [instructors, curriculum designers]
level: [k 12, higher ed]
confidence: medium
connected_concepts: [simulation, virtual-and-augmented-reality, experiential-learning, stem-education, science-education, chemistry-education, biology-education, physics-education, engineering-education, medical-education, nursing-education, assessment-validity, transfer-of-learning, student-modeling, simulating-students, accessibility, learning-design, generative-ai, llm]
connected_articles: [lizano-sanchez-remote-laboratories-scoping-review-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, benzion-ai-physics-simulations-virtual-lab, chatgpt-virtual-lab-teaching-assistant-biology-2026, ai-multifactorial-virology-lab-teaching-2026, caee-digital-twins-stem-education-systematic-review-2026, xu-simulation-adaptive-tutoring-digital-twins-2026]
connected_resources: [edrys-lite, liascript]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent

---

> **Virtual and remote labs** — laboratory work conducted without a bench in the room: a **remote laboratory** lets a student operate real apparatus through a browser, while a **virtual laboratory** replaces the apparatus with a model. In [[ai-education|AI in education]] the two are usually counted as one treatment, "the online lab", which is how a curriculum decision goes wrong. One keeps real measurement, contamination and failure; the other keeps reach, repeatability and near-free seats. [[generative-ai]] now appears on both sides of that line — as [[intelligent-tutoring|tutor]], as authoring layer, and as the thing being studied.

## Questions to Consider

- When a student cannot reach a physical laboratory, what has to be preserved for the experience to still be an experiment — the equipment, the measurement, the uncertainty, the failure?
- A remote laboratory runs real equipment a student never touches; a virtual laboratory runs a model. Which of the two teaches a scientific skill, and which teaches a procedure?
- What happens to a lab course when the apparatus is simulated so well that nothing can break unexpectedly?
- If a [[k-12|school]] could afford either one shared remote rig or thirty virtual seats, what should it buy, and for which year group?

## Introduction

Laboratory work is where [[science-education|science education]] keeps its claim to be about the world rather than about symbols. It is also the most expensive part of the curriculum, the hardest to schedule, and the first casualty of distance, scarcity and safety rules. Three arrangements now compete for that slot: the physical bench, the **remote laboratory** in which a student operates real apparatus through a browser, and the **virtual laboratory** in which the apparatus is a model. AI entered all three, sometimes as the thing being studied and sometimes as a tutor standing beside it.

The distinction is not pedantic. In a remote laboratory the measurement is real, the sample is consumed, and the equipment can jam; what the student lacks is physical presence. In a virtual laboratory nothing can jam, which removes both the frustration and the lesson. Reading the evidence as if "online lab" were one treatment is how a curriculum decision goes wrong.

## Three arrangements, two variants, and where digital twins fit

The physical laboratory gives unmediated contact with material, and its teaching value is bound up with that contact: calibration, contamination, a reading that will not settle. The remote laboratory keeps the apparatus and removes the room, which is why the same rig can serve a rural school, a second campus and a student who cannot travel. The virtual laboratory keeps neither, and in exchange becomes infinitely repeatable, inspectable and cheap.

Two further variants blur the line. **Virtualisation** runs the laboratory software itself on a shared or cloud machine — a desktop-as-a-service laboratory available around the clock — which changes the hosting cost rather than the [[pedagogy|pedagogy]]. **Extended and augmented reality** overlays either arrangement with a spatial interface, so a student can walk around the apparatus or manipulate a phantom bench.

**Digital twins** are the most interesting case and the most confused term in the literature. In a laboratory context a digital twin is a live computational counterpart of a physical rig, fed by sensors, that mirrors and can be interrogated alongside the real thing. A [[meta-analysis-systematic-review|systematic review]] of digital twins in STEM [[higher-ed|higher education]] found only eleven studies in five years, dominated by three- and five-layer architectures and converging on cheap open hardware ([[caee-digital-twins-stem-education-systematic-review-2026|CAEE, 2026]]). A separate review of 145 units asks whether the twin's evidence about the equipment or the [[learners|learner]] ever changes what an AI tutor does next, and finds most systems at the low end of that coupling ([[xu-simulation-adaptive-tutoring-digital-twins-2026|Xu et al., 2026]]). That is an instrument for teaching the relationship between a system and its model — predictive maintenance, anomaly detection, the gap between what was expected and what happened. The same phrase is also used for a counterpart of a **learner**: a data-derived model of a student's knowledge, behavior and trajectory. Those are different objects serving different purposes, and the second belongs with [[student-modeling|student modeling]] and [[simulating-students|simulating students]], not with equipment. Mixing them produces nonsense in which a lab's twin is audited for fidelity to a person.

## What the evidence actually shows

The broadest picture comes from a scoping review of 470 articles published between 2021 and 2026 ([[lizano-sanchez-remote-laboratories-scoping-review-2026|Lizano-Sánchez et al., 2026]]). Its finding is structural rather than a learning effect: research concentrates on university engineering, physics appears at intermediate volume, chemistry in a sustained minority and biology almost not at all, and the imbalance repeats in who builds the technology and who studies it afterwards. Much of the engineering work, the authors observe, treats student learning as secondary validation that a platform functions. Only a minority measure scientific reasoning, experimental competence or [[critical-thinking|critical thinking]], and fewer still place the laboratory inside a designed teaching sequence.

Where a study does compare modalities directly, the result is worth stating precisely. In a flipped Grade 9 physics unit on Ohm's law, 90 students in three intact classes used an AI-supported virtual laboratory, the same virtual laboratory without AI, or a physical laboratory ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li and Ahmad, 2026]]). Achievement came out at 23.45, 20.51 and 16.57 out of 30 respectively, and intrinsic [[cognitive-load-theory|cognitive load]] fell in the same order while germane load rose. The physical laboratory was the weakest condition — a result that should stop a curriculum committee, and one that rests on three classes in one school.

The comparison that most often decides adoption is not virtual against physical but AI against no AI. Adding a [[conversational-ai|conversational agent]] to a virtual laboratory raised achievement and [[motivation|intrinsic motivation]] over the same laboratory without it ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li and Ahmad, 2026]]); a [[knowledge-graph|knowledge graph]], a graph-grounded retrieval assistant, adaptive routing between practice tiers and virtual simulation, together, produced better theory and laboratory-operation scores than an unchanged virology module ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]). Building the simulation itself is now cheap: an LLM can generate an interactive physics simulation for a specific teaching need in the time a bespoke applet used to take ([[benzion-ai-physics-simulations-virtual-lab|Ben-Zion et al., 2025]]).

One result inverts the enthusiasm. Tested as a **virtual teaching assistant** in an [[undergraduate-education|undergraduate]] biology laboratory, ChatGPT was judged less accurate and less pedagogically effective than human graduate teaching assistants on student-generated questions about an enzyme-activity exercise ([[chatgpt-virtual-lab-teaching-assistant-biology-2026|Doğru and Faulconer, 2026]]). A tutor beside the bench is not automatically an improvement on a person beside the bench.

One open implementation makes that arrangement concrete. [[edrys-lite|edrys-Lite]] is a browser-based remote laboratory: the [[teacher-role|teacher]] writes a class as a `lab.yml` naming rooms and stations, students join by link, and whoever holds a station shares real apparatus with the room over a peer-to-peer connection. The apparatus stays real, which is what separates it from the simulation literature above.

Its AI layer, added in late 2026, splits two jobs the discussion usually conflates. A teacher [[agentic-ai|agent]] runs in the local development server, edits the class file and modules, and reads the live class, so a control wired to nothing appears as a message that never arrived rather than a guess. A [[pedagogical-agent|tutor agent]] sits inside the session, gives hints rather than answers, follows a task sheet students never see, and answers each question in an isolated process with no tools. Neither is a study: this is a project profile, and the split is the part worth copying.

What is missing is a body of evidence on **transfer**. Almost nothing measures whether skill acquired on a remote rig or a simulated one survives contact with the physical apparatus later, which is a question for [[transfer-of-learning|transfer of learning]] and for [[assessment-validity|assessment validity]] rather than for platform comparison.

## The disciplines that own the question

Laboratory work is concentrated in the subjects that require it, and the concept map should follow the apparatus rather than the technology. [[stem-education|STEM education]] is the umbrella; [[chemistry-education|chemistry]], [[biology-education|biology]] and [[physics-education|physics]] are where the titration, the micropipette and the circuit live. [[engineering-education|engineering education]] supplies most of the infrastructure research — electronics, robotics, control, manufacturing and energy systems — and is where the digital-twin literature is densest. In the professions, [[medical-education|medical education]] and [[nursing-education|nursing education]] run their own version of the question through simulated patients and clinical skills, where a mistake is expensive and a re-run is normal.

The disciplinary asymmetry matters for anyone planning provision: a program that assumes a remote laboratory exists for chemistry or biology, or for pre-university students, is assuming something the literature does not support.

## Access, cost and safety

The strongest argument for remote laboratories is not achievement but reach. The review's [[equity-in-ai-education|equity]] sub-category documents rural school projects, pan-African infrastructure sharing and disability access, and the case is simple: a rig shared across institutions costs less per student than apparatus in every classroom. A virtual laboratory goes further, since the marginal seat is nearly free. Safety argues the same way — a remote rig cannot injure a student, and a simulated one can be allowed to fail dangerously on purpose.

The counter-argument is about what disappears. Handling apparatus teaches calibration, care and the recognition that measurement is a physical act with a cost, and no browser session reproduces that. The honest position is that these arrangements substitute for different parts of laboratory work: remote for access to real measurement, virtual for rehearsal, variation and repeatability, physical for the craft of experiment.

## Connections

Virtual and remote laboratories sit inside [[simulation|simulation]] as a special case with real apparatus on one side, and inside [[virtual-and-augmented-reality|virtual and augmented reality]] when the interface becomes spatial. They are a delivery route for [[experiential-learning|experiential learning]] and depend on [[learning-design|learning design]] for whatever teaching sequence surrounds them. Digital twins of learners connect to [[student-modeling|student modeling]] and [[simulating-students|simulating students]]; twins of apparatus connect here. [[accessibility]] and cost drive the adoption case, and [[generative-ai|generative AI]] and [[llm|LLMs]] are the newest layer: tutor, generator and, occasionally, the object of study.

## Implications for Practice

**For instructors**

- Choose the arrangement by what you need preserved, not by what the institution can host. Remote fits a course whose point is real measurement — calibration, an unsettled reading, a sample that behaves badly; virtual fits rehearsal, variation and repetition, where the same run can be repeated a hundred times at no cost.
- Pilot a virtual laboratory rather than assuming it is the inferior option. The one direct comparison in this literature had a Grade 9 virtual laboratory outperforming the physical one on achievement (23.45 against 16.57 of 30) and lowering intrinsic cognitive load — in three intact classes at one school, which is a reason to test rather than a reason to replace.
- Treat the AI as a separate purchase from the simulation. Adding a conversational agent to the same virtual laboratory raised achievement and intrinsic motivation; adding a ChatGPT assistant to a biology laboratory produced a tutor that students judged less accurate and less pedagogically effective than the human graduate teaching assistants standing beside it.
- Design the course around the laboratory rather than the reverse. The scoping review's complaint is that platform function gets measured while the surrounding sequence goes unexamined, and the sequence is what turns a simulation into a laboratory course.

**For curriculum and programme designers**

- Price the substitution honestly before promising coverage. Remote rigs are dense in engineering, intermediate in physics, a sustained minority in chemistry and almost absent in biology, and pre-university provision is thinner than the university case that dominates the research.
- State what you are giving up with the bench. A simulated rig rehearses the procedure but not the craft: contamination, a reading that will not settle and the cost of breaking something are learned by handling the real thing, and they are exactly what the substitution drops.
- Budget the shared rig against the marginal seat. A rig shared across institutions costs less per student than apparatus in every classroom, and a virtual seat costs almost nothing — which is why reach, not achievement, is the strong argument for adopting either.

**For developers**

- Report what your platform was validated on: platform function, a laboratory-operation score, or scientific reasoning. The review's complaint is that the first is routinely reported as the third.
- Couple the twin's evidence to the next teaching action. The review of 145 digital-twin units found most systems at the low end of that coupling, which leaves the twin a display rather than an input to tutoring.
- Keep the word "twin" for apparatus. A model of a learner's knowledge belongs with [[student-modeling|student modeling]]; calling it a digital twin invites a fidelity audit against a person.

## Common Misconceptions

- **"Remote and virtual laboratories are the same treatment, one with real hardware."** They are not: one preserves measurement, contamination and failure, while the other preserves repeatability and access.
- **"Remote laboratories are worse than hands-on, so they are a compromise."** The one direct comparison found the virtual laboratory outperforming the physical one on achievement and cognitive load. That is a single study, but it is not evidence of inferiority.
- **"A digital twin is a student model with a nicer name."** A twin of a rig mirrors equipment states; a twin of a learner models knowledge and behavior. They share a metaphor, not a method.
- **"If the simulation is faithful, learning follows."** Fidelity is a property of the artifact. Learning depends on what the student is asked to do with it, which is why the review's central gap is pedagogical rather than technical.
- **"AI in the laboratory is always an assistant."** It is sometimes the guard — face recognition confirms which student ran a remote experiment — and sometimes the subject of the experiment itself.
