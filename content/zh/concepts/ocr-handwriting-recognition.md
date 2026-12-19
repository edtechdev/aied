---
title: "OCR 与手写文字识别"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
confidence: medium
technology: [multimodal, intelligent-tutoring, cognitive-diagnosis]
assessment: [automated-assessment, assessment-validity, academic-integrity, feedback]
ethics: [accessibility, assistive-technology, privacy]
methods: [benchmark]
connected_concepts: [multimodal, automated-assessment, assessment-validity, cognitive-diagnosis, intelligent-tutoring, math-education, accessibility, academic-integrity, privacy]
connected_articles: [seong-vlm-overcorrection-handwritten-math-ocr-2026, hans-handwritten-answer-sheet-parsing-2026, gao-homework-in-the-wild-mllm-perception-2026, chowdhury-rubric-grading-handwritten-programming-2026, sun-edu-circuit-hw-handwritten-solutions-2026, llm-cognitive-diagnosis-handwritten-math, visual-access-proactive-ai-tutoring-handwritten-math-2026, penquiry-pen-based-llm-qa-2026, wright-transcription-not-generation-2026, genai-cybersecurity-ocr-multimodal-instruction-2025]
connected_faqs: [choosing-and-testing-educational-ai-models, ai-grading-fairness-reliability, ai-diagnosing-student-misconceptions, developing-ai-tutor, when-should-an-ai-tutor-help, ai-disabled-neurodivergent-learners, ai-monitoring-student-data]
translation_of: "concepts/ocr-handwriting-recognition"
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

> **光学字符识别（OCR）**把一张文字图片转成可搜索、可编辑或可朗读的文本。**手写识别**让学生可以在纸上或数字白板上作答，无需把写下的内容打出来，就能获得[[feedback|反馈]]。如果软件漏掉了一个负号，[[intelligent-tutoring|AI 辅导器]]可能会用接下来十分钟去解释一个学生从未犯过的错误。它也可能在[[seong-vlm-overcorrection-handwritten-math-ocr-2026|抄写时把错误改正过来]]，从而错失提供帮助的机会。**在依据一条评语或一个分数行动之前，先检查软件读到了什么。**

## 值得思考的问题

- 一名学生写下 **3(x + 2) = 3x + 2**。你把它拍成照片，请 AI 工具原样抄写。你预测右边会出现哪个式子？试一试。
- 在一道满分十分的题上，你和 AI 给了同一名学生相同的分数。什么会让你确信，你们认可的是同一份作业？
- 一名学生划掉一个答案，在它上方又写了一个。如果你是评分的人，你想看到哪些部分？如果你是想弄清这名学生是怎样学会解这道题的，又想看到哪些？
- 一名学生可以用屏幕阅读器听一个扫描的章节。你会怎样检查软件是否按正确的顺序读出了两栏？

## 引言

假设你请一位同事把你学生的手写答案打出来，好让你在看不到任何人字迹的情况下评分。打到一半，你发现这位同事一直在改正其中一些答案。你会在修订你的[[rubrics|评分量规]]上多花多少时间？

再看一眼 **3(x + 2) = 3x + 2**。如果软件把右边改成 **3x + 6**，它做对了代数，却把学生的答案弄错了。如果辅导器收到的作业显示学生正确运用了乘法分配律，它为什么还要请学生重新看一遍乘法分配律？

[[seong-vlm-overcorrection-handwritten-math-ocr-2026|Seong 及其同事]]让 15 个[[multimodal|视觉语言模型]]转写手写[[math-education|数学]]时发现了这个问题。即便明确指示不要动其中的错误，也几乎解决不了它。一份转写可能与一页上的几乎每一个字符都对得上，却唯独丢掉了你需要看到的那个字符。

## 软件需要读懂什么？

你可能会见到**手写文本识别（HTR）**这个术语，指把手写内容转换成文本。读一份答题纸至少涉及三个决定，即便字迹完全清晰可辨。

- **辨认笔迹。** 那是一个负号、一条分数线，还是学生划掉某个答案时画的一道线？
- **弄清什么属于什么。** 分数线是否延伸到整个式子的下方？页边的那段演算回答的是哪道题？箭头指向哪里？
- **决定保留什么。** 学生是替换了答案，还是又加了一步？那句铅笔批注是学生自己的、同学的，还是教师的？

