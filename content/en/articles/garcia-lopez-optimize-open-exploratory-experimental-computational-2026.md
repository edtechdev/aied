---
title: "Optimize to Open: An Exploratory-Experimental Approach to the Computational Optimization of Open Large Language Models for Educational Access"
created: "2026-12-21T13:55:32-05:00"
updated: "2026-12-21T13:55:32-05:00"
published: "2026"
type: article
authors: ["Iván Miguel García-López", "José-Martín Molina-Espinosa", "María-Soledad Ramírez-Montoya"]
venue: "Journal of Interactive Media in Education"
doi: "10.5334/jime.1051"
source_url: "https://doi.org/10.5334/jime.1051"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, policymakers, researchers]
technology: [rag, llm, open-source, open-education]
ethics: [digital-divide, equity-in-ai-education]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/garcia-lopez-optimize-open-exploratory-experimental-computational-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [benchmark, digital-divide, educational-policy-ai, equity-in-ai-education, institutional-ai-infrastructure, llm, llm-training-and-fine-tuning, open-education, open-source, quantitative-research, rag, sustainability]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** García-López, Molina-Espinosa and Ramírez-Montoya (2026) ask whether [[llm|open large language models]] can run on the hardware that low-resource [[open-education|open education]] settings actually have, pairing unstructured pruning with [[rag|retrieval-augmented generation]] across five [[open-source]] models. The models are benchmarked in three simulated infrastructures, a public [[higher-ed|university]] server, a community digital center laptop and a rural classroom computer, with response time, memory use, rated educational precision and throughput compared against pre-optimization baselines in a [[quantitative-research|quantitative]] design. The authors frame this as [[equity-in-ai-education|equity]] work: cheaper inference is argued to narrow the [[digital-divide]] and to make [[institutional-ai-infrastructure|institutional AI infrastructure]] possible without high-end GPUs. Pruning shortened responses and cut memory use, retrieval raised rated precision, and throughput grew sharply; Flan-T5 balanced relevance and efficiency best while GPT-NeoX led on throughput. A LoRA-based prototype let uploaded documents reshape later answers. The qualification is that all environments were simulated, no educators or students took part, and quality was scored on a rubric.

## Key Findings

1. Unstructured pruning shortened response times and lowered memory use consistently across every evaluated model, while retrieval grounding raised rated precision.
2. Query throughput increased substantially, which the authors read as capacity to serve more learners on the same hardware.
3. Flan-T5 offered the best overall balance of latency, resource savings and precision, while GPT-NeoX produced the largest throughput gain.
4. Fine-tuning with LoRA let documents uploaded by users change later model answers, an arrangement the authors call a living educational memory.
5. After an initial adjustment, generated responses converged on a structured definition template, which the authors treat as evidence of learning alignment.
6. Adjustment sessions completed in under 10 minutes on accessible GPUs, supporting the claim that community-level adaptation is technically feasible.

## Pruning and retrieval as access measures

Unstructured pruning removed 20% of redundant parameters, chosen by the relative importance of neuronal weights, so a model could run on an on-premises server of medium capacity. Retrieval used semantic search with FAISS over uploaded open educational documents. The three simulated environments were a server with 64 GB RAM and 6 GB VRAM, a mid-range laptop with 16GB RAM and no GPU, and a basic computer with 8 GB RAM on an unstable connection. Each model ran for 7 days per scenario across 180 to 220 educational queries, and precision was scored on a sample of 100 responses.

Pruning reduced response times by 10.3% to 11.5% and cut memory use, with RAM down approximately 19.3% and VRAM down 19.6%. Retrieval grounding raised rated precision from 94.2% to 95.6%, a 1.4% gain, and pooled throughput increased by 33%. The per-model table separates these figures: Flan-T5 paired the largest response time reduction with strong precision, while GPT-NeoX reached 95.6% precision and the highest throughput gain, 33%.

## The living educational memory

The adaptability strand rests on incremental fine-tuning with LoRA, which inserts low-rank matrices into a base model's layers so behavior changes without altering its main parameters. The early implementation let users upload textbooks, manuals and open science documents that progressively enriched the knowledge base and adapted the model to a local domain. Three observations stand in for controlled [[benchmark|benchmarks]]: after the initial adjustment, 100% of generated responses followed a "Definition: ..." template; relevance grew as the range of uploaded documents widened; and each session took less than 10 minutes on accessible GPUs such as a Colab T4. The authors call this a living educational memory and argue that it makes learners co-constructors of knowledge, which is why [[llm-training-and-fine-tuning|fine-tuning]] is framed as cognitive justice.

## From benchmark gains to an equity argument

The paper is explicit that its target is [[open-education|open education]] as much as inference cost. If a model runs on 8 GB RAM, a self-organized rural classroom can host a tutor that would otherwise need a data center, so technical lightness becomes a criterion for procurement and funding. The authors direct guidance at three groups: educators should be trained to customize models with open curriculum content, policymakers should privilege lightweight deployments and require transparency mechanisms such as RAG, and technology developers should integrate LoRA and modular training pipelines. [[educational-policy-ai|Policy]] appears chiefly as procurement criteria and verifiability requirements, while [[sustainability]] names the hardware and energy budget open institutions cannot assume.

The 1.4% precision gain is presented as substantial at platform scale, yet the evidence is a scored sample and a simulated load, with no measurement of learning. The authors acknowledge that latency gains still need testing against retention and motivation, and that the living memory lacks mechanisms for source validation and ethical management of user-supplied data. Benchmark logic runs through the design: the four reported dimensions are each compared against pre-optimization baselines.

## What this means for practice

- **Educational technology developers.** Treat pruning plus retrieval grounding as a default pair for low-resource sites, and publish per-model tradeoffs rather than one aggregate gain.
- **Instructors.** Expect faster answers from lighter models, but check the sources behind retrieval-grounded output before treating it as course content.
- **Policymakers.** Put hardware floors and verifiability requirements into AI procurement for schools and community centers, and fund local fine-tuning capacity.
- **Institutions.** Pilot on hardware you already own, keep baseline measurements, and settle source validation and consent rules for uploaded documents before opening the memory to staff or students.

## Limitations

- All three environments were simulated and no educators or students participated, so claims about usability and learning remain untested.
- Educational precision was a rubric-based score on a sample of 100 responses, which limits the weight the 1.4% gain can carry.
- The paper does not report model sizes, pruning granularity, baseline hardware or variance across query batches, so the figures are hard to reproduce.
- The living educational memory is documented through descriptive observations, and its safeguards for inaccurate user-supplied content are acknowledged as underdeveloped.

## Citation

García-López, I. M., Molina-Espinosa, J., & Ramírez-Montoya, M. (2026). [Optimize to Open: An Exploratory-Experimental Approach to the Computational Optimization of Open Large Language Models for Educational Access](https://doi.org/10.5334/jime.1051). Journal of Interactive Media in Education, 2026(1), 6.
