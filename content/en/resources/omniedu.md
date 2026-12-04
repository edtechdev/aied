---
title: "OmniEdu"
created: "2026-11-29T02:30:00-05:00"
updated: "2026-11-29T02:30:00-05:00"
type: resource
summary: "Open K–12 foundation models at 4B, 9B and 27B, released with the instruction mixture, the data pipeline, the fine-tuning configuration and an evaluation toolkit."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_videos: [omniedu-explained]
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
reviewed_by: [editor]
---

**OmniEdu** is the released side of [[omniedu-open-educational-foundation-models-2026|the OmniEdu paper]]: three K–12 models at 4B, 9B and 27B on Qwen backbones, published together with the 69,999-example instruction mixture, the six-stage pipeline that produced it, the fine-tuning configuration and an evaluation toolkit. The paper reports what the models score; the repository is what lets a lab or a district host them and retrain them.

## What you can do with it

Run any of the three scales yourself. BF16 weights total 8.46, 17.53 and 50.96 GiB as safetensors, and the FP8 builds cut the download by 37–44% (5.14, 11.09 and 28.30 GiB), with a November 2026 Pro release adding GGUF builds for local inference. The repository ships a vLLM recipe for an OpenAI-compatible endpoint at a 32,768-token context with thinking disabled, since training used a non-thinking template. A `omniedu` Python package wraps chat, image input, task-specific teaching instructions, JSONL batch runs and an evaluation suite spanning twelve educational and general benchmarks, with scoring for open-ended answers. The instruction mixture loads from Hugging Face as `core_v6_full_system_prompted`, and `data_preparation/` plus `training/` hold the pipeline and the LLaMA-Factory configuration behind the full-parameter [[llm-training-and-fine-tuning|fine-tuning]] run.

## Who it is for

Instructors and researchers who want a reproducible K–12 baseline they can inspect rather than an API call; developers building an [[intelligent-tutoring|intelligent tutoring]] or [[scaffolding|scaffolding]] layer on weights they host themselves; and groups studying supervision design, since every example in the mixture is labeled by capability rather than by subject or source.

## Notes and caveats

The code is Apache-2.0; the weights and every third-party dataset and benchmark keep their own licenses, so commercial deployment needs its own review. A smaller FP8 download does not guarantee lower serving memory — Transformers may decompress the block-wise FP8 weights on load, which is why the repository points to vLLM for that format, and the vision tower stays unquantized. The authors state that [[benchmark|benchmark]] scores do not establish classroom [[learning-gains|learning gains]] and that outputs need educator review before consequential use. Their own results are uneven: a proprietary model still leads scaffold win rate, and knowledge-state diagnosis tops out near 54%.