这些决定部分取决于你打算拿结果做什么。[[hans-handwritten-answer-sheet-parsing-2026|Wu 及其同事]]在 5,000 多张八年级学生数学答案的图片上标出了擦除、划掉和覆盖书写的位置。去掉一个被划掉的答案，可以让最终答案更容易读。如果你原本要求学生找出并改正自己的错误，你恰好删掉了你所要求的一部分证据。

有些应用先提取文本，再把它交给另一个程序。另一些则把图片直接送给[[multimodal|多模态模型]]。有了**数字墨迹**，应用可以在你书写时记录每一笔。一张完成后的解答照片可能让你只能猜两行中哪一行先写。一段记录则能显示先后顺序。回答学生的问题，真的需要这么多信息吗？

## 识别在什么时候有帮助？

**让阅读材料可访问。** 如果你还留着可访问的源文档，就分享它。如果你手里只有一份扫描件、连其中的单词都选不中，可以试试 OCR，然后听听结果。屏幕阅读器会不会在一句话中间跳到第二栏，打断第一栏的朗读？也要检查标题、表格和公式。[W3C 检查扫描版 PDF 的指南](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF7)给出了几种测试阅读顺序的方法。仅凭能搜索这一点，你几乎无法了解文档其余部分的[[accessibility|可访问性]]。

**问一个难以用文字打出来的问题。** 试着描述一张图上四条曲线中某一条的某个弯。那花了你多长时间？在 [[penquiry-pen-based-llm-qa-2026|Penquiry]] 中，学生可以用笔指向材料中自己有问题的那部分。在一门网络安全实验课中，[[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel 及其同事]]发现，对于文字较多的说明，提取幻灯片中的文本效果很好。而一个还能看到幻灯片的模型，处理视觉上复杂的材料时表现更好。

**在纸上做题时获得帮助。** [[visual-access-proactive-ai-tutoring-handwritten-math-2026|Kotalwar 及其同事]]让一个[[intelligent-tutoring|AI 辅导器]]通过摄像头看到手写的微积分演算。辅导器更频繁地检查了学生的作业。在这项有 117 名成年人参与的实验中，研究者发现，有与没有摄像头视图的两组在随后的测验成绩上没有统计学显著差异。能看到作业会改变辅导器做什么；学生是否学得更多，则是另一个问题。

## 学生是留空没答，还是软件漏掉了？

在一篇基于 48 份手写编程考试的预印本中，[[chowdhury-rubric-grading-handwritten-programming-2026|Chowdhury 及其同事]]发现，有一个系统在把试卷转成文本时漏掉了或放错了 **13% 的答案**。有些答案落到了错误题目的下面。想一想，如果软件对一个空着的答案判零分、只在拿不准该给多少分时才标记出来，会发生什么。

如果[[automated-assessment|自动评分]]和你给的分数一致呢？[[sun-edu-circuit-hw-handwritten-solutions-2026|Sun 及其同事]]比较了 1,300 多份手写电路题解法的转写与分数。如果评分规则不把分数给到某一步，模型可能读错了那一步却仍给出正确分数。现在假设你用同一个系统就如何解题给出[[feedback|反馈]]。那一步也许恰好就是你需要讨论的内容。

这关乎[[assessment-validity|评价效度]]。当关于学生推理的证据在送到评分者手上之前可能已经变了，你应该对这样的结论抱多大信心？

## 用自己的 AI 工具试一试

为同一道题编三个版本。写一份正确的解答。在第二份里，犯一个看似合理的错误。在第三份里，把这个错误划掉并改正。每一份都留一份副本。用一个设置与学生相同的测试账号。

1. 把每个版本都拍照提交。比较工具显示的作业与原件。如果你看不到评分者用的是什么，就在报告结果时说明这一点。当你另行请聊天机器人抄写时，它可能给出另一份转写。
2. 把同一份作业作为文本输入，包括错误。如果回复变了，把两次都重复做一遍。检查即使你提交的完全一样，回复变化的频率有多高。
3. 试试斜着拍的照片、很淡的铅笔痕，以及写到背面的续答。每次只改一件事。哪一种改动会让学生丢分？

