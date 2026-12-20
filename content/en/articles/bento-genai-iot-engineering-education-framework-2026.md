---
title: "A design-informed framework for integrating generative AI into IoT engineering education: a single-cycle technical implementation case study"
created: "2026-12-20T14:15:00-05:00"
updated: "2026-12-20T14:15:00-05:00"
published: "2026"
type: article
authors: ["Antonio Carlos Bento", "Elsa Yolanda Torres-Torres", "Sergio Camacho-Leon", "Enrique Gonzalez", "Raul Peña", "Daniel Couto-Gatti", "José Reinaldo Silva"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1919886"
source_url: "https://doi.org/10.3389/feduc.2026.1919886"
evidence_context: educational
page_kind: [design case]
research_method: [case study]
methods: [quantitative-research]
discipline: [engineering education]
level: [undergraduate]
audience: [instructors, curriculum designers, instructional designers, administrators, researchers]
foundations: [ai-literacy]
pedagogy: [project-based-learning, tpack]
technology: [generative-ai]
sources: ["raw/papers/bento-genai-iot-engineering-education-framework-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, design-based-research, engineering-education, generative-ai, hallucination-risk, project-based-learning, scaffolding, stem-education, sustainability, tpack, trust-calibration, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Bento et al. (2026) present a design-informed framework for integrating generative AI into undergraduate Internet of Things engineering education, using Google's Gemini as a co-design partner across mobile, web, and exploratory embedded tiers. The framework combines [[project-based-learning]] with a layered cyber-physical architecture and an SDG-alignment reporting layer, and it was trialed in a single-semester offering in which 73 third-semester students worked in 14 teams. Every team completed a functional prototype aligned with at least one Sustainable Development Goal using free-tier tools, at no additional software cost. The authors are explicit that the study reports technical and project-level feasibility only: consent for research use of student-level data was not obtained, so no competency, examination, or feedback data appear. The paper positions [[generative-ai]] as an active agent in prototyping rather than a tutoring or grading tool, and offers the design as a practitioner-informed proposal for resource-constrained programs rather than a validated set of learning effects.

## Key Findings
1. Gemini is positioned as a co-design agent across mobile, web, and exploratory embedded tiers rather than as a tutoring or assessment tool.
2. All 14 teams produced a functional prototype aligned with at least one Sustainable Development Goal at no additional software cost.
3. Every team reached functional mobile-tier integration, fewer reached the web tier, and only a small subset attempted microcontroller-level AI.
4. All teams used Gemini for debugging, and most used it for API integration and code-generation support.
5. Logged debugging time averaged 2.1 hours per project, measured as elapsed time between work-item creation and closure rather than active troubleshooting.
6. The most frequent obstacles were iOS compatibility, limited prior object-oriented programming, time pressure, and free-tier API rate limits.
7. The study offers evidence of technical feasibility and makes no claim about student learning outcomes.

## A three-tier architecture for an AI-supported design course
The framework was built on classroom experience at Tecnologico de Monterrey since 2023, including unpublished pilot offerings, and the authors describe three design elements. The first is a phased course structure that sequences proposal writing and SDG selection, database, web, and mobile integration, and finally AI-IoT deployment and validation across a single 10-week offering rather than treating them as independent modules. The second is an integrative architecture in which a cognitive-orchestration layer (Gemini) sits alongside a cloud-management layer (Azure DevOps and Oracle APEX), a REST API integration hub, a virtual testing environment using Wokwi and Tinkercad, and an exploratory edge-AI layer. The third is a reporting layer that ties project-level completion evidence to a stated societal-impact goal without collecting human-subjects data.

The design draws on two familiar frameworks, used here as lenses rather than tested mechanisms. Vygotsky's Zone of Proximal Development informed the decision to position Gemini as an on-demand source of feedback and debugging help, analogous to a more knowledgeable other, while [[tpack]] guided how technological, pedagogical, and content knowledge were combined. In practice, the course offered students three routes: direct mobile integration through MIT App Inventor, which exposed camera, light, motion, gyroscope, and GPS sensors; web-server integration through Oracle APEX forms and REST APIs requiring HTML, JavaScript, and CSS; and direct microcontroller integration in C++ or MicroPython. Students worked 12 hours per week, 6 in the hardware module and 6 in the software module, totaling 120 hours. The three internal phases should be read as the sequential structure of one offering, not as separate design cycles, and the paper is careful to say so.

## What teams built and where AI entered the work
Across the 14 teams, projects addressed several Sustainable Development Goals, including SDG 2, SDG 3, SDG 9, and SDG 12. Examples included a restaurant food-storage monitoring system, an agricultural monitoring platform, a smart-home energy and security system, and a stress-monitoring application that used AI-based facial expression analysis to adjust simulated lighting and music. Project-management and database activity was universal: all 14 teams maintained Azure DevOps backlogs and built at least one functioning APEX dashboard or form set, and all reached functional mobile-tier integration. Ten teams reached functional web-tier integration, while three reported attempting microcontroller-level AI; the artifacts and notes did not establish where inference ran, so the authors count these as self-reported attempts rather than verified on-device processing.

AI support shifted across the semester, from code suggestions in the early weeks to diagnostic help, architectural advice, and documentation support later on. Debugging was the most common use, appearing in all teams' logs, followed by API integration and code generation for ten teams. Students most often consulted AI at the boundary between hardware and software, such as sensor readings, microcontroller outputs, database synchronization, and REST API connections. The mean logged debugging duration was 2.1 hours per project, though the authors stress that this is elapsed work-item time and that tagging was self-reported and unaudited. Technical friction was concentrated in three places: iOS compatibility affected approximately 40% of students, free-tier API rate limits constrained intensive debugging sessions, and the model offered limited customization for the course context.

Classroom observations are sobering as well as encouraging. Instructors noted that Gemini occasionally produced inaccurate or hallucinated responses, that some teams initially accepted suggestions without verification, and that performance was more reliable for code debugging and API integration than for hardware-specific questions such as pin configurations or sensor calibration. Most teams appeared to develop cross-validation strategies by mid-course. To counter over-reliance, instructors required code annotation and explanation during weekly check-ins, provided discussion forums, emphasized critical evaluation, assigned reflection exercises, and reduced AI [[scaffolding]] as skills developed. These moves point toward [[hallucination-risk]] and [[trust-calibration]] as the real instructional work of such a course, and they suggest that [[ai-literacy]] is practiced in the debugging loop rather than taught separately. The authors report these patterns as instructor notes, not as measured changes in student behavior.

## Cost, collaboration, and what the evidence can support
The intervention was designed around free-tier and open-source tools, including the Google Gemini API, Wokwi, Tinkercad, MIT App Inventor, Oracle APEX, and Azure DevOps, with university-provided microcontroller kits and optional student upgrades. No additional software costs were required, and the authors judged the free-tier limits acceptable for educational prototyping because every team completed a prototype. That affordability argument matters for [[engineering-education]] programs with constrained budgets, and the SDG-alignment practice connects the course to [[sustainability]] goals without turning the project into a compliance exercise. The cross-institutional collaboration with Brazilian students was deliberately limited to the final 5 weeks of the software module, involving 7 of the 73 participants, to manage workload and a 3-hour time difference; the authors call that exchange valuable but limited in scope.

The evidentiary boundaries deserve as much attention as the results. This is not a [[design-based-research]] study: it reports a single implementation at a single institution, with no control group, no baseline, and no comparison against other tools. Because documented informed consent for research use of human-subjects data was not obtained, the paper contains no competency assessments, examination results, or student quotations, and the theoretical lenses are not used to claim learning gains. The debugging logs are self-reported, timing reflects elapsed time between work-item creation and closure, and the embedded tier remains uncharacterized in terms of model, inference location, memory, latency, and stability. The authors also note that the answer to their design question is a practitioner-informed proposal, not the product of systematic requirements analysis or external validation. Readers should therefore treat the study as a carefully documented existence proof for low-cost AI-assisted [[undergraduate-education]] in IoT, and as a template for how future [[stem-education]] implementations might be instrumented with consent-based learning measures.

## What this means for practice

- **Instructors.** Position the AI tool as a debugging and design partner, require students to annotate and explain generated code, and ask for verification of suggestions that touch hardware-specific details.
- **Instructional designers.** Build AI support into every tier students actually use, and sequence its role from code suggestions early to architecture and documentation later in the term.
- **Curriculum designers.** Reserve time for the toolchain itself, including iOS workarounds and free-tier limits, and set a realistic scope for a single-semester multidisciplinary project.
- **Administrators.** A free-tier AI stack can support hands-on IoT projects without new software costs, but plan for instructor mediation time and for technical support on hardware-software integration.
- **Researchers.** Treat completion counts and tool logs as feasibility evidence, and design a consented protocol before the course begins if learning outcomes are of interest.

## Limitations
- No control group, baseline, or comparison condition was used, so the design cannot support causal claims about learning.
- The study covers one 10-week offering at one institution with a small collaborating cohort, which limits generalizability across contexts and disciplines.
- Human-subjects data such as competency assessments, examination results, and student feedback were not reported because consent was not obtained.
- Debugging times and AI-use tags were self-reported and unaudited, and the embedded-AI tier lacks technical characterization of inference location, model, and performance.

## Citation

Bento, A. C., Torres-Torres, E. Y., Camacho-Leon, S., Gonzalez, E., Peña, R., Couto-Gatti, D., & Silva, J. R. (2026). [A design-informed framework for integrating generative AI into IoT engineering education: a single-cycle technical implementation case study](https://doi.org/10.3389/feduc.2026.1919886). Frontiers in Education, 11, 1919886.
