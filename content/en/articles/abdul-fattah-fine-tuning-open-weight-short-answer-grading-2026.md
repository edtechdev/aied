---
title: "Fine-tuning an open-weight large language model for automated short-answer grading in business education"
created: "2026-12-28T06:47:44-05:00"
updated: "2026-12-28T06:47:44-05:00"
published: "2026"
type: article
sources: ["raw/papers/abdul-fattah-fine-tuning-open-weight-short-answer-grading-2026.md"]
authors: ["Kamal Abdul-Fattah", "Ghada Khoriba", "Walid Al-Atabany"]
venue: "Computers and Education: Artificial Intelligence"
doi: "10.1016/j.caeai.2026.100706"
source_url: "https://doi.org/10.1016/j.caeai.2026.100706"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [business education]
level: [higher ed]
audience: [instructors, researchers]
foundations: []
pedagogy: []
technology: [generative-ai, llm, llm-training-and-fine-tuning]
assessment: [automated-assessment, rubrics]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-28"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Abdul-Fattah, Khoriba, and Al-Atabany (2026) fine-tuned an open-weight [[llm|large language model]], Gemma 2 9B, on 2550 short answers to auditing questions from undergraduate accounting courses at one university, then benchmarked it on held-out answers against four prompted commercial models and an encoder baseline. Agreement with the original examiner grades reached a quadratic weighted kappa of 0.821, within the range of variation among three additional examiners, and no commercial model performed significantly better. The authors present the model as a source of initial grades for instructor review that runs on a single graphics processing unit without sending student data to an external service.

## Key Findings

1. Under the same multi-step prompt, fine-tuning improved agreement with examiner grades on every grading measure.
2. The mean grade difference from the original examiners stayed inside the authors' equivalence margin, which was narrower than the largest gap between human examiners.
3. Fine-tuning made off-topic flags much more precise but missed more off-topic answers than the zero-shot prompt did.
4. Flag–grade inconsistency disappeared, so no answer flagged as off-topic or blank still received rubric marks.
5. No prompted commercial model graded significantly better than the fine-tuned model.
6. Agreement with the original grades fell within the range of agreement among four sets of human grades but below the strongest examiner pair.
7. The model trains on 1530 labeled answers and runs on one GPU, with student answers kept on institutional hardware.

## Designing a rubric for auditing answers

The data are 2550 short answers to 85 auditing questions, 30 per question, from undergraduate accounting courses at one university. Questions ran from defining core concepts to comparing audit procedures. A human examiner scored each answer on a four-criterion [[rubrics|analytic rubric]]: Clarity, Terminology, and Coverage on a 0–2 scale, and Accuracy on a 0–4 scale. The four scores were summed and halved to give a final grade on 0–5. The examiner also labeled each answer On-Topic, Off-Topic, or No Answer, and answers labeled off-topic or blank received zero on every criterion. The team increased the off-topic share by placing some answers under a different question. Six examiners scored the dataset, each on a separate set of questions, so every answer carries one examiner's judgment. Internal consistency was high (Cronbach's alpha 0.927, McDonald's omega 0.954), and one component explained 87.8% of rubric variance. The authors kept the four criteria separate because they follow instructors' grading practice.

## What fine-tuning changed

The 2550 answers were split by question so that every answer to a given question stayed in one subset: 51 questions and 1530 responses for training, 17 questions and 510 responses each for validation and testing. A first phase compared three open-weight models under zero-shot prompting, and Gemma 2 9B led on every measure, with a kappa of 0.819 on the non-test data. The authors then rewrote the prompt as a multi-step routine that classifies the answer, selects a reason from a fixed list, and grades only on-topic answers. [[llm-training-and-fine-tuning|Fine-tuning]] used low-rank adaptation, with hyperparameters chosen from 13 runs evaluated on validation data. The design is quantitative research on a held-out test set reserved for final evaluation. Under the same prompt, fine-tuning raised kappa from 0.761 to 0.821 and lowered mean absolute error from 0.875 to 0.713. Off-topic precision rose from 44.3% to 84.8% while recall fell from 98.9% to 74.4%, leaving the F1 score higher. The share of flagged answers still receiving rubric marks fell from 31.3% to zero. Equivalence testing placed the mean grade difference from the original examiners within 0.25 points on the 0–5 scale.