一张照片能造成多大差别？在 [[gao-homework-in-the-wild-mllm-perception-2026|Homework in the Wild]] 预印本中，研究者把干净的数字题目换成学生对同样题目拍的照片后，15 个模型的准确率平均下降了 **34 个百分点**。这是同一个[[benchmark|基准]]上解题准确率的差距。其中包含的困难包括把印刷的题目与学生的批注分开。

假设一名学生写下 **−(x + 2) = −x + 2**。你会从哪里开始找问题？下表中的前四问关乎这次辅导。要回答最后一问，得再给学生一次独立做题的机会。

| 要检查的 | 可以问的 |
| --- | --- |
| 识别 | 系统是否保留了两个负号和右边的加号？ |
| 解读 | 它是否把第一个负号理解为作用于括号内的全部内容？ |
| 诊断 | 什么证据能区分抄写笔误与对负数的误解？ |
| 回应 | 提示是否给了学生自己发现并修正错误的机会？ |
| 学习 | 学生明天能否在没有提示的情况下化简 −(y − 3)？ |

即使抄写完美，也可能做出糟糕的[[cognitive-diagnosis|诊断]]。在 [[llm-cognitive-diagnosis-handwritten-math|MathCog]] 中，模型有时仅凭很少的证据就对学生技能下结论，甚至引用并不存在的步骤。试着问学生：“你是怎么从这一行走到下一行的？”

## 实践启示

- **教师。** 在因作业缺失而判零分之前，先核对原件。告诉学生如何标记被误读的答案，以及由谁来复核。如果系统漏掉了某一名学生的答案，就把那道题在其他试卷上核查一遍。不要让每个学生各自去发现问题、各自申诉。

- **学生。** 如果辅导器开始解释一个你从未做过的步骤，找出它的抄本与你的解答第一处不同的那一行。指出这个差别。如果涉及成绩，请教师把提交的作业与评分者所用的抄本作比较。

- **教学设计师与教师发展人员。** 给同事一份扫描件和提取出的文本。让一半的人先读扫描件、另一半先读文本，回应之后再来对照看法。哪些评语你会想收回？再用一张实验表格，或一段被软件漏掉了 *not* 这个词的文字试一次。

- **教育软件开发者。** 让学生在提交前检查识别出的作业。让用键盘和[[assistive-technology|辅助技术]]都能进行修改。把原件与转写并排展示给复核者。给“读不出来”和“留空未答”分别设不同的代码。先由人处理无法识别的内容，再评分。把拟议的修改与提交的答案分开保存。

- **管理者。** 请供应商用你们学生实际使用的设备、语言、文字种类和课程作业类型演示这一流程。弄清谁需要重新扫描或重新录入，以及这要花多少时间。提供另一种提交途径和一种申诉方式。

- **教师与开发者。** 为了保护[[privacy|学生隐私]]，让学生只分享他们需要帮助的那道题。说明会保存什么、谁能重放它、何时删除。只为一行的求助，很少需要整场学习过程的记录。

## 常见误解

**“如果屏幕上学生的答案是错的，那纸上一定也是错的。”** 先看提交的作业。一个很淡的负号可能在照片里消失。模型也可能凭空添上一个。如果你分不清是哪一种，在布置更多练习之前，先请学生把这一步讲给你听。

**“更好的评分量规会解决这个问题。”** [[rubrics|量规]]可以规定一段解释值多少分，却找不回写在纸背面的那段解释。试着用同一套评分规则，先给经过核实的答案抄本评分，再给软件的抄本评分。两者得分不同，就说明你有理由在修订标准之前先检查转写。

**“要求手写作业就能把 AI 挡在作业之外。”** 试着给你自己的作业拍张照，请 AI 工具给出解答。手写提交能告诉你答案是怎样记录下来的。可以请学生解释自己做的一个选择，或者在你改变某个条件时调整他们的解法。

**“教学大纲说了不能用 AI，所以学生不能用 OCR。”** [[wright-transcription-not-generation-2026|Wright 认为]]，[[academic-integrity|学术诚信]]政策应当区分“把学生自己的作品转换成另一种格式”与“提供想法或解答”。在具体任务上说清这一区别。例如：“你可以把手写的解释转成文本，并改正任何抄写错误。证据由你自己挑选，解释由你自己撰写。”还要确认学生能够关闭建议与改写功能，同时不失去转写功能。
