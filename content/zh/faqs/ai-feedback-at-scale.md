---
title: "人工智能如何帮助我在大规模教学中给出更好的反馈？"
created: "2026-09-22T20:06:03-04:00"
updated: "2026-12-19T13:30:44-05:00"
weight: 70
type: faq
technology: [human-in-the-loop-ai]
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/ai-feedback-at-scale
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

## 简要版

**用 AI 帮学生在草稿计入成绩之前检查其中的一部分。** 先从你在页边反复写的那一条建议开始。把它变成一个学生可以问自己的问题。让他们先回答这个问题，然后再向 AI 征求第二意见。

如果你 150 名学生里有 80 名都漏掉了同一个要点，那就再讲一遍。展示两个例子，问全班哪一个更好用、为什么。我不会花很多时间去琢磨怎么把同一条评语发出 80 个不同版本。

## 带 150 名学生时我会怎么做？

假设你给每名学生写[[feedback|个别反馈]]要花十分钟。一次作业就是 25 小时。下面是我会怎么换一种方式使用其中一部分时间。

1. **在截止日期之前**，选一个重要的[[rubrics|评分标准]]。以实验报告为例，让学生划出他们的结论，标出支持结论的那个测量值，并指出一处他们不确定的地方。
2. **让学生先来。** 问一声“哪一部分你希望得到第二意见，为什么？”让一位[[peer-assessment|同学]]指出最强的证据。他们选的是同一个测量值吗？
3. **提供一次聚焦的 AI 检查。** 把作业、标准和一个示例交给它。使用经批准的工具，并去掉能识别身份的信息。也要给学生一条用人来做同样检查的途径。改什么，决定权留给学生。
4. **要求学生给出一个决定。** “给我看一条你采纳、改动或拒绝的建议。解释为什么。”对一条有充分依据地决定不改的建议，也要给分。
5. **把时间花在起作用的地方。** 每个部分抽一份样本看，包括工具判定通过的那部分。跟进有争议的建议、不寻常的思路以及仍然卡住的学生。把反复出现的困难拿到班上讲。任何可能影响成绩或转介的内容，你自己看。

在[[genai-feedback-design-multisite-experiment|一项针对四所大学 1,176 名一年级学生的研究]]中，在收到 AI 评语之前先评价自己作品的小组，在一次之后不使用 AI 的任务上表现优于直接收到 AI 评语的学生。你不需要买任何软件，就能改变这些活动的顺序。

## 在你自己的 AI 工具上试试

拿这个虚构的例子和你的系里同事一起试。先要一般性的反馈，再试那个更具体的要求。

**作业。** 用我们班的调查数据提出一个论断。解释证据的一项局限。

**学生草稿。** “在回答调查的 25 名学生中，有二十人说他们看过了复习视频。这证明看视频提高了我们的测验成绩。”

> 只就证据的使用发表评论。引用你要回应的段落。指出作者做得好的地方。提出一个能帮助作者决定修改什么的问题。重写交给学生自己做。如果缺少信息，说明你需要什么。

| 如果工具说…… | 我会怎么做 |
| --- | --- |
| “分析得很好！再补充一些细节。” | 丢掉。什么分析？哪些细节？ |
| “把‘证明’改成‘表明’。” | 问全班这条建议哪里有问题。即使是“表明”也说过头了。草稿里没有任何内容告诉我们任何人在测验中考得怎么样。 |
| “你报告了有多少人看过、有多少人回答了。调查告诉了你关于他们测验成绩的什么？” | 留下。学生有具体的东西可以核对。 |
| “这是修改后的段落。” | 让学生先自己改。如果那个段落值得讨论，可以之后拿来对比。 |

现在提交“大多数受访者说他们看过视频。我们没有问他们的测验成绩。”这个工具能识别出作者已经修正了问题吗？它能在已经做对的时候收手吗？

**开发者**，把原段落、建议和修改结果放在一起展示。让学生可以拒绝建议、询问一个人，然后结束。测试一下你的系统会不会说“你已经处理了这一点”。

## 在其他学科也能用吗？

对数学证明，可以试“哪个定理让你能从第 3 行走到第 4 行？说明它的条件成立。”如果你要评估的正是定理的应用，就不要让 AI 提供论证。[[gohr-formative-feedback-undergraduate-math-2026|关于本科数学反馈的研究]]发现，当模型有一份评分细则和一个示例时，与专家评分的吻合度更高。至于学生能否在下一道证明中说明某一步的理由，那要单独去查。

## 我怎么知道它是不是更好？

**在新作业上验证。** 试“大多数参加了复习课的学生说它有帮助。我们能由此断定他们的考试成绩更高吗？”问学生还需要知道什么。在[[farrokhnia-genai-feedback-student-revisions-2026|一项有 70 名大学生参与的实验]]中，评分更高的 AI 评语并没有带来相应的作文改进优势。[[meyer-teacher-ai-feedback-writing-2026|一项有 391 名中学生参与的研究]]也发现，各条件在修改或后续写作上没有显著差异。

**算一下你自己花的时间。** 把设置、复核建议和纠正错误建议都算进去。在[[learner-centered-feedback-ai|PolyFeed]]里，教师花时间把表扬的语气调低、删掉评语。[[becerra-aicofe-feedback-2026|AICoFE]]展示了教师的挑选与编辑。[[wang-triadic-llm-teacher-k12-writing-2026|一项为期两年的观察研究]]把教师编辑与更强的[[writing-education|写作成效]]联系起来，尽管它无法单独分离出编辑的作用。

**问学生实际做了什么。** [[fong-chatgpt-feedback-evaluations-2026|学生和 AI 对评语的排序有时不同]]。就连[[tian-coders-disagree-icap-feedback-2026|人类评审者]]也会对一条评语所需的[[icap-framework|思考层次]]看法不一。看看修改结果，问问他们为什么这样改。如果学生什么都接受，就一起练习拒绝糟糕的建议。

**决定要不要保留。** 如果草稿变好了，但学生下次还是犯同样的错误，那就让他们在看建议之前先练着在另一个例子里找出这个问题。如果你花在修工具评语上的时间比帮学生的时间还长，那就保留自查，去掉自动评语。

关于[[feedback-literacy|如何判断反馈]]的更多内容，见[[scaffolding-srl-feedback-genai-human-peers|结构化练习]]、[[hawkins-feedback-literacy-ai-essay-writing|学生如何核实建议]]、[[zhan-boud-dawson-genai-feedback-engagement|帮助学生使用评语]]以及[[feedback-futures-genai|人类判断的角色]]。另见[[ai-feedback-quality|反馈质量]]、[[writing-instruction-ai-best-practices|写作教学]]、[[assessment-validity|你在评估什么]]以及[[redesign-assessment-ai-era|评估重设计]]。
