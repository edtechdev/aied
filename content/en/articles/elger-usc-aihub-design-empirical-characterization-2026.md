---
title: "USC AIHub: Design and Empirical Characterization of Shared Generative AI Infrastructure for Higher Education"
created: "2026-12-21T22:53:24-05:00"
updated: "2026-12-21T22:53:24-05:00"
published: "2026-12-03"
type: article
authors: ["Nathan Elger", "Jun Zhou", "Ben Torkian", "Adam Frederiksen", "Myk Milligan", "Bob Doran", "David Reddy", "Harry Jenkins", "Chris Drake", "Paul Sagona"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.06141"
source_url: "https://doi.org/10.48550/arXiv.2612.06141"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [quantitative-research, benchmark]
discipline: [information technology]
level: [higher ed]
audience: [administrators, institutions, educational technology developers, researchers]
technology: [generative-ai, llm, rag, multimodal]
ethics: [privacy]
institutions: [institutional-ai-infrastructure, governance]
sources: ["raw/papers/elger-usc-aihub-design-empirical-characterization-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [benchmark, generative-ai, governance, guardrails, higher-ed, institutional-ai-infrastructure, llm, multimodal, privacy, quantitative-research, rag]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Elger et al. (2026) document and evaluate USC AIHub, a [[higher-ed|university-hosted]] [[generative-ai|generative AI]] service assembled from open components on a shared server, and ask how accuracy, latency, retrieval, and visual grounding behave on [[institutional-ai-infrastructure|campus infrastructure]]. The paper is an operational case study rather than a learning-outcomes trial: the authors describe an [[llm|LLM]] serving stack (Open WebUI, LiteLLM, Ollama, vLLM) and probe it with several workload families plus a concurrent serving [[benchmark|benchmark]], using [[quantitative-research|quantitative measurement]] of task success, answer coverage, and latency. Models differ in coverage as much as in accuracy, direct code generation beat an agentic workflow on small HumanEval tasks at a fraction of the runtime, and [[rag|retrieval]] helped mainly when the corpus covered the question. Both [[multimodal|image-capable]] models answered controlled visual items correctly and abstained when evidence was unavailable. The authors stress that [[governance|governance]], [[privacy|privacy]], and educational impact remain outside the pilot, and that single-server results establish feasibility rather than concurrency scaling or learning benefit.

## Key Findings
1. **A shared four-GPU server can expose several open-weight models through one portal and API**, each with a distinct quality and latency profile.
2. **End-to-end task success separates models more sharply than conditional accuracy**, because answer coverage varies.
3. **Direct single-call code generation passed far more small HumanEval tasks than the agentic Codex workflow**, at far lower runtime and token volume.
4. **Retrieval improved answers mainly where the uploaded corpus held the supporting passage**, adding latency elsewhere.
5. **Retrieval raised grounded answer success on recent institutional documents**, though cross-document questions stayed largely unsolved.
6. **Both image-capable models solved every controlled visual item and abstained when permitted**, though the tasks were simple.

## Platform design and probes

The service separates a portal VM (Open WebUI, LiteLLM, Postgres) from a compute plane on one Lenovo server with four NVIDIA H100 80 GB accelerators. GPU 0 serves GPT-OSS-20B through vLLM; GPUs 1 and 2 host Ollama models including Qwen, Nemotron, Gemma, and Llama. Open WebUI supplies chat presets and Knowledge collections, and LiteLLM routes models and mediates API keys; a base-model API call is not equivalent to a Knowledge-enabled chat request. The evaluation covers five models on 300 MMLU questions, direct versus agentic [[llm|code generation]] on 164 HumanEval tasks, retrieval on 300 SciQ items and 96 institution-specific questions, synthetic visual items for two [[multimodal|image-capable]] models, and a vLLM concurrency sweep from 1 to 64.

## Correctness, coverage, and agentic overhead

Nemotron 33B attains the highest end-to-end task success at 92.7%, while Qwen 35B has the highest accuracy conditional on a valid answer (95.6%) yet only 91.7% coverage and 87.7% task success. GPT-OSS-20B, served through vLLM, reaches 91.3% task success at a median request latency of 0.62 s. The authors call this correctness is not availability: accuracy conditional on a response overstates reliability when coverage drops. Model and engine differences also prevent any vLLM-versus-Ollama conclusion.

Direct generation passed 151/164 HumanEval tasks (92.1%), while Codex, run against the same vLLM-hosted model with file inspection, test execution, and revision, passed 68/164 (41.5%) in its first full run and 78/164 (47.6%) in a second. First-run median generation time was 22.99 s against 1.35 s, with mean reported tokens per task of 189,284 versus 752. A seven-task repetition reached 21/35 attempts (60.0%), so run-to-run variability is substantial.

## Retrieval and visual grounding

[[rag|RAG]] raised task success on covered SciQ questions but not on outside-corpus ones, where it added latency; expected-document hits were a coverage diagnostic rather than proof of reliance.

The recent-document workload removed that ceiling: single-document accuracy moved from 2/72 (2.8%) to 38/72 (52.8%) and overall task success from 14/96 (14.6%) to 51/96 (53.1%) with correct abstentions counted, though cross-document items stayed at 0/12 versus 1/12 and median latency rose from 5.25 to 7.45 s, approximately 42%. Both conditions abstained on all 12 unanswerable items, provisionally judged by ChatGPT. On synthetic visual records, both image-capable models answered all image-grounded questions and counterfactual pairs correctly and abstained when permitted.

## Serving cost and what the pilot adds

In a backend-only vLLM test of GPT-OSS-20B, output throughput rose steeply with concurrency, reaching a sixteenfold gain at the top setting, while median time to first token grew from about 14 to 441.24 milliseconds. Between the top two concurrency levels, the extra throughput came with a several-fold increase in first-token delay. The test bypassed LiteLLM and Open WebUI and ran once per setting.

The pilot shows that a shared service can run heterogeneous open-weight models, and that nominal accuracy hides coverage, abstention, and serving delay. It reports no student outcomes, no full-stack load test, no GPU telemetry, and no independent security audit; local hosting, the authors warn, does not guarantee privacy, and [[guardrails|guardrails]] were not evaluated.

## What this means for practice

- **Institutions.** Publish answer coverage and tail latency alongside accuracy, and state that local hosting alone does not guarantee privacy.
- **Administrators.** Treat a single four-accelerator server as a feasibility pilot: capacity, cost per task, and full-stack concurrency remain unmeasured.
- **Educational technology developers.** Separate base-model API access from Knowledge-enabled chat requests, because only the latter carries retrieval behavior, a distinction [[educational-technology-developers|teams building educational tools]] should document.
- **Researchers.** Replicate these probes with repeated trials, human grading, and real users before making capacity or learning claims.

## Limitations

- The deployment is one Lenovo server with four H100 accelerators; no multi-node scaling, cost, or energy measurement is reported.
- Model comparisons are confounded by capacity, quantization, serving engine, GPU assignment, and shared load.
- MMLU covers 300 questions across six subjects; HumanEval may understate agents on larger repositories, and only two full Codex runs exist.
- The SciQ corpus was built from test-set support passages; recent-document and visual benchmarks are small, synthetic or manually constructed, and provisionally ChatGPT-graded.

## Citation

Elger, N., Zhou, J., Torkian, B., Frederiksen, A., Milligan, M., Doran, B., Reddy, D., Jenkins, H., Drake, C., & Sagona, P. (2026). [USC AIHub: Design and Empirical Characterization of Shared Generative AI Infrastructure for Higher Education](https://doi.org/10.48550/arXiv.2612.06141). arXiv preprint arXiv:2612.06141.
