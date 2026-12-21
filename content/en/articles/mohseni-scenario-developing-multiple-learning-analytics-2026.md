---
title: "Towards a Scenario-Based Framework for Developing Multiple Learning Analytics Dashboards"
created: "2026-12-21T05:01:26-05:00"
updated: "2026-12-21T05:01:26-05:00"
published: "2026-07-31"
type: article
authors: ["Zeynab Artemis Mohseni", "Italo Masiello"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-10018-3"
source_url: "https://doi.org/10.1007/s10758-026-10018-3"
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [design and evaluation study]
methods: [design-based-research, mixed-methods-research]
discipline: [learning sciences]
level: [primary education]
audience: [administrators, educational technology developers, instructors, learning analytics designers, researchers]
foundations: [teacher-role]
technology: [learning-analytics, visualization, machine-learning]
assessment: [formative-assessment]
ethics: [privacy, trust]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/mohseni-scenario-developing-multiple-learning-analytics-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [design-based-research, formative-assessment, institutional-ai-infrastructure, learning-analytics, machine-learning, mixed-methods-research, privacy, teacher-role, trust, usability-research, visualization]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Mohseni and Masiello (2026) propose a scenario-based framework for designing multiple [[learning-analytics|learning analytics]] dashboards that integrate data from separate digital learning materials and administrative systems. The framework defines four stakeholder scenarios (teachers, school principals, municipal education leaders, and educational technology companies), each with eight steps across micro, meso, and macro levels. It treats teachers as co-designers rather than only end users, a [[teacher-role|teacher role]] that the literature identifies as uncommon in traditional practice, and combines shared [[institutional-ai-infrastructure|technical infrastructure]], attention to student [[privacy]], explicit data provenance, and [[visualization|visualizations]] built for local decisions. The authors developed the framework through [[design-based-research|design-based research]] and tested its first two scenarios with 25 teachers and three school principals in three Swedish municipalities. Participants found the process useful for clarifying requirements and interpreting integrated data; teacher dashboards were seen as a way to streamline routine tasks, while principal dashboards supported cross-classroom comparison. Because the evaluation concerns feasibility, usability, and interpretation, with self-reported and observational evidence only, it does not establish learning effects or comparative effectiveness; the municipal and company scenarios remain unevaluated.

## Key Findings
1. A shared framework can organize dashboard development around distinct stakeholder roles and decision responsibilities at micro, meso, and macro levels.
2. Teachers participate in all eight scenario steps, which keeps their pedagogical perspective central to data selection and dashboard design.
3. Teacher dashboards combine attendance, grades, assessment, and digital learning material activity in one place, making student patterns easier to interpret.
4. Principal dashboards operate at a higher aggregation level and support comparing classrooms and interpreting school-wide patterns.
5. Co-design feedback pushed the design toward longitudinal views, clearer navigation, unified data displays, and explicit source labels.
6. Participants perceived the framework as feasible in authentic schools, while the evidence documents usability and perceived value rather than learning effects.

## A scenario-based workflow across organizational levels

The framework turns stakeholder requirements into four scenarios, each with eight steps. Teachers participate in all eight; school principals in five, municipal education leaders in four, and EdTech representatives in five, while the development and research teams support three and four steps respectively. The first four shared steps concern finding, discussing, adopting, and reviewing digital learning materials. The last four cover requirements, data selection, prototyping, and evaluation of a stakeholder-specific dashboard. This keeps teachers central to linking digital activity to pedagogical action while giving leaders higher aggregation levels.

Data from schools, municipalities, and EdTech providers are standardized, merged, and pseudonymized before preprocessing on a university cloud. Python scripts automate these stages; workshops, interviews, prototypes, and usability sessions remain manual. Separating generic elements from local data sources and visual choices lets other institutions adapt the scenarios.

## From integrated data to dashboards and early warnings

The intervention produced four dashboards: three for teachers at the micro level and one for principals at the meso level. Teacher dashboards offered class-level, student-level, and help tabs combining attendance, grades, assessment, and digital learning material interaction data. Class views summarized composition and performance; student views showed weekly engagement and attendance; the help tab explained data origins and visual encodings. Source labels and the help tab were intended to build [[trust|trust]] in the indicators. Principals received school-level summaries comparing classrooms and absence patterns.

A [[machine-learning|machine-learning]] component generated early warnings. A Random Forest classifier, trained on 70% of historical records and validated on the remaining 30% with five-fold cross-validation, assigned students to low, medium, or high completion-risk categories from attendance, engagement, and accumulated assessment points. The reported F1-score of 0.82 and AUC of 0.89 were treated as satisfactory for [[formative-assessment|formative decision support]]. Predictions appeared as advisory indicators; the authors ran no bias or fairness analyses and call the results a demonstration, not a validation.

## Iterative evidence from usability and co-design

The work followed a design-based research cycle with interviews, prototypes, usability sessions, and a survey. Teachers across Mathematics, Swedish, Swedish as a Second Language, and special education in Grades 4 to 6 participated over a one-year period in three municipalities. Co-design feedback changed the dashboards: teachers asked for longitudinal trends and early alerts, clearer tab divisions after getting lost in an early prototype, unified attendance and assignment views, and explicit source labels. Those requests became trend displays, restructured navigation, combined views, and a help tab.

The [[usability-research|usability]] evidence is formative, not standardized. At the August 2024 workshops, 18 of 25 teachers completed a 32-question survey. Across most items, 65 to 90% of responses fell in the Agree or Strongly agree categories, with strong agreement on text clarity, readability, and labeling. Navigation consistency and interaction design drew more neutral or negative responses, roughly 20 to 30%. The study did not use the System Usability Scale or task-based measures, and the authors treat survey and interview data as iterative warrants rather than a comprehensive [[mixed-methods-research|mixed-methods]] evaluation. No usage logs were collected.

## What this means for practice
- **Learning analytics designers.** Treat stakeholder roles and decision responsibilities as design inputs from data selection through prototyping and refinement.
- **Educational technology developers.** Build data-provenance labels and an explanatory help layer into dashboards, because teachers tied confidence to knowing where indicators came from.
- **Instructors.** Expect dashboards that combine attendance, grades, and digital activity, and treat risk flags as advisory rather than decisions.
- **Administrators.** Plan for principal participation in co-design and use the principal dashboard to compare classrooms and interpret school-level patterns.

## Limitations
- The intervention involved 25 teachers and three school principals in three Swedish municipalities, a criterion-based sample that is not statistically representative.
- Only the teacher and principal scenarios were tested; the municipal leader and EdTech company scenarios remain conceptual and were not evaluated.
- Evaluation relied on self-reported survey responses from 18 of 25 teachers, interviews, and observations, with no standardized usability instrument or usage logs.
- The study did not measure learning outcomes or teaching effects, compare the dashboards with LMS or vendor analytics, or validate the predictive component with bias or fairness audits.

## Citation

Mohseni, Z. A., & Masiello, I. (2026). [Towards a Scenario-Based Framework for Developing Multiple Learning Analytics Dashboards](https://doi.org/10.1007/s10758-026-10018-3). Technology, Knowledge and Learning, 31(3), 1361-1389.
