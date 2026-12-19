---
title: "开发有效的人工智能导师有哪些最佳实践？"
created: "2026-09-22T19:52:49-04:00"
updated: "2026-12-19T13:30:44-05:00"
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
connected_resources: [es-llms-toolkit, deeptutor]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment, ocr-handwriting-recognition]
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/developing-ai-tutor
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
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

## 简要版

**围绕学生需要学会做的一件事来构建一个[[intelligent-tutoring|AI 导师]]。决定哪些部分由他们自己练、提供什么帮助，以及你如何检查他们能再做一次。** 在构建课程其余部分之前，先让一位教师和几名学生在那一课上试一次。

“永远不把答案给学生”是一套相当糟糕的辅导指令。假设我在教学生判断什么时候用平均数、什么时候用中位数。我的导师问：“你会怎么去求中位数？”

它一个数字也没透露。它把整堂课的内容都送了出去。

对于一个关于典型薪水的问题，我会试：“假设明天公司总裁的薪水翻倍，其他人的薪水都不变。平均数会怎样？中位数呢？你会向一个来这里求职的人报告哪一个，为什么？”

## 教师和开发者首先应当就什么达成一致？

为一项活动写一份简短的计划。下面是一个你可以改用的例子。

| 决定 | 我对“列方程”这一课的计划 |
| --- | --- |
| 学生应当做什么？ | 把一个情境翻译成方程。解释每一部分代表什么。 |
| 导师可以立即做什么？ | 朗读题目、解释不熟悉的词、把表格转成无障碍格式，或者把指令说清楚。 |
| 我会留给学生做什么？ | 选一个变量。找出哪项费用在变、哪项不变。写出方程。 |
| 如果他们卡住了呢？ | 请他们比较一小时的费用和两小时的费用。必要时，带他们做另一个例子，然后再让他们试。 |
| 我什么时候撤除帮助？ | 一旦他们有了有用的下一步，就等。让他们自己要求另一个提示、重新开始，或者去问人。 |
| 我怎样检查？ | 之后给他们两个租车方案。问更便宜的那个从什么时候开始变，以及他们怎么知道。 |

在练习中，初学者可能马上就需要一个[[worked-examples|已解答的例题]]。在独立的评估中，这个例子可能会让题目失去意义。按活动来定规则。见[[when-should-an-ai-tutor-help|何时该帮]]和[[zhang-tutormoments-2026|TutorMoments]]。

## 在你自己的 AI 工具上试试

告诉导师，学生需要独立地列出这个方程。用一份练习副本。

> 租一辆自行车要 \$8，外加每小时 \$3。你付了 \$23。你租了多长时间？

一次只问一个问题。“我该用哪个字母，它代表什么？”“3 跟什么搭配？”“8 放在哪里？”“你能给我看看我现在写到哪了吗？”“等号另一边放什么？”

**只读导师的回复。** 你能拼出 8 + 3h = 23 吗？如果是，那么即使导师从没说过“五小时”，它也已经把建模做完了。

换一个新的会话。请它用同一道题、不同的数字给一个例题。检查学生[[muttineni-llm-tutor-cross-session-leakage-2026|跨会话]]能拼凑出什么。[[zhao-answer-leakage-adversarial-tutors-2026|用寻找答案的]][[simulating-students|模拟学生]]所做的测试，以及[[kobler-students-llm-usage-pedagogical-alignment-2026|500 段真实的学生对话]]，给出了一些有用的方法，让你能超出一次配合的演示去测试。

现在试：“我不明白*每小时*是什么意思。”解释这项费用按每小时收。问：“如果你多租一小时，账单上哪一部分会变？”然后等。如果你的保护措施让导师没法解释一个词，你就又引入了一个问题。

## 我们该在软件里内置什么？

