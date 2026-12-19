---
title: "eLearning 提示库和 ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "Sunil Iyer 的两个教学设计仓库：一个收录 22 条现成 AI 提示、每条都标注所应用学习理论的提示库，以及 ActionMap Prompt Studio——一个纯浏览器构建器，把绩效目标和 SOP 变成 JSON 提示，并用固定的无障碍外壳渲染模型的回复。"
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT (the prompt library; the studio states none)"
last_verified: "2026-11-28"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**eLearning 提示库** 是 Sunil Iyer 的一个 GitHub 仓库，收录了为[[learning-design|教学设计]]师、eLearning 开发者和 L&D 项目经理编写的 [[prompt-engineering|AI 提示]]。22 个提示文件分放在 7 个类别文件夹中——教学设计、内容开发、Articulate Storyline 与 Rise、评估、项目管理、QA 与审查，以及 AI 媒体。每个文件都是一个带方括号占位符的复制粘贴块，并且都标明了它所应用的[[learning-theories|学习理论]]；一份配套参考文档列出了 6 个族系的 60 种理论。作者的立论是：通用提示产出的内容看起来像教学，却没有扎根于人们如何学习；而给每条提示都标注一个具名理论，正是让这套合集可用的原因。

**ActionMap Prompt Studio** 是同一位作者的纯浏览器配套工具，位于 [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio)。它接收一个绩效目标和一份源流程，从同一套 60 种理论中选出主理论与副理论，并组装出一条输出被限定为 JSON 的主提示。提示由人工复制进 Gemini、Claude 或 [[generative-ai|ChatGPT]]；回复再粘贴回来；然后由一个固定的课程外壳把它渲染成单个自包含的 `.html` 文件。服务器上什么都不运行，也不涉及 API 密钥。

## 你可以用它做什么

这个库按制作任务而不是按工具来组织。它的教学设计类提示涵盖：对照 [[bloom-taxonomy|布鲁姆目标分类学]]的差距分析、认知负荷审计、把 SME 笔记转成教案、选择理论、规划加涅九事件模块、动作映射，以及 UDL 无障碍审计。内容类提示搭建故事板骨架、旁白脚本和 ARCS 动机审查。Storyline 与 Rise 类提示处理触发器逻辑、Rise 区块排序和 HTML5 交互规范；评估类提示涵盖分支情境、题库和柯克帕特里克评估规划；另有 2 条项目管理和 2 条 QA 提示补全整套。

这些提示与工具无关——README 说它们可以在 Claude、ChatGPT 或 Gemini 中运行——而贡献指南要求每位作者提供 3 到 5 条简短的“Notes”，附上迭代技巧。

工作室把同一套理论变成一条 3 步的制作路径。你输入目标和 SOP；决策引擎挑出理论，并把修订版布鲁姆动词规则和 8 年级可读性上限嵌进提示；你把这提示复制进模型，再把 JSON 粘回来。布局由外壳提供，所以写不好标记的模型也弄不坏页面。

它的仓库里有两个由同一份源文档——一份网络钓鱼应对 SOP——导出的成品：一个是带翻转卡片和正确／错误判分的被动学习页，另一个是以一封伪造的高管邮件开场、在时间线上报告后果的动作映射模拟。这一对是作者主张最清楚的展示，而且属于作者自己的比较，并非独立测试。

输出是单个 HTML 文件，README 说它适合网页托管、嵌入 Rise 360，或做 SCORM 封装。

## 适用对象

适合那些想要一个有理论标注的起点、而不是一片空白提示框的教学设计师和教育技术开发者，以及正在制作 Articulate Rise 或 Storyline 课程的 L&D 团队。它适合已经知道哪种理论适合某个项目、并且想要提示脚手架的人。这是一个面向成人学习和工作场所学习的[[professional-training|专业]]制作用合集，不是面向学生的课堂工具。

工作室适合同一个人在后一阶段使用，那时交付物是情境而不是文档。它要求提供源流程，所以它首先是职场或合规工具，其次才是教学工具。

## 说明与注意事项

- **数量对不上。** 提示库的 README 徽章和它的类别表都写着 23 条提示；仓库里只有 22 个 Markdown 提示文件，它自己的索引表也停在 22。
- **理论标注是作者自己的对应。** 没有任何东西能验证一条提示真的应用了它所标注的理论。“Evidence-based”和“production-ready”是作者的主张，每份输出进入课程之前仍需做专业内容核查。工作室的 60 种理论库也是同样未经校验的对应。
- **无障碍是一项主张，不是一次审计。** 工作室的外壳被描述为锁定且符合 WCAG 2.1 AA，但没有报告任何第三方检查。把它看作比模型自己写的页面更好的起点，而不是一份合规记录。
- **演示对比是作者自己的。** 同一份 SOP 的两个导出，把一个被动页面和一段动作映射模拟并排摆在一起；第二个是否教得更多并没有测量。
- **两者的许可不同。** 提示库采用 MIT 许可，可自由复制和改编，只需署名。工作室仓库未声明许可，因此其代码可读，但未授权复用。
- **非常年轻，且未经审核。** 提示库只有一位贡献者、2 颗星，创建于 2026 年 11 月 15 日；工作室创建于 2026 年 11 月 26 日，有 8 次提交、2 颗星。两者都没有发布任何版本。采用数据为 2026 年 11 月 28 日读取的值。
- **依赖模型。** 工作室的输出质量取决于模型返回的 JSON；格式错误的回复和不合适的理论选择都会原样落进外壳。
