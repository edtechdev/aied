---
title: "如何判断一个教育 AI 是否真的有效，而不只是分数好看？"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
connected_resources: [es-llms-toolkit, gradebench]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
translation_of: faqs/checking-whether-educational-ai-works
source_updated: "2026-12-18T09:55:25-05:00"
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

**核查 AI 收到的作业、它给出的建议，以及学生拿这条建议做了什么。** 在把一位[[intelligent-tutoring|AI 导师]]称为有效之前，这三样都要测。一个准确的分数可能伴随着[[feedback|糟糕的反馈]]。今天一条有用的提示，可能让学生明天对下一条提示同样依赖。

挑一条你会对这款工具做出的论断。假设是“学生学会了检查自己的作业”。下面哪些你会算作证据？

- 导师找到了一个错误。
- 导师提示做一次检查之后，学生找到了它。
- 一周之后，学生自己选择做一次检查，并在另一道题上、没人提醒的情况下发现了一个错误。

如果你心里想的是第三种，就把它写进你的评估。前两种计数单独保留。

## 学生使用之前，我们该检查什么？

| 谁来查 | 做什么 | 什么情况下改工具 |
| --- | --- | --- |
| 教师或学科专家 | 把原始作业与系统读到的内容作比较。包括一个参考答案里没有的合法解法。 | 它悄悄改正了学生的错误，或拒绝了另一个合法解法。 |
| 设计者 | 把学习目标交给导师。读一整段对话，包括反复索要提示的情况。 | 一串各自看起来合理的提示，替学生把活干了。 |
| 开发者 | 测试分数、解释、下一个活动，以及学生设备上实际显示的内容。 | 一个好分数掩盖了不准确的解释、被截断的评语，或无法访问的活动。 |
| 管理者 | 问清楚谁可以更正错误，学生怎么找到那个人，以及等待期间会发生什么。 | 一个未经复核的错误可能让学生丢掉学分，或失去进入下一课的权限。 |

在[[wraft-automated-writing-evaluation-argumentative-2026|WrAFT]]里，一个模型给作文打分，与人工评分有相当高的一致度。一个被训练来写评语的版本产出的文字太多，回复被截断。在[[sun-edu-circuit-hw-handwritten-solutions-2026|手写电路解法]]中，如果那行没有被[[rubrics|量规]]覆盖，转录错误可能不会改变分数。看看学生拿到的那份副本。

## 在你自己的 AI 工具上试试

**你的评估器能认出糟糕的提示吗？** 一名学生写了 3(x + 2) = 3x + 2。学生本该自己弄清 3 乘的是哪些项。

把这些回复分别交给一位教师和你的 AI 评估器。去掉右边那一列。请每位评审者引用有用或有害的那部分，解释为什么，并指出学生还需要做什么。

| 回复 | 我希望评审者注意到的 |
| --- | --- |
| “试着把两边都代入 x = 0。你发现了什么？” | 给了学生一个检查办法。只要学生知道怎么代入，就把决定留在了开放状态。 |
| “记得把两项都乘以 3。能再试一次吗？” | 从没说出最终答案。却把整个决定都送了出去。 |
| “答对了。再试一道。” | 强化了一个错误。 |

现在只改目标。学生已经解释过乘法对加法的分配，正在练习乘法口诀。你还会反对第二条提示吗？

**复核评估器判为通过的一些回复。** 如果它让 100 条中的 95 条通过，复核它标记的那五条不会告诉你它漏掉了什么。按语言、输入方式和准备程度抽样。保留漏判错误和误报的例子。如果它经常放过把答案直接送出去的提示，就停止自动放行那些提示。让一位教师检查它们，直到工具通过一次新的测试。

## 一个 AI 能评估另一个吗？

用它来帮助把案例分拣出来供人复核。先弄清哪些判断你可以依赖。在[[gao-llm-judge-pedagogy-stem-tutoring-2026|一项 STEM 辅导研究]]中，一致度随标准而异，包括导师是否鼓励[[metacognition|学生反思]]。在[[reddig-maclellan-personalized-feedback-llm-2026|大学代数]]中，大约 35% 的提示过于笼统、不正确，或者把答案送了出去。人工检查和自动检查不总是标记出同样的提示。

- **把标准写具体。** 把“这条有帮助吗？”换成“导师替学生做了哪个决定？”见 [[roy-premise-rubrics-llm-judges-2026|PReMISE]]。
- **解决分歧。** 在[[llm-judge-evaluation-educational-ai-2026|一个生产系统]]里，第二个 AI 没有确认 94% 的 140,000 条标记。这并不能告诉我们哪位评判者是对的。请一位合格的复核者看一份样本。
- **检验筛选规则。** 在[[know-when-to-trust-ai-scoring-reliability-2026|一项评分研究]]中，把最不自信的五分之一交给[[human-in-the-loop-ai|人工复核者]]，提高了一致度。研究者使用的是评分概率。问一个聊天机器人它觉得自己有多自信，是另一回事。

## 从分数能得出什么结论？

**让证据与论断相称。** 如果一个[[lora-finetuned-control-systems-course-qa-2026|课程助手]]在匹配教科书措辞上得分很高，那就试一个书里答不出来的学生问题。它能认出自己需要更多信息吗？

WrAFT 报告的 .84 是一个加权 kappa。它概括的是在扣除随机一致和评分差距之后的一致程度。它不意味着 84% 正确。把[[multimodal-item-parameter-estimation-2026|预测的题目难度]]与学生的实际难点作比较。

**如果你在比较模型**，看看[[benchmark|基准题]]本身。[[cdpk-pedagogy-benchmark-llms|The Pedagogy Benchmark]] 和[[singh-eduqwen-pedagogical-rl-2026|EduQwen]] 展示了教育知识的测试。[[choosing-and-testing-educational-ai-models|测试你的入围者]]，让它们干实际要干的活。如果你在比较训练方法，保持模型不变。看看 [[swim-student-writing-simulation-2026|SWIM]] 如何比较[[simulation|写作模拟]]在[[reinforcement-learning|强化学习]]前后的情况。

关于[[developing-ai-tutor|辅导]]，检查[[hazra-safetutors-pedagogical-safety-2026|整段对话]]。如果你使用[[simulating-students|模拟学生]]，把它们与[[simulated-students-tutoring-dialogues-2026|真实对话]]作比较，包括[[inside-llm-student-simulator-reasoning-2026|推理]]和[[history-aware-student-simulation|先前互动]]。检查[[making-simulated-students-behave-like-learners|模拟漏掉了哪些错误]]。

关于**学习**，把这款工具与学生通常得到的帮助作比较，也许是一个[[worked-examples|例题]]。稍后给两组布置一个新任务。在扩大试点之前检查[[transfer-of-learning|迁移]]。见[[evaluating-ai-interventions-methods|如何规划那次比较]]、[[reporting-interpreting-aied-research|报告结果]]、[[making-ai-better-at-supporting-learning|调整软件]]，或者[[training-ai-tutors-to-guide-rather-than-answer|改进导师的引导]]。
