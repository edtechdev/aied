---
title: "Offline LLM Math Tutors for Low-Resource Students: Reasoning Reliability, Retrieval Grounding, and Quantization"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-13T10:55:00-05:00"
type: article
sources: ['raw/papers/offline-llm-math-tutors-low-resource-2026.md']
confidence: medium
evidence_context: educational
research_method: [experiment]
discipline: [math education]
audience: [researchers, educational technology developers]
technology: [llm, rag, intelligent-tutoring]
pedagogy: [worked-examples, problem-solving]
assessment: [automated-assessment, assessment-validity]
methods: [benchmark, quantitative-research]
foundations: [limitations-in-aied-research]
connected_concepts: [digital-divide, rag, worked-examples, llm, benchmark, equity-in-ai-education]
connected_articles: [browser-sized-agents-slm-webllm-tutor-2026, beznosko-local-ai-rag-physics-oer-2026, adenuga-rag-pedagogical-ai-2026, access-not-enough-ai-tutoring-2026]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
---
> **Synthesis:** Cervera (2026) asks whether small open models, compressed to 4-bit precision and run without a network, can tutor arithmetic well enough to matter for the students that cloud-dependent tools never reach, and finds that retrieval with solved examples helps only some of them — a property of how a model was built rather than of how many parameters it carries.

## Key Findings

1. **Compression makes a tutor portable, not trustworthy.** In 4-bit NormalFloat4, which cuts memory by about 75% against float32 — a 7 billion parameter model drops from around 28 gigabytes to roughly 4 to 5 gigabytes — the strongest configuration answered only 51.1% of the shorter-split problems correctly.
2. **Retrieval's benefit tracks the model, not its size.** [[rag|RAG]] raised answer accuracy by 7 to 23 percentage points for Phi-3 Mini, Qwen3-4B, and Mistral 7B on both splits, moved it by under 5 points either way for TinyLlama, Qwen 1.5B, Gemma 2B, and Qwen 3B, and lowered it for Phi-2 by 5.4 and 6.4 points.
3. **The best offline configuration sits below every baseline it was compared with.** Phi-3 Mini with RAG reached 51.1% answer accuracy against 0.60 for LLaMA3.2-3B-Instruct, the smallest MathTutorBench model — a 9 point gap on a related problem solving task.
4. **The retrieval pipeline was contaminated by the dataset's own duplicates and had to be repaired.** The shorter split repeats problems at a 46.7% rate and the longer at 40.4%, with 125 problems in both, so an early pipeline could hand the model the problem under test as a "similar example."
5. **Right answers rarely came with explanations that ignored the reference reasoning.** The answer-only outcome stayed under 1% in every model and condition and never exceeded 0.7%.
6. **Offline inference was demonstrated on consumer hardware, not evaluated at scale.** On a MacBook Air with no GPU, 4-bit GGUF versions of TinyLlama and Phi-3 Mini ran at 58.3 and 9.1 tokens per second across 15 sampled problems.
7. **What was measured is model output on dialogues, not learning.** No students or teachers took part, so the thesis can say how often a compressed model answers correctly, and nothing about whether a student learns more.

## The access problem the thesis starts from

Existing AI tutoring systems assume a reliable connection to a large cloud-hosted model, excluding students who lack the bandwidth or hardware. The thesis treats this as a [[digital-divide|digital divide]] question rather than a model-quality one: the capability exists, and the deployment assumption keeps it out of reach. Small quantized models run locally on modest machines, but compression strips out parametric knowledge that multi-step arithmetic depends on. The wager: if accuracy is partly a retrieval problem, grounded small models could approach hosted reliability, making offline deployment a viable alternative rather than a degraded fallback.

## Eight models, one compression setting

The eight models span 1.1 to 7 billion parameters across five families: TinyLlama-1.1B, Qwen2.5-1.5B-Instruct, Gemma-2-2B, Phi-2 (2.7B), Qwen2.5-3B-Instruct, Phi-3-Mini (3.8B), Qwen3-4B, and Mistral-7B-Instruct. Selection is built for comparison, not a leaderboard: three Qwen sizes allow within-family scaling, Phi-2 and Phi-3 Mini allow a predecessor-successor comparison, and Gemma 2B and Mistral 7B bracket the range with different architectures.

All [[llm|language models]] were quantized to 4 bits with NormalFloat4 through bitsandbytes, with double quantization and float16 computation. The authors intended GGUF models under llama.cpp, which runs on CPU only and matches the intended scenario, but dropped that route after repeated compatibility problems on the computing cluster. NF4 compresses to the same precision but needs a GPU, so the main experiment does not itself demonstrate the CPU-only target; two models and 15 problems make the deployment check a feasibility test, not a measure of real-time tutoring.

## What solved examples changed, and for whom

