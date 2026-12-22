---
title: "EvalYaks: Instruction tuning datasets and LoRA fine-tuned models for automated scoring of CEFR B2 speaking assessment transcripts"
created: "2026-12-21T22:53:24-05:00"
updated: "2026-12-21T22:53:24-05:00"
published: "2026-06"
type: article
authors: ["Nicy Scaria", "Silvester John Joseph Kennedy", "Thomas Latinovich", "Deepak Subramani"]
venue: "Computers and Education: Artificial Intelligence"
doi: "10.1016/j.caeai.2025.100539"
source_url: "https://doi.org/10.1016/j.caeai.2025.100539"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [language learning]
level: [adult learning]
audience: [administrators, assessment professionals, educational technology developers, instructors, researchers]
pedagogy: [online-teaching-and-learning]
technology: [llm, llm-training-and-fine-tuning]
assessment: [automated-assessment, oral-assessment]
sources: ["raw/papers/scaria-evalyaks-instruction-tuning-datasets-lora-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adult-learning, assessment-validity, automated-assessment, benchmark, human-in-the-loop-ai, language-learning, llm, llm-training-and-fine-tuning, online-teaching-and-learning, oral-assessment, prompt-engineering, quantitative-research, rubrics]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Scaria et al. (2026) report a [[quantitative-research|quantitative evaluation]] of whether a small open model can score CEFR B2 English speaking transcripts as reliably as far larger systems, and what training data that requires. They compare leading commercial and open [[llm|large language models]] against six [[llm-training-and-fine-tuning|LoRA-tuned]] versions of Mistral Instruct v0.2, trained on conversations that English teachers aligned to scoring descriptors for the Cambridge B2 First speaking test in global and India-specific contexts. Tasks cover [[oral-assessment|speaking assessment]] criteria (grammar and vocabulary, discourse management, interactive communication) plus vocabulary and sentence-level CEFR identification. The tuned models reach an average acceptable accuracy of 96%, with score variation far below the prompted baselines. The setting is [[automated-assessment|automated scoring]] of transcripts in an [[online-teaching-and-learning|e-learning]] platform for [[adult-learning|adult]] [[language-learning|language learners]]. The qualification is that every scored transcript is synthetic and rubric-aligned by teachers, so the evidence shows feasibility, not agreement with real examiner judgments. No real candidates sat the test.

## Key Findings
1. **Prompted models scored far below the tuned evaluators**, even when given official performance descriptors.
2. **LoRA instruction tuning on CEFR-aligned transcripts lifted a small base model to near-ceiling acceptable accuracy** on all four exam parts.
3. **Dedicated adapters per exam part beat pooled training**, so one adapter per task beat merged datasets.
4. **Score variation fell sharply after tuning**, with tuned models deviating far less from reference scores than any prompted baseline.
5. **Performance descriptors helped prompted models but not tuned ones**, which matched or slightly lost ground when descriptors were added.
6. **Model scale did not predict scoring quality**, since the tuned base model outperformed far larger systems.

## Building the datasets

Scaria et al. (2026) generated the data in stages. GPT-4 Turbo produced examiner and candidate conversations for the four parts of the B2 First speaking test, prompted with score targets, band descriptors, CEFR wordlists and India-specific names and places. Generation drew on 25 user profiles across five proficiency levels and constrained score combinations so criteria within a part differed by no more than two points, yielding 3,060 records: 671, 667, 927 and 795 for parts one to four. Three English teachers with over four years of experience rated every record in pairs, flagged mismatches against the [[rubrics|band descriptors]] and revised them until they agreed.

Those records became instruction data through three templates, giving 1151, 1266, 2843 and 2085 points for parts one to four. The English Vocabulary Profile up to B2 added 3072 points from 5107 unique words, and the CEFR-SP WikiAuto set added 19,142 points from 7453 sentences for the vocabulary and sentence-level models. Six adapters were trained on Mistral Instruct 7B v0.2 with rank r = 256 and scaling α = 128, dropout 0.1 and 5 epochs; dedicated adapters outperformed pooled ones.

## Why tuning beats prompting

Eleven LMSYS leaderboard models, tested in March 2024, were prompting-only baselines. Gemini Pro 1.0 led with 69% average acceptable accuracy without performance descriptors and 82% with them, while the base model, Mistral Instruct v0.2, reached 40% and 47%. The tuned models reached 96% in both conditions, which the authors call three times better than the next best model. Exactly accurate responses were 59% and 55% against 20% and 26% for Gemini Pro 1.0. Overall degree of variation was 0.34 and 0.36, against 1.00 and 0.92 for Gemini Pro 1.0 and 1.79 and 1.48 for the base model. Adding descriptors, standard [[prompt-engineering]], lifted Gemini, Gemma 7B, Qwen 72B Chat and Mistral Medium by 28%, 28% and 34%, yet did nothing for the tuned models. The base model finished near the bottom of the [[benchmark|benchmark]], which they read as evidence that scale alone does not supply rubric judgment.

## What the scores do and do not establish

The strong numbers come from a closed loop. Reference scores were assigned when transcripts were generated and checked against the same band descriptors the models learned, so the test asks whether a model reproduces rubric-aligned labels, not whether it agrees with an examiner on authentic speech. No real candidates sat the test, and no agreement statistics with human raters appear. The metric is generous by design: a deviation of one point in the same direction across criteria counts as acceptable, so near-ceiling accuracy can sit beside scores that would change a candidate's band. Pronunciation is excluded because the input is text.

The teacher review is a [[human-in-the-loop-ai|human-in-the-loop]] step on generated items rather than model outputs, and no reliability figure for the panel is reported. The authors acknowledge that adapters may not suffice for a production-level system and point to agents, preference optimization and multimodal audio. Questions about [[assessment-validity]] stay open.

## What this means for practice

- **Assessment professionals.** Treat the reported accuracy as an upper bound from synthetic transcripts: establish agreement with examiner-scored human responses and report the direction of deviations before any automated score counts toward a grade.
- **Educational technology developers.** The recipe is cheap: a small base model with one adapter per exam section and expert-aligned instruction data; the expert review is where quality comes from, so budget for it, not a larger model, a lesson [[educational-technology-developers|teams building educational tools]] can carry into production.
- **Instructors.** Use transcript scoring for formative practice on grammar, vocabulary, discourse and interaction, and note that pronunciation is never heard, so a strong score can overstate how intelligible a learner's speech is.
- **Administrators.** Pilot in low-stakes placement or practice, keep teacher review for borderline responses, and check how lower-band candidates are scored before scaling.

## Limitations

- All training and test records are GPT-4 Turbo synthetic conversations and no real test-taker transcripts were scored, so the study measures fit to rubric-aligned synthetic text rather than agreement with examiners on authentic speech; reliability across the three teacher raters is not quantified either.
- Pronunciation is excluded because only transcripts are used, leaving a scored component of the B2 First speaking test outside the construct.
- Only CEFR B2 and the B2 First format were tested, and the headline comparisons rest on the authors' own metric, which counts one-point same-direction deviations as acceptable.

## Citation

Scaria, N., John Joseph Kennedy, S., Latinovich, T., & Subramani, D. (2026). [EvalYaks: Instruction tuning datasets and LoRA fine-tuned models for automated scoring of CEFR B2 speaking assessment transcripts](https://doi.org/10.1016/j.caeai.2025.100539). Computers and Education: Artificial Intelligence, 10, 100539, 100539.
