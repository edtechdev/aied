---
title: "OnMicro.AI"
created: "2026-09-23T17:45:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一个无代码构建器，让教育者制作聚焦的 AI 应用、以链接发布、通过 LTI 嵌入 LMS，并观察学生的使用情况。"
url: https://onmicro.ai/
source_code: https://github.com/onmicroai/micro_ai
author: "The OnMicro.AI project"
resource_type: [custom app builder, application, collection of tools]
access: [freemium]
license: "AGPL-3.0"
last_verified: "2026-09-23"
foundations: [ai-literacy, ai-education]
pedagogy: [scaffolding, active-learning]
technology: [open-source, edtech-platform]
audience: [instructors, instructional designers, administrators]
level: [higher ed]
confidence: high
connected_resources: [vibes-diy]
translation_of: resources/onmicro-ai
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
connected_concepts: [teacher-ai-competency, learning-design, open-source, intelligent-tutoring, scaffolding, ai-literacy, edtech-platform]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**OnMicro.AI** 是一个面向教育的无代码构建器，产出的是窄口径、按用途定制的 AI 应用，而非开放式聊天。教师设计一个结构化的工作流，控制应用接受什么、返回什么，将其发布为一个无需账号或许可即可打开的链接，然后就能看到该应用本身的整体使用量、成本、满意度与准确性。

## 你能用它做什么

应用可嵌入 Canvas、Moodle、Blackboard 或任何 [[edtech-platform|支持 LTI 的平台]]，成绩与访问权限可以同步；已发布的示例包括一个医患沟通 [[simulation|模拟]]、一个在学生进入下一步之前先评分的案例研究反馈应用，以及一个简短的语言练习挑战。使用分析正是该项目给出的优先选择应用而非定制 [[conversational-ai|聊天机器人]]的理由：设计好的流程可以被观察和修订，而开放式聊天做不到。可以选择各大模型提供方的模型，平台还会追踪每个应用的运行成本。

## 适用对象

它适合想要有边界、可重复交互的教师与学习设计师，以及需要受支持部署路径的管理者。它是由本仓库所记录的一项托管商业服务：源代码开放，平台同时也以订阅形式销售。

## 说明与注意事项

免费版限于 10,000 个 AI 额度与三个应用；无限应用与高级模型从 Pro 版开始，LTI 集成、单点登录与高级分析则列在 Enterprise 版中，也就是说机构最需要的功能恰恰是要付费的那些。仓库按其 `LICENSE` 文件采用 **AGPL-3.0** 许可，这对任何打算自托管或修改它的人都很重要，而其 README 在许可变更之前仍写着 LGPL，所以应读许可文件而非 README。机构在把学生作业交给托管第三方服务处理之前，还应确认自己的数据处理条款。
