---
title: 技术
created: "2026-08-19T18:10:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
translation_of: concepts/ai-technologies
source_updated: "2026-12-15T17:05:00-05:00"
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
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **技术（Technologies）** — 为教育中 AI 系统提供动力的模型、架构与方法，以及知识库对技术层覆盖的总括概念。[[pedagogy|教学法与教学策略]] 与 [[learning-theories|学习理论]] 关乎*教与学如何发生*，[[ai-ed-evaluation|人工智能教育评价]] 关乎*AI 是否有效*，而本页锚定的是*技术*这一脉：那些 AI 系统（[[llm|大语言模型]]、[[generative-ai|生成式 AI]]、[[multimodal|多模态模型]]、[[educational-robotics|机器人]]）以及用于构建、控制与部署它们的技术（[[prompt-engineering|提示工程]]、[[rag|检索增强生成]]、[[reinforcement-learning|强化学习]]、[[educational-nlp|教育NLP]]、[[knowledge-graph|知识图谱]]、[[agentic-ai|智能体编排]]）。

## 值得思考的问题

- 你可以是一位出色的教育者而不必能构建一个 LLM——但本页论证，你的技术选择仍然塑造 AI 在你的课堂上能与不能做什么。底层技术可能在哪些方面悄悄改变学生的学习，即便你从不看代码？
- 一个常见假设是，模型就是全部——但检索增强生成（RAG）与提示工程这类技术，正是为控制与锚定 LLM 产出而存在。在往下读之前，当你要求一个 AI"更准确"或"用这个来源"时，你认为引擎盖下实际发生的是什么？
- RAG 被描述为一项减少幻觉、提升安全的核心技术。为何你认为，把相关知识取回来给 AI 的答案"锚定"，对教育比对比如闲聊更重要——而这种锚定失败时会出什么问题？
- 本页声称，技术选择体现教学假设：一个建立在苏格拉底式提示上的导师与[[learners|学习者]]一起推理，而一个答案生成模型可能只是交出解答。你能想起一个似乎"预设"了某种教学哲学的 AI 工具吗——而它与你实际想教或想学的方式是否契合？
- 除原始准确率之外，本页建议 AI 系统应在可靠性、教学法与公平上受评。你怀疑多数人（包括许多教育者）在判断一个 AI 工具是否"好用"时，默认用的是哪个头条指标，而它为何可能藏得比揭示的多？
- 智能体式 AI 被描述为把 AI 从"一个响应提示的工具"移向"一个主动的协作者"。一个自行发起并编排多步工作流的系统，可能如何改变你作为教师或学习者所负责的东西——而谁对它问责？

## 引言

[[ai-education|AI 教育]]运行在一套特定的技术栈上，理解它对 [[teacher-role|教育者]]与研究者很重要，即便他们自己并不构建系统——因为技术选择塑造 AI 在课堂上能与不能做什么、它携带的风险，以及如何评估它。本页组织知识库的技术概念覆盖：那些 AI 系统、适配与控制它们的技术，以及技术层如何连接教学、考核与评估。

**这一术语涵盖什么**。人工智能既是一个领域的名称，也是一类系统的名称：这类软件通过从数据中学习统计规律，而不是逐案遵循写好的规则，来完成与人类认知相关的任务——分类、预测、生成、决策。这几个词层层嵌套，而正是这种嵌套关系才是实践者所需要的。人工智能是总括；[[machine-learning|机器学习]]是从数据中改进的子集；深度学习是建立在多层神经网络之上的机器学习；[[generative-ai|生成式 AI]]是产出文本、图像、音频或代码的子集；而[[llm|大语言模型]]则是该子集中产出文本的那一部分成员。课堂里关于“AI”的说法，几乎总是指某个由 LLM 支撑的工具；而通用人工智能——即在各个领域都能达到或超越人类表现的系统——描述的是一个当前教育研究并不检验的假设。

## 教育中的 AI 系统

- **大语言模型（LLM）。** 多数现代 [[ai-education|AIED]] 的计算骨干——[[llm|LLM]] 生成类人文本，用于辅导、考核与内容生成，是知识库中被引用最多的技术。[[llm-training-and-fine-tuning|训练与微调]]把通用 LLM 适配为教育用途。
- **生成式 AI。** 更广的一类系统，产出文本、代码、图像与其他内容——[[generative-ai|生成式 AI]]（主要由 LLM 驱动）是当前这波 [[ai-education|AIED]] 研究背后的技术。另见 [[multimodal|多模态模型]]（文本、图像、音频）与 [[simulation|模拟]]。
- **机器人与[[embodied-learning|具身]]系统。** [[educational-robotics|教育中的机器人]]增添了具身的、常是[[community-of-inquiry|社会性]]的在场——用于[[computational-thinking|计算思维]]的可编程套件，以及用于辅导、[[storytelling-in-education|讲故事]]与角色扮演的人形/社交机器人。机器人是一条独特的技术脉络，与 [[agentic-ai|智能体式 AI]] 和 [[human-in-the-loop-ai|人在环]]设计交叠。
- **模拟环境与远程实验室。** [[simulation|模拟]]与[[virtual-and-augmented-reality|沉浸式环境]]提供那些否则昂贵、危险或不可得的练习；[[virtual-labs|虚拟与远程实验室]]是实验室的情形，在这里软件必须复现器材，以及器材本应教会的那套推理。
- **基于知识的系统。** [[knowledge-graph|知识图谱]]与 [[educational-nlp|教育 NLP]]表征并处理领域知识，日益与 LLM 结合，用于有锚定、可解释的辅导。

