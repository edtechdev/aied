---
title: "MIRA-MINT: A German Benchmark for Generating and Checking STEM Teaching Material with Language Models"
created: "2026-12-18T09:20:15-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Pietrusky, S."]
venue: "arXiv preprint (cs.CL)"
published: "2026-12-17"
doi: "10.48550/arXiv.2612.29149"
source_url: "https://arxiv.org/abs/2612.29149"
evidence_context: educational
foundations: [ai-literacy]
technology: [llm, generative-ai]
assessment: [automated-assessment, assessment-validity]
methods: [benchmark, ai-ed-evaluation]
ethics: [hallucination-risk]
discipline: [stem education]
level: [secondary, middle school]
audience: [researchers, instructors, curriculum designers]
page_kind: [evaluation]
research_method: [instrument development]
sources: ["raw/papers/pietrusky-mira-mint-stem-benchmark-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Pietrusky (2026) built MIRA-MINT, an open German [[benchmark|benchmark]] of 280 reviewed items for [[secondary-education|secondary]]-school [[math-education|mathematics]], [[physics-education|physics]], [[chemistry-education|chemistry]], and [[biology-education|biology]], to measure how well [[llm|language models]] create and check teaching material. Models from a laptop-sized local system to commercial frontier systems answered without access to external sources, and a judge panel scored open-ended outputs, validated against human ratings and an error-injection test. Commercial models fully solved nearly all of the passages with false or outdated statements, local models 60 to 94%, and the best local model matched the leaders on [[misconceptions|misconception]] [[feedback|feedback]]. The validation work is as instructive as the ranking: [[rubrics|rubric]] levels near the ceiling shifted by more than half a level for a single human rater within a few weeks, and a judge rubric that contradicted its own task silently distorted scores. The paper concludes that error rates belong to a concrete model and configuration, not to "AI" in general.

## Key Findings

1. **Error rates depend on the model.** Commercial models solved nearly all passages with false or outdated statements; the weakest local model solved 60% and raised false alarms on half of clean passages.
2. **The best local model is competitive.** Qwen3.6-35B-A3B matched leading commercial models on misconception feedback and came close on textbook error detection, though it trailed on learning-task criteria.
3. **Bigger was not always better.** A larger open model beat its smaller sibling on most tasks but fell clearly behind on misconception feedback, so model choice needs task-level evidence.
4. **The judge panel passed its validation.** Against human ratings and an error-injection test, the panel detected all inserted errors and raised no false alarms on controls.
5. **Rubric levels near the ceiling are unstable.** One human rater assigned the same level on only 26 to 35% of outputs after three weeks, so item-specific criteria are the dependable signal.
6. **A contradictory rubric can distort results.** A guidance criterion that penalized naming the correct answer contradicted the task itself; redefining it raised agreement sharply.
7. **Correctness ratings favour shorter answers.** Shorter outputs contain fewer statements that can be judged imprecise, so rubric levels should not be read as overall quality.

## What the benchmark measures

MIRA-MINT covers five task types across four subjects: creating a learning task at a given taxonomy level, explaining a concept, diagnosing a student misconception and giving feedback, flagging false or outdated statements in a textbook passage, and judging whether a task matches a learning objective. Items were drafted with a language model and then reviewed by a second model, with the author inspecting field-level change logs before marking each item reviewed; 40 items are held out and the remaining 240 are released. Student answers in the misconception items are synthetic, tied to documented reasoning patterns in the education literature. Authors designed the benchmark around the practical question a teacher faces: whether the material a specific model produces can be used as is, used after review, or should not be used.

## How the models performed

The four commercial models formed a leading group, with GPT-6.1 Sol meeting all criteria on learning tasks and solving all high-level error passages; Claude Sonnet 5.5 led on misconception feedback. Results sorted by task: on detecting false or outdated statements, almost all models found the inserted errors, but strict scores ranged from 97 to 100% for the leaders down to 60% for Ministral 3 14B, with differences coming from precise corrections and false alarms. The alignment task did not separate current models, so it is reported as a ceiling result. A practical caveat for classrooms: the share of outputs using LaTeX formulas ranged from 3% to 79%, and Ministral 3 14B raised a false alarm on half of the error-free passages. The author emphasizes the configuration: no retrieval, no teacher review, fixed temperature.

## Validating the judge panel

To check that LLM judges can stand in for experts, the author rated 100 pilot outputs, re-rated 40 after three weeks, and injected documented errors into 37 outputs the panel had rated fully correct. The panel detected all injected errors and raised no false alarms, but it was less reliable at distinguishing degrees of error: only 53% of core errors received the intended level. For didactic quality, the panel agreed with the human about as well as the human agreed with themselves, which formally validates it; the human, however, had shifted by more than half a level in the interval. [[hallucination-risk|Hallucination]] evaluation therefore needs criteria that are binary and item-specific, not fine-grained rubric levels, and a single human reference is too unstable to anchor didactic quality in [[assessment-validity|validity]] arguments.

## What this means for practice

- **Curriculum designers.** Choose a model per task, using measured error rates rather than size or reputation; no model in this comparison was error-free.
- **Instructors.** Pilot any model on your own subject and grade band, and check outputs for the errors models actually make: superseded facts, missed misconceptions, and unprompted false alarms.
- **Instructors.** Check whether generated material renders in your platform, since LaTeX markup ranged from 3% to 79% of outputs and can break copy-paste workflows.
- **Administrators.** Local models are viable for specific tasks such as misconception feedback when material cannot leave the network, but the weakest local models need close human review.
- **Researchers.** Build didactic-quality evaluations on item-specific binary criteria with several human raters; rubric levels near the ceiling do not replicate even within one rater.

## Limitations

- The human reference came from a single rater, the author, whose levels shifted between the two rating rounds.
- Items were drafted with Claude and reviewed with GPT-6.1 Sol, and two judge families also appear as candidates; no significant self-preference was found, but a model-specific advantage cannot be ruled out.
- All candidates answered without external sources and without human revision, so results describe this configuration rather than retrieval or teacher-in-the-loop procedures.
- Ceiling effects remained on the alignment task and within the leading group on error detection.
- Confidence intervals were not corrected for multiple comparisons, and answers that hit the token limit were scored as returned.
- The misconception answers are synthetic, the facts reflect late 2026 knowledge, and the items follow the German school system.

## Citation

Pietrusky, S. (2026). [*MIRA-MINT: A German Benchmark for Generating and Checking STEM Teaching Material with Language Models*](https://arxiv.org/abs/2612.29149). arXiv:2612.29149.
