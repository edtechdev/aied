---
title: "Automated Rubric-Based Grading of Handwritten Programming Examinations with Multimodal LLMs"
created: "2026-12-10T09:10:07-05:00"
updated: "2026-12-10T09:10:07-05:00"
type: article
authors: ["Chowdhury, B. B.", "Yamin, K. B.", "Arefin, M. F."]
published: "2026"
venue: "arXiv preprint (cs.CY; LAK27)"
source_url: "https://arxiv.org/abs/2612.13946"
sources: ['raw/papers/chowdhury-rubric-grading-handwritten-programming-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [cs education]
level: [undergraduate]
audience: [instructors, assessment professionals, researchers]
assessment: [automated-assessment, rubrics, assessment-validity]
technology: [multimodal, llm]
methods: [quantitative-research]
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-10"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Handwritten programming exams are common and almost invisible to [[automated-assessment|automated assessment]], which assumes typed responses. This study had three [[multimodal|multimodal]] [[llm|LLMs]] grade 48 scanned first-year programming scripts against a 92-criterion rubric, then compared that with a two-stage pipeline that extracted the handwriting as text before grading it. Direct grading agreed well to excellently with the instructor, but each model carried its own systematic offset, from nearly three marks below to nearly three marks above on a 60-mark script. The two-stage pipeline agreed only moderately, mostly because 13 percent of answers were missing from the extracted text or assigned to the wrong sub-question. Once those structural failures were excluded, its agreement rose sharply, which is why the authors argue that [[assessment-validity|grading validity]] and extraction performance must be reported separately.

## Key Findings

1. Direct multimodal grading agreed well to excellently with the instructor, with absolute agreement ranging from 0.81 to 0.995 across the three models.
2. The best model, Gemini 3.8 Flash, differed from the instructor by 0.71 marks on average and stayed within three marks on all 48 scripts.
3. Opus 5 marked about 2.7 marks above the instructor on average; Grok 4.6 marked about 2.8 marks below, with much wider script-to-script variation.
4. The two-stage pipeline agreed only moderately because 13 percent of sub-question answers were empty or attached to the wrong question after extraction.
5. Excluding those extraction failures raised the two-stage pipeline's absolute agreement from 0.56 to 0.92, showing that much of its apparent grading error was a transcription problem.
6. Unanimous marks from the direct models were within one mark of the instructor's in 99 percent of cases.
7. Disagreement between the two pipelines detected extraction failures with an AUC of 0.94, making model disagreement a usable review trigger.

## The exam and the two pipelines

The data were 48 scripts from the 2025 [[summative-assessment|final examination]] of a first-year undergraduate structured [[cs-education|programming]] course at a public university in Bangladesh. The paper was worth 60 marks and contained seven 12-mark questions: three compulsory questions in Part A and a choice of two from four in Part B. The [[rubrics|rubric]] had 92 criteria across 24 sub-questions, and the tasks included short C programs, code tracing, output prediction, and written conceptual questions. In the direct pipeline, Gemini 3.8 Flash, Grok 4.6, and Claude Opus 5 read the scanned pages with zero-shot chain-of-thought prompting. In the two-stage pipeline, LandingAI extracted the handwriting as text and Claude Opus 4.8 graded the text. Both pipelines received the questions, model answers, and rubric, but no worked examples, and both were asked to return a mark for every criterion and a reason code for every deduction.

## Direct grading: close but offset

Gemini came closest. Its totals differed from the instructor's by 0.71 marks on average, all 48 scripts were within three marks, and both absolute and consistency intraclass correlations were 0.995. It awarded slightly more than the instructor, by 0.33 marks per script. Opus ranked the scripts almost exactly as the instructor did but awarded consistently more, about 2.72 marks per script, so its consistency was high while its absolute agreement was lower. Grok awarded fewer marks, about 2.80 per script, and its errors varied much more from script to script, with limits of agreement stretching from 15 marks below to 9.5 above. At the sub-question level Gemini gave exactly the instructor's mark in 81 percent of cells and was within half a mark in 96.8 percent; Opus matched in 64.5 percent and Grok in only 45.7 percent. The practical message is not that one model is simply better, but that each model has a stable bias that a human reviewer or a calibration step would need to correct.

## Where the two-stage pipeline fails

The extraction step, not the rubric, drove most of the two-stage pipeline's error. For 13 percent of sub-question answers, the extracted text was empty or belonged to a different sub-question, and the pipeline's overall mean difference was 6.89 marks below the instructor. On the processed subset the agreement was 0.92, close to the direct models. The authors also found that disagreement between the direct consensus and the two-stage pipeline flagged the extraction failures with an AUC of 0.94. That is a useful operational result: a system does not need to know which answer was misread, only that two independent readings disagree enough to send the script to a human. The paper recommends reporting extraction and grading performance separately, because a single agreement number hides which stage failed.

## Human oversight comes first

The study supports LLMs as grading assistants under human oversight, not autonomous replacements. The direct models were accurate enough to support a first pass, especially when their marks are compared with one another and flagged when they diverge. The rubric also matters: every model gave marks in half-point steps as required, but the models differed in whether they justified deductions with a reason code, which is what makes criterion-level marks useful as feedback rather than only as a score. Handwritten exams can become a source of learning-analytics evidence about student understanding, provided the extraction step is checked and the instructor remains the reference. The authors do not test whether students learn more when graded this way, and the paper's contribution is measurement agreement rather than an intervention effect.

## What this means for practice

- **Instructors.** Use direct multimodal grading as a first pass on handwritten scripts, then review the cases where models disagree rather than trusting a single model's total.
- **Assessment professionals.** Report extraction accuracy and grading agreement separately; a low agreement score may be a transcription failure rather than a rubric failure.
- **Educational technology developers.** Build a disagreement trigger into the workflow, since cross-pipeline disagreement located extraction failures with high accuracy.
- **Instructors.** Keep the rubric and model answers explicit and require a reason code for every deduction; a bare mark is harder to audit and less useful to students.

## Limitations

- The study used 48 scripts from one first-year course and one instructor's marks as the reference, so it cannot establish agreement with other graders or courses.
- The two-stage pipeline used a different Opus version from the direct pipeline, so the pipeline comparison confounds extraction method and model version.
- The direct models were given no worked examples; a calibrated prompt might change both agreement and bias.
- The paper reports agreement, not student learning or feedback use, so the instructional benefit of the marks remains untested.
- Model versions and names date quickly, and the results may not transfer to later releases or to other programming languages.

## Citation

Chowdhury, B. B., Yamin, K. B., & Arefin, M. F. (2026). [*Automated Rubric-Based Grading of Handwritten Programming Examinations with Multimodal LLMs*](https://arxiv.org/abs/2612.13946). arXiv preprint.