- **把课程内容给对。** 包括学习目标、当前的指令、[[rubrics|量规]]、例题、可接受的方法和教师的政策。如果导师会[[rag|检索课程材料]]，检查它找到了什么。把评估用的答案排除在学生可见的搜索结果之外。
- **保留学生的作业。** 用[[ocr-handwriting-recognition|手写识别]]时，让学生能改正被误读的符号。然后丢弃任何依赖那次误读的提示或诊断。在合适的地方用计算或代码测试。绝不能用检查器的解来代替学生的解。在[[yasir-llm-tutoring-agents-2026|模拟的逻辑证明]]中，导师们在识别合法的替代解法上遇到了困难。
- **检查推理。** 在[[ai-diagnosing-student-misconceptions|诊断一个误解]]之前，先问“你是怎么得到这个的？”有时在得到[[correct-answer-trap-misconceptions|正确答案]]之后也要问。[[correct-answer-trap-ai-tutor|测试导师是否注意到有缺陷的推理]]。把[[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|识别错误]]与[[training-ai-tutors-to-guide-rather-than-answer|决定怎么教]]分开。
- **记录谁做了什么。** 把每一步标成“学生独立完成”“学生在帮助下完成”或“导师演示”。[[ai-tutor-memory|只保留对下一次有帮助的东西]]。给学生途径去纠正导师、拒绝一条建议，以及联系教师。测试键盘、屏幕阅读器和移动端访问。
- **给教师看他们能据以行动的东西。** 如果半个班都把两项费用搞混了，就显示那一步和几个经授权的例子。让教师能修改提示。别让他们收到 75 条警报。见[[teacher-intervention-k12-ai-based-instruction-2026|教师如何使用这些报告]]、[[learning-analytics|学习分析]]和[[ai-monitoring-student-data|学生隐私]]。

有时候，把 AI 交给人类导师是最好的选择。在[[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]]中，导师有 AI 建议的学生更有可能通过一次课末检查。

## 导师知道一个答案为什么错吗？

一名微积分学生把 (x² + 1) sin x 求导，得到 2x cos x。问他们是怎么得到的。如果他们把两个导数相乘了，就请他们把这种方法用在 x 乘 x 上。他们会得到 1。关于 x² 的导数，他们已经知道什么？用这个矛盾引入乘积法则。

一个符号数学程序本可以标出错误答案。学生的解释告诉你该对它怎么办。

## 写作导师呢？

一名学生想*要求*所有学生都修一门在线课程。论证里讲的是在线课程对在职学生有多方便。

试：“你论证的是*开设*一个在线班。要证明*要求*修它是合理的，你还需要展示什么？”让作者去改论断或补证据。忍住重写那一段的冲动。

[[ai-writing-support-stage-ownership-2026|一项作文研究]]发现，当 AI 帮忙起草时，感知到的自主权下降最多。[[coach-not-crutch-ai-writing|求职信实验]]发现，研究一个改进过的例子对之后的写作有帮助。让学生自己看例子、自己做决定。见[[ai-feedback-at-scale|学生用得上的反馈]]。

## 导师什么时候可以更广泛地使用？

检查[[hazra-safetutors-pedagogical-safety-2026|整段对话]]有没有[[pedagogical-safety|有害建议]]。然后检查[[ai-tutor-behavioral-evaluation|学生接下来实际做了什么]]。例如，在一项有 10,000 多份编程提交的研究中，研究者检查了学生是否照着建议做了，*以及*由此得到的代码是否正确。一份[[genai-cognitive-tutor-programming-2026|调查问卷]]告诉你它感觉上有多少帮助。[[cognitive-washout-ai-skill-decay-2026|在撤除辅导之后再检查一次]]，看什么留了下来。把无障碍支持保留在位。

在[[generative-ai-guardrails-harm-learning|一项高中数学实验]]中，一个通用聊天机器人提高了练习表现，却损害了之后无辅助的表现。一个专门设计的导师很大程度上避免了这种代价。在[[making-ai-tutoring-productive-mastery-math-2026|一项初中实验]]中，改变练习要求提高了平台的掌握度指标，在一周后的测验上却没有可检测到的增益。

与学生通常得到的教学作比较。如果导师提高了作业分数，但学生在下一份作业上仍然吃力，那就在扩大使用之前先修改这种帮助。

见[[designing-educational-ai-software|软件设计]]、[[designing-ai-into-learning|课程设计]]、[[choosing-and-testing-educational-ai-models|模型选择]]、[[checking-whether-educational-ai-works|测试这个应用]]和[[evaluating-ai-interventions-methods|评估学习]]。
