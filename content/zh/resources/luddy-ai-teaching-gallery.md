---
title: "Luddy AI 教学画廊"
type: resource
summary: "Akesha Horton 为 Indiana University 的 Luddy 学院师生汇编的 AI 教学工具索引：一个课程审查顾问、一个结构化的 AI 回复活动、十一个 Canvas 插件、一个为期六个月的教师项目，以及若干教师指南，每一项都有在线页面，多数还附带源代码。"
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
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

**Luddy AI 教学画廊** 是 Akesha Horton 为 Indiana University 的 Luddy 信息学、计算与工程学院师生汇编的 AI 工作索引。其中混合了在运行的项目、可用的工具、原型和个人项目，而教学相关的部分才是读者可以拿来使用的部分。每一项都会打开一个在线页面，多数工具以独立仓库的形式发布在 [github.com/akesha](https://github.com/akesha) 下，而不是从画廊本身链接过去。

## 你可以用它做什么

对课程设计而言最强的一项是 **Luddy Course Coach**（[course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)），一个 AI 顾问，能在约 45 分钟内审查一门课程。它把每个计分项归入 *Bedrock*——学生必须独立完成的工作——和 *Signature*——AI 作为协作者的工作——再逐项评估被 AI 替代的风险。它用一个"偷懒的" AI 和一个精明的学生来压力测试大型项目，最后给出一份战略审查报告，其中为每项作业备好可直接粘贴的 AI 使用状态表述。页面说明每一项成绩都由人签字确认，不使用任何 AI 检测器，并且在该校的数据规则内运行。

**DAIL**（[akesha.github.io/dail](https://akesha.github.io/dail/)）是面向学生的对应版本：对一条 AI 回复进行结构化审查，学习者先陈述自己的答案，构建一个经过斟酌的 [[prompt-engineering|提示词]]，标出输出中正确与错误之处，为其打分，然后修订。它导出一份"AI 使用记录"，载明学习者接受了什么、拒绝了什么，这使它成为一份[[process-oriented-assessment|过程]]记录而不是一个分数，也是通往 [[ai-literacy|AI 素养]] 的一条具体路径。

**Canvas 插件**画廊（[akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/)，源代码：[akesha/canvasplugins](https://github.com/akesha/canvasplugins)）收录十一个单文件 HTML 工具——周计划、工作流图、冲刺看板、估算校准、复盘。每个工具都根据学生输入的内容计算一些结果，并在工作仍可改变时把结果交还给学生，而且每个工具都不在学生浏览器之外存储任何内容。

教师一侧包括 **100 Days of #AIinED**（[akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/)，源代码：[akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)），这是一个从十月到次年三月、为期六个月的[[educational-development|教师学习项目]]，四月有展示活动，它把有依据地决定*不*使用 AI 也算作一种正确的结业方式。旁边还有三份指南：一份内置问答助手的实地指南、一个面向计算机专业教师的证据中心，以及一份回顾 176 篇教学博客文章的复盘。

学生工具包括面向职业对话的 AI 角色扮演练习（[akesha/scenario](https://github.com/akesha/scenario)）、一个被设计成拒绝给出答案的辅导工具，以及关于终端和 Git 的浏览器内教程。

## 它面向谁

正在决定 AI 在一门课程中应触及哪些环节的教师和[[learning-design|教学设计]]者，以及在运行群体项目而非一小时工作坊的教师发展人员。学生工具适合这样的课程：目标是就 AI 输出作出[[evaluative-judgment|判断]]，而不是熟练使用某个模型。

## 备注与注意事项

- **这是展示，不是产品线。** 画廊自己就这么说：有些是在运行的项目，有些是可用的工具，有些是带模拟数据的原型。同一页面上的塔罗应用、愿景板和音乐视频属于个人作品。
- **没有许可证，几乎无人采用。** 截至 2026-11-28 查看时，这些教育类仓库未声明许可证，也没有任何星标；该账号下只有一个仓库采用 MIT。公开代码可以阅读，但未获准复用。
- **一位设计者的作品集。** 这不是一个有支持渠道的维护型生态，各项之间从已发布的工具到原型不等。
- **合规性说法出自作者。** "WCAG 2.2 AA""符合 IU 数据政策"和"永远不用 AI 检测器"出现在页面上；没有一项经过独立审计。
- **Course Coach 给的是建议，不是证据。** 它无法表明重新设计能改善学习，其建议也继承了所附[[assessment|评估]]材料的说法。
- **部分项目受限。** Syllabus Studio 需要 IU 登录，因此校外的读者只能看到描述。
