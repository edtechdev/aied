---
title: "OmniEdu: Open Foundation Models for Learning and Teaching"
created: "2026-09-22T09:18:32-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026-09-19"
sources: ['raw/papers/omniedu-open-educational-foundation-models-2026.md']
confidence: high
page_kind: [framework]
research_method: [system development]
level: [k 12]
audience: [instructors, researchers, software developers]
foundations: [curriculum-design, misconceptions]
pedagogy: [scaffolding, socratic-method]
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, llm, multimodal]
assessment: [assessment, automated-question-generation]
methods: [benchmark, ai-ed-evaluation]
connected_resources: [omniedu]
connected_videos: [omniedu-explained]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Liang et al. (2026) report that OmniEdu is an open family of school-level foundation models at 4B, 9B, and 27B parameters, trained on a corpus whose supervision is organized by capability instead of by source or subject. The authors define four target capabilities — subject competence, [[curriculum-design|curriculum grounding]], diagnostic reasoning, and [[scaffolding|pedagogical action and scaffolding]] — then filter candidate examples down to a compact mixture through cleaning, [[llm|LLM]] auditing, quality scoring, and token-budgeted diversity selection. Every tuned model beat its own base model on curriculum grounding, school-level [[problem-solving|problem solving]], and tutoring, with the largest gains in scaffolded instruction and in the use of a student's learning history rather than in answer accuracy alone. OmniEdu-27B leads the open-weight field on those dimensions, while knowledge-state diagnosis remains its weakest measured capability: capability-balanced [[llm-training-and-fine-tuning|LLM training and fine-tuning]] is reproducible from published data and weights.

## Key Findings
1. **Capability-balanced supervision improved every scale.** Education-oriented tuning raised results across curriculum grounding, school-level problem solving, and tutoring at every model size; the largest model led on the curriculum benchmark.
2. **The final corpus is small and heavily filtered.** More than a hundred sources supplied over a million education examples; a multistage pipeline reduced them, and the final mixture holds about seventy thousand examples.
3. **Scaffolding showed the largest effects.** MathTutorBench Scaffold win rate rose sharply for the smaller models, and the largest model reached the highest Scaffold and Scaffold-hard scores.
4. **Longitudinal history use improved sharply.** LongTutor Evidence average more than doubled for the largest model, whose Teaching average was the best among all evaluated models.
5. **Curriculum alignment improved in both directions.** EDUMATH MaC rose at all three scales; MathFish reached a high score and curriculum-benchmark prerequisite accuracy rose.
6. **General capability was retained.** MMMU-Pro accuracy rose at all three scales, and IFEval and GPQA improved rather than degrading.
7. **Diagnosis remains the weak capability.** Knowledge-state diagnosis peaked in the mid-fifties; the authors call those accuracies evidence that inferring a learner's knowledge state is hard.

## Supervision organized by capability rather than by source
The design claim is that the bottleneck is data composition, not data volume. Educational examples supervise genuinely different behaviors: a short answer rewards correctness, a curriculum relation rewards structural knowledge, a [[cognitive-diagnosis|misconception diagnosis]] rewards error-sensitive reasoning, and a tutoring exchange rewards withholding the answer long enough for the learner to produce it. Mixing those by source alone blurs the response policy each example is meant to teach. OmniEdu therefore assigns every example one primary capability — subject competence, curriculum grounding, diagnostic reasoning, or [[pedagogy|pedagogical]] action and [[scaffolding|scaffolding]] — and each selected example then receives exactly one of 20 task-specific system instructions describing the behavior to imitate. The final mixture is 31,855 subject-competence examples, 14,226 pedagogical, 9,381 curriculum-grounding, 5,489 diagnostic, and 9,048 general-purpose, with [[multimodal|multimodal]] examples retained for diagram-based reasoning.

## A six-stage filter that discards ninety-five percent of candidates
Deterministic cleaning, duplicate removal, answer-consistency checks, and decontamination against the evaluation set left 870,711 examples. A Qwen3.5-122B-A10B-FP8 auditor then scored each item 0–100, keeping 85–100, rewriting 50–84, and discarding anything below 50, cutting the pool to 440,100. K-center greedy selection over BGE-M3 embeddings compressed overrepresented sources (RACE from 60,180 to 5,000; AquilaEdu from 23,226 to 2,000; CJEval from 17,178 to 2,000), and a GPT-5.6-Terra scorer on 1–5 [[rubrics|rubric]] dimensions retained only items scoring at least 3 everywhere, with 4 required for correctness, validity, and grounding. Only 121,318 examples survived. Token-budgeted selection then produced the final 60,951, because a tutoring dialogue consumes an order of magnitude more supervised tokens than a hint.

## How the models were trained

