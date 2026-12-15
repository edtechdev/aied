---
title: "From automated scoring to learning diagnosis: a mechanism study of AI-supported formative assessment in English writing"
created: "2026-09-27T12:30:36-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/automated-scoring-learning-diagnosis-mechanism-2026.md']
confidence: high
published: "2026"
doi: "10.3389/fpsyg.2026.1905455"
page_kind: [evaluation]
research_method: [quasi-experiment, process-outcome modeling]
discipline: [language learning, writing education]
level: [higher ed]
audience: [instructors, assessment designers, researchers, learning analytics designers]
foundations: [ai-education, human-ai-collaboration, teacher-role, limitations-in-aied-research]
pedagogy: [self-regulated-learning, metacognition, student-engagement]
technology: [generative-ai, llm, learning-analytics, cognitive-diagnosis]
assessment: [formative-assessment, automated-essay-scoring, feedback-literacy, self-assessment, learning-gains]
methods: [mixed-methods-research, quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-27"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Yao and Fan compared two pre-existing intact classes of 48 students each in one university English writing course across three writing-feedback-revision cycles. Control received AI score and standard feedback with routine [[teacher-role|teacher]] checking; Diagnostic Review received DeepSeek-R1 issue-level diagnoses, an interpretation sheet before independent revision, structured teacher review, reassessment and a reflection. Measures tracked [[formative-assessment|formative assessment]]: diagnostic accuracy, feedback actionability and comprehension, [[self-assessment|self-assessment]] accuracy, revision quality, [[reflection|reflection quality]] and review workload, analyzed with mixed-effects models with student random intercepts. Diagnostic Review scored higher on every process measure and gained more writing points than Control, and group by cycle interactions were significant for all outcomes except actionability.

## Key Findings

1. **Writing gains favored the diagnostic routine.** Control and Diagnostic Review students both improved, but Diagnostic Review gained more points, an advantage with a large effect size.
2. **Diagnostic accuracy was higher in Diagnostic Review in all three cycles,** each a large effect.
3. **Feedback comprehension showed the strongest association with revision quality,** ahead of actionability and diagnostic accuracy, though all three were positively related to how well students revised.
4. **Groups diverged more as cycles repeated for four of five outcomes, but not for actionability.** The gap widened across cycles for diagnostic accuracy, comprehension, revision quality, and self-assessment accuracy, while actionability stayed level.
5. **AI-teacher agreement was moderate and issue-dependent,** higher in Diagnostic Review than in Control overall, highest at vocabulary word choice and lowest for source use and evidence in Control.
6. **The routine changed revision type and teacher time.** Control revisions stayed surface-level in over a third of coded revisions, and review took noticeably longer per cycle in Diagnostic Review than in Control.
## How the diagnostic-review routine was built and coded

Ninety-six students in two intact classes followed the same topics, [[rubrics|rubric]] and scoring scale, taught by one instructor with roughly eight years of university EFL and English-writing experience. The three cycles were a problem-solution paragraph, a two-paragraph opinion response and a source-based short response; the analytic file held 288 cycle-level observations. Pretest writing, [[feedback-literacy|feedback literacy]], [[self-regulated-learning|self-regulated learning]] and self-assessment accuracy were comparable at baseline.

DeepSeek-R1, accessed through its official web interface, produced the feedback in all cycles; the interface exposed no backend snapshot and its generation settings were not configurable. Each prompt supplied task requirements, the rubric and the draft and requested a score or level, issue category, location, severity, explanation and revision direction, with diagnosis separated from suggestions and no rewriting permitted. One output per draft was retained, with no documented regeneration or pre-delivery screening. Coding used fixed scales: accuracy measures ranged from zero to one, the other quality scales from one to five, and review intensity from one to four. Two coders calibrated on a small excluded set and double-coded a third of the cycle-level records stratified by group and cycle, reaching strong agreement (Cohen's kappa and ICC above .8).

## What moved, and what the exploratory paths suggest

Revision quality favored Diagnostic Review in every cycle, rising substantially while Control moved less. Self-assessment accuracy differed only from the second cycle onward. Group main effects were significant for all five process outcomes: diagnostic accuracy, actionability, comprehension, revision quality, and self-assessment accuracy.

The exploratory indirect analysis linked diagnostic accuracy to revision quality through actionability and comprehension. Cycle-adjusted indirect effects and bootstrap estimates were consistently positive, and the authors label these estimates exploratory within the intact-class design.

## Where the human work remained

Teacher review records documented confirmation, correction, supplementation and re-explanation of [[ai-feedback-quality|AI feedback]], with higher workload in Diagnostic Review. Added teacher instruction and review intensity were consistently higher in Diagnostic Review than in Control, with large effect sizes. Agreement was strongest for locally cued issues such as grammar and vocabulary and weakest for source use, where evidence has to function in relation to a claim.

Diagnostic Review reflections contained no coded misunderstanding in the large majority of records, against a somewhat lower share of the available Control follow-up records, while Control records showed more accepting AI without judgment and ignored feedback. Reflection quality was higher in the first cycle in Diagnostic Review than in Control.

## What this means for practice

- **Instructors.** Do not stop at the score: comprehension carried the strongest association with revision quality, and a written interpretation sheet with restatement, effect explanation, uncertainty identification and a revision plan is what moved it.
- **Instructors.** Budget the extra review: roughly ten to eleven minutes per cycle per student in the diagnostic condition against about eight in Control.
- **Assessment designers.** Treat [[automated-essay-scoring|automated essay scoring]] agreement as issue-dependent: strong on vocabulary word choice against weak on source use and evidence.
- **Administrators.** Staff teacher mediation, not model output. Confirmation, correction, supplementation and re-explanation stayed in the workflow, and the authors tie scalability claims to that workload.

## Limitations

- Two intact classes taught by one instructor, with non-random class-level assignment, leave class selection and instructor effects inside the group contrast, and student time-on-task was not recorded, so the contrast may include additional interpretation, reflection and revision time.
- Comprehension and reflection came from structured forms in Diagnostic Review but routine follow-up records in Control, and the authors concede the record source may contribute to those contrasts.
- Cycle order coincided with task type, no delayed post-test was administered, and teacher learning, confidence and later unaided feedback practice were not measured.
- Course grading was single-rater with no inter-rater estimate, formal coder blinding was not documented, no separate validation of the process coding rubrics is archived, and the DeepSeek-R1 interface exposed no backend snapshot.

## Citation

Yao, X.-C., & Fan, L. (2026). [From automated scoring to learning diagnosis: a mechanism study of AI-supported formative assessment in English writing](https://doi.org/10.3389/fpsyg.2026.1905455). *Frontiers in Psychology*.