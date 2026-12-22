---
title: "Scalable adaptive assessment framework for collaborative eLearning: a service-oriented AI approach"
created: "2026-12-21T19:20:22-05:00"
updated: "2026-12-21T19:20:22-05:00"
published: "2026-01-23"
type: article
authors: ["Asma Hadyaoui", "Lilia Cheniti-Belcadhi"]
venue: "Smart Learning Environments"
doi: "10.1186/s40561-025-00426-w"
source_url: "https://doi.org/10.1186/s40561-025-00426-w"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment, system development]
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, educational technology developers, institutions, researchers]
foundations: [misconceptions]
pedagogy: [collaborative-learning, self-regulated-learning]
technology: [adaptive-learning, learning-analytics]
assessment: [formative-assessment]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, assessment-validity, collaborative-learning, explainable-ai, feedback, formative-assessment, institutional-ai-infrastructure, learning-analytics, misconceptions, personalized-learning, quantitative-research, self-regulated-learning, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Hadyaoui and Cheniti-Belcadhi (2026) describe SOFIA, a Service-Oriented Framework for Intelligent Assessment that pairs a microservice architecture with AI-driven feedback to deliver group-aware [[adaptive-learning|adaptive assessment]] for [[collaborative-learning|collaborative eLearning]] inside a learning management system. Prediction, task allocation, feedback, and exception handling are split into services behind a cloud API gateway, and tasks are prioritized by the absolute gap between learner proficiency and task difficulty. In a [[quantitative-research|quantitative]] evaluation with [[undergraduate-education|undergraduates]] in an online [[cs-education|Python programming]] course, augmented by simulated cohorts, the framework reported higher learning-gap accuracy than static or rule-based baselines, plus gains in [[student-engagement|student engagement]], task accuracy, and retention. The authors frame this as support for [[self-regulated-learning|self-regulated learning]] and co-regulation, and argue that [[learning-analytics|learning analytics]] and [[formative-assessment|formative assessment]] can scale inside existing [[institutional-ai-infrastructure|institutional infrastructure]], where the design also targets [[misconceptions|misconceptions]]. The qualification matters: accuracy was benchmarked partly against simulated data generated from the same proficiency-difficulty assumptions, and group-level benefits were argued from design rather than measured in the trial.

## Key Findings

1. **A service-oriented framework raised learning-gap accuracy.** SOFIA identified learning gaps and matched tasks to learners more accurately than static or rule-based baselines.
2. **Task allocation rests on a documented distance rule.** Each task is scored by the absolute difference between learner proficiency and task difficulty, so an instructor can inspect the choice.
3. **Real-time feedback moved engagement, performance, and retention together.** The SOFIA group showed more interaction, higher coding accuracy, and better delayed retention than controls.
4. **Removing dynamic feedback reduced engagement.** A supplementary test that substituted static feedback produced an engagement decline, which the authors treat as evidence for timing.
5. **Collaborative group benefits remain asserted.** The framing and architecture promise group-aware assessment, but the reported outcomes are individual measures of completion, satisfaction, performance, and retention.

## Architecture: services behind an API gateway

SOFIA applies five service-oriented principles: modularity, loose coupling, interoperability, reusability, and discoverability. Predictive, adaptive, feedback, exception management, and integration services run independently and register with a registry the cloud API gateway queries at runtime, so instances can be added or replaced without downtime. The integration service speaks xAPI, SCORM, and LTI to platforms such as Moodle, returning results and feedback to the LMS gradebook.

## What the adaptive loop computes

Engagement is operationalized as interaction frequency divided by time-on-task, and accuracy as the proportion of correct responses; session-level values below 0.10 for engagement or 0.80 for accuracy raise flags. Task priority is the absolute difference between proficiency and difficulty, so a learner at 0.7 gets priority 0.1 for a task at 0.6 and 0.5 for one at 0.2. [[feedback|Feedback]] branches three ways: error-reduction guidance for low accuracy, motivational prompts and high-yield tasks for low engagement, and stretch tasks for unflagged learners.

The mechanism is closer to a transparent heuristic than to a learned [[personalized-learning|personalized learning]] model: nothing in the priority rule estimates difficulty from response data, and no psychometric model calibrates it. Decision trees and neural networks are named for the dashboard's analytics; the formalized adaptive loop uses the priority rule and thresholds, and generative AI is a future opportunity. That transparency strengthens [[explainable-ai|explainability]] and bounds what the system adapts to, since engagement stays a ratio of interaction frequency to time-on-task the authors concede rewards frequent, superficial activity.

## The evidence behind the headline numbers

Across 250 undergraduates, randomized between conditions, SOFIA reported 92% accuracy in identifying learning gaps against 65% for static assessment and 78% for rule-based adaptation. Response time was 0.12 s against 0.05 s and 0.08 s. Engagement rose by 40% (rule-based systems managed 15%), project completion reached 75% against 45%, and 80% of the SOFIA group rated recommended projects as goal-aligned, against 50% of controls. Post-test means were 32% higher (p < 0.01), coding-task accuracy was 92% against 78% (p < 0.01), and retention two weeks later was 85% against 65% (p < 0.05). Scalability tests reported more than 500 concurrent users, against limits of 100 and 200.

## Where the claims outrun the evidence

The accuracy metric compares identified gaps and task-learner matches to ground truth labels, yet the labels are not described. Part of the test data was generated by extending real traces to 500 learners and 120 tasks, with error rates computed from proficiency-difficulty gaps, the relation the priority rule already assumes, so accuracy measured on that data is partly circular. Group awareness is the stated reason the framework exists, and the experiment reports no group outcome. The concurrency ceiling comes from simulated load rather than the 250 students, and usability rests on a heuristic review by three experts. The accuracy claim and the [[assessment-validity|validity]] argument therefore await the deployment study the authors say is planned.

## What this means for practice

- **Instructors.** Treat dashboard flags as a reason to look rather than a verdict: the rule is inspectable but sees interaction volume and accuracy only.
- **Assessment designers.** Define what counts as a learning gap before piloting, and check whether difficulty values were calibrated locally.
- **Educational technology developers.** Keep analytics, allocation, feedback, and exception handling as separate services behind one gateway so integration survives model changes, so [[educational-technology-developers|teams building educational tools]] should keep the gateway thin.
- **Institutions.** Cost integration and data governance alongside any license: the framework ingests LMS interaction traces under consent and anonymization rules.

## Limitations

- One course at one institution: 250 undergraduates learning Python, so transfer to other disciplines and settings is untested, as the authors acknowledge.
- Accuracy was computed on a hybrid dataset that includes data synthesized from the framework's own proficiency-difficulty assumptions; the labeling protocol for learning gaps is not reported.
- Engagement is a ratio of interaction frequency to time-on-task, which the authors note can be inflated by frequent superficial interactions and ignores cognitive engagement.
- The experiment compares individual outcomes; no group-level or collaborative measure is analyzed despite the group-aware framing.
- Usability rests on a heuristic review by three experts, and inference relies on matched-pairs t-tests with p values but no effect sizes.

## Citation

Hadyaoui, A., & Cheniti-Belcadhi, L. (2026). [Scalable adaptive assessment framework for collaborative eLearning: a service-oriented AI approach](https://doi.org/10.1186/s40561-025-00426-w). Smart Learning Environments, 13(1), 8.
