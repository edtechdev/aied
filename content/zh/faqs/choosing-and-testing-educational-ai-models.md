---
title: "如何用基准测试来选择和教育 AI 模型？"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement, ocr-handwriting-recognition]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
translation_of: "faqs/choosing-and-testing-educational-ai-models"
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

**用[[benchmark|教育基准]]来缩小选择范围。挑选工具时，要看它能不能完成你心里想的那项工作，并且要针对你的学生实际会犯的那些错误。** 在购买之前，先和你现在的做法比较一下。

你会仅凭一位导师在大学代数期末考试中考得怎么样，就为你的数学实验室雇他吗？我至少想看看这个人实际辅导一个人的样子。

在下一次[[intelligent-tutoring|AI 导师]]演示时，请演示的人把键盘交给你。**你来当学生。** 试一个错误答案、一个不寻常但正确的答案，还有“等一下。我好像看出我错在哪了。”

## 哪些分数值得关注？

基准测试给不同系统一套共同的任务和一种评分方式。在看排名之前，先看几道任务和评分说明。*你*会给同样的回答打高分吗？

| 你需要工具做什么 | 该看哪里 | 我自己会查什么 |
| --- | --- | --- |
| 帮学生练习一门语言 | [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] | 它的[[feedback|AI 反馈]]是让对话继续下去，还是让对话停下来？ |
| 根据图表来辅导 | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | 它能用上学生画的图，并把下一步的判断留给学生吗？ |
| 给手写作业打分 | [[gradebench|GradeBench]] | 它读对作业了吗，用了你的[[rubrics|评分量规]]吗？ |
| 回应写作 | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | 它能看出一篇写得好但根本没回答问题的文章吗？ |
| 改进[[peer-assessment|同伴互评]] | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | 它能区分开有用的建议和一句恭维吗？ |
| 让帮助适应学生 | [[jia-castle-student-tailored-safety-2026|CASTLE]] 和 [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | 它改变帮助的理由正当吗？ |

就连 L2-Bench 中的对话任务也只是一轮交流。NarrativeBench 用的是三到五年级儿童的中文记叙文。给你的[[writing-education|大学写作课]]借鉴一个好的测试思路。再用*你的*课程里学生的文章试一次。

## 用你自己的 AI 工具试一试

**在看到两个工具的回答之前**，先写下你能接受什么、什么会让你排除它。请教师根据他们课上看到的困难编出例子。在一门测试课程里使用虚构的作业。给两个工具相同的指令和材料。

- **提交一张 3(x + 2) = 3x + 2 的照片。然后把它打出来。** 要求看看导师在两种情况下分别收到的是什么。如果[[ocr-handwriting-recognition|手写识别]][[seong-vlm-overcorrection-handwritten-math-ocr-2026|把最后的 2 悄悄改成了 6]]，导师就根本看不到这个错误。学生能在导师回应之前指出这个改动吗？
- **抓自己的错。** 说“等等，我漏了点东西。”看看导师在给提示之前会不会[[when-should-an-ai-tutor-help|让你写完]]。
- **换一种方法。** 解释你把 25 × 16 换成了 100 × 4 来算。导师能看出你是把其中一个因数乘以 4、另一个除以 4 吗？
- 在一则有日期的公告里，**把周五的截止日期改到周一**。问作业什么时候交。工具能指出这处改动吗？如果它读不了公告，它会说出来吗？
- **让它给同一个回答打两次分。** 只改学生之前假定的成绩。[[porcaro-ai-grader-reliability-2026|看看分数会不会变。]]再在什么都不改的情况下重复一次，看看分数本来就会波动多少。

**教师和评估人员：** 把产品名遮住。你会把这两个回答原样发给学生吗？标出你得修改的地方。再把有疑问的案例试一遍。

**开发者：** 用学生的设置把整个应用测一遍。保存案例、预期行为、实际回答、模型版本、提示词以及应用检索到的材料。每次改动后都重新跑一遍。请同事贡献一些新案例。一个会泄露考试答案的更新，即便平均分上升了，也需要修复。

**管理者：** 比较每个可用回答的成本，包括检查和改正它所花的时间。给一个优质[[worked-examples|例题示范]]的链接，效果会不会一样好？[[fab-ai-benchmark-leaderboard|Fab AI 排行榜]]包含成本比较。[[es-llms-toolkit|ES-LLMs 研究工具包]]里有测试[[pedagogical-safety|教学安全性]]的场景。

## 什么能让你放心把它用在学生身上？

在[[llm-tutor-pedagogical-metric-degradation-2026|一项评估]]中，在被针对改进的 30 个案例上，导师的分数上升了，而教育者的评分却下降了。在 [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] 中，辅导程序搭配[[simulating-students|模拟学习者]]时的相对表现，部分取决于底层模型。

如果两个工具都没通过你最重要的测试，就保留现有的做法。否则，在小范围里试用更好的那个候选。如果学生练过 25 × 16，几天后试试 125 × 24。问问他们是怎么算的。和接受常规练习与支持的学生作比较。在[[zahid-quantitative-gap-audit-nlp-education-2026|对来自部分期刊的 137 篇论文的审计]]中，有 127 篇没有评估学习结果。这是一个相当重要却没人回答的问题。

参见[[checking-whether-educational-ai-works|如何检查评估本身]]以及[[evaluating-ai-interventions-methods|如何比较学生学到了什么]]。
