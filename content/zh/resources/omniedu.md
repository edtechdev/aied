---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "开源的 K–12 基础模型，规模为 4B、9B 和 27B，随指令混合数据、数据流水线、微调配置和一套评估工具包一同发布。"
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
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**OmniEdu** 是 [[omniedu-open-educational-foundation-models-2026|OmniEdu 论文]]的发布侧：三个 K–12 模型，规模为 4B、9B 和 27B，基于 Qwen 主干，与 69,999 条示例的指令混合数据、生成它的六阶段流水线、微调配置和一套评估工具包一同公开。论文报告的是模型的得分；仓库才让一个实验室或一个学区能够自行托管并重新训练它们。

## 你可以用它做什么

三个规模都可以自己跑。BF16 权重以 safetensors 形式分别为 8.46、17.53 和 50.96 GiB，FP8 版本把下载量减少 37–44%（5.14、11.09 和 28.30 GiB），2026 年 11 月的 Pro 版本还加入了用于本地推理的 GGUF 构建。仓库提供 vLLM 配方，可在关闭 thinking 的情况下以 32,768 token 的上下文开出 OpenAI 兼容端点，因为训练使用的是非 thinking 模板。一个 `omniedu` Python 包封装了对话、图像输入、任务特定的教学指令、JSONL 批量运行，以及横跨十二个教育类与通用基准的评估套件，并对开放式作答给出评分。指令混合数据可从 Hugging Face 以 `core_v6_full_system_prompted` 加载，`data_preparation/` 和 `training/` 保存着全参数[[llm-training-and-fine-tuning|微调]]运行背后的流水线与 LLaMA-Factory 配置。

## 适用对象

想要一个可复现、可检视而不是只能调用 API 的 K–12 基线的教师和研究者；在自己托管的权重上搭建[[intelligent-tutoring|智能辅导]]或[[scaffolding|脚手架]]层的开发者；以及研究监督信号设计的团队，因为混合数据里的每一条示例都是按能力标注的，而不是按学科或来源。

## 说明与注意事项

代码是 Apache-2.0；权重以及每一个第三方数据集和基准都保留各自的许可，所以商业部署需要单独审查。FP8 下载更小并不保证服务内存更低——Transformers 在加载时可能会解压分块 FP8 权重，这也是仓库针对该格式指向 vLLM 的原因，而视觉塔保持未量化。作者声明，[[benchmark|基准]]分数并不能证明课堂[[learning-gains|学习增益]]，产出在用于有后果的用途之前需要教育者复核。他们自己的结果并不均衡：一个专有模型仍在脚手架胜率上领先，而知识状态诊断最高在 54% 附近。
