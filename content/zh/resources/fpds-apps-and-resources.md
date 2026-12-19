---
title: "FPDS Apps and Resources"
created: "2026-09-25T18:48:15-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "希尔斯伯勒学院（Hillsborough College）教师专业发展服务（Faculty Professional Development Services）的公开资源页，将其人工智能设计教练、Canvas 课程与无障碍指南集中在一处。"
url: https://fpdshc.github.io/apps/
source_code: https://github.com/fpdshc/apps
author: "Faculty Professional Development Services at Hillsborough College"
resource_type: [collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-10-24"
foundations: [learning-design, educational-development, ai-literacy]
pedagogy: [online-teaching-and-learning]
technology: [generative-ai, open-source]
ethics: [accessibility, universal-design-for-learning]
assessment: [academic-integrity]
audience: [instructors, faculty developers, instructional designers]
level: [higher ed]
confidence: high
connected_resources: [eduprompts, gemini-notebook, liascript, vibe-coding-center]
contributors: [editor]
translation_of: resources/fpds-apps-and-resources
source_updated: "2026-12-17T17:48:32-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: meituan/longcat-2.5-preview:free
    role: revision
    date: "2026-10-24"
    agent: hermes-agent
connected_concepts: [academic-integrity, learning-design, generative-ai, accessibility, educational-development, online-teaching-and-learning, ai-literacy]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**FPDS Apps and Resources** 是希尔斯伯勒学院教师专业发展服务（Faculty Professional Development Services）所构建与筛选的教学工具的公开枢纽。二十条条目归入四个栏目——人工智能、无障碍、教学与特定学科应用——每一条都会直接打开对应的工具本身。

## 你能用它做什么

人工智能栏目收录了 AI 时代的作业设计教练（AI-Era Assignment Design Coach），它同时提供 Gemini 笔记本、Playlab 版本与一份非人工智能版作业单，并把作业视为需要权衡的事，而不是必须做到「防人工智能」；AI 素养设计教练（AI Literacy Design Coach），帮助教师把[[ai-literacy|AI 素养]]融入自己的课程；面向学生的学业习惯教练（Academic Habits Coach）；一门现成的 AI 素养材料 Canvas 课程；自定进度的 AI 动物园（AI Petting Zoo）导览；以及本知识库。无障碍栏目以该办公室自建的 Canvas 清单为首：它先问「你手头有什么」，再依次带你检查页面、图片、文档、演示文稿、PDF、视频与链接，最后做一次整门课程范围的通查；旁边还有学院出版的 Pressbooks 书籍《Digital Accessibility for Teaching and Learning》（[[universal-design-for-learning|数字无障碍]]）与一个为图片撰写替代文字的 Gemini Gem。教学栏目汇集了 AI 教学教练（AI Teaching Coach），它把影响学生学习成效的障碍与基于证据的策略配对；一项公平教学审计（Equitable Teaching Audit）Gemini 技能，源自一个「重新想象 UDL」（Reimagining UDL）Gemini 笔记本，会询问教材、学生、节奏、LMS 与 AI 使用权，然后给出具体的调整；一项在线模块设计器（Online Module Designer）Gemini 技能，运用逆向设计（Backward Design）与循证实践，从目标与评估一路规划到 Canvas 活动，设计出一个在线模块；一门面向[[online-teaching-and-learning|Canvas 教学]]的手册式课程；一套可复制进自己课程的入门工具包；一门附带现成 Canvas 组件的循证教学策略课程；以及一份在线教学清单。第四个栏目「特定学科应用」（Discipline-specific apps）收录与特定课程挂钩的浏览器工具：Make Learning Yours，一门大学成功课程用的私密反思活动；临床领导力胜任力框架（Clinical Leadership Competency Framework）自评；Family Futures 社会学模拟；以及季节性的 Holiday Window 问候。这个枢纽本身就是一个静态的、靠「氛围编程」搭起来的网站——[Vibe-Coding Center](/aied/resources/vibe-coding-center/) 为自行搭建的教师记录的那种模式：GitHub Pages 上的纯 HTML、CSS 与 JavaScript，没有服务器，仓库以 MIT 许可发布，院系可以复制。

## 适用对象

希尔斯伯勒学院的教师与[[educational-development|教师发展]]工作人员，以及其他院校中希望参考小型教师发展站点的教师：该站由一组静态页面构成，可以复制而非从零重建。

## 说明与注意事项

浏览该站点无需账户，它链接的 Canvas 课程与清单文档同样公开。Playlab 教练、Gemini Gem 与技能，以及 Gemini 笔记本属于第三方服务，使用它们需要账户。这些条目卡片由仓库中的 `apps.json` 渲染，因此完整列表依赖 JavaScript，而禁用脚本时的备用列表只列出二十条中的十二条；短链接 `tinyurl.com/fpdapps` 与页首的二维码可在手机上打开该页。仓库作为软件采用 MIT 许可，而它链接的指南各有自己的许可，其中那本 Pressbooks 书籍采用非商业性知识共享许可。该办公室维护这些页面时并无发布周期，因此内容会随时变动且不另行通知。
