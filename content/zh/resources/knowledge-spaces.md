---
title: "Knowledge Spaces"
type: resource
summary: "一套免费、MIT 许可的十个 Claude Code Agent Skill，可把课程材料转化为知识空间理论的知识图谱、自适应评估和个性化教学计划。"
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-12-16T03:20:22-05:00"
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

**Knowledge Spaces** 是 Vanderbilt 数据科学研究所的一套十个 Claude Code Agent Skill，在[[curriculum-design|课程]]自身材料之上实现完整的 Knowledge Space Theory 流程。给它一份教学大纲、教材或标准文件，这些 skill 会抽取原子知识项、提出先修关系、构造可行的知识状态，然后用这一结构进行自适应评估与教学规划。输出是一个 JSON [[knowledge-graph|知识图谱]]。

## 你可以用它做什么

四个阶段组织这些 skill。领域分析抽取知识项并分解学习目标；结构构建建立先修关系并枚举可行状态、边缘与学习路径；应用部分涵盖使用 BLIM 或 PoLIM 的自适应评估、个性化材料生成和即时讲稿规划；维护部分在课程变化时更新结构。一个校验 skill 在结构被使用前检查其数学与教育性质。该项目把流程扎根于 Knowledge Space Theory、Competence-Based KST、Formal Concept Analysis 和 Evidence-Centered Design，并附有 60 余条参考文献的书目。

## 它面向谁

想看到一门课程背后先修结构的教师、构建[[adaptive-learning|自适应]]路径的[[stakeholders|教学设计者]]，以及需要原则化模型而非临时打标签的开发者。研究者可以用这套流程为研究生成结构，但应把得到的图谱当作假设，而不是经验证的领域模型。

## 备注与注意事项

该仓库采用 MIT 许可，可自由克隆，但它不是独立工具：它需要 Claude Code CLI 和 Python 3.9 或更高版本，而使用这些 skill 会消耗 Anthropic 模型的用量，所以软件免费，推理不免费。在提出先修关系时，Claude 充当领域专家，而校验 skill 只检查内部的数学与教育性质，不检查这些关系对某一具体课程是否正确；教师仍需审阅图谱。该项目还很年轻——三次提交、没有发布版本，2026-11-27 查看时为 35 个星标和 5 个复刻——其贡献说明把针对真实学生数据的实证验证和 LMS 集成列为仍待完成的工作。

## 关联概念

[[adaptive-learning|自适应学习]]、[[knowledge-graph|知识图谱]]、[[assessment|评估]]、[[personalized-learning|个性化学习]]、[[learning-analytics|学习分析]]、[[curriculum-design|课程设计]]、[[intelligent-tutoring|智能辅导]]
