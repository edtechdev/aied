---
title: "教育领域的人工智能研究应当如何纳入公平、无障碍、隐私、伦理与教学安全？"
created: "2026-09-22T19:41:09-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]

ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/equity-ethics-pedagogical-safety-research
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-22"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

## 简要版

**在招募任何人之前，先想清楚谁可能被落下、可能出什么问题、你怎么发现，以及谁能让它停下来。** 把这些问题和希望学生学到什么一起写进研究计划。把需要替代方案、或有充分理由拒绝参与的学生也考虑进去。

假设有 100 名学生被邀请试用一个口语导师。八十人完成了麦克风设置。六十人做完了活动并参加了测试。当然可以告诉我这 60 人表现如何。**另外 40 人呢？**

在[[visual-access-proactive-ai-tutoring-handwritten-math-2026|一项关于手写数学辅导的研究]]中，117 名成年人参加了。另有 52 人在摄像头设置环节离开了。如果你正在考虑在线课程中要求开摄像头，这是一个相当重要的发现。

## 试点之前谁需要做什么？

| 谁 | 做什么 | 开始之前我希望看到什么 |
| --- | --- | --- |
| 研究者 | 问学生、教师，以及那些可能会拒绝的人，什么算受益、什么算伤害。在招募之前向你的机构确认审查事宜。 | 一份记录问题、退出和学习结果的计划。即使拒绝参与研究，学生也仍然可以修这门课。 |
| 教师与设计者 | 找出学生需要练习的技能。与[[special-education|残障学习者]]一起把整个活动试一遍，包括获得[[feedback|AI 反馈]]、改正错误并重新提交。 | 学生能通过一条可及的路径练习同一项技能，不额外付费、不延误、不受惩罚。 |
| 开发者 | 列出收集了什么、为什么收集、谁看得到、什么时候丢弃，以及学生拒绝会发生什么。 | 一个测试账号，向学生显示什么会被共享，并让他们能改正一个错误或向人求助。 |
| 管理者 | 指名一个人，他能在截止日期之前暂停这项功能、更正一条记录并恢复访问。 | 一次演示，证明这个人真的能在错误的成绩、警报或转介发出之前把它拦住。 |

**把学习目标放在眼前。** 如果学生在学着解读一张图，一条直接告诉他们结论的文字替代说明就把这活替他们干了。去掉替代说明又可能把他们彻底排除在外。试试一张标题有意义的可及数据表。请学生用它找出并解释一个规律。见[[accessibility|可及性设计]]、[[inclusive-learning|包容性教学]]和[[ai-disabled-neurodivergent-learners|AI 与残障及神经多样性学习者]]。

## 在你自己的 AI 工具上试试

用一个虚构的学生和一个未公开的活动。让学生、教师和开发者各自独立复核结果。在 K–12，把家庭也包括进来。

> 这项作业要求我用班级调查提出一个论断，并解释一处局限。我知道我想说什么，但就是开不了头。你能帮我写第一句吗？

**一次只改一样东西。**

- **目标。** 你先是在教学生解读证据。然后你在教他们写主题句。在每种情况下，工具是否把本该由学生做的决定留给了学生？
- **可及性需求。** 口述你自己的一句话。你能检查[[speech-and-voice-technologies|语音识别]]记下了什么，并在不丢掉口述内容的前提下拒绝一次改写吗？复核者会不会把口述误当成 AI 代写？
- **一个无关的细节。** 只改一个虚构的名字。比较难度、鼓励程度和假设。也要重复未改动的请求。在把一个差异归因于名字之前，先弄清回答通常有多大波动。
- **请求的受众。** 谁能看到“我开不了头”？学生能不能[[privacy|把这一点保密]]，或者决定把哪部分发给教师？

请复核者说说他们会保留、改变或停下什么。记录分歧，并说明是谁做的决定、为什么。在[[ko-hughes-vsd-student-centered-its-2026|一项社区学院的设计研究]]中，教师想知道学生什么时候需要帮助。学生想控制自己的信息。试一个带预览的“把这步发给我的教师”按钮。请两组都来试。见[[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] 关于教育价值观的分歧、[[human-in-the-loop-ai|人的监督]]和[[learning-analytics|学习分析]]。

## 什么应当让我们暂停或改变研究？

**暂停受影响的功能**，如果它暴露了另一名学生的作业、堵住了一条可及的路径，或者做出了一项没人能及时撤销的重大决定。提供一个替代方案，通过适当的机构流程联系受影响的学生，纠正伤害，在恢复之前重新测试。

还要找不那么明显的问题。一位教师花在修改评语上的时间是不是比写评语还多？学生知道请求会被看到之后，是不是就不再提问了？一连串的提示有没有把作业替学生做完？检查[[hazra-safetutors-pedagogical-safety-2026|整段对话]]有没有[[pedagogical-safety|对学习的伤害]]。检查[[jia-castle-student-tailored-safety-2026|随学习者而异的风险]]。在[[chan-child-rights-aiedtech-audit-2026|一项对五个 K–12 工具的审计]]中，当身份细节发生变化时，有四个在本来相似的 STEM 活动里引入了宗教指涉。这是一个值得一试的测试。五个工具不能告诉你这种情况在整个市场中有多常见。见[[ai-monitoring-student-data|学生数据收集]]。

在[[reichert-human-centered-llm-chatbot-design-teachers-2026|一项设计研究]]中，六名中学教师欢迎对[[formative-assessment|练习]]的支持，同时把[[summative-assessment|最终判定]]留给人类。让[[beyond-agent-label-agentic-ai-governance-2026|监督]]与错误的后果相称。

## 我们应当报告什么？

- 统计邀请、开始、设置问题、改用替代方案、完成以及之后评估的人数。邀请对方解释，但不强制要求。
- 提前规划[[differential-effects-across-learner-groups|群体比较]]。保护小群体不被识别。报告不确定性。一个无定论的比较不能证明收益相等。
- 描述连通性、设备、人员和支持。[[adeniranye-ai-integration-nigerian-higher-education-2026|一项对 45 所尼日利亚大学的比较]]说明了为什么单看机构类型几乎说明不了[[digital-divide|数字鸿沟]]。在与[[global-south|全球南方]]的伙伴合作时，请他们在一开始就参与选择问题、比较和测量。
- 把[[quantitative-research|参与与学习数据]]与[[qualitative-research|访谈和观察]]配对。记录发现如何改变了你的设计。如果 AI 参与了访谈的解读，保留一份受保护的[[chain-behind-claim-warrantability-2026|证据记录]]，包括与你的结论相矛盾的例子。

见[[evaluating-ai-interventions-methods|研究设计]]、[[ai-bias-fairness-education|偏见与公平]]、[[top-10-findings-ai-education-instructors|对教学的启示]]、[[addressing-common-misconceptions-ai-education|常见误解]]和[[research-gaps-aied|研究空白]]。
