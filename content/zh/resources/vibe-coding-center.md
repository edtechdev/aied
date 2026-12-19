---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "一份面向教育工作者的实地指南，教你用 AI 编码助手搭建一个静态教育网站：四份分别关于设计、安全、学生隐私与修复的 Markdown 指令文件，配以一套可供智能体直接使用的技能库和一个可下载的完整包。"
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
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
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-19T13:30:44-05:00"
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**The Vibe-Coding Center** 是 Miguel Guhlin 的一份免费实地指南，面向想用 AI 编码助手[[vibe-coding|氛围编程]]出一个小型静态教育站点的[[teacher-role|教师]]——一张出门条、一个测验、一个班级作品集——同时又不会把暴露的 API 密钥或学生数据一起发布出去。

## 你可以用它做什么

四份指令文件承载了这些指引：`WEB_DESIGN.md`、`EDU_COMPLIANCE.md`、`securevcc.md`，以及较新的第四份指南 Vibe-Code Rescue，用来稳定一个反复崩坏的项目。把它们下载到项目根目录，并配上一份填好的 `PROJECT_BRIEF.md`，说明你在构建什么、为谁服务，然后请助手阅读并应用全部四份；指南明确指出，文件存在不等于生效，所以必须在请求里点名这些文件。可读的指南逐一解释每一份，其中包括一段「分享前的四项必要检查」的演示：少收集学生数据、检查暴露的 API 密钥、让工具的设计贴合其学习任务，并在相信修复之前复现并修好这个缺陷。

指南旁边是一套 25 项可复用技能的库，覆盖学习、写作、证据与应用开发的工作流，每一项都以 Markdown 形式提供，配一段安装提示词和一段使用提示词，另外还有概念草图与主视觉插图，它们提示而不是直接提供做好的应用。每项技能也可以在项目内创建为智能体技能。完整包包含四份精选指南、29 个可供智能体使用的技能文件（把指南本身也算在内）、SecureVCC 的参考文件与来源文件、AGENTS.md 和 CLAUDE.md 各自的指针示例、主视觉图与两份可视化说明，以及带资源审核与重建脚本的站点源码。下载旁边附有一份 SHA-256 清单，阅读不需要账号。

配套的 [EduSynth Hub 示例](https://mguhlin.github.io/funquiz/examples.html)页面把结果呈现为可运行的静态工具，而不是截图：一个按选定的 SOLO 分类层级出题的出门条生成器、一个就是 GitHub Pages 上单个 HTML 文件的学生作品集，以及一个可搜索的专业发展资源库，全部在客户端运行，不需要 LMS 登录。

## 适用对象

能够描述自己想要什么工具、并愿意检查助手产出的 [[k-12|K-12]] 与[[higher-ed|高等教育]]教师和[[stakeholders|教学设计者]]。它也适合这样的院系：希望在任何人发布面向学生的工具之前有一份共同的检查清单；也适合通过动手构建而不是通过批判来教授[[ai-literacy|AI 素养]]的教师。

## 说明与注意事项

这个中心提供的是指引，不是合规产品：教育指南把工程保障与法律审查、学校授权区分开，所以工程审查不能替代其中任何一项。安全指南要求给出源码证据和安全的合成测试，而不是把一个隐藏的按钮、一个能用的登录或一份干净的扫描器报告当作隐私信息已受保护的证明。重建已发布的 HTML 页面需要 Python 和 `requirements.txt` 里列出的依赖，这是构建依赖，不是访客依赖。仓库以 MIT 许可发布，而第三方美术作品与所链接的项目保留各自的条款，记录在 `CREDITS.md` 中；站点把设计打磨归功于 Damir Sokolovsky 的 unslop，以 CC BY 4.0 发布。