Three Qwen backbones — Qwen3.5-4B-Base, Qwen3.5-9B-Base and Qwen3.8-27B — each received full-parameter supervised fine-tuning, not a LoRA adapter, under identical hyperparameters (learning rate, sequence length, epochs, batch size, warmup and DeepSpeed ZeRO), run through LLaMA-Factory. The same recipe at every scale is what makes the paper's central comparison legible: any difference between the model sizes comes from capacity and backbone quality, not from a different training budget. The corpus is deliberately small for a fine-tune of this kind, so the capability labels and task instructions carry the work that volume would otherwise carry. All evaluated models, including the proprietary ones, were run under one prompting and decoding protocol, which is what allows the base-to-tuned deltas to be read as an effect of the corpus.

## What the benchmarks measure

The nine education benchmarks fall into four families, and reading the scores without that structure hides where the gains come from.

- **Curriculum grounding.** K12-Bench derives five task types from a curriculum graph: concept grounding, prerequisite relations, neighborhood relations, supporting evidence, and curriculum localization. Comparing the base and tuned model subtask by subtask shows where the improvement lives — Ground EM, Prerequisite, Evidence and Localization all rose substantially, while Neighbor, already near ceiling, moved only slightly. MathFish asks whether a problem aligns with a fine-grained curriculum standard; EDUMATH requires generating a standards-conditioned word problem at all, scored as MaC. - **K–12 problem solving.** GAOKAO-Bench, EXAMS-V and MDK12-Bench draw on real examination items, including open-ended, objective and multimodal questions. - **Pedagogical tutoring.** MathTutorBench scores scaffolding and pedagogical instruction following on mathematical tutoring; TutorBench scores adaptive explanation, student feedback and active-learning hints; LongTutor tests history-grounded diagnosis and adaptive teaching across a long interaction. - **General retention.** IFEval, GPQA and MMMU-Pro are diagnostics, not education measures: they answer whether the specialization cost instruction following, scientific reasoning or multimodal understanding.

## Where the gains land, and where a proprietary model still leads
Curriculum grounding is the cleanest result: OmniEdu-27B takes the best K12-Bench overall score of the evaluated set while remaining second to Kimi-K3 on EDUMATH (86.95% MaC against 90.00%). Tutoring is where the capability-oriented mixture separates from scale alone — the base models were weak scaffolders (Qwen3.5-4B at 20.42% Scaffold win rate) and the tuned models are not, and the tuned 4B model reaches 65.88% on LongTutor Evidence where its base sat at 25.67%. It is not a sweep: Claude-Opus-5 scores 87.89% on MathTutorBench Scaffold against OmniEdu-27B's 78.74%, and Kimi-K3 leads TutorBench at 63.65% against 59.42%. The honest reading is that a compact open model trained on capability-labeled data closes most of the gap on teaching behaviors, unevenly.

## What this means for practice
- **Instructors.** Judge a [[intelligent-tutoring|tutoring system]] by how it scaffolds, not only by whether it answers correctly: answer accuracy and scaffold win rate were supervised here as separate capabilities, and models tuned for both improved on both.
- **Software developers.** The weights, training data, and pipeline are published, so a school or vendor can fine-tune a 4B or 9B model in-house; the tuned 4B model lifted Scaffold win rate by 55 points over its base.
- **Curriculum designers.** Treat [[recommender-systems-and-learning-paths|prerequisite relations]], grade alignment, and difficulty as trainable supervision rather than metadata: K12-Bench prerequisite EM moved from 60.32% to 73.67% once curriculum structure became an explicit capability target.
- **Researchers.** Report curriculum grounding, subject solving, and tutoring separately, and break the curriculum score into its subtasks: one aggregate would hide that this family is strongest at scaffolding and history use, weakest at knowledge-state diagnosis, and improving most where curriculum structure has to be inferred rather than looked up.

## Limitations
- Five open-weight baselines and GLM-5.3 do not accept image inputs, so they got only the text of image-dependent examples, making multimodal comparisons asymmetric.
- Knowledge-state diagnosis accuracy reached only 54.04% for the best model, so the pipeline does not yet deliver reliable inference of what a learner actually knows.
- Superiority is not uniform: Claude-Opus-5 beat OmniEdu-27B on MathTutorBench Scaffold (87.89% versus 78.74%), and Kimi-K3 led on EDUMATH MaC (90.00% versus 86.95%) and TutorBench (63.65% versus 59.42%).
- Evaluation is entirely [[benchmark|benchmark]]-based; the paper reports no classroom deployment, learner outcome, or [[teacher-role|teacher]]-in-the-loop study.

## Citation
Liang, H., Lin, Q., Qiang, M., Sun, L., Feng, H., Chen, M., Qiu, S., & Zhang, W. (2026). [OmniEdu: Open Foundation Models for Learning and Teaching](https://arxiv.org/abs/2609.23088). arXiv:2609.23088.