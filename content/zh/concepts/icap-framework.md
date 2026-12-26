---
title: ICAP 框架
created: "2026-08-14T04:33:38-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
connected_faqs: [designing-ai-into-learning]
foundations: [learning-design]
pedagogy: [active-learning, cognitive-psychology, collaborative-learning, learning-theories]
technology: [educational-nlp, learning-analytics]
confidence: high
translation_of: concepts/icap-framework
source_updated: "2026-12-16T09:08:00-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [active-learning, collaborative-learning, student-engagement, learning-analytics, constructivist, learning-design, metacognition, ai-literacy, human-in-the-loop-ai, limitations-in-aied-research]
connected_articles: [icap-cognitive-engagement-llm-agents, hingle-collaborative-ai-literacy-2025, interactive-learning-dashboards-engagement, multimodal-learning-genai, llm-facilitation-timing-online-discussions, adaptive-scaffolding-cognitive-engagement-its, cogevolution-student-cognitive-evolution-agent-2026, assessing-student-drive-framework-2025, tian-coders-disagree-icap-feedback-2026, krukowski-llm-cognitive-engagement-online-communities-2026, ding-learning-large-language-beyond-prompt-2026, gokcearslan-plagiarism-genai-icap-profiles-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **ICAP 框架**（Interactive–Constructive–Active–Passive，互动—建构—主动—被动） —— 由 Michelene Chi 发展的一种认知投入分类学，把学习者行为划分为四种知识变化模式，按认知投入从低到高排列：*被动*、*主动*、*建构*与*互动*。在[[ai-education|人工智能教育]]中，ICAP 既提供一个设计目标（构建引出建构性与互动性投入、而非被动消费的工具），也提供一个评估透镜（测量[[learners|学习者]]与 AI 系统是否真的处于较高的模式）。（[[hingle-collaborative-ai-literacy-2025|Hingle and Johri (2025)]]）（[[icap-cognitive-engagement-llm-agents|Do (2026)]]）

## 值得思考的问题

- 想想上一次你通过看视频或阅读"学到"某样东西的时候。ICAP 框架会称那为被动。与向他人解释相比，你从被动接触中真正保留了什么？
- ICAP 把投入从被动排到主动、再到建构、再到互动。你用过的 AI 工具倾向于把学习者放在哪一层——而点击完成自适应练习算不算真正的投入，还是只是活动？
- 本页主张最有后果的转变是从主动到建构——生成解释或新的造物，而不只是应用知识。为什么产出某种新的东西，可能是真正改变理解的那一步？
- 一项研究发现，人类专家在标注投入水平上远超 AI 模型。如果自动化系统系统性地低估投入，我们应当如何看待由 AI 生成的"投入"指标？
- ICAP 表明，替你作答的工具让你停留在被动，而提示与提问的工具把你推向建构与互动性投入。你会为你的学习者做哪种设计选择？
- 这个框架既被用作设计目标也被用作评估透镜。你会如何在自己的教学或设计中使用 ICAP，来判断学习者是真正投入而不只是主动？

## 引言

ICAP 立足于一个假设：*学习者做什么*决定了他们学到多少、学到什么。Chi 的框架主张，随着投入从被动到主动、到建构、再到互动，知识变化的性质也在深化——从存储，到注意，到把新知识与[[prior-knowledge|先前知识]]整合，到通过对话共同创造知识。这使 ICAP 成为分析 AI 教育的有力工具，因为这里的核心设计问题是 AI 辅助究竟是支持还是取代了学习者的认知投入。

## 四种模式

| 模式 | 学习者行为 | 知识变化的性质 |
|------|------------------|---------------------------|
| **互动** | 与另一位学习者或代理对话，共同建构意义；例如为一个立场辩护、[[collaborative-learning|协作问题解决]] | 通过联合而互惠的活动共同创造新知识 |
| **建构** | 生成超出所给内容的新输出；例如自我解释、比较、反思、画图 | 把新信息与先前知识整合，以产生新的理解 |
| **主动** | 操作或作用于材料；例如记笔记、划线、停下来思考 | 注意并存储信息，有时并无深层整合 |
| **被动** | 在无外显动作的情况下接收信息；例如听讲座、阅读 | 存储信息，后续加工有限 |

## AI 教育中的 ICAP

### AI 工具的设计目标

ICAP 重构了 AI 教育的核心设计问题：一个*替学习者作答*的 AI 工具使他们停留在被动/主动模式，而一个*提示、提问并[[scaffolding|搭支架]]*的工具则能把学习者推向建构性与互动性投入。这使 ICAP 与[[constructivist|建构主义]] [[pedagogy|教学法]]和[[active-learning|主动学习]]研究一致。（[[multimodal-learning-genai|Varga-Atkins (2026)]]）（[[hingle-collaborative-ai-literacy-2025|Hingle and Johri (2025)]]）

### AI 代理的评估透镜

ICAP 同时充当一个[[educational-measurement|测量]]框架。在一项研究中，研究者把 ICAP 扩展为 7 点量表，以刻画协作对话中的认知投入，随后把训练有素的人工标注者与基于 [[llm|LLM]] 的标注（上下文学习、零样本[[prompt-engineering|提示]]与反思性代理）作比较。人类评分者间信度（kappa = 0.906–0.998）远超 LLM 标注（kappa = 0.541–0.609），凸显了 ICAP 在[[learning-analytics|学习分析]]流水线的自动化投入测量中的作用——以及当前限度。（[[icap-cognitive-engagement-llm-agents|Do (2026)]]）

ICAP 也可以描述一条反馈讯息要求学生付出的认知需求（[[tian-coders-disagree-icap-feedback-2026|Tian 等（2026）]]）。然而，应用于 AI 写作反馈时，两位编码者的一致度仅为 κ = 0.48，且 27 个分歧中有 25 个落在主动—建构的边界上，涉及要求增加或解释例子的请求。评分细则依据措辞裁决这些案例，而 ICAP 的标准追问所请求的内容是给定的还是必须生成的。

### 引导协作对话的促成

由于互动投入是最高的 ICAP 模式，该框架有助于定位 AI 促成在[[collaborative-learning|在线协作讨论]]中的价值。[[llm-facilitation-timing-online-discussions|关于 LLM 促成时机的研究]]表明，AI 在讨论中*何时*介入，塑造了它是支持还是打断了互动的知识共建——这是一个 ICAP 式的告诫：自主的[[agentic-ai|调节代理]]需要向类似人类的克制校准，而非急于促成。

### ICAP 与学习分析设计

ICAP 支撑着对浅层"投入"指标的批评：通过点击过滤器与仪表盘互动是*主动*而非*互动*的投入。有效的学习分析设计引出[[self-assessment|自我评估]]与双向对话，而非仅仅展示数据——这是直接从 Chi 的框架得出的推论。（[[interactive-learning-dashboards-engagement|Graf (2026)]]）

### 主动→建构的转变作为关键一步

尽管 ICAP 描述的是一个层级，对学习最有后果的转变却是从*主动*到*建构*模式的跃迁（Chi & Boucher，2023）。主动投入（把知识应用到相似但非相同的情境）让学习者有所准备，但正是建构性投入——生成解释、摘要或新造物——使他们能够创造新知识。这是 AI 教育的要害：一个把学习者留在主动模式的工具（例如点击完成自适应练习）可能看起来高效，却从不把他们推入产出持久理解的建构性生成。刻意把主动→建构跃迁搭起支架来的协作性与读写聚焦干预，往往显示出最强的增益。（[[hingle-collaborative-ai-literacy-2025|Hingle and Johri (2025)]]）

这一主张中"最强增益"的部分是从框架作出的推断，而不是该综述实际运行的一项比较。其背后的九项研究综述（2015–2023）统计的是有多少干预*包含*了各模式（被动 9、主动 5、建构 7、互动 8），没有报告按模式的效应量，并指出没有一项纳入研究只依赖单一模式，因此其中没有任何东西把主动→建构的跃迁单独分离出来（[[hingle-collaborative-ai-literacy-2025|Hingle 等，2025]]）。排序是 Chi 的；该综述补充的是，实践者是在组合模式，而不是在选择其中一种。

一项为期 24 周、覆盖 347 名 IELTS 考生在 GenAI [[writing-education|写作]]平台上的研究，编码了 2,077 段[[feedback|反馈]]—修改回合，并发现了一个临界点，恰在此处层级本应表现为梯度。被动是最常见的模式，占 48.68%，互动最罕见，占 4.62%；然而包含学习者自行建构的剖面每周提高 0.107 个雅思分数段，而被动主导的参照剖面为 0.02，同时高互动（0.152）与主动—建构（0.131）在统计上无法区分（Δ = 0.021，Holm 校正后 p = .85）。在建构之上，模式不再预测增长：区分各剖面的是谁产出了新的论证（[[zhang-genai-feedback-l2-writing-icap-2027|Zhang 等，2027]]）。

### ICAP 作为 ITS 中的自适应支架信号

ICAP 的模式可以被操作化为*目标状态*，一个[[intelligent-tutoring|自适应导师]]可据以基于演进中的[[student-modeling|学生模型]]来选择、为认知投入搭建支架。在一个逻辑 ITS 中，[[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi 等]]在*主动*的"引导"解题示例模式与*建构*的"错解"示例模式之间动态选择。在 113 名学生上把贝叶斯知识追踪（BKT）与深度[[reinforcement-learning|强化学习]]（DRL）及非自适应基线作比较，两种自适应策略都改善了后测表现——但方式有别：BKT 给先前知识低的学生带来最大增益（帮助他们赶上），而 DRL 在先前知识高的学生中产生最高后测分数。这具体证明了：有效*个性化*智能导师的 ICAP 模式，取决于对学习者当前知识的建模——且没有任何单一模式或自适应方法适合每一位学习者。这直接把 ICAP 层级连接到[[adaptive-learning|自适应学习]]与[[knowledge-tracing|知识追踪]]设计。

### ICAP 作为生成类人代理的认知状态模型

在选择任务模式之外，ICAP 还被直接嵌入一个生成式教育代理的*认知模型*之中。[[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]]构建了一个基于 ICAP 的"认知深度感知器"，把输入映射为跨四种 ICAP 水平的概率分布，并将它与受进化启发的状态更新及[[item-response-theory|项目反应理论]][[cognitive-psychology|记忆]]检索融合，以模拟学生的认知演化（包括困惑 → 顿悟之类的转变）。消融实验显示，移除 ICAP 感知模块会使代理区分浅层与深层学习的能力崩塌——这是 ICAP 分类学可以作为[[simulating-students|学生模拟]]中细粒度、内部认知投入测量的证据，而不只是一个外部评估透镜。

### ICAP 锚定反思性 GenAI 互动的评估

ICAP 对生成性、过程层面投入的强调，已被那些评估学生*如何*与生成式 AI 学习的[[assessment|评估]]框架所采纳。[[assessing-student-drive-framework-2025|DRIVE 框架]]明确把它的核心构念——与 GenAI 输出的深度反思性互动——与 ICAP 所识别的那类导向更深学习的生成性投入对齐，并用它来区分对 AI 生成内容的表面消费与费力的、反思性的重制。这把 ICAP 定位为设计与测量有意义的[[generative-ai|GenAI]]学习互动的理论锚，而不只是追踪使用量。

### ICAP 作为教学选项的有序菜单

ICAP 也可以用来排列*教学*，而不只是学习活动。在一门一年级[[cs-education|程序设计]]课程中，一项持续一学期的[[rct|随机试验]]把四种教授面向学习的 GenAI 提示的方法按 ICAP 层级递升地搭建起来：一段两句话的被动提醒、带[[worked-examples|解题示例]]的被动情境阅读、从三个选项中主动选择每个提示成分，以及带[[ai-feedback-quality|自动反馈]]的建构式「先选后写」。分配到这些条件中的 1,024 名学生，在提示质量上表现出随设计层级单调上升的即时增益，从提醒之后的 8 个百分点升至 39、45 与 51。六周后学期末的后测仍保持同样的排序（6、15、17 与 24 分）（[[xiao-brief-instruction-prompting-skills-2026|Xiao 等，2026]]）。条件 3 与条件 4 并无差异，因此建构那一步换来的是持久性，而不是更大的即时增益。

作者对推断保持谨慎，而这份谨慎本身才是有用的部分。各条件在时长上也有差异，中位数从 0.89 分钟到 36.92 分钟，学生看到六成分框架的程度也不同；控制任务时间后差异基本不变，时间也不预测延迟增益，但没有收集任何直接的操作检验。因此，这四个条件最好被读作真实成本下的完整[[teacher-role|教学]]选项——也就是教师实际面对的那个选择——而不是一个心理变量的四个孤立水平。这比 ICAP 的排序假设更窄，却更有用。

## 实践意涵

1. **为较高的模式设计。** AI 工具应当提示学习者生成、解释与对话——建构性与互动性活动——而非交付被动内容或充当答案机器。（[[multimodal-learning-genai|Varga-Atkins (2026)]]）
2. **让学习者跨模式投入。** 有效的[[ai-literacy|AI 素养]]教学在多个 ICAP 水平上调动学习者——被动接触、主动操作、建构性生成与互动性对话——选择契合学习目标的那个模式。（[[hingle-collaborative-ai-literacy-2025|Hingle and Johri (2025)]]）
3. **诚实地测量投入。** ICAP 给研究者与设计师提供了一套共同词汇，以区分真正的认知投入与单纯的活动——这是对浅层[[student-engagement|学生参与]]的矫正。（[[icap-cognitive-engagement-llm-agents|Do (2026)]]）
4. **留意人类与 LLM 标注之间的差距。** 如果自动化系统被用于给投入编码，其相对于训练有素的人类所存在的系统性不足必须被计入。（[[icap-cognitive-engagement-llm-agents|Do (2026)]]）

任务设计而不只是工具设计，决定了上限。在 40 门[[higher-ed|大学]]课程中编码的 829 条对话线程里，对话处于建构性或互动性水平时所产出的制品，在同伴对最终质量的评分上略高一些（[[zhuang-dialogue-to-task-cognitive-engagement-2026|Zhuang 等（2026）]]）。

## 常见误解

**“ICAP 是一个给活动贴标签的分类学。”** 它是一个设计与评估透镜，带有一个排序主张：被动、主动、建构与互动投入所产出的学习不同，因此“构建引出建构性与互动性投入、而非被动消费的工具”是一个设计目标，而不是一项分类练习。给一节课贴上一个模式标签而不改变学生所做之事，并没有应用这个框架。

**“任务时间或互动量索引了投入水平。”** 量计数的是活动，不是模式。滚动在不同意义上同时是主动与被动的，而一个产生许多点击的学生可能仍在接收而非建构。这个框架的价值恰恰在于它区分了活动指标混在一起的那些投入种类。

**“一个 AI 导师因为会对话，就自动产生互动性投入。”** 对话是媒介，而不是模式。一个系统提供每一份实质贡献的对话，对一个戴着互动界面的学习者而言是被动的，这与[[student-engagement|投入文献]]在行为活动与认知投资之间记录的是同一种混淆。

**“更高的 ICAP 模式总是更好。”** 它们成本更高，而这个排序关乎每单位相关加工所产出的学习，而不是一节课应当始终瞄准什么。基础流畅性可能需要主动重复，之后建构性工作才有可能；错误在于停在那里，而不在于途经它。
