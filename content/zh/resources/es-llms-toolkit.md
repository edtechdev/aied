---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "ES-LLMs 辅导架构的 MIT 许可可复现工具包：教学规则、24 场景安全基准、合成学生模拟器、评估量规，以及一个多 LLM 评审器。"
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**ES-LLMs Research Toolkit** 是 [[intelligent-tutoring|智能辅导]]架构的官方可复现仓库，该架构在 [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] 中描述，把[[pedagogy|教学]]决策与回复措辞分离。代码采用 MIT 许可，按研究工具包而非可部署的辅导系统来组织：其中包含基于规则的编排器与专门化代理、一个 24 场景的[[pedagogical-safety|教学安全]]基准、一个带四种合成学生原型的蒙特卡洛[[simulation|模拟]]器、一个采用七维量规的多 LLM 评审器，以及论文中使用的真人评估材料。

## 你可以用它做什么

`benchmark` 文件夹以 JSON 保存 24 场景安全集，包括滥用提示与偏离主题干扰的案例。`simulator` 依据 BKT 参数运行大批量的合成学生会话。`evaluator` 包含评审提示词和用六个前沿模型给对话日志打分的脚本，而 `metrics` 计算提示效率与约束遵循度。`evaluation` 文件夹提供真人[[rubrics|评分量规]]，`examples` 文件夹包含匿名化的专家评分与模拟输出。一个 Colab 笔记本演示了整个流程，仓库中还链接了一个公开沙盒。

## 它面向谁

想复现或质疑论文中各项比较的研究者，以及在构建约束繁多的 [[llm|LLM]] 辅导系统、希望看到一个确定性编排器加单一渲染步骤完整范例的开发者。教学设计者可以阅读规则与量规，看看可审计的[[agentic-ai|多代理]]辅导策略是什么样子，但该仓库并不是可直接用于课程的应用程序。

## 备注与注意事项

这套工具包是研究原型，不是 LMS 集成，也不是托管式辅导服务。运行它需要 Python，而 LLM 评审器和渲染器还需要服务商的 API 密钥；MIT 许可覆盖代码，不覆盖模型用量。沙盒与评估数据是作者自己发布的，2026-11-27 查看时仓库没有任何带标签的发布版本，只有两个星标，因此应把它当作一个早期的可复现包，而非持续维护的产品。基准与量规编码的是本文的教学规则；用它们去评判另一个辅导系统，就等于假定这些规则就是正确的标准，而这恰恰是另一项独立评估应当检验的问题。

## 关联概念

[[intelligent-tutoring|智能辅导]]、[[llm|大语言模型（LLM）]]、[[agentic-ai|智能体式 AI]]、[[knowledge-tracing|知识追踪]]、[[assessment|评估]]、[[explainable-ai|可解释 AI]]