Retrieval was deliberately simple: problems and reference solutions from the shorter split were embedded with all-MiniLM-L6-v2 and indexed in FAISS with exact L2 search, and the three nearest neighbors were inserted into the prompt as [[worked-examples|worked examples]] before the problem to be solved. This is few-shot prompting with examples chosen by similarity rather than fixed in advance.

The contamination bug matters more than its fix suggests. Because problems recur across dialogues, the index often held the problem being tested along with its answer, so a model could be shown its own solution and credited for copying it. The fix filters any entry whose problem text exactly matches the query, searching a wider pool first. All reported results use the corrected pipeline, so gains come from similar rather than identical examples.

Three patterns emerge. Phi-3 Mini, Qwen3-4B, and Mistral 7B gain consistently on both splits, up to 23.0 points for Qwen3-4B. Four models barely move. Phi-2 gets worse, the finding that most complicates the story: it is not merely unable to use retrieved context but appears to be thrown by it, perhaps by blending example with problem. The average gain across all eight models, 5.7 points on the shorter split and 4.5 on the longer, therefore misleads; restricted to the three that benefit, it is closer to 15 points.

Explanation accuracy sits above answer accuracy everywhere, from 38.8% to 84.2%, and the metric explains why: a response counts as explaining correctly if at least 50% of the reference solution's numbers appear in it. TinyLlama scores around 40 to 47% on explanations while answering almost nothing correctly.

## What the evaluation can and cannot claim

The design supports claims about output correctness under specific conditions: answers scored by exact match against a reference answer pulled from a `FINAL ANSWER:` line, explanations by the number-overlap proxy. It supports no claim about learning. The dialogues are existing transcripts, and no learner used the system, so higher accuracy is a property of the model, not evidence of a tutoring effect.

Three limits narrow this. Each condition ran once, without repeated seeds, so no variance or confidence intervals are reported and the directional patterns rest on their consistency across models. The 256-token cap truncated responses mid-reasoning, which a manual check found affected a substantial fraction of Phi-2's responses and a smaller share of Phi-3 Mini's, so part of the measured gap reflects generation limits rather than arithmetic ability. And the comparison to published [[benchmark|benchmark]] results is unmatched in dataset, prompting, and metric, so the distance to larger models is approximate.

The practical reading fits those limits. A model wrong on roughly half its problems should not be trusted unsupervised, but one whose explanations track the reference approach far more often than its final number does can still serve as a checkable worked approach for a student or teacher to review and correct.

## What this means for practice

- **Educational technology developers.** Treat model choice as an empirical test, not a spec sheet decision. Benchmark the candidate with the retrieval setup intended for deployment: a model that ignores retrieved context wastes the architecture, and one confused by it performs worse than with no retrieval at all.
- **Researchers.** Report the retrieval configuration alongside the model: a quantized model's accuracy without its pipeline is not the number a deployment would see, and a contaminated index can manufacture large gains.
- **Instructors.** Frame an offline tutor as a worked example to check rather than an answer key, and keep a human in the loop where a plausible explanation accompanies a wrong number.
- **Instructional designers.** Budget for explanation review, not just answer review: the failure that harms learners is the confidently reasoned wrong walkthrough, and current metrics for catching it are weak.
- **Equity designers.** Hardware is the new gate: a 4-bit model that runs on a laptop removes the connectivity barrier but replaces it with a device-dependent capability threshold — the same [[equity-in-ai-education|equity]] problem in a different form.

## Limitations

- **Scope of the thesis.** The study covers English arithmetic word problems drawn from GSM8K by way of MathDial-Bridge; nothing here establishes how these models handle algebra, geometry, or another language.
- **Simulated dialogue rather than students.** MathDial conversations involve simulated students and Bridge dialogues come from novice tutors, and no learner or teacher was observed, so results are not learning outcomes.
- **Retrieval contamination is only partly closed.** Exact-match self-retrieval was fixed, but the retrieval corpus and evaluation set draw from the same pool, and paraphrased near-duplicates were not ruled out.
- **A proxy for explanation quality.** The 50% number-overlap threshold was chosen for reproducibility and never validated against human judgment, so the low rate of misleading explanations may understate the problem.
- **Single runs and a token cap.** One run per condition with no confidence intervals, plus a limit that truncated some correct reasoning chains, means small differences between models should not be treated as reliable.
- **Hardware variance.** The main experiment ran on GPU infrastructure with NF4 while the target is CPU-only GGUF inference, and the two-model, 15-problem check does not establish performance across low-resource devices.

## Citation

Cervera, C. (2026). [*Offline LLM math tutors for low-resource students: Reasoning reliability, retrieval grounding, and quantization*](https://doi.org/10.7274/35055805.v1) (Version 1) [Master's thesis, University of Notre Dame].
