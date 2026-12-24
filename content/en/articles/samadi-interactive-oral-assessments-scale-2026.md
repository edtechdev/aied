---
title: "Making IOAs work at scale: An evidence-based framework from six semesters of implementation"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Hasti Samadi", "Geela Venise Fabic Chee"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3255"
source_url: "https://doi.org/10.65106/apubs.2026.3255"
evidence_context: educational
page_kind: [framework, implementation]
research_method: [longitudinal study, case study]
methods: [mixed-methods-research, quantitative-research]
discipline: [cs education]
level: [undergraduate, higher ed]
audience: [assessment designers, assessment professionals, instructors, researchers]
foundations: [learning-design]
pedagogy: [bloom-taxonomy]
technology: [generative-ai]
assessment: [oral-assessment, academic-integrity, rubrics, assessment-validity, peer-assessment, assessment, authentic-assessment]
ethics: [equity-in-ai-education]
sources: ["raw/papers/samadi-interactive-oral-assessments-scale-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Samadi and Chee (2026) report an [[oral-assessment|interactive oral assessment]] framework built over six consecutive semesters in a large undergraduate data analytics subject where cohort sizes ranged from 300 to 560 students. Each student defended a non-invigilated take-home report or programming task in a live, [[rubrics|rubric]]-scored interview, with questions drawn from their own submission. Design principles emerged: keep rubric criteria few and observable, calibrate examiners, ask questions that require reasoning, and weight the individual component heavily. Marking agreement rose across iterations, and the authors argue that [[academic-integrity|academic integrity]] and [[assessment-validity|validity]] are products of one integrated design rather than separate add-ons. The paper offers an operational blueprint for [[assessment|assessment]] architecture, rubrics, question development, examiner preparation, and student preparation. Universities can use it to run defensible individual interviews and [[peer-assessment|peer review]] at scale in the [[generative-ai|generative AI]] era.

## Key Findings
1. **Rubric detail can outrun marking capacity.** Scoring several criteria per question proved hard to apply consistently, and simplifying alone produced only a modest, non-significant gain.
2. **Observable, Bloom-aligned criteria gave the strongest agreement.** Justification, Analysis, and Critical Reflection reached an intraclass correlation of 0.845 in the final semester, though clustering-aware tests left it a numerical trend.
3. **Examiner calibration is the step most likely to be underestimated.** Mandatory workshops using scripted exemplars and consensus on borderline cases turned rubric wording into shared thresholds; bias training kept delivery and accent out of the mark.
4. **AI-written questions were abandoned.** Questions generated from each submission stayed at recall level, so examiners wrote their own from the work and paired them with follow-up prompts.
5. **Follow-ups exposed understanding that reports hid.** Most surveyed students said examiners adjusted questions to their answers, and gap rates rose once questions probed reasoning rather than recall.
6. **Individual weighting changed group behavior.** Reports of inactive group members declined once individual marks carried half the weight, and within-group variation in marks appeared where group-only marking produced none.
7. **Students endorsed the format.** In the latest survey, agreement that oral assessment should be used in other subjects outweighed disagreement about two to one, and non-attendance stayed low.

## A group report needs a live defense
The assessment was attached to a non-invigilated take-home assignment: a report, a programming task, or both. Students submitted first, then answered questions drawn from their own work. The mature format pairs an eight to 10 minute group presentation with individual Q&A of at least six minutes per student, scored independently by two examiners and averaged. The individual component grew from nothing to 85% of the IOA mark, so the student's own understanding drives most of the score. Questions cover the whole submission, including sections the student did not write, and devices are set aside before questioning.

## Rubric wording and examiner calibration
Early versions scored several criteria per question. Simplifying coincided with a small rise in agreement, but the change was not statistically significant; the larger problem was wording such as "rigorous rationale," which gave examiners little to agree on. The final rubric used Justification, Analysis, and Critical Reflection, each tied to a level in [[bloom-taxonomy|Bloom's revised taxonomy]] and described through observable acts such as comparing alternatives or explaining a limitation. Agreement reached 0.845 in the last semester, though conservative cluster-aware tests did not confirm the gain, and rubric redesign and calibration changed together. Criterion-level data show examiners agreed more on Justification and Explanation than on Delivery and Slides/Content.

Calibration is where the paper is firmest. Examiners attend two mandatory workshops of two to three hours, work through scripted exemplars chosen for hard judgments, and agree on borderline cases. Training names bias directly: marks go to the quality of reasoning, not fluency, accent, or presentation manner, which the authors call both an [[equity-in-ai-education|equity]] principle and a validity requirement.

## Question depth, follow-ups, and integrity
The paper's most useful negative result concerns questions written by generative AI. The team generated questions from each submission, but the output stayed close to the text, asking students to restate explanations already in the report. Generating, curating, and revising proved slower than writing questions by hand, so they abandoned the approach. Depth came from follow-ups: questions map to rubric criteria, with a bank of eight to 10 per criterion and one or two prompts, but live probing does much of the work. Most surveyed students said examiners adjusted questions to their answers. The authors track a gap rate for oral marks more than 30 percentage points below the submission mark; it rose once examiners wrote deeper questions, which they read as the assessment doing its job.

Integrity evidence is indirect. Misconduct cases were confirmed through the IOA process in several semesters. In the final phase, students also scored peers against the same criteria, doubling as quality assurance. Student preparation includes sample questions and answers at each band, examiner videos, and rehearsal with generative tools; devices are allowed for practice and forbidden at the IOA. The authors stress that the assessment measures reasoning, not polish, which matters for [[authentic-assessment|authentic assessment]] and [[learning-design|learning design]] elsewhere.

## What this means for practice
- **Assessment designers.** Build a small rubric around observable reasoning, write questions from each submission, and plan follow-ups before settling the weighting.
- **Instructors.** Prepare students with samples and rehearsal, keep devices out of the live session, and tell them that delivery will not be marked.
- **Institutional leaders.** Fund examiner calibration and its timetable cost; agreement between markers, not the oral format, fails first at scale.
- **Assessment professionals.** Treat reliability, validity, and integrity as one problem, and check agreement by criterion.

## Limitations
- The framework comes from one institution and one subject, so other tasks and cohorts may need adaptation.
- Iterative implementation changed several things at once, so no single change is isolated and the findings are design evidence, not causal evidence.
- The oral shows understanding at the time of assessment, not who completed which part of the group submission.
- Marker-level records begin only in 2024, and the final-semester agreement gain remained a numerical trend with examination results pending.

## Citation

Samadi, H., & Chee, G. V. F. (2026). [*Making IOAs work at scale: An evidence-based framework from six semesters of implementation*](https://doi.org/10.65106/apubs.2026.3255). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 343–353).
