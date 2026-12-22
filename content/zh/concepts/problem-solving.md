---
title: 问题解决
created: "2026-08-29T12:55:12-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [cognitive-psychology, problem-solving]
technology: [generative-ai]
confidence: medium
translation_of: concepts/problem-solving
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [critical-thinking, computational-thinking, collaborative-learning, problem-based-learning, inquiry-based-learning, creativity, scaffolding, self-regulated-learning, cognitive-psychology]
connected_articles: [hao-human-ai-collaborative-problem-solving-cognition, ai-assisted-collaborative-learning-model-dbr, llm-critical-thinking-teamwork-review, adaptive-ai-scaffold-collaborative-problem-solving-2026, genai-assisted-problem-posing-physics-2026, genai-feedback-design-multisite-experiment, dai-chatbots-problem-posing-primary-2026, llm-computational-thinking-physics-2026, rule-integrated-llm-tutoring-primary-math-2026, rachatasumrit-example-problem-ratio-2026, das-genai-mechanical-engineering-problem-generation-2026, alave-pilots-problem-solving-qualitative-inquiry-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **问题解决（problem solving）** —— 表述、分析并解决新颖或复杂挑战的过程——是 AI 工具既放大又威胁的一项 21 世纪核心能力。在本文综述的这些研究中，生成式 AI 充任脚手架、对话伙伴与答案引擎，其教育价值取决于[[learners|学习者]]是否仍是主要决策者，抑或把自己的推理外包给机器。这种效率与更深层认知及调节性[[student-engagement|投入]]之间的张力，界定了当前关于 AI 与问题解决的[[research-methods-aied|研究]]。

## 值得思考的问题

- 想一个你解决得好的真正难题。是什么使挣扎成为生产性的，如果有人直接把答案递给你，会失去什么？
- "认知债务"命名了这一问题：把推理委托给 AI，以理解力为代价产出正确产品。你是否曾拿到正确答案却并未真正理解它？后来代价是什么？
- AI 工具帮助学生探索多种视角并生成自己的问题——但也能鼓励"元认知懒惰"。你如何区分 AI 是思考伙伴还是思考的替代品？
- 一项实验发现，反思性与混合式反馈在延迟的、无 AI 的迁移上胜过直接的 AI 反馈。为何让你做更多工作的反馈，会导致持续更久的学习？
- [[teacher-role|教]]学生*提出*自己的问题（而非只解给定的问题）如何支持迁移与自学？何时生成一个问题比回答一个问题教会你更多？
- 如果把 AI 的错误当作质疑与核验的挑激，一个限制就变成了学习机会。你是否曾从 AI 的错误中学到比从它的正确答案更多？

## 引言

生成式 AI 为问题解决提供清晰支持。[[llm|LLM]]工具帮助学生探索替代解法、纳入跨学科视角、模拟真实的真实世界情境——如[[medical-education|临床]]与[[ethics|伦理]]困境或[[stem-education|STEM]]中的原型测试——同时递送可规模化、及时的[[feedback|反馈]]，并把[[assessment|评估]]推向情境本位、能力本位的评价。在[[ai-assisted-collaborative-learning-model-dbr|设计本位研究]]中，被定位为结构化协作任务内"智能[[pedagogical-agent|学习伙伴]]"的 AI，产生了问题解决表现上的大量[[learning-gains|增益]]，学生日益用 AI 生成多种视角而非寻求单一答案。

然而同样的工具能侵蚀它们声称支持的技能本身。对[[hao-human-ai-collaborative-problem-solving-cognition|人—AI 协作问题解决]]的研究显示一个惊人的权衡：取得最高任务表现的交互画像，也显示最低的自我[[regulation|调节]]，因为学生把推理委托给 AI，收获作者所称的"认知债务"——以理解的自我建构过程为代价获得正确产品。对[[ai-collaborative-learning-skills-impacts|协作学习]]的研究同样警告"元认知懒惰"，即外包认知努力损害独立分析与自我调节学习。

### AI 教育研究中的问题解决

文献通过不同但趋同的透镜处理问题解决。[[llm-critical-thinking-teamwork-review|一项 PRISMA 系统综述]]发现，LLM 常产生不完整或不正确的回应，促使学生质疑、核验并改进信息——把模型缺陷变成强化[[critical-thinking|批判性思维]]与心智独立的验证—纠正循环。其他工作不把问题当作给定，而是把*问题提出*置于前台：[[genai-assisted-problem-posing-physics-2026|训练学生生成自己的物理问题]]支持[[transfer-of-learning|迁移]]与自学，且[[dai-chatbots-problem-posing-primary-2026|生成式 AI 聊天机器人]]改进了小学生在[[inquiry-based-learning|探究本位学习]]中的问题提出质量并降低[[cognitive-load-theory|认知负荷]]。

问题的*生成*是与问题解决彼此独立的另一项设计决策，且能同时改变表现与偏好。在一项针对 14 名[[engineering-education|机械工程]]专业学生的被试内研究中，Das 及其同事比较了原始教科书题目、由[[generative-ai|生成式 AI]]改写的版本，以及把教科书内容与 AI 框架结合的版本（[[das-genai-mechanical-engineering-problem-generation-2026|Das 等人，2026]]）。学生在 AI 生成的问题上得分更高（6.62），高于教科书加 AI（4.44）与教科书题目（3.31），却更偏好教科书版本（0.92），而非结合版本（0.13）与 AI 版本（−0.23）。心理需求不因题目来源而异，而因主题而异：在 20 点量表上，锻造为 15.13，弯曲为 7.11。

作者把这一表现结果解读为问题表征更丰富可能带来的效应，而非深层学习的证据，并提醒：14 人的样本、固定的呈现顺序、单一答案的题目以及单一模型版本，都使这一发现带有探索性质。其实践含义是：把生成的问题与帮助学生解析情境的脚手架配对使用，而不是整体替换教科书题目。

脚手架与评估也是核心。[[adaptive-ai-scaffold-collaborative-problem-solving-2026|自适应 AI 脚手架]]从个体学生的过程模式经序列挖掘推导而来，在协作性[[math-education|数学]]问题解决中提升任务表现——尽管最大化的脚手架也增加了脚本化行为。
脚手架内部的结构，而不只是脚手架的存在，才是使它不致坍缩为直接给答案的东西。一个以诊断、意图选择与受约束的回应生成为架构的规则引导 LLM 辅导者，在 40 次真实五年级课堂中的 36 次（90%）把辅导者与学生维持在预定的轮流发言脚本上，其防剧透与仅限完成的闸门减少了过早给出答案（[[rule-integrated-llm-tutoring-primary-math-2026|Looi、Liu 与 Sun，2026]]）。作者最强的设计主张是减法式的：算术留在辅导者的角色之外，交还给学生——此前辅导者在 40 次课堂中有 4 次算错。

在[[educational-measurement|测量]]侧，[[llm-computational-thinking-physics-2026|LLM 能镜像人类评分者]]，检测大[[physics-education|物理]]课程中[[computational-thinking|计算思维]]的增长，而[[computational-thinking-educational-robotics-secondary-2026|计算思维]]被提出为使[[educational-robotics|教育机器人]]培养真实问题解决而非孤立技术练习的显性概念胶。

### AI 如何既帮助又阻碍

AI 对问题解决的双重性格在各研究中一致。在帮助侧，[[conversational-ai|聊天机器人]]在问题提出上优于搜索引擎，改进问题质量并整合认知网络；自适应脚手架改进表现；协作式 AI 设计在保持学生为主要决策者的同时提高[[critical-thinking|批判性思维]]与问题解决分数。在阻碍侧，过度委托减少调节性投入，无[[reflection|反思]]的直接反馈鼓励被动接纳，对用 AI 建立共识的重度依赖威胁人际技能发展与[[motivation|内在动机]]。值得注意的是，[[genai-feedback-design-multisite-experiment|一项多站点随机实验]]发现，反思性与混合式反馈设计在事后、无 AI 条件下测量的迁移上胜过直接[[ai-feedback-quality|AI 反馈]]——证据表明 AI 的教育价值更少取决于获取，而更多取决于在修改期间保存[[agency|学生能动性]]、[[evaluative-judgment|评估性判断]]与所有权。从文献浮现的设计原则包括优先对话性张力而非无缝效率、使能主动的共同调节、以及保持元认知脚手架与"心智在回路"的监督。

帮助还是阻碍并不是一个问题。在 94 项基于 LLM 的教学研究中，封装式使用占 38 项良构研究的 71.05%、占 56 项劣构研究的 71.43%，因此封装本身无法区分两者；区分它们的是封装之外的东西。通用聊天机器人出现在 26.32% 的良构研究与 3.57% 的劣构研究中，而[[multimodal|多模态]]产出与[[agentic-ai|多智能体]]、模拟或角色扮演取径的方向相反：前者在良构与劣构研究中的占比为 0.00% 对 12.50%，后者为 2.63% 对 12.50%。失效模式随结构而定：当生成的答案可以对照标准核验时是替代，无法核验时是累积（[[liu-instructional-problem-solving-llm-review-2027|Liu 等人，2027]]）。

### 意涵

对教育者，证据的平衡指向结构化的、过程导向的整合：[[prompt-engineering|提示工程]]训练使学生从无焦点转向生产性的[[student-ai-interaction|AI 交互]]，把 AI 嵌入协作探究任务产生持久的[[learning-gains|增益]]，刻意把 AI 错误当作挑激则把限制转化为学习机会。对设计者，"效率不等于深层学习"的一致发现论证 AI 应质疑、挑战与脚手架，而非作答。对机构，负责任的整合要求把[[generative-ai|生成式 AI]]与显性的[[ai-literacy|AI 素养]]训练，以及奖励推理与论证而非正确产品的评估[[rubrics|量规]]配对。贯穿以[[cognitive-psychology|认知心理学]]为基础的工作的反复主题是：问题解决通过努力性投入习得——而 AI 的角色应是保存那种努力，而非抹除它。

### 与其他概念的关联

问题解决是[[critical-thinking|批判性思维]]与[[computational-thinking|计算思维]]的应用结果，经[[problem-based-learning|问题本位学习]]与[[inquiry-based-learning|探究本位学习]]框架培养。它依赖维持认知要求的[[scaffolding|脚手架]]、避免[[cognitive-offloading|认知卸载]]所需的[[self-regulated-learning|自我调节]]与[[metacognition|元认知]]监督，以及人—AI 协同工作的[[collaborative-learning|协作]]结构。[[cognitive-psychology|认知心理学]]与[[transfer-of-learning|迁移学习]]文献为学习者生成的问题与反思性反馈为何产生更持久的[[learning-gains|问题解决增益]]提供理论基础。习得此类技能时[[worked-examples|解题示例]]与练习的平衡本身是内容依赖的：[[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 与 Carvalho（2025）]]表明，可泛化的问题解决技能最好通过范例整合练习（范例与问题交替）习得，因为范例提供习得并泛化一条正确规则所需的归纳信息，而纯粹的练习有强化虚假相关特征而非一般程序之虞。

## 用 LLM 智能体模拟协作问题解决

- **用参与者特定的[[llm|大语言模型（LLM）]]智能体模拟协作问题解决。**Fang（2026）在真实参与者的对话上训练个体 LLM 智能体以再现协作问题解决，并用[[network-analysis|认识网络分析]]验证[[simulation|模拟]]，显示模拟与真实对话统计不可区分（ENA 距离 0.17；置换 p = 0.65）。这提供了一条可规模化研究并生成真实协作问题解决话语的方式——对研究与这项 21 世纪技能的实践环境设计都有意涵。

### 自动化 CPS 技能编码

- 测量[[collaborative-learning|协作问题解决（CPS）]]能力通常要求把模拟任务过程数据中的行为编码为特定的 CPS 技能。对预训练语言模型的[[prompt-engineering|情境感知提示]]可以自动化这一编码，建模情境依赖并融合认知与社会能力，在 CPS 任务数据集上达到优于强基线的性能——应对手工编码的劳动强度，并使大规模、实时评估成为可能。

## 对实践的启示

**对教师**

- 让学生先提出问题，再解题。提出要求建构结构，而迁移正是在那里被建立的，这也是 AI 最容易代他们完成的一步。
- 在任务本身中区分思考伙伴与替代品：要求学生的框架、方法与论证留在记录里，这样记录才能显示谁做了生成性的工作。
- 留意那种流畅地探索许多视角、却不产出自己立场的学生；那是披着参与外表的元认知懒惰。

**对开发者**

- 为学习者生成的问题与结构而设计，而不只是为给定问题提供更好的提示。
- 测量框架建构这一步，而不只是解题步骤；一个只追踪答案、不追踪问题表述的系统，看不见真正重要的结果。

**对研究者**

- 参与者特定的智能体模拟是研究协作调节的有力工具。请按此报告它们，而不是把它们当作关于无监督学生协作的证据。

## 常见误解

**“帮助学生探索视角的 AI 就是在帮他们思考。”** 同一行为支撑两种非常不同的结果：AI 工具帮助学生探索多种视角并生成自己的问题，也能鼓励元认知懒惰。区分性的问题是，学生是在做框架建构，还是在接收框架；一个供应候选视角的系统，已经代做了这项练习本来要要求的生成步骤。

**“问题解决是目标，问题提出是加分项。”** 问题提出是迁移被建立的地方，因为它要求学习者建构结构，而不是在一个由系统提供的结构里操作。一个只供应良构问题的[[curriculum-design|课程]]，训练的是在良构问题上的表现，而这不是学生后来会遇到的条件。

**“协作问题解决的模拟可以替代协作本身。”** 模拟复制的是互动模式，而被发展的技能是由真正在场的参与者对一个共同问题进行调节。对真实协作者建模的参与者特定智能体是研究这种调节的研究工具，其价值在于它们揭示过程，而不是一种让学生在没有同伴的情况下获得练习的方式。
