---
title: "Master Instructional Design"
created: "2026-09-24T05:08:48-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一个 Claude 技能，将一位资深教学设计者的方法论打包为十五种参与模式与三十一份按需加载的参考文件，覆盖学习与发展的完整领域。"
url: https://github.com/narosemena/master-instructional-design
source_code: https://github.com/narosemena/master-instructional-design
author: "Norman Arosemena"
author_url: https://www.linkedin.com/in/normanarosemena/
resource_type: [agent skill]
access: [free]
license: "CC BY-NC-ND 4.0"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking]
pedagogy: [professional-training, online-teaching-and-learning]
technology: [generative-ai, prompt-engineering]
ethics: [universal-design-for-learning, inclusive-learning]
assessment: [assessment, feedback]
audience: [instructional designers, faculty developers, administrators]
level: [adult learning, higher ed]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
contributors: [editor]
translation_of: resources/master-instructional-design
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
connected_concepts: [learning-design, design-thinking, professional-training, online-teaching-and-learning, assessment, generative-ai, universal-design-for-learning, ai-literacy]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**Master Instructional Design** 是一个把一线实践者的方法论打包为按需顾问的 Claude 技能：十五种参与模式、三十一份仅在相关时才加载的参考文件，以及一套涵盖一致性（alignment）、以学习者为中心、认知负荷、练习与迁移、反馈质量、参与度、视觉设计、包容性和顾问姿态九个维度的审计框架。它覆盖的是学习与发展的完整领域，而不只是课程设计——从需求与任务分析，到用 Storyline、Rise 和 Captivate 进行 eLearning 制作、引导与虚拟工作坊设计、学习者体验设计、学习与发展团队的敏捷实践、基于柯氏四级评估（Kirkpatrick's levels）与菲利普斯投资回报率（Phillips ROI）的[[assessment|评估规划]]，直至面向首席学习官的组织学习战略。它的参考文件还收录了该领域的学术经典，并且能在动笔之前先对项目做出诊断，进而生成填充完整的产出物，如引导师手册、一致性矩阵与内容审计。

该技能附带一套支撑脚手架：两个子代理，一个负责需求访谈，一个负责[[assessment|评估]]架构；若干钩子，将每条提示路由到相应的参考文件，并防止自身文件被误改；跨会话的项目记忆；以及可选的 Perplexity、Google Drive 与 Notion 连接器，各自使用读者自己的凭据。它可以作为上传的技能安装到 Claude Projects 中，也可以通过把技能、钩子和代理复制到项目配置中，安装到 Claude Code 里。

## 术语与注意事项

该技能的许可是 Creative Commons BY-NC-ND 4.0，而作者明确说明的条款对多数机构读者很重要：个人非商业性学习与专业发展欢迎使用，而商业使用、再分发和白标化（white-labeling）则需要商业许可。仓库报告其在作者自设的十个挑战中获得 320 分中的 314 分——这是作者本人的评估而非独立第三方评估，并且同一位作者还出售围绕该框架的咨询与工作坊服务。该项目被描述为与作者雇主无关的个人项目，其最后一次提交时间为 2026 年 4 月。
