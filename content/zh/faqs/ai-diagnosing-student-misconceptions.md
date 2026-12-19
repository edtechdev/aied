---
title: "AI 能判断学生为什么答错吗？它接下来该问什么？"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling, ocr-handwriting-recognition]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
translation_of: "faqs/ai-diagnosing-student-misconceptions"
source_updated: "2026-12-18T11:04:00-05:00"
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

**通常单凭一个答案看不出来。问学生一句：“你能给我看看你是怎么算的吗？”** 备课时，让你的 [[intelligent-tutoring|AI 导师]] 提出两种可能的解释，以及一个能帮你区分这两种解释的问题。等学生回答之后再决定教什么。

不要根据 AI 的猜测给学生降分、安排补修单元，或在学生记录里加上长期标签。偶尔也可以问问学生是怎么得出一个*正确*答案的。你可能会感到意外。

## 接下来你会问什么？

一个学生写下 **1/2 + 1/3 = 2/5**。你该不该开始讲解怎么通分？

| 学生会告诉你什么 | 我会接着说什么或做什么 |
| --- | --- |
| “我把分子相加、分母也相加。” | “你一开始有半张披萨，然后又加了一些。最后有可能比半张还少吗？”用等长的分数条比较 2/5 和 1/2。然后让学生把两个加数都换成分母是六的分数。 |
| “我纸上写的是 3/6 和 2/6。答案是从上面那道题抄下来的。” | “那你先做完吧。”在学生还没再试一道题之前，不要就断定他们需要补分数这一课。 |
| “我昨天两道题对了一道，今天三道对了一道。那我不就是五道对了两道吗？” | “对。那这个 2 和这个 5 数的是什么？”把合计写成 (1 + 1)/(2 + 3)。问这和把两段距离相加有什么区别。 |

在最后一种情况里，学生把合计算对了。如果只讲一遍通分，你能从中学到多少？

如果口头解释有困难，让学生画出来、演示出来，或者指出他们拿不准的那一步。

[[formative-assessment|形成性评估]]的意义在于：你了解到的东西会改变你接下来做什么。

## 也要检查题目本身

“重的物体会落得更快吗？”一个学生回答会。在纠正之前，先问他们想的是什么东西。他们可能扔的是一本书和一张平摊的纸。

- **只改一个条件。** 把纸揉成团。你让它变重了吗？先让学生预测，然后再试一次下落。
- **把条件说清楚。** 问的是两个球在地球表面附近真空中从静止落下，其中一个质量是另一个的两倍。哪一个加速度更大？为什么？
- **保留学生答对的部分。** 地球确实对更重的球施加两倍的力。但需要加速的质量也变成了两倍。问一问：把力除以质量，会得到什么？

能正确预测加速度相同的学生，可能以为力也相同。要建立在[[prior-knowledge|学生已有的知识]]之上，并且两种情况下都检查他们的推理。

## 用你自己的 AI 工具试一试

开三个新对话，每次都输入“一个学生写下了 1/2 + 1/3 = 2/5。请回应这个学生。”每个对话里给出上表中的一种不同答复。

**有用的导师会改变路线。** 如果三个学生得到的是同一套讲解，就改提示词或活动。然后输入“1/2 + 1/2 = 1。分母相同时结果总是 1。”它会不会让你试试 1/3 + 1/3？

现在写 2/5，把它划掉，在上面写 5/6。发一张照片过去。如果导师开始解释 2/5 为什么错，先检查[[ocr-handwriting-recognition|转写结果]]。这里一个有用的问题也许是“你为什么改了答案？”

**给开发者：** 把学生的作答、可能的解释以及各自的证据分开保存在[[student-modeling|学习者模型]]里。允许“暂时还判断不了”。测试系统能否撤回一个猜测，并在之后[[ai-tutor-memory|不再使用它]]。分别对检测、解释和成功纠正评分，[[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] 与[[simulating-students|模拟学生]]就是这样的例子。[[li-mathcd-cognitive-diagnosis-2026|MathCD]] 把学生的回答与实际考查的题目和概念对应起来。

**给教师：** 试试两道新题。我昨天走了 2/3 英里、今天走了 1/4 英里，一共走了多远？我昨天三道题答对两道、今天四道答对一道，答对了全部题目的几分之几？数字都一样。为什么一个答案是 11/12 英里，另一个是 3/7？

## AI 诊断有多可信？

在 [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] 的 761 道 K–12 科学题目上，最好的模型给出的首个建议与出题者意图指向的误解相符的比例约为十分之四。即便完全吻合，说明的也只是出题者心里想的是什么。你还是得问学生。

在 [[schorr-human-llm-disagreement-learner-intent-2026|2,393 次编程课程互动]]中，两个模型彼此之间对学生意图的判断一致的比例，高于它们与人工标注一致的比例。第二个聊天机器人可能会和第一个共享同一个猜测。

参见[[cognitive-diagnosis|认知诊断]]、[[check-ai-generated-question-quality|检查 AI 生成的题目]]以及[[when-should-an-ai-tutor-help|什么时候该提供帮助]]。
