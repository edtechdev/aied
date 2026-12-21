---
title: 通用学习设计
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [learning-design]
ethics: [equity-in-ai-education, inclusive-learning]
connected_faqs: [ai-disabled-neurodivergent-learners, ai-inclusive-equitable-teaching]
audience: [learners]
level: [special education]
confidence: high
translation_of: concepts/universal-design-for-learning
source_updated: "2026-12-18T06:13:28-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [inclusive-learning, accessibility, assistive-technology, equity-in-ai-education, special-education, neurodiversity, learning-design, personalized-learning, culturally-relevant-pedagogy, authentic-assessment, student-experience, generative-ai, pedagogy, bias-mitigation, reducing-ai-misuse, k-12]
connected_articles: [seung-basham-cognitive-offloading-swld-2026, authentic-products-authenticated-processes-2026, tactile-statistical-graphs-accessibility, neurodivergent-computing-students, ai-learning-tools-engineering-education-needs, assistive-tech-neurodivergent-higher-ed-review-2026, faculty-accessible-course-design-ai-2026, alenezi-ai-universal-design-learning-kuwait-2026, mcdonald-inclusive-assessment-genai-2026, bubnys-sustainable-ai-reflective-learning-2026, marino-udl-alignment-intellectual-disability-2026, jamil-inclusia-ai-inclusive-education-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, korakakis-ai-prompt-architect-pro-2026, horowitz-inclusive-critical-ai-literacy-udl-2026, mokhlesse-ai-udl-nexus-teacher-education-2026, makhmudova-dx-inclusive-block-programming-2026, becerra-making-lectures-accessible-abstractive-summarisation-2026, madhav-ram-scaffold-engagement-spectrum-novel-udl-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **通用学习设计（UDL）** — 一个教育框架，它通过主动内置[[student-engagement|参与]]、表征与行动/表达的灵活手段，使教学对最广泛的[[learners|学习者]]可及且有效，而非为个体事后追加便利安排。

## 值得思考的问题

- UDL的核心主张是：学习者差异是常态而非例外——因此要从一开始就为多条路径设计，而不是为挣扎者修补一条单一路径。你倾向于为"平均"学习者设计、之后再添加便利安排吗？这种默认做法可能失去什么？
- 回想一次某种特定格式（一段密实的文本、一堂讲授、一种单一的作业呈现方式）把你或你教过的人排除在外的经历。三条UDL原则——参与、表征、行动/表达——中哪一条受到了威胁？一种灵活的替代方案会是什么样子？
- 生成式AI能创造个性化的例子、字幕、摘要与多种评估格式——看似是UDL的福音。但本页警告AI也会编码偏见并削弱[[agency|学习者能动性]]。在读下去之前，一个为个性化而建的工具，怎么会最终对某些学生*收窄*而非拓宽学习路径？
- 一个常见的[[misconceptions|误解]]是UDL意味着降低标准或给每个人不同的结果。考虑一份允许学生以论文、视频、图表或代码提交同一学习成果的作业。那是在掺水，还是一种评估同一能力的更公平方式？请为你的观点辩护。
- UDL把"修补学习者"变成"修补设计"。挑一个你经历过或设计过的令人沮丧的学习体验。如果障碍是设计问题而非学生问题，你会改变设计的什么，来为所有人移除它？
- 本页警告要防范那些假定单一沟通风格或惩罚神经多样性表达的AI。如果你使用或设计AI辅助工具，"默认"风格可能在哪里悄悄排除学习者？又需要做什么才能对此加以审计？

## 引言

UDL立足于一个洞见：学习者差异是常态而非例外。UDL不是设计一条单一路径、再为挣扎者添加支持，而是从一开始就设计多条路径，从而为所有人移除障碍。它是[[inclusive-learning|包容性学习]]、[[equity-in-ai-education|公平性]]与[[special-education|特殊教育]]的一个核心透镜。

### 三条原则

- **参与的多种手段** — 学习的"为什么"：多样的方式来激发与维持兴趣、连接到相关性，并支持[[self-regulated-learning|自我调节]]。
- **表征的多种手段** — 学习的"什么"：以多样的格式（文本、音频、视觉、互动）呈现信息，使所有学习者都能感知并理解它。
- **行动与表达的多种手段** — 学习的"如何"：提供多样的方式让学习者展示所知（写作、说话、建造、表演）。
- **三种手段的落实程度并不相同，而落实得最少的那一种最难评判。** 六名评分者依据改编自 UDL 指南的 26 项指标，为一个面向智力障碍学生的两年制[[higher-ed|高等教育]]项目打分。表征平均在 5 项指标中有 4.50 项完全落实（90.0%），而行动与表达为 11 项中的 6.50 项（59.1%），后者的评分中有 19.7% 被标记，机会校正一致性从 .78 降到 .38（[[marino-udl-alignment-intellectual-disability-2026|Marino 等，2026]]）。得分最低的指标是学生自主设定目标、自我监控进展与支架淡出。那些评分测量的是对齐程度而非效果，而且六名评分者都是项目内部人员，其中三人是共同作者。

### AI时代的UDL

[[generative-ai|生成式AI]]为UDL带来新机会与新风险。AI能个性化表征并提供替代路径，支持[[personalized-learning|个性化学习]]与可及性。但它也会编码偏见、假定主导的沟通风格，并在削弱学习者能动性时破坏参与原则。关于[[ai-misuse-learning-harm|AI 误用与学习损害]]与公平的[[research-methods-aied|研究]]表明，AI工具必须以包容原则设计，否则只会重演[[equity-in-ai-education|公平性]]的鸿沟。因此UDL既为AI如何部署提供指导，也为AI素养与评估如何在学习者差异上保持公平提供指导。

**时机是一项可及性属性，而非交付细节。** 四位职前[[teacher-role|教师]]把 Gemini 智能体装到一台[[educational-robotics|Raspberry Pi 5 机器人]]上，用于与学习较慢的学生练习[[language-learning|英语]]，发现节奏先于内容决定参与：回应太快，或追问立刻触发，都会终结这次交流。他们也是在给定的框架内实施 UDL，而非自行发明它——依据一份面向 UDL 的系统提示参考，其中涵盖简单词汇、简短回应、重复、鼓励性[[feedback|反馈]]与语音选项，这支持的是情境化的适配，而非独立的设计主张（[[lee-kim-vibe-coding-agents-educational-robot-2026|Lee 与 Kim，2026]]）。

"以设计求公平"是把这一立场落地的一种具体方式。Wenzel、Geiger 与 Liening（2026）把他们在商业[[simulation|模拟]]游戏中面向AI [[conversational-ai|对话智能体]]的CAIS-GBL框架，建立在与通用学习设计对齐的明确**以设计求公平**路径上，推导出横跨认知、[[motivation|动机]]、[[affective-computing|情感]]与[[sociocultural-learning|社会文化]]参与的元需求。他们的设计原则与特性旨在应对学习者在优势、挑战与兴趣上的个体差异——这是把UDL原则具体应用于自适应、AI支持的[[game-based-learning|游戏化学习]]设计。
一个工具可以服务全部三条 UDL 原则，却仍然收窄一位讲师所能决定的东西。[[alenezi-ai-universal-design-learning-kuwait-2026|Alenezi（2026）]]正因此论证，把工具映射到一条 UDL 原则是必要的但不充分的，并提出在检查项中加入年度去专业化审计与供应商依赖登记。

默认设置可以在教师想到要求之前就实施 UDL。在一个面向希腊化学教师的无代码工具中，[[korakakis-ai-prompt-architect-pro-2026|Korakakis 等（2026）]]让高对比度、键盘导航、屏幕阅读器兼容性与 WCAG 2.1 AA 对比度选项在生成的应用中预先选中，因此教师必须取消选择才能移除可及性。设计者报告，教师很少主动要求这些功能；使之成为默认，改变了谁能获得可及材料，而无需专业知识。该案例是一份没有结果数据的设计记述，但它展示了 UDL 立场如何能被嵌入一个提示生成界面，而不是在构建之后追加。

AI在这份文献中也作为UDL的障碍而非其工具出现。在[[faculty-accessible-course-design-ai-2026|Sidhu、Atif 与 Newland（2026）]]对一所安大略大学69名教授的[[mixed-methods-research|混合方法研究]]中，四个关键主题之一是：[[generative-ai|生成式AI]]正在逆转可及性课程设计的进展；标题引语"AI正在减少我曾有的选项"出自他们的访谈，因为那些曾承担了包容工作、以课后提交与起草为基础的作业，正是AI现在能一鼓作气完成的那类。他们的教师层面发现解释了这次倒退为何落在一个本已单薄的基础上：90%的受访者相信自己创造了可及的学习环境，87%表示自己积极考虑可及性，但只有不到一半（46%）认为学校为此提供了足够资源，约五分之一人从未听说过OCR可读PDF或颜色独立链接这类最基础的技术。需求正在跑赢供给——安大略大学注册人数从2013到2022年增长17%，而向可及性服务处注册的人数上升126%——因此该研究的主张是：UDL支持必须获得资源投入，以补偿AI移走的评估选项。

- **UDL 加 AI 的平台设计从访问开始，而不是从适配开始。** [[jamil-inclusia-ai-inclusive-education-2026|Jamil 与 Muallif（2026）]]为玛琅市的包容教育提出 INCLUSIA.ID：支持需求诊断、[[multimodal|多模态]]内容与灵活回应模式，教师做决定而 AI 只提供建议。该论文是概念性综合，没有测试原型。

一项基于包容性学习设计框架的 AI 反馈工具的小型质性测试，使该框架的承诺变得复杂。在 Pieterson 等人（2026）对 18 名本科生的研究中，学生觉得一个 AI 演示反馈应用很直观，但两组都希望更清楚地解释它检测到了什么，而神经多样性学生更常要求人的温暖与可自定义的视觉选项（[[pieterson-inclusive-ai-neurodivergent-neurotypical-2026|Pieterson 等，2026]]）。作者把这些读作基于 UDL 的 AI 工具仍需要参与式测试的迹象，以及"学习者变异性"可能掩盖神经多样性群体内部差异的迹象。

### 关联

UDL与[[inclusive-learning|包容性学习]]、[[equity-in-ai-education|公平性]]、[[special-education|特殊教育]]、[[learning-design|学习设计]]及[[culturally-relevant-pedagogy|文化相关教学法]]相连。在评估上，它与[[authentic-assessment|真实性评估]]对表征[[bias-mitigation|公平]]的强调，以及与[[reducing-ai-misuse|减少 AI 滥用]]——作为对惩罚特定沟通风格的工具的防线——相交汇。由于UDL是高等教育残障情境中最常被援引的框架（在那里"special education"是一个[[k-12]]术语），它往往是高校与大学残障学习者研究应当链接的正确页面。

## 实践启示

UDL把"修补学习者"变为"修补设计"。对使用AI的教师与设计者而言，三条原则转化为具体的行动：

**参与——提供多种激发与维持动机的方式。**
- 让学习者选择如何参与：问题导向、游戏化、讨论或自定进度的选项。
- 用AI呈现相关性——个性化的例子、与真实世界的连接、或话题的选择权——而非单一的通用任务。
- *示例：* 一门课程用AI生成与不同学习者兴趣（商业、健康、艺术）绑定的多样[[worked-examples|例题]]，让学生选择最能激励他们的语境。

**表征——以多种格式呈现信息。**
- 把同一内容以文本、音频、视频与互动形式提供——AI能自动生成字幕、文字稿、摘要与不同阅读水平的替代解释。
- *示例：* 一位教师用AI助手为一篇密实的阅读材料生成通俗摘要与音频版本，使学习者能选择自己的入口点。与[[accessibility|可及性]]（字幕、替代文本）相配合，使每一种格式都可用。

**行动与表达——让学习者以多样的方式展示所知。**
- 提供评估产物的选择权（论文、演示、视频、图表、代码），并对齐到同一学习成果。
- *示例：* 一个项目允许以书面报告、AI辅助的视频讲解或现场演示提交——每种模式都由AI [[scaffolding|支架]]支持。在[[assessment|评估]]设计中，这与[[authentic-assessment|真实性评估]]的表征公平相平行。

只有当各个选项看起来同等可信时，选择才真正具有包容性。在一项理学院的研究中，学生喜欢在视频与论文之间做选择，但报告说同伴担心论文会被打更低的分，因此共享的评分标准与对评分逻辑的说明，才是把一份格式菜单变成包容、而非战略猜测的东西（[[mcdonald-inclusive-assessment-genai-2026|McDonald 等（2026）]]）。

**为AI素养与能动性而设计。**
- 教学生如何以及何时使用AI，并建立让学习者（而非工具）承担责任的检查点——参见[[ai-literacy|AI 素养]]与[[reducing-ai-misuse|减少 AI 滥用]]。
- *示例：* 一份与UDL对齐的作业让学生用AI起草，但要求他们对自己的贡献做[[metacognition|元认知]][[reflection|反思]]，以保全参与与能动性原则。

**用AI移除障碍，而非添加障碍。**
- 部署AI以弥合表现鸿沟（例如，带停顿的AI分段视频曾帮助ADHD学习者），并降低可及性格式的成本。
- 防范那些假定单一沟通风格或惩罚神经多样性表达的AI——连接到[[accessibility|可及性]]、[[equity-in-ai-education|公平性]]与[[neurodiversity|神经多样性]]。

- **瞄准功能性障碍，而非诊断标签。** [[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel等人（2026）]]发现，面向神经多样性学生的[[assistive-technology|辅助技术]]40项研究语料围绕便利安排与以诊断为门槛的工具组织，并主张针对学生实际面对的跨领域障碍进行设计，才是使一个工具有理由被称为"通用"的关键。

**等价而不同一。**[[bubnys-sustainable-ai-reflective-learning-2026|Bubnys 等（2026）]]把 UDL 的菜单延伸到 AI 支持的反思性工作中：学生应拥有可比的路径——文本或音频反思、AI 辅助或非 AI 路线、同步的人类支持、不奖励与目标无关的技术流畅度的透明标准。至关重要的是，可适用的权利、有意义的学习者选择权与必要的可及性，都是不可补偿的前提，而不是能被其他方面出色表现抵消的分数。其原则是"等价而不同一"：可以使用不同的媒介或不同的自动化程度，但它们必须提供可比的、满足同一成果的机会；包容必须被设计进去，而不是被当作事后的便利安排。

## 常见误解

**"一门材料可及的课程就已经实施了 UDL。"** 可及性是 UDL 三条原则之一，也是最容易审计的一条，因此它常常是唯一被做到的一条。建构灵活的参与手段、以及行动与表达手段，是这一框架更大的部分，而一门 PDF 已打好标签、但评估只接受一种格式的课程，只完成了可测量的那一小部分。

**"相信自己可及的教师就是可及的。"** 信念与实践会系统性地分离。这一语料中的教师层面发现显示，**90% 的受访者相信自己创造了可及的学习环境，87% 表示自己积极考虑可及性**，这些自陈比率不可能全部准确，考虑到审计所发现的情况，这也提醒我们：UDL 的实施无法靠调查来评估，而它通常正是靠调查来评估的。

**"UDL 意味着更用心地为平均学生设计。"** 核心主张恰恰相反：学习者变异是常态而非例外，因此设计从一开始就提供多条路径，而不是为挣扎者修一条路。修补正是 UDL 要取代的东西，而一条调校良好的单一路径仍然是一条单一路径。

**"AI 让 UDL 自动实现，因为它能生成替代格式。"** 它让表征原则变便宜，却把参与与表达留在原地。把文本转成音频只是处理了三种手段中的一种；一门课程如今可以完全多格式，却仍要求每个学生以同一种方式展示学习。