一种以功能为单位的分类法，比一列模型架构更能走进教师[[educational-development|专业发展]]。[[jaksic-engaging-high-school-teachers-ai-2025|Jaksic、Ansaf 与 Massey（2025）]]为九名[[secondary-education|高中]]教师组织了一场为期一天的工作坊，围绕六类 AI 应用——分类、识别、记忆、决策、优化与预测——每一类都配上教师已经在用的一个应用，从垃圾邮件过滤到信用评分。教师入场时对 AI 是否是威胁意见分裂，40% 认为是，40% 尚未决定，而每一位参与者都报告学到了新东西。组织单位是系统做什么，这是教师在课堂工具中能认出来的，而不必知道它是如何被训练的。

## 技术与方法

- **提示工程。** [[prompt-engineering|提示工程]]是教育者与开发者塑造 LLM 产出的方式——卸载与控制借以在 LLM 互动中实现的头号机制。
- **检索增强生成（RAG）。** [[rag|RAG]] 把 LLM 产出锚定在检索到的知识上，减少幻觉、提高准确率——是 [[pedagogical-safety|安全]]教育部署的一项核心技术。
- **强化学习。** [[reinforcement-learning|强化学习]]训练智能体随时间优化行为，用于 [[adaptive-learning|自适应系统]]与 [[game-based-learning|游戏化学习]]。
- **智能体编排。** [[agentic-ai|智能体式 AI]]系统规划并执行多步工作流——常编排多个专门化智能体（见 [[agentic-ai|多智能体系统]]）——并正把 AI 从一个响应提示的工具重塑为一个主动的协作者。
- **教育智能体栈落后于前沿。** [[agentic-ai-education-scoping-review|Wang et al.（2026）]]映射了 474 项研究，发现 GPT 系列模型与 LangChain 占主导，而受治理的工具编排、持久记忆与长视野规划基本缺失——且 474 项中只有 138 项（29%）借鉴教育理论。
- **模型训练与适配。** [[llm-training-and-fine-tuning|LLM 训练与微调]]、[[educational-llm-alignment|教育对齐]]与 [[cstutorbench-slm-tutors|小型语言模型适配]]使通用模型教育专用——尽管知识库的证据把 [[rag|检索]]与 [[prompt-engineering|提示]]排在训练之前的决策序列中，因为一个锚定良好的提示比一个适配过的模型更便宜。

## 技术层如何连接本领域

技术这一脉与知识库的其他主题不可分离：

- **教学：**技术选择体现教学假设——一个建立在 [[socratic-method|苏格拉底式提示]]上的 [[intelligent-tutoring|导师]]与学习者一起推理，而一个答案生成模型可能默认直接给答案（见 [[pedagogy|教学法与教学策略]]）。
- **考核与评估：** [[ai-ed-evaluation|人工智能教育评价]] 与 [[benchmark|基准]]决定 AI 系统是否真的有效；[[assessment|评估]] 与 [[automated-assessment|自动化评估]] 使用技术栈来评分与生成。
- **负责任使用：**技术是 [[reducing-ai-misuse|减少 AI 滥用]]的核心——[[rag|RAG（检索增强生成）]] 锚定、[[guardrails|护栏]]、[[prompt-engineering|提示工程]] [[scaffolding|脚手架]] 与 [[human-in-the-loop-ai|人的监督]]塑造 AI 是支持还是破坏学习（[[cognitive-offloading|认知外包]]、[[hallucination-risk|幻觉风险]]）。

**研究注意力集中在一个狭窄的工具生态切片上。** 把 85 款 AI 工具与 STEM 与工程文献对照映射，[[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky 等（2026）]]发现只有 36 款在研究里可见，而[[conversational-ai|对话式 AI]]/LLM 占 927 条论文—工具连接中的 73.7%，另有 23 篇出版物处于一个既有的实验室情境中。

## 实践启示

- **技术素养支持批判性使用：**理解底层模型与技术，帮助教育者与学习者用好 AI 并批判地评估它（见 [[ai-literacy|AI 素养]]）。
- **按教学意图选择技术：** AI 系统与技术应跟随 [[pedagogy|教学策略]]，而非相反。
- **评估技术层：** [[ai-ed-evaluation|人工智能教育评价]] 与 [[benchmark|基准]] 研究在可靠性、教学法与 [[equity-in-ai-education|公平]]上评估 AI 系统，而非只看头条准确率。
- **机器人与智能体是栈的一部分：** [[educational-robotics|具身]]与 [[agentic-ai|智能体式]]系统把技术 repertoire 延伸到文本之外——并带来它们自己的设计与安全考量。

## 常见误解

**"模型就是全部。"** 检索增强生成与提示工程这类技术，正是为控制与锚定 LLM 的产出而存在，而模型周围的架构常常决定它在课堂上是否可用。同一个模型上的两个系统，可能因为周围的东西不同而在可靠性上完全不同。

**"这个领域的技术成熟度已经确立。"** 映射在要紧之处是单薄的：在 **474 项研究**中，GPT 系列模型与 LangChain 占主导，而**受治理的工具编排、持久记忆与长视野规划基本缺失**，且只有 **474 项中的 138 项（29%）**借鉴了教育理论。被使用的栈远比这个领域所需的栈狭窄。

**"技术选择是技术人员的事，不是教育者的事。"** 本页的框定是：你可以是一位出色的教育者而不必能构建一个 LLM，而你的技术选择仍然塑造 AI 在你的课堂上能与不能做什么。一个系统是否把答案锚定在课程材料上，是一个带有教学后果、且必须有人来作的决定。

**"能力更强的模型会解决这个领域的缺口。"** 编排、记忆与长视野规划是架构问题而非能力问题：文献记录的缺失，是缺少能在时间中治理自身工具使用的系统，而一个更好的模型本身并不提供这个。