## Against commercial models and against people

The fine-tuned model was compared with four prompted commercial models on the same 510 answers: GPT-4o, GPT-5.2, Claude Sonnet 4, and Claude Opus 4.6. Three of them also received five worked examples. No commercial model graded significantly better on agreement, mean absolute error, or one-point accuracy, before or after correction for multiple comparisons. Claude Opus 4.6 with five examples produced slightly better point estimates on all three measures, though not significantly so. After correction, the fine-tuned model was significantly better than GPT-5.2 on mean absolute error and one-point accuracy in both prompting conditions. A supervised encoder, DeBERTa-v3-base, trailed on all three measures, though the gap for its tested seed did not reach the corrected threshold. The authors describe the comparison as a deployment benchmark for [[automated-assessment|automated assessment]], not a test of what [[generative-ai|generative AI]] can do in general, because the fine-tuned model had examiner labels the commercial models never saw. Human agreement gives another reference point: three additional examiners graded the 510 answers, and pairwise agreement ranged from a kappa of 0.780 to 0.903. The model's 0.821 sits inside that range but below the strongest examiner pair.

## Where the errors remain

Aggregate agreement hides per-answer mistakes. The fine-tuned model missed 23 off-topic answers and gave them grades between 0.5 and 2.5, and it flagged 12 on-topic answers as off-topic. It severely overgraded 33 answers and severely undergraded 24. Accuracy, the widest criterion, carried the largest differences in both severe groups. At least one additional examiner gave a non-zero grade to 21 of the 23 missed answers, so the boundary between a weak answer and an off-topic one is itself contested. The authors set their operating point toward precision because their institution treats a zero on a valid answer as the more serious error; other settings may weigh the two errors differently. The deployment case is separate from accuracy: the pipeline trained on 1530 labeled answers and ran on one GPU, with no per-token API charge and student data kept on institutional hardware. The authors note that a local model version stays available across exam cycles, unlike a commercial model a provider can retire, as happened to Claude Sonnet 4 during the study. They propose handwriting recognition for paper scripts and rubric-level examiner comments as next steps.

## What this means for practice

- **Instructors.** Use the model for a first pass on short answers and review every flagged and borderline response; missed off-topic answers can turn a zero into a passing grade.
- **Administrators.** A fine-tuned open-weight model can run on local hardware, so short-answer grading needs no API contract and no transfer of student answers to a provider.
- **Researchers.** Report examiner agreement on the same test set alongside model agreement, and state the equivalence margin, before claiming that a model grades like a human.
- **Educational technology developers.** Separate off-topic detection from rubric scoring in the prompt and train on examiner labels; that combination improved precision and removed flag-and-grade contradictions.

## Limitations

- Data come from one university and one college, cover auditing questions in undergraduate accounting courses, and use a single four-criterion rubric; other subjects, rubrics, and institutions may produce different results.
- Each training answer was graded by one examiner, and the test set contains 17 questions, so a different question sample could change the reported metrics.
- The research team placed some answers under a different question, which inflates the off-topic share and may not match ordinary examination conditions.
- Commercial models were prompted but not fine-tuned, and the few-shot condition used one fixed set of five examples, so the comparison reflects deployment conditions rather than model capability.
- The 0.25-point equivalence test has limited power at small true differences.

## Citation

Abdul-Fattah, K., Khoriba, G., & Al-Atabany, W. (2026). [*Fine-tuning an open-weight large language model for automated short-answer grading in business education*](https://doi.org/10.1016/j.caeai.2026.100706). *Computers and Education: Artificial Intelligence*, Article 100706. https://doi.org/10.1016/j.caeai.2026.100706
