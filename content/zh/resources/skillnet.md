---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "开源、可自托管的课程构建器，把一个主题或上传的文档变成课节、练习、有来源依据的导师，以及用 OpenUI 即时生成的界面。"
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**SkillNet** 是 ANFAIA 项目的一个[[open-source|开源]]自适应课程系统，以 Apache 2.0 发布，用 Docker 跑在你自己的基础设施上。你给它一个主题，或上传 PDF、DOCX、Markdown 或 TXT 材料；它会搭出一门带课节与练习的课程，配备一名能检索已收录来源并给出出处的导师，并记录选课、尝试与掌握程度。网站把这一版本标为开发中。

## 你可以用它做什么

与众不同之处在界面。SkillNet 用 [OpenUI](https://github.com/thesysdev/openui) 组合每一次学习体验，这是一个生成式界面框架，其 OpenUI Lang 是一种紧凑、以流式为先的格式，用于模型输出的界面标记；组件库会被转成提示指令，渲染器则在令牌到达时把结果画出来。SkillNet 把真实的包 `@openuidev/react-lang@0.2.9` 与 `@openuidev/lang-core@0.2.10` 固定到确切版本，在构建步骤里从自己的前端组件目录生成提示，并把返回的方言渲染到自己注册的组件上。它的适配文档把响应层关掉：没有工具提供方，没有动作，没有回流到模型的状态更新，所以界面对每位学习者都不同，但界面之间并不对话。学习组件来自 Didact 的一个固定子集，那是一个为教学而建的 React 组件库。配置了提供方之后，它还会生成播客、信息图、幻灯片和带旁白的视频，而一个 REST API 加上可选的 A2A 与 MCP 适配器，让其他工具可以驱动它。

## 适合谁

想要查看并自托管整套栈、而不是调用 API 的[[adaptive-learning|自适应学习]]团队；宁愿上传自己的材料、而不是从空白模型起步的教师与课程设计者；以及把[[generative-ai|生成式界面]]当作一种可用模式的开发者，因为这是一个已发布的学习产品，渲染的是模型生成的界面而不是模型生成的文本。它也适合组织入职培训，网站把这一项与课堂和自学并列。

## 备注与提醒

自托管就是访问模式：软件免费，但模型推理要你自己付费，通过兼容 OpenAI 的提供方或本地模型。OpenUI 处在 0.2.x 的 API 上，其自身的集成方都预期它会被破坏，这也是 SkillNet 固定确切版本并保留漂移测试的原因。响应层被关闭，是对[[personalized-learning|个性化]]的真实限制：系统能改变学习者看到哪一个界面，却不能让他们通过界面行动并把结果反馈回去。网站自己的说法是，把互动体验生成得好仍然昂贵而缓慢，最早的例子是演示，而不是一种普遍能力。

## 关联概念

- [[generative-ai|生成式人工智能]]
- [[adaptive-learning|自适应学习]]
- [[personalized-learning|个性化学习]]
- [[open-source|开源]]
