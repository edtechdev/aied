---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "由 Mark Zuckerberg 与 Priscilla Chan 的教育计划提供的开放人工智能基础设施：标准、课程与学习科学数据的知识图谱，用于评判大语言模型输出的评估器，以及面向教师工作流、与模型无关的 agent skills。"
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-11-04"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**Learning Commons** 发布三件开放工具，用于把 AI 功能架在真实的课程内容之上——一个由学术标准、课程与学习科学研究构成的 **[[knowledge-graph|Knowledge Graph]]**，一个用于评判生成文本的 **Evaluators** 库，以及面向常见教师工作流、与模型无关的 **[[agentic-ai|Agent Skills]]**——并运营一个平台，其中增加了 Curriculum Sync，用于把课程载入 [[edtech-platform|学习管理系统]]。

## 你能用它做什么

**把生成内容对齐到一项标准。** Knowledge Graph 在同一个共享模式下，把标准、[[curriculum-design|课程]]与研究建模为实体与关系。产品可以查询一个条目应指向哪项标准、遍历先修关系，或把导师的内容锚定在它本应教授的课程上，而无需自建并维护数据管道。

**在学生看到之前给生成输出打分。** **Evaluators** 衡量 [[llm|大语言模型输出]]的各项属性——文本复杂度、[[feedback|反馈]]、标准对齐度与持久技能——并以 Python 与 TypeScript SDK 的形式发布在 npm 与 PyPI 上。在实践中，它们可用于提示或模型变更时的回归检查、候选模型之间的比较，或对生成条目与解释的过滤。

**用 Agent Skills 打包教师工作流。** Learning Commons 发布 [Agent Skills](https://github.com/learning-commons-org/agent-skills)，这些开放、与模型无关的技能为特定的教师工作流把指令、参考资料与[[guardrails|护栏]]打包在一起，帮助 AI 助手产出对齐标准的 K-12 教学材料。当前这套技能覆盖五项工作：生成一个简短的数学理解程度检查；对照一份现有教案所引用的标准来审查并修正它；把一堂课分化为低于、达到与高于熟练水平的三个层级；创建一份对齐标准的教案；以及帮助教师预判一节现有课程中学生可能遇到的困难。这些技能采用开放的 Agent Skills 格式——可用 `npx skills add learning-commons-org/agent-skills` 安装，并可在 Claude Code、Cursor 或 Codex 中使用——还能通过一个可选的 MCP 服务器调用 Knowledge Graph。仓库在 `evals/` 中附有评估量规，[文档](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction)介绍了这些技能与使用场景；最初的技能与量规是与 Anthropic 共同开发的。

**把一门课程移入学习管理系统。** Curriculum Sync 是平台层面的那一步，它把一张标准地图变成一门课程在学习管理系统中真正可用的东西。

## 面向谁

把 AI 功能构建进课程与[[assessment|测评]]产品的开发者，以及为这些产品提供对齐数据来源的课程或标准团队。[[teacher-role|教师]]可以自行使用 Agent Skills，但该仓库自身的定位是为交付工具的人提供基础设施。

## 说明与限定

[[open-source|源码]]开放并不等于数据开放。Knowledge Graph 与 Evaluator 的代码是 MIT，Agent Skills 是 Apache-2.0，而每个数据集各自带有访问标签——Open、Open + Gated 或 Gated——且 Gated 内容不在该仓库所援引的开放许可覆盖范围之内，因此在假定拥有再使用权之前，请先查看数据集目录。Evaluator 的提示词内容是 CC BY 4.0，但它所使用的带标注的 CLEAR 与 PERSUADE 2.0 语料库是 CC BY-NC-SA 4.0。平台及其背后的数据集需要账户。
