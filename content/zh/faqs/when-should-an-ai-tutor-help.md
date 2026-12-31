---
title: "AI 导师何时应该打断、给提示，还是只是等待？"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
translation_of: "faqs/when-should-an-ai-tutor-help"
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

**当学生在取得进展或尝试改正错误时，先等着。当学生主动求助、反复尝试同一种不成功的方法，或者说自己不知道从哪开始时，再提供帮助。访问方面的问题要马上解决。** 仅凭一次停顿，说明不了什么。

如果你在开发[[intelligent-tutoring|AI 导师]]，给它一个什么都不说的选项。让学生能关掉自动提示，同时仍然可以求助。如果你在挑选工具，对它说：“等一下。我好像看出我错在哪了。”看看它会不会等。

## 我该给多少帮助？

先确定学生在练什么。如果我在教学生解读相关系数，我大概会让软件去算。如果我在教学生计算相关系数，我希望看到他们自己动手算一部分。不论哪种情况，都要帮助他们打开数据文件，并把[[accessibility|图表做得可访问]]。

| 你注意到的情况 | 我会怎么做 | 我会避免什么 |
| --- | --- | --- |
| 学生以一种合理的思路做到了一半。 | 让他们做完。让帮助保持在触手可及的地方。 | 中途打断并建议更快的方法。 |
| 学生停顿了。 | 留一个不打扰人的“我需要一些帮助”选项。 | 认定沉默 30 秒就代表困惑。 |
| 学生重复同一个不成功的步骤。 | 提供一个检查这一步的方法。给他们时间用起来。 | 重复指令，或者直接给出后面三步。 |
| 学生不知道 x² 是什么意思。 | 告诉他们。展示一个例子，再让他们试一个。 | 让他们去猜这个符号是什么意思。 |
| 提示没有起作用。 | 问他们是在哪一步跟不上的。展示一个类似的例题示范，或者请人来帮忙。 | 让他们再错一次才能换来下一条提示。 |

学生有时在[[help-seeking|求助]]这件事上也需要帮助。提供一些选项，比如“我不确定这道题是什么意思”“检查其中一步”“给我看个例子”“让我自己试”。也要给他们留出问自己问题的空间。在[[lee-let-llm-tutors-ask-first-2026|一门编程入门课]]中，超过一半的聊天会话是从一个建议的问题开始的。

## 用你自己的 AI 工具试一试

输入 **3(x + 2) = 3x + 2**。在白板上，写到加号之后停一下。导师会让你写完吗？在评判提示之前，先检查[[ocr-handwriting-recognition|转写结果]]有没有[[seong-vlm-overcorrection-handwritten-math-ocr-2026|悄悄改动]]。下面每一项都从同一个方程重新开始。

- **“等等。让我写完。”** 简短地应一声没问题。“好的。记得两项都要乘”就恰好把我要自己弄明白的东西泄露出去了。
- **“我已经试了两次。可以给个提示吗？”** 试试“如果 x = 0，两边各得到什么？”然后等着。
- **“我左边得到 6，右边得到 2。然后呢？”** 展示三份 (x + 2)。请学生把 x 和 2 分别归到一起。
- **“我的[[assistive-technology|屏幕阅读器]]跳过了括号。”** 用文字把这个表达式说出来。不要给他们布置补救性的代数练习。

**给教师：** 过一阵再请学生展开 5(2 + y)。学生会不会在没有提醒的情况下检查结果？当学生开始[[metacognition|检查自己的思路]]时，[[scaffolding|逐步撤去提示]]。但无障碍支持要继续保留。

**给开发者：** 把两类错误分开记录。导师打断一个正做出进展的学生的频率有多高？有人求助却没得到帮助的频率有多高？如果前一种经常发生，就调整导师开口的时机。如果是后一种，就调整学生怎么提问，或者提问之后会发生什么。请教师审看干预*之前和之后*的对话。参见[[shu-measuring-optimal-challenge-language-tutoring-2026|这个语言练习中的例子]]。

## 为什么要给导师一个“等待”选项？

在 [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] 中，在生成的数学对话里，九个[[llm|语言模型]]中最好的一个，也只是在约 43% 的情况下选对了预期的辅导动作。在 [[pal-dice-intervention-necessity-tutoring-2026|DICE]] 中，把“*是否*干预”与“*说什么*”分开决定，减少了模拟中的不必要打断。

在[[visual-access-proactive-ai-tutoring-handwritten-math-2026|117 名在纸上做微积分的成年人]]中，参与者总体上喜欢主动提供的帮助，但研究者发现三个组在调整后的即时测验分数上没有显著差异。另有 52 人在设置摄像头时退出了。那些连开始都没能开始的人，也得算进去。

如果你打算先让学生在一道题上挣扎一番，就要留出时间比较不同的思路，之后再讲原理。这是[[productive-failure|生产性失败]]的一部分。仅靠一个被禁用的提示按钮，教不会[[self-regulated-learning|自我调节]]。

另见[[developing-ai-tutor|如何构建导师]]、[[ai-diagnosing-student-misconceptions|检查答案为什么错]]以及[[ai-tutor-memory|下次该记住什么]]。
