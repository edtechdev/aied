---
title: "Automatic Assessment of UML Models with Neural Networks: A Case Study for Software Engineering Education"
created: "2026-12-20T11:08:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Irina-Gabriela Nedelcu", "Stefan Alexandru Mocanu", "Daniela Saru", "Elvira Popescu", "Anca Daniela Ionita"]
venue: "Computers"
doi: "10.3390/computers15100724"
source_url: "https://doi.org/10.3390/computers15100724"
evidence_context: educational
page_kind: evaluation
research_method: experiment
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, assessment designers, researchers]
assessment: [assessment]
sources: ["raw/papers/nedelcu-uml-neural-networks-assessment-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [assessment, engineering-education, feedback]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Nedelcu et al. (2026) investigate neural-network classification of UML diagrams as a support for automated [[assessment|assessment]] in software [[engineering-education|engineering education]]. The software classifies student-submitted images into UML types—class, sequence, state and other UML—and detects diagrams that do not conform to the standard language. The model was trained on an independent dataset from public UML repositories and collected student models. The case study covers three cohorts totaling 237 students and evaluates 881 submissions; under imbalanced data, the assessment software achieved a macro average F1 score of 0.96 across the four evaluable ground-truth classes. The non-UML class was excluded from that average because the classroom dataset contained no ground-truth non-UML submissions. The authors present the result as evidence of feasibility and as a basis for identifying recurring errors and quality problems. The authors also note that the non-UML class was excluded from the classroom evaluation, so the system's ability to reject non-standard diagrams remains an open question for deployment.

## Key Findings
1. A neural-network classifier can distinguish UML diagram types from student-submitted images.
2. The assessment software also detects diagrams that do not conform to standard UML notation.
3. The evaluation covers three cohorts, 237 students and 881 submissions.
4. The macro average F1 score was 0.96 across four evaluable ground-truth classes.
5. The non-UML class was excluded from the macro average because the classroom dataset lacked ground-truth examples.
6. The authors report feasibility and limitations of AI-based assessment, not a full replacement for instructor judgment.

## What the system does
The paper addresses a practical bottleneck in software engineering courses: students submit many UML diagrams, and manual checking of diagram type, completeness and notation is repetitive. A classifier that can identify whether an image is a class diagram, a sequence diagram, a state diagram or another UML type can route submissions, flag unusual cases and help instructors see patterns across a cohort. The system's ability to reject non-standard notation is also relevant because students often produce diagrams that look plausible but violate UML conventions. The study reports a high F1 score, which means the classifier usually agrees with the ground-truth type labels in the evaluative set.

For [[assessment]] and software engineering education, the result is best understood as a workflow tool rather than a grading oracle. A classifier can tell an instructor that a submission is likely a sequence diagram or that it contains a notation problem; it does not by itself judge whether the diagram correctly models the system, whether the design is sound or whether the student can explain their choices. The authors' case analysis looks at diagram quality, missing elements, duplicates and non-standard notations. Those are useful signals for feedback, but they require a rubric that connects them to learning goals. The paper is a case study of classification performance, not a study of whether automated feedback improves learning.

## What the limits mean for practice
The evaluation design contains an important caution. The non-UML class had no ground-truth submissions in the classroom data, so the reported macro average does not tell us how well the system would detect non-UML diagrams in a real course. That matters because the ability to reject non-standard work is one of the system's claimed functions. A deployment would need a labeled sample of non-UML and ambiguous submissions, and it should report performance for each class rather than only an average. The study also uses a specific dataset and model; other courses, tools and student populations may produce different diagrams and different error patterns.

For [[feedback]], the study suggests that automated assessment can be most useful at the front end of a workflow: sorting submissions, flagging likely problems and giving students a quick signal before an instructor reviews the work. The risk is that a high F1 score can be read as a judgment of quality when it is only a judgment of type. A course using such a system should keep the instructor in the loop, show students why a submission was flagged and evaluate whether the feedback leads to better diagrams. The authors' contribution is a demonstration that the classification task is feasible at scale on a realistic classroom dataset, not a complete assessment system.

## What this means for practice
- **Instructors.** Use UML classification to triage submissions and flag notation issues, then review design quality yourself.
- **Course designers.** Label non-UML and ambiguous examples before deployment so the system's rejection function can be evaluated.
- **Students.** Treat an automated type or notation flag as a prompt to check the diagram, not as a final grade.
- **Researchers.** Evaluate per-class performance and whether automated feedback improves later diagram quality or learning.

## Limitations
- The case study covers one course context and a specific dataset of student submissions.
- The non-UML class was excluded from the macro average because the classroom data lacked ground-truth examples.
- The study evaluates classification performance, not learning outcomes or instructor workload.
- The model may not generalize to other UML tools, notation conventions or student populations.

## Citation

Nedelcu, I., Mocanu, S. A., Saru, D., Popescu, E., & Ionita, A. D. (2026). [Automatic Assessment of UML Models with Neural Networks: A Case Study for Software Engineering Education](https://doi.org/10.3390/computers15100724). Computers, 15, 724.
