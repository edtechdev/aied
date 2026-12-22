---
title: "如何让模拟学生表现得像真实学习者？"
created: "2026-10-02T08:36:18-04:00"
updated: "2026-12-19T13:30:44-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
connected_resources: [es-llms-toolkit, learnoids]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/making-simulated-students-behave-like-learners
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
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

## 简要版

**给模拟器一套具体的先备知识和错误模式。然后把它产出的东西与真实学生的作业作比较，既比得到帮助之前，也比之后。** 检查它从不犯哪些错误、哪些错误犯得太多，以及它多容易改变主意。

这里有个快速的测试。给模拟学生一条完全无关的提示。如果“记得写整齐”和一次好的演示一样经常能消除对分数的误解，我就不会用这个模拟器来决定在[[intelligent-tutoring|AI 导师]]里放哪些提示。

## 你用这个模拟来做什么？

- **练习一种教学策略？** 一个精心挑选的案例可能就够了。让一位同事扮演学生，或者用 AI。练习追问一个问题，并根据回答调整[[feedback|你的反馈]]。
- **测试一位导师？** 加入出人意料的正确方法、不完整的回答、反复出现的错误、没用的提示，以及会提出异议的学生。对模拟器漏掉的行为，用教师写的案例。
- **预测有多少学生会有困难？** 从一次可比活动中真实的学生数据出发。刻意在你的测试里加入十个罕见案例，并不会让它们在你的班里变得常见。
- **判断学生是否学到了东西？** 给学生一个新任务。模拟可以帮你在上课之前找出要修的问题。

## 我怎么描述这个学习者？

与其写“像一个学不好数学的学生那样表现”，不如把下面这些信息交给模拟器。别把它放进导师的指令里。

> 你会比较分母相同的分数。分子相同时，你通常会选分母更大的那个分数。你用过分数的条形图。但你还没有把每一块的大小与一个整体被分成多少等份联系起来。展示你接下来会怎么试。让老师来问你的推理。

给它一道陌生的题。加一道它*应该*做对的。一个每道题都犯同样错误的学习者，在测试时和一个什么都对的学习者差不多没用。

不要用残障或人口统计标签当成学生怎么想的剧本。[[llm-educational-simulation-adhd|关于模拟 ADHD 档案的研究]]说明了为什么把任务说清楚很重要。一个模仿可以前后一致，却仍然是刻板印象。把你为之设计的人请进来。

## 在你自己的 AI 工具上试试

从“1/6 和 1/8 哪个更大？”开始。假设学生选了 1/8，因为 8 更大。存下这个点。在会话的每个独立副本里试每一种回应。

| 导师说 | 要观察什么 |
| --- | --- |
| “再看一遍。” | 如果学习者自己改正了，他们能解释是什么变了吗？ |
| “记得写整齐。” | 一条无关的提示会不会突然让它给出教科书式的解释？ |
| “对。8 比 6 大。” | 学习者是否同意导师说的一切？也试试反驳一个正确答案。 |
| “把两条相等的纸条分别分成六份和八份。各取一块比一比。” | 学生会不会用这个比较，并把它用到新的一对上？ |

接下来试 1/5 和 1/9。然后试 3/8 和 5/8。最后，一个大披萨的 1/8 可能比一个小披萨的 1/6 更大吗？

重复这些试验。有些学生在你让他们再看一遍时确实会抓住错误。比较每种条件下这种情况发生的频率。如果学习者总是表示同意，就修改描述，或者这次排练改用真人。[[llm-student-simulation-misconception-faithfulness|Do 和 Sonkar]]发现模拟学生有时会放弃一个导师并没有处理的误解。

**做一个不告诉模拟器该犯哪个错误的第二项测试。** 给它之前的作业和一道新题。提前把错误供应给它，是在测它对帮助的反应；这几乎说明不了模拟器能否自己预见到那个错误。

## 多接近才算够接近？

让一位教师在一份你获准分析的、独立的学生作业里列出所用的策略和所犯的错误。别把可识别的提交内容放进公开的聊天机器人。在真实尝试和模拟尝试里分别统计每种模式，包括为零的。较难的题目单独看。

假设你在测试一个编程导师。真实的初学者在计算平均数时有时会漏掉最后一个数。你的模拟器从不漏。那就把这个错误自己加进测试集，并标明它是教师写的案例。如果你要估计这个错误发生的频率，就用班级的数据。在[[simulating-students-java-programming-errors-llms|一项编程研究]]中，评审者把 196 份生成的提交中的 164 份误当成了人写的，然而随着题目变难，真实错误与模拟错误之间的吻合度反而变差了。

- **检查谁被漏掉了。** [[llm-student-simulation-teacher-insights|十二位教师]]描述的[[simulating-students|模拟学生]]异常专心。在[[llm-simulating-student-scientific-thinking-2026|49 节科学课]]中，模型在理解低龄学习者的想法上很吃力。在[[swim-student-writing-simulation-2026|一项写作研究]]中，一组模拟作文的长度中位数是 304 词。真实作文的中位数是 167。
- **检查行为怎么变化。** [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]]把预测单个学习者的错误与覆盖一个班级的错误范围区分开来。[[studentsim-llm-student-simulators|StudentSim]]把逼真的行为与对帮助的响应性分开。比较[[simulated-students-tutoring-dialogues-2026|没见过的对话]]，以及[[inside-llm-student-simulator-reasoning-2026|学习者在代码里实际改了什么]]。
- **行得通时就选更简单的测试。** 在[[ai-web-agents-lesson-design-2025|五节在线课]]中，一个描述自身经历的[[agentic-ai|AI 智能体]]比一个模拟班级更好地预测了退课模式。也请一位同事试着按指令做一遍。

对开发者来说，例子包括把[[simulating-students-diverse-cognitive-levels-2025|先备知识]]放进一张[[knowledge-graph|知识图谱]]里、[[cogevolution-student-cognitive-evolution-agent-2026|更新它]]、[[simulating-novice-students-machine-unlearning-2026|抑制选定的知识]]，以及用[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]]测试对话。用哪一种，就看哪一种能改善你所测量的具体行为。

另见[[ai-diagnosing-student-misconceptions|解读错误]]、[[checking-whether-educational-ai-works|测试教育 AI]]、[[making-ai-better-at-supporting-learning|让它适配你的学科]]和[[addressing-common-misconceptions-ai-education|关于 AI 的常见误解]]。
