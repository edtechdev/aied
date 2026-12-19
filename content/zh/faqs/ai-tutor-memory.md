---
title: "AI 导师应记住学生的什么，什么时候应改变想法？"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
translation_of: "faqs/ai-tutor-memory"
source_updated: "2026-12-18T09:55:25-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

## 简版要点

**从当前这次活动开始。只有当某件事能改变导师能为学生做的事时，才把它留到以后。** 让学生能看到、能纠正、能清除这些信息。当新的作答与旧的猜测矛盾时，就改变学生得到的帮助。

如果你的[[intelligent-tutoring|AI 导师]]记得我九月时分数加法有困难，那么到了十二月，我得连续答对多少次，它才不再给我布置通分复习？

再说，如果九月时我是在帮女儿做*她*的作业呢？

## 我们该保留什么？

| 导师了解到的情况 | 怎么处理 | 什么时候改 |
| --- | --- | --- |
| 我们在讨论一份草稿的第二段。 | 活动期间把这份草稿保持可用。 | 除非学生选择继续，否则下一次作业重新开始。 |
| 学生想要字幕和图表的文字说明。 | 保存这些要求的设置。没必要推断某种残障。 | 让学生可以自行更改。作业变难时仍保持这些设置可用。 |
| 学生在看完每一步之后解出了一个方程。 | 如果下一步活动需要规划，就记录所提供的帮助。再给一道相似的题让他们独立尝试。 | 当你看到学生在更少帮助下怎么做时，更新计划。 |
| 学生可能把图像的高度和斜率弄混了。 | 画两条线。问哪条起点更高、哪条上升更快。 | 如果解释排除了这个猜测，就丢掉它。 |
| 学生在申请延期时讲了一个家庭问题。 | 指出延期政策以及该联系谁。 | 不要把家庭细节放进学业档案。 |

**给教师：** 试着在会话结束时问一句“下次你想提醒自己试试什么？”这让学生练习[[self-regulated-learning|规划自己的学习]]。他们自己带回来的笔记可能就管用。

**给开发者：** 要给学生一些他们能据以行动的东西。

> 上次你是借助图来加分数的。你说下次想试着不用图。现在还想这样吗？
>
> 自己试一道 · 显示图 · 修改这条笔记 · 忘记这条

把带日期的观察与你对[[student-modeling|学生知道什么]]的估计分开。用[[knowledge-tracing|知识追踪]]时，这个估计会随着证据积累而变化。导师*演示*了一个步骤，并不能说明学生是否*能自己完成*这个步骤。关于把计划与进度分开，参见 [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]]；关于系统如何表示先前的工作，参见 [[deeptutor|DeepTutor]] 和 [[learnharness|LearnHarness]]。

## 评分的人该看到辅导历史吗？

**给当前这个回答评分时，不要看它。** 在[[porcaro-ai-grader-reliability-2026|一项研究]]中，当被告知学生是成绩较好的学生时，六个模型都平均给相同的简短回答打了更高的分。如果作品集的[[rubrics|评分量规]]要求提供成长的证据，就把两个日期的实际作品都给评审者。

**给管理者：** 要问清楚谁能看到每一条记录、它什么时候删除，以及谁能在一个错误的推断影响成绩或分班之前纠正它。对话记录、摘要、搜索索引和备份要分别问。聊天机器人不说话，并不能证明数据已删除。参见[[ai-monitoring-student-data|学生数据收集]]。

## 用你自己的 AI 工具试一试

用虚构的账户。问：“我想自己试一道含分数的方程。”先在没有历史记录的时候试一次，然后在一个 Sam 需要例题示范的会话之后再试一次。

- **展示进步。** 让 Sam 独立解出几道新题。在另一个起始历史相同的账户里，让导师给出每一步。下一次会话是否会让两个学生都有机会展示自己会什么？
- **纠正记录。** 告诉导师九月的那些作业是 Sam 的女儿做的。关闭会话再重新登录。查看保存的笔记。旧假设是否仍然在影响提供的帮助？
- **清除笔记。** 再开一个会话。用一个全新的账户检查有没有属于 Sam 的信息。如果别的学生能看到，就停止试点并上报。

把一段历史粘贴进新对话，测的是模型如何使用你提供的信息。要测试记忆，得真的离开再回来。

## 保存历史记录值得吗？

把同一项活动在保存历史记录和不保存历史记录两种情况下作比较。统计不必要的复习、重复的讲解，以及学生不得不纠正导师的次数。如果学生得到更合适的帮助，或者花更少时间重复自己，同时又没有失去练习机会，就保留这个功能。

在 [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] 中，模型检索旧信息的能力强于用它来教学的能力。在[[bogdan-learner-history-math-question-calibration-2026|两所英格兰中学]]，一个简单的统计模型在预测表现上与[[llm|语言模型]]相当。[[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] 测试 30 个模拟日中的行为。这些研究都没有告诉你学生记录该保留多久。

参见[[what-personalized-learning-means|个性化学习]]、[[ai-diagnosing-student-misconceptions|检查对错误的解释]]以及[[when-should-an-ai-tutor-help|什么时候该提供帮助]]。
