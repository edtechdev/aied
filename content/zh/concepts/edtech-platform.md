---
title: 教育技术平台
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-09T17:00:00-05:00"
connected_faqs: [designing-educational-ai-software]
type: concept
foundations: [ai-education]
pedagogy: [online-teaching-and-learning]
technology: [adaptive-learning, generative-ai, llm, personalized-learning, edtech-platform]
ethics: [equity-in-ai-education]
level: [k 12, higher ed]
confidence: high
connected_resources: [lesson-md, liascript, onmicro-ai, teacher-dev]
translation_of: concepts/edtech-platform
source_updated: "2026-12-04T14:25:00-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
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
connected_concepts: [personalized-learning, adaptive-learning, intelligent-tutoring, learning-analytics, student-modeling, knowledge-tracing, automated-assessment, formative-assessment, generative-ai, llm, open-source, ai-literacy, student-experience, teacher-role, k-12, higher-ed, equity-in-ai-education, privacy, governance, culturally-relevant-pedagogy, stem-education, educational-technology-developers]
connected_articles: [typology-generative-ai-tools-education-2026, making-ai-tutoring-productive-mastery-math-2026, one-click-away-khanmigo-two-year-school-experiment-2026, access-not-enough-ai-tutoring-2026, oatutor-open-source-adaptive-tutor-2023, mooc-to-maic, ai-lms-middle-school-longitudinal, moreno-guaicha-ai-lms-systematic-review-2026, taklif-ai-interest-based-personalized-assignments, edusim-llm-robotic-simulation-education-2026, teachy-mini-generative-social-robot-higher-ed-2026, hypergamification-game-engine-lms, edtech-design-time-generative-ui, lata-ferpa-compliant-local-llm-autograder, vismatic-secure-sandbox-cs-education, learnmate2-llm-adaptive-learning, privacy-aware-classroom-incident-recognition-2026, raza-farooq-aied-review-2020-2025, credentials-carry-evidence-ai-agents-2026, breideband-community-builder-cobi-2026, xai-teachers-trust-edtech-recommendations-2026, edtech-privacy-deferral-2026, synthetic-educational-data-structural-fidelity-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **教育技术平台** —— AI借此交付给学习者与教育者的数字系统、学习管理系统（LMS）、辅导系统与[[online-teaching-and-learning|在线学习]]环境。在[[ai-education|教育中的AI]]领域，平台是*基础设施层*，决定了一项AI能力能否抵达学生、如何被部署（开放对专有、集成对独立），以及谁能访问、改造和评估它。本知识库中的研究从多个角度考察平台：其设计、其采用与投入的约束、其机构治理，以及其公平含义。([[access-not-enough-ai-tutoring-2026|Robinson, 2026]])([[oatutor-open-source-adaptive-tutor-2023|Pardos, 2023]])

## 值得思考的问题

- 想想你最近遇到的一个AI辅导或反馈工具。再想想它实际"栖身"何处 —— 打包它的LMS、平台或应用。那个容器感觉像一个中立的交付载体，还是它的设计选择（开放对专有、集成对独立、云端对本地）可能已改变了你能用它做什么？
- 一项研究发现，近半学生从未使用过一个设计良好的AI辅导平台，且重度用户偏向高成就学生。如果一个工具"原则上"有效而学生不用它，真正的问题在于能力还是平台？这对你评估教育技术意味着什么？
- 专有AI平台能把研究者困在少数封闭系统内，而OATutor这样的开放平台让任何人分叉、实验和发表。当AI教育通过封闭、不透明的平台交付时，研究、公平与机构自主性方面会失去什么？
- 平台的商业模式 —— 谁付钱、谁拥有数据、什么被优化 —— 对平台上实际发生的学习有多大塑造作用？你会去哪里看这种影响？
- 一些新的"AI原生"平台用围绕每个学习者构建的[[agentic-ai|多智能体]]课堂，取代了"一个视频对多个学生"的MOOC模式。在读下去之前，当教学从"一对多对教师"变成"一对一与智能体"，你会担心失去什么？

## 引言

平台位于AI模型或能力与学习者之间。它是把辅导、评估、反馈与管理打包成可用之物的容器 —— 而且关键的是，它通过自己的设计选择、可及性与底层商业模式塑造学习结果。这一概念涵盖Moodle这样的学习管理系统、MOOC这样的大规模在线平台、专门的[[intelligent-tutoring|智能辅导]]系统，以及新兴的智能体化或AI原生课程平台。命名容器不等于命名它的作者：平台是被部署的系统，而决定它做什么的利益相关方是[[educational-technology-developers|教育技术开发者]] —— 这一点在此重要，因为下述采用、公平偏向与采购的发现，通常是平台触及课堂之前所作设计选择的后果。

## 平台在教育中的AI里做什么

教育中的AI平台履行若干不同职能：

- **交付教学与辅导** —— [[intelligent-tutoring|AI辅导]]与[[intelligent-tutoring|智能辅导]]系统的容器，从嵌入LMS的辅导到独立的适应性辅导平台。
- **管理学习环境** —— 课程组织、注册、进度追踪和传统LMS平台提供的管理。
- **承载评估与反馈** —— [[automated-assessment|自动化评估]]、[[formative-assessment|形式性评估]]与[[feedback|反馈回路]]运行之处。
- **收集与分析学习数据** —— [[learning-analytics|学习分析]]与[[student-modeling|学习者建模与自适应教学]]的基底。
- **治理访问与部署** —— 关于[[open-source|开源]]对专有、本地对云端、以及哪些机构和学习者可用的决策。

## 来自研究的关键发现

### 采用率而非能力，常常是绑定约束

一个平台原则上可以有效却在实践中失败，如果学习者不使用它。对一个[[ai-literacy|AI素养]]（阅读）辅导平台的两项[[rct|随机对照试验]]发现，**近半对照组学生从未使用该平台**，用户平均每周仅使用2–5分钟 —— 远低于产生阅读增益所需的剂量。一位面对面的投入辅导师显著提高了使用率与投入度，却仍未产生成绩增益，且平台用户偏向高成就学生，引发公平关切。([[access-not-enough-ai-tutoring-2026|Robinson, 2026]])

顺序与能力同样重要：一项对100多项AI-in-教育研究（2020–2025）的综述把端到端平台置于采用栈的顶端，论证机构应先奠定形成性评估、领导力容量与共享规范，再去购买把它们规模化的平台（[[raza-farooq-aied-review-2020-2025|Raza与Farooq（2025）]]）。

落差是消息层面的，不是登录层面：在一项为期两年的整群随机试验中，96%的学生试过Khanmigo，但中位学生只在17%出错课次中给它发过消息，且~14.5%的消息携带了真正的数学问题或推理步骤 —— 成本为每名学生每年\$15（[[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos与Low, 2026]]）。

绑定约束在于AI坐在平台的哪个位置：在一项6,000名初中生的试验中，测得的效应来自练习环境内的结构化触点 —— 每位达到掌握的学生有2.0次"帮我开始"、2.3次出错后讲解和3.2次步骤解释 —— 而单是AI访问几乎没带来增益（[[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos等人（2026）]]）。

### 教育者报告使用哪些工具，以及什么在把关访问

一份关于教育者报告平台选择的罕见普查，来自一项基于九国211名教育者构建的2026年分类法。抵达课堂的工具，不成比例地是那些有免费档位的，因为"有公开免费版本"是一项纳入标准，且被提名最多的是通用助手和媒体生成器，而非专用平台。所列五十种工具中约一半生成图像、音频、视频或幻灯片，而文档接地型助手（NotebookLM、Elicit、SciSpace、Humata、Research Rabbit）构成研究类别中最连贯的簇。专门的[[intelligent-tutoring|辅导]]系统呈现为一个小而[[discipline-specific-aied|学科特定]]的群体，而非报告使用的中心 —— 这为上述采用问题提供了更宽的框架，在其中平台要与师生早已开着的通用工具争夺注意力。([[typology-generative-ai-tools-education-2026|Bower, 2026]])

### 平台模式至关重要：开放对专有

- **专有平台**为研究设障：想复制或扩展[[adaptive-learning|自适应学习]]实验的研究者，往往被限制在少数封闭平台内。
- **开放平台**降低了这道门槛。**OATutor**是第一个基于ITS原则构建的开源适应性辅导系统 —— 一个MIT许可的代码库，配Creative Commons代数内容库、[[knowledge-tracing|知识追踪]]掌握估计与内置A/B测试 —— 让研究者分叉、实验并发表完整端到端系统。([[oatutor-open-source-adaptive-tutor-2023|Pardos, 2023]])
- **透明度是前置装载的。** 在同一份对48份平台政策的审计中，数据收集与第三方共享披露得相对较好，而AI专项披露与问责滞后，48家平台中有16家（33%）尽管有可见的AI功能却未作任何有意义的AI披露（[[edtech-privacy-deferral-2026|Nair与Greenstadt, 2026]]）。

- **开放性体现为采用，而不只是研究的便利。** 在 43 项关于学习管理系统内 AI 的研究中，Moodle 承载了 44.4% 的实施，作者将其归因于它的 REST API 与 LTI 支持；Canvas 与 Blackboard 则主要经由企业级分析 API 接入（[[moreno-guaicha-ai-lms-systematic-review-2026|Moreno-Guaicha 等人，2026]]）。

- **LMS API限定了游戏集成平台能评估什么。** 一个从Blackboard内容生成可玩世界的高度游戏化试点，无法渲染选择题或开放题，因为学生作用域的token不返回题目内容，也不存在用于提交运行时答案的端点（[[hypergamification-game-engine-lms|Yusubov等人，2026]]）。
- **隔离与成本是平台设计变量。** VISMATIC把无根容器（与JupyterHub不同，它阻止横向移动与主机失陷）与API级进程遥测配对，在单个标称支持10至20人的Raspberry Pi 5节点上运行19名学生和1,880条记录事件（[[vismatic-secure-sandbox-cs-education|Arroyo等人（2026）]]）。

平台可以治理受评作业在何时、何地进行，而不只是评什么：saval.app 在设计上只限课堂使用，教师会在排定的辅导课期间启动一个针对本次会话的测验码。凭借禁止复制粘贴与每次会话后可查询的审计轨迹，诚信问题被交付信封本身消解，而不是由检测器来回答（[[durrani-gamified-pbl-unesco-assessment-2026|Durrani, 2026]]）。

### AI原生平台正在重塑在线教育

平台范式本身在演进。**MAIC**（Massive AI-empowered Course，大规模AI赋能课程）用[[llm|大语言模型（LLM）]]驱动的多智能体课堂 —— "N个智能体对1个学生" —— 取代了MOOC的"N个学生一个视频"模式，用专门的[[teacher-role|教师]]、助手、同学和分析智能体交付规模化的个性化自适应学习，它把课程制作从约\$25K/60小时降到不足\$2/30分钟。([[mooc-to-maic|Yu, 2024]]) 类似地，AI集成的LMS设计提出超越仅工作流型平台，走向带策略门控（有界）AI、形成性提示、间隔复习与教师[[visualization|仪表盘]]的实时教学支持。([[ai-lms-middle-school-longitudinal|Etchie and Olutosin, 2026]]) 在部署谱的另一端，课堂嵌入的AI必须在真实物理环境中证明可行。Community Builder（[[breideband-community-builder-cobi-2026|CoBi]]）—— 一个用[[speech-and-voice-technologies|语音识别]]与语言理解来可视化小组协作话语的全班平台 —— 借助商用麦克风与可扩展的云流水线在嘈杂的初中课堂成功部署，显示实时语音-AI基础设施能在真实的[[k-12|K-12]]环境中运作，即便界面错配（教师与学生视角对反馈是组级还是班级级的分歧）造成了部署摩擦。

### 基于兴趣与上下文感知的平台功能

平台可以超越表现数据实现个性化。**Taklif.AI**是一个基于学生的**课外兴趣与文化背景**生成大学作业的LLM平台，与[[culturally-relevant-pedagogy|文化相关教学法]]对齐，从一刀切的作业转向兴趣驱动的投入。([[taklif-ai-interest-based-personalized-assignments|Kurdya, 2026]])

### 建立在通用模型之上的专用层

平台的贡献往往是通用模型所缺乏的结构。[[learnmate2-llm-adaptive-learning|LearnMate^2]] 把一个 LLM 包裹在学习规划、情境内帮助与表现响应式活动中，在一项 16 名参与者的比较中，它在测验上同时胜过与 Gemini 2.5 Pro 配对的 Khan Academy（M = 13.375 对 10.875，p = .0126；7.875 对 5.875，p = .0012）。[[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]] 把自然语言指令转化为面向初学者的 CoppeliaSim 机器人行为，在 108 个案例中对 100% 的简单任务与 88.9% 的复杂任务取得成功。

## 对设计与研究的启示

1. **为采用率而设计，不只是为能力。** 一个平台的有效性取决于学习者是否真的投入其中；支持结构、上手引导与排程与AI本身同样重要。([[access-not-enough-ai-tutoring-2026|Robinson, 2026]])
2. **把平台结构当作公平杠杆对待。** 谁从平台受益取决于访问、基础设施与投入约束 —— 平台设计必须经[[equity-in-ai-education|公平性]]视角检视。([[access-not-enough-ai-tutoring-2026|Robinson, 2026]])
3. **研究优先用开放、可复现的平台。** OATutor这样的开源平台使可复现的适应性学习研究和共享证据基础成为可能。([[oatutor-open-source-adaptive-tutor-2023|Pardos, 2023]])
4. **以治理与边界设计AI原生平台。** 隐私优先的架构、数据最小化、可审计日志与基于角色的访问，随着平台走向AI集成而至关重要 —— 连接到[[privacy|隐私]]与[[governance|AI 治理]]关切。([[ai-lms-middle-school-longitudinal|Etchie and Olutosin, 2026]])
隐私可以被建进流水线而非政策：一个在匿名姿态轨迹上训练的课堂事件检测器，让未成年人的面部与外貌线索不进入系统，尽管每种方法在零样本迁移到真实课堂时都损失了准确率，所提出模型的最佳准确率为63.41%（[[privacy-aware-classroom-incident-recognition-2026|Parmar等人（2026）]]）。
5. **用教师的领域语言解释推荐。** 当一个平台的AI功能其解释可理解且有教学意义时，它赢得信任与采用：在一项使用AI分组推荐工具（GrouPer）的被试内实验中，[[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor等人（2025）]]发现，以课程语言框定的领域驱动解释，比原始特征重要性解释更显著地提升了教师的可理解性、信任与接受度 —— 且真实课堂使用对完全接受仍然重要。([[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor, 2025]])
6. **把产出证据的系统与评分它的系统分开。** 当智能体能替学习者完成一门课程时，[[credentials-carry-evidence-ai-agents-2026|Srivastava（2026）]]论证，平台必须发出关于学习者推理的同期、可检视的证据，且不能是唯一的评分者 —— 环境、颁发方与验证方应当独立。([[credentials-carry-evidence-ai-agents-2026|Srivastava, 2026]])
7. **在设计时而非运行时生成表征。** [[edtech-design-time-generative-ui|Neshaei等人（2026）]]论证运行时适配无法规模化验证，提出把内容编码为模态无关的语义卡片，再由之在发布前生成并经教师批准交互式、音频、简化文本与低带宽变体 —— 消除每学习者的推断成本，尽管未报告原型。

## 常见误解

**“如果一个平台原则上有效，学生就会使用它。”** 能力与使用率是两个不同的问题，而使用率常常是约束的那一个。在一项为期两年的整群随机对照试验中，**96% 的学生尝试过 Khanmigo**，接近全员采用，然而在**他们出错的会话中，中位学生只在 17% 的会话里给它发过消息**，而那正是这件工具被造出来的时刻。一个记录到全班的平台，并没有改变这个班。

**“采用是用登录数来衡量的。”** 有信息量的缺口在消息层面，而不是账户层面。在同一项试验中，只有**约 14.5% 的消息带有真正的数学问题**。96% 的学生完成了访问事件；大约每七次互动中只有一次做了智识上的工作。在这里报告一个登录数字，描述的将是一个并不存在的成功。

**“开源与专有只是一个许可细节，不影响结果。”** 平台模式塑造了机构能用该系统做什么：像 OATutor 这样的 [[open-source|开源]] 平台（一个 MIT 许可的自适应辅导工具，配有知识共享的代数内容库、[[knowledge-tracing|知识追踪]] 掌握估计与内建的 A/B 测试）让一个院系能够为自己的[[pedagogy|教学法]]做测量与修改，而封闭平台不能。许可决定了谁可以做这个实验。

**“在一个机构有效的平台，被采用后也会有效。”** 平台效应经由本地治理起作用：隐私优先的架构、数据最小化、可审计的日志与基于角色的访问，才是让一个 AI 集成的平台能够被部署的东西，而它们是机构决定，而不是你能从厂商演示中推断出来的功能。
