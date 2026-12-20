---
title: "EmbedMy Lesson"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一款开源应用与 ChatGPT、Claude 和 Grok 的连接器，把描述出来的课程变成可直接在聊天回复中播放的 H5P 活动——涵盖 55 种内容类型中的任意一种——并交回一个 .h5p 文件，供 Moodle 或 WordPress 使用。"
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**EmbedMy Lesson** 把 H5P 创作放进 AI 聊天里。描述一个测验、一段互动视频或一个分支情境，回复里就带着一个能就地播放的活动，外加一个 `.h5p` 文件，可以直接放进 Moodle、WordPress 或任何其他 H5P 站点。它以连接器的形式面向 ChatGPT、Claude 和 Grok 运行；支持自定义连接器的聊天地址是 `https://mcp.embed-my.org/mcp`。

## 你可以用它做什么

**不用安装 H5P 也能做出[[formative-assessment|检查题]]。** H5P 活动通常需要一个 H5P 站点来创作。这里活动由聊天写出来、在浏览器里构建，所以一个五题测验、一个拖词任务、一组对话卡片或一本互动书会直接出现在回复里，无需任何托管。应用认识 55 种 H5P 内容类型，可以按名称索取，也可以从描述中自行挑选一种。

**把你自己的材料变成活动。** 起点可以是一个主题、粘贴的文本、一个 PDF，或来自 YouTube 或 Vimeo 的视频。对视频，聊天并不观看片段：你说明它的长度和内容，它便在你随后通过播放活动来核对的时间点上放置问题。

**把结果带到别处。** 每张卡片都能下载一个标准的 `.h5p` 包，因此在聊天里做出的成品可以通过机构自己的[[learning-design|课程设计]]和 LMS 交付。

**靠提问来迭代。**“把第二题改简单些”会生成一张带有改动后活动的新卡片，而不是打开一个编辑器会话。

## 适用对象

想要 H5P 式互动、但不想有服务器、不想装插件、也不想学 H5P 编辑器的教师和教学设计者。它也适合那些已经在用[[generative-ai|生成式 AI]]备课、并希望产出是可携带的格式而不是一大段文字的人。一个接受连接器的聊天应用是唯一的前提，而那笔订阅费才是真正的成本。

## 说明与注意事项

它免费、以 MIT 许可发布、无需账号；站点称文件留在设备上、服务器不保留任何内容，细节见其隐私页面。效率方面的说法——一个活动约有 70% 由浏览器端构建写出，1,730 个 token，而同样一课直接提问需要 5,680 个——是项目自己对[[llm|模型]]输出的测量，只宜当作方向，不宜当作基准。生成的题目出自聊天，因此每个活动都需要在学员接触之前核查。包以当前的 H5P 库构建，需要 Moodle 4.5.11、5.0.7、5.1.4 或更新版本，或 WordPress 的 H5P 插件 1.17 或更新版本。本站与 H5P Group 无隶属关系。

## 关联概念

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
