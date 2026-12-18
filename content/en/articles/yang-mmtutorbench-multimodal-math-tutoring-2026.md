---
title: "MMTutorBench: The First Multimodal Benchmark for AI Math Tutoring"
created: "2026-12-16T15:16:00-05:00"
updated: "2026-12-18T15:17:04-05:00"
type: article
authors: ["Tengchao Yang", "Sichen Guo", "Mengzhao Jia", "Jiaming Su", "Yuanyang Liu", "Zhihan Zhang", "Meng Jiang"]
venue: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)"
published: "2026-07"
doi: "10.18653/v1/2026.acl-long.1068"
source_url: "https://aclanthology.org/2026.acl-long.1068/"
sources: ["raw/papers/yang-mmtutorbench-multimodal-math-tutoring-2026.md"]
confidence: high
evidence_context: educational
technology: [multimodal, llm, intelligent-tutoring, ocr-handwriting-recognition]
pedagogy: [scaffolding]
methods: [benchmark, quantitative-research]
discipline: [math education]
level: [k 12]
audience: [researchers, educational technology developers, assessment designers]
page_kind: [evaluation, framework]
research_method: [system development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Yang et al. (2026) introduce MMTutorBench, a [[benchmark|benchmark]] for whether [[multimodal|multimodal]] language models can tutor [[math-education|mathematics]], not merely solve problems. The benchmark builds hundreds of problems from instructional mathematics videos, each organized around pedagogically significant key steps and paired with a problem-specific rubric spanning six dimensions. It organizes tutoring into Insight Discovery, Operation Formulation, and Operation Execution, so a model must diagnose what a learner is missing and guide the next step rather than state an answer. Evaluating leading [[llm|MLLMs]], the authors find a substantial gap between proprietary and open-source systems and a larger gap from human expert tutors. Input variations matter too: OCR pipelines degrade tutoring quality, few-shot examples help only marginally, and multi-turn interactions expose weak scope control. The contribution is an evaluation instrument and diagnostic evidence about [[intelligent-tutoring|AI tutoring]], not a classroom learning trial.

## Key Findings

1. **Tutoring is harder than solving.** Even the strongest model trails human expert responses by more than a full point on the six-point rubric, and the best open-source model is well behind the top proprietary system.
2. **Multimodal certainty is not pedagogical skill.** Models can identify useful insights but still fail to withhold the final answer or keep guidance within the intended scope, with study-mode features showing a severe scope-control deficit.
3. **Human expertise remains the reference standard.** Expert human responses scored 5.85 out of 6, while the top model scored 4.69 and the top open-source model 3.40.
4. **OCR is a weak link.** Passing diagrams through [[ocr-handwriting-recognition|OCR]] before tutoring reduces quality; direct visual input is needed for effective multimodal guidance.
5. **Few-shot prompting offers limited help.** Adding one or three examples produces small and model-dependent changes rather than closing the tutoring gap.
6. **The evaluation rubric is reliable enough to scale.** The problem-specific LLM-as-a-judge rubric agrees closely with human ratings, though the authors still call for real classroom transcripts beyond the simulated video-derived questions.

## What the benchmark measures

MMTutorBench starts from 770 questions assembled from instructional math videos, including 292 videos from 14 mathematics-focused YouTube channels. The items are anchored in key steps that matter pedagogically and are organized into three tasks: Insight Discovery, where the tutor identifies the relevant mathematical insight; Operation Formulation, where it turns that insight into a next operation; and Operation Execution, where it carries the step out without overstepping the learner's request. Each problem has a problem-specific rubric with six binary criteria, scored from 0 to 6. The benchmark is not a set of final-answer questions: its unit is a tutoring response to a learner's inquiry, and its rubric rewards diagnosis, stepwise guidance, and appropriate scope.

The authors evaluate 12 leading MLLMs: five proprietary models, including GPT-5, GPT-4o, Gemini-2.5-Pro, Gemini-2.0-Flash and a GPT-o3 variant, and seven open-source models, including Qwen2.5-VL at 7B and 72B, InternVL3.5 at 8B and 38B, Gemma-3-27B-it, GLM-4.1V-9B-thinking and MiMo-VL-7B-RL. All models receive a standardized prompt. The rubric is scored by an LLM judge after validation against human judgments; the authors report high agreement, and code and data are public.

## The gaps between solving and teaching

The [[benchmark|benchmark]] results show a clear proprietary–open-source divide: Gemini-2.5-Pro scored 4.69, while the best open-source system, Qwen2.5-VL-72B-Instruct, scored 3.40. A 1.29-point difference on a six-point scale is large for a task that rewards a small set of pedagogical moves. The human baseline was 5.85, and even the strongest model remained more than a point below it. The authors also examined GPT-4o's Study Mode, a product feature designed for learning: its total score was 3.15, not meaningfully above standard GPT-4o at 3.21, and its Solution Scope Control score was only 0.11. Being tuned for study contexts did not by itself teach the model to stay within a step.

The advanced analyses show where tutoring breaks down over a dialogue, especially where [[scaffolding|scaffolding]] loses its scope. With GPT-5, Insight scores held up across turns, rising from 0.87 to 0.91, but Solution Scope Control fell from 0.18 at Turn 2 to 0.09 at Turn 3 and collapsed to 0.00 on introspective queries that asked for deeper justification. Student-level adaptivity was also weak: GPT-5's Insight score was 0.72 while its Adaptivity score was 0.30, suggesting it ignored requested tone and granularity. Few-shot examples gave only marginal gains, and OCR-first pipelines reduced [[multimodal|multimodal]] tutoring quality compared with direct image access. These findings make MMTutorBench useful as a diagnostic instrument, not merely a leaderboard: it identifies which tutoring sub-skill a model lacks.

## What the benchmark does not cover

The problems are pedagogically anchored in authentic video timestamps, but the tutoring turns are simulated and may miss the linguistic ambiguity and spontaneity of real learner interactions. The benchmark is confined to English-language mathematics, so its results may not generalize to other languages, subjects, or grade levels. Its rubric-based LLM judge, although validated, is still a model scoring another model, and the six dimensions are an operational summary of tutoring quality rather than a complete theory of instruction. The paper does not measure downstream student learning; a model that scores well on a tutoring response in this benchmark still needs classroom or longitudinal evidence.

## What this means for practice

- **Educational technology developers.** Evaluate tutoring quality on key-step diagnosis and scope control, not only final-answer accuracy. A model that states the solution fluently may still fail the pedagogical task.
- **Instructors.** Ask whether a math tutor can take a diagram directly, identify the relevant insight, and guide one step without revealing the rest. OCR-based pipelines can degrade exactly the visual information that makes geometry and diagrams teachable.
- **Assessment designers.** Use problem-specific rubrics and human validation when scoring open-ended tutoring responses; a single overall quality score hides the difference between insight discovery and scope control.
- **Researchers.** Treat video-derived simulated questions as a bridge to real classroom transcripts; extend the benchmark across languages and subjects before making broad claims about multimodal tutoring.

## Limitations

- Questions are simulated from video timestamps rather than collected from real learner–tutor interactions.
- The benchmark covers English-language K–12 mathematics only; other languages, subjects and levels are untested.
- The evaluation relies on an LLM judge, even though it is validated against human ratings; a judge can inherit systematic biases.
- Results measure tutoring-response quality, not student learning outcomes in classrooms.

## Citation

Yang, T., Guo, S., Jia, M., Su, J., Liu, Y., Zhang, Z., & Jiang, M. (2026). [*MMTutorBench: The First Multimodal Benchmark for AI Math Tutoring*](https://aclanthology.org/2026.acl-long.1068/). In *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 23310–23332. Association for Computational Linguistics.
