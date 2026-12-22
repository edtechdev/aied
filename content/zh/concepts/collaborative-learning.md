---
title: 协作学习
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_resources: [nowcomment]
type: concept
foundations: [ai-education]
pedagogy: [collaborative-learning, scaffolding]
ethics: [equity-in-ai-education]
connected_faqs: [ai-help-hurt-collaborative-learning, asynchronous-online-courses-ai, group-work-ai]
audience: [learners]
level: [k 12, higher ed]
confidence: high
translation_of: concepts/collaborative-learning
source_updated: "2026-12-19T10:05:25-05:00"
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
connected_concepts: [pedagogical-patterns, pedagogical-partnerships, group-work, problem-based-learning, online-teaching-and-learning, active-learning, icap-framework, scaffolding, teacher-role, human-in-the-loop-ai, equity-in-ai-education, ai-literacy, k-12, higher-ed, inclusive-learning, neurodiversity, distributed-cognition, self-regulated-learning, project-based-learning, human-ai-collaboration, trust-calibration, pedagogical-agent, student-modeling, student-engagement, pedagogy]
connected_articles: [nixon-social-cost-ai-teammate-2026, lin-ai-peer-collaborative-math-learning-2026, genai-support-threaten-learning-k20-expert-consensus-2026, chen-pbl-pjbl-genai-meta-analysis-2026, jin-emergent-learner-agency-implicit-hai-2026, adaptive-ai-scaffold-collaborative-problem-solving-2026, genai-counter-learner-groupthink-2025, polished-artifacts-fragile-engagement-2026, epistemic-emotions-collaborative-problem-solving, hingle-collaborative-ai-literacy-2025, neurodivergent-computing-students, teacher-student-agency-orchestration, niari-ai-pedagogical-mediator-collaborative-learning, hao-human-ai-collaborative-problem-solving-cognition, golrang-propact-pair-programming-2026, spritz-ai-disciplinary-mediation-student-teams-2026, academic-league-of-ai-2026, icap-cognitive-engagement-llm-agents, llm-facilitation-timing-online-discussions, ba-ai-agents-cscl-review-2026, wei-perkins-genai-student-collaboration-scoping-2026, astra-multi-agent-tutoring-benchmark-2026, xu-genai-collaborative-space-2026, breideband-community-builder-cobi-2026, oppenheimer-llms-collaborative-learning-partners-2026, hao-peer-exposure-bridging-social-capital-ai-summaries-2026, chen-zou-genai-group-assessment-agency-2026, ethics-training-agents-group-ethics-discussion-2026, chen-bertopic-ai-online-learning-research-topics-2026, wang-genai-metacognitive-prompting-preconceptions-2026, bjet-many-hands-make-light-work-2026, alam-process-oriented-collaborative-essays-2026, xu-llm-role-configurations-preservice-teachers-2026, roberts-triggers-regulation-agent-supported-collaborative-learning-2026, liu-psychological-needs-knowledge-practices-vocational-2026, zhang-collaborative-knowledge-construction-genai-2026, niu-multi-agent-questioning-patterns-2026, zhang-uptake-ai-trigger-feedback-collaborative-learning-2026, yan-tacit-regulation-ai-peer-personas-2027, chen-medium-composes-collaborative-learning-2026, juan-genai-social-interactivity-shared-agency-2026, peng-collaborative-learning-analytics-dashboards-2026, hopfl-phase-based-ai-constraint-collaborative-teaching-2026, wu-intelligent-chatbot-supported-collaborative-learning-2026, lehtinen-collaborative-learning-fostering-thinking-teacher-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **协作学习（Collaborative Learning）** — 学生协同解决问题、完成任务或建构知识的教学取向，由 AI 工具支持或中介。在[[ai-education|教育中的人工智能]]里，协作学习[[research-methods-aied|研究]]横跨 AI 作为协作伙伴、AI 作为人类协作的中介，以及协作式 AI 导学系统的设计。

## 值得思考的问题

- 回想一次你在小组中深入学到某件事的经历。是什么使它奏效？现在想象一个 AI [[conversational-ai|聊天机器人]]加入那个小组 —— 它会如何强化，或悄无声息地削弱你所体验到的？
- 研究发现一种权衡：把推理委派给 AI 产生最好的任务表现，却最缺乏自我调节性参与；而建构自我[[self-regulated-learning|调节]]的那种模式在任务上表现较差。如果必须选择，你会保护哪个 —— 结果，还是奋斗？
- ICAP 框架把“互动式”协作列为参与的最深形式。一个替小组作答的 AI，会不会实际上把协作从互动式降格为仅仅是被动 —— 即使学生感到更满意？
- 一项研究发现，AI 中介只在保持中立时才被信任；当 AI 转向建议或质疑时，这种信任便受到侵蚀。一个小组的 AI 中介究竟应该有多中立？
- 当[[learners|学习者]]用 AI 产出一件精致的成果时，他们可能跳过建构理解所需的认知努力。你会如何设计一个把分歧与冲突浮现出来、而非将其抹平的 AI 伙伴？
- 神经多样性学生报告说需要结构化的作业、小而稳定的团队，以及明确的角色。如果 AI 协作工具是为“平均”学习者而造，谁可能被排除在外 —— 你又会如何不同地设计？

## 引言

协作学习奠基于[[sociocultural-learning|社会文化理论]]的学习观，后者把知识建构定位为根本上是社会性的。AI 引入了新的动态：AI 可以作为同伴、促进者或协作过程的参与者。本知识库的文章探讨 AI 中介的协作如何影响[[learning-gains|学习结果]]、认知参与与[[equity-in-ai-education|公平]] —— 以及协作结构必须如何设计以容纳多样的学习者。

**作为构念的协作对作为结构的小组作业。**协作学习是更宽的理论：知识通过共同活动与对话被共建。[[group-work|小组作业]]是其最具体的形式实现 —— 一个团队产出一份共享的成果，往往还有一份共享的成绩。两者密切相关但并不相同：一个小组可以在没有真正协作的情况下运转（任务被分割为独立部分、工作只是被拼合），而协作也可以在没有正式小组的情况下发生（两人组、全班对话，或人–[[student-ai-interaction|AI 交互]]）。AI 恰恰最用力地压在这个缝隙上 —— **[[chen-zou-genai-group-assessment-agency-2026|Chen 与 Zou（2026）]]**发现，有些小组的个人[[generative-ai|GenAI]]实践从未变成集体能力，因为任务从未要求共同工作；而在另一些小组中，共享的成绩使 GenAI 使用成为一个协调问题。[[group-work|小组作业]]页面深入考察这些动态；本页则把更宽的镜头留在协作学习整体上。

**AI 作为协作伙伴**探讨 AI 在小组学习中的角色。**[[polished-artifacts-fragile-engagement-2026|Cress 与 Kimmerle]]**概念化了学习者用 AI 产出精致知识成果时认知努力减少的风险，主张把 AI 结构化为一个保全认知冲突的论辩性伙伴。在课堂规模上检验这一点，**[[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 与 Connell Pensky（2025）]]**让社会科学导论学生（n = 154）撰写论辩性文章，接受来自[[llm|大语言模型]]如 ChatGPT、Gemini 或 Claude 的批评，然后加以采纳或反驳。盲编码者在 92.7% 的回应中发现反思，在 87.8% 中发现对 LLM 主张的主动反驳（评分者间 κs = 0.81–0.89），证据表明学习者表现得像[[critical-thinking|批判性]]消费者，保全而非放弃了批评的认知冲突。**[[epistemic-emotions-collaborative-problem-solving|Anindho et al. (2026)]]**考察情绪如何塑造与 AI 的协作[[problem-solving|问题解决]]。**[[hingle-collaborative-ai-literacy-2025|Hingle and Johri (2025)]]**探索协作式[[ai-literacy|AI 素养]]发展的路径。

**媒介本身也能构成。** Chen（2026）主张，生成式 AI 改变了协作学习的基质：媒介如今解释并构想观念，而不仅仅容纳学习者的贡献，因此把 AI 当作同伴会漏掉这一转变的一部分。这可能会动摇积极互赖、主体间性、交互性、社会共享调节与集体认知责任；该文提出，把模型输出呈现为可检视、可批注的制品，而不是对话中的一轮发言（[[chen-medium-composes-collaborative-learning-2026|Chen（2026）]]）。

**角色特定的智能体并不会自动产生角色特定的协作。** 在一门 411 名学生的在线课程中，向 AI 教师、助手与伙伴提出的 224 个问题聚为三种策略：向教师提出的快速事实性问题，由助手与伙伴分担的程序性问题，以及留给教师的更深层分析性问题（[[niu-multi-agent-questioning-patterns-2026|Niu 与 Zhang，2026]]）。涉及 AI 的对话比人类同伴对话更频繁地升级（35.2% 对 20.5%），但也携带了多得多的无关内容（24.0% 对 8.2%），而人类对话更常停留在综合层面（33.0% 对 23.4%）。该研究把这一对比读作一种分工：智能体加速转换，而同伴对话维持一条探究线索。

促进者的认可是学生是否接受一个唱反调的智能体的最强观测杠杆：在十二支跨专业团队中，那些教师促进者影响了其 AI 整合的团队，把 AI 评为更属于团队的一部分（M = 3.08 对 2.64）、其[[feedback|反馈]]更有帮助（M = 3.44 对 2.93）（[[genai-counter-learner-groupthink-2025|Wiss 等（2025）]]）。

**AI 中介的同伴协作**考察 AI 如何为人类对人类的协作[[scaffolding|搭脚手架]]。**[[golrang-propact-pair-programming-2026|Golrang (2026)]]**与**[[agent-voice-accents-k12-group-learning|Ravi (2026)]]**探索 AI 智能体特征如何影响小组动态。**[[ai-agents-peer-learning-discourse]]**记录[[agentic-ai|AI 智能体]]相互教学如何产生类似人类同伴学习的话语模式。覆盖全班的系统把这一点延伸到协作的*关系*维度：**[[breideband-community-builder-cobi-2026|CoBi]]**运用[[speech-and-voice-technologies|语音识别]]与语言理解来检测“鼓舞人心的”小组话语（相互尊重、公平、致力于共同体、推动思考前进），并返回非评价性的、班级层面的[[visualization|可视化]]，以支持共同体建设与协作技能，刻意不提供学生或小组层面的反馈，以保护[[privacy|隐私]]与[[trust|信任]]。

**神经多样性视角下的协作**揭示关键的设计要求。**[[neurodivergent-computing-students|Zastudil 等]]**发现，神经多样性学生需要结构化的作业、角色被明确定义的小而稳定的团队，以及可预测的交互模式 —— 这些是 AI 协作工具必须容纳的要求。这使协作学习连接到[[inclusive-learning|包容性学习]]与[[neurodiversity|神经多样性]]。

**教师–AI 协作**考察教师与 AI 如何协同工作。**[[teacher-student-agency-orchestration|Yang et al. (2026)]]**与**[[teacher-ai-teaming-five-levels|Cukurova (2025)]]**探索人机协作教学的框架，连接到[[teacher-role|教师角色]]与[[human-in-the-loop-ai|人在回路中的 AI]]。

**AI 作为[[pedagogy|教学法]]中介**把 AI 在协作中的角色重新概念化，超越工具或同伴。借助社会文化理论与[[distributed-cognition|分布式认知]]，**[[niari-ai-pedagogical-mediator-collaborative-learning|Niari]]**把 AI 定位为交互编排、认知意义建构与调节过程中的一个主动参与者，在人类与非人类行动者之间重新分配能动性、权威与责任，而不排挤学习者或教师的能动性。这使协作学习奠基于一种社会中介的、共同调节的 AI 观，而非个体主义的 AI 观。

**协作模式与效率–调节权衡。**对大学生与 AI 协同进行复杂问题解决的实证研究识别出三种不同模式 —— *委派式推理*、*协同性阐释*与*委派式精加工*。最高效的模式（委派式推理）产生最高的任务表现，却带来最低的学习者自我调节性参与。自我调节最强的模式（协同性阐释）在任务结果上表现较差。([[hao-human-ai-collaborative-problem-solving-cognition|Hao, 2026]]) 这揭示了一个核心设计张力：协作学习环境必须在分布式人机系统的效率与学习者[[self-regulated-learning|调节]]性参与的深度之间取得平衡。

关于 AI 支持的协作工作，唯一可得的元分析对比位于 GenAI 支持的问题式/项目式学习干预内部，其中同伴协作汇总为 g = 0.885，个人工作为 g = 0.416，但差异只达到边缘趋势（QM = 3.675，p = .055），且个人工作一侧只依赖两项研究 —— 因此“协作在 GenAI 下胜过独自工作”的汇总证据只是提示性的，而非已确立（[[chen-pbl-pjbl-genai-meta-analysis-2026|Chen 等，2026]]）。

实地层面的绘图从另一个方向得出同一结论：一项对 2010 至 2023 年 1,048 篇"AI 应用于在线学习"文献的 BERTopic 分析发现，以社会为导向的、关于 AI 支持的协作学习与共同体发展的工作从未成为主导主题，作者把这归因于一个以个体层面的[[learning-analytics|分析]]为中心的语料（[[chen-bertopic-ai-online-learning-research-topics-2026|Chen 等（2026）]]）。

**GenAI 可以成为班级网络的枢纽。** 在一门 28 名学生的研究生统计学课程中，在七次作业中既与同伴又与 GenAI 合作的学生，比直到课程后期才单独工作的学生拥有更高的度中心性，并取得更高的作业与项目分数；把 GenAI 从网络中移除降低了网络密度（[[juan-genai-social-interactivity-shared-agency-2026|Juan 等（2026）]]）。该课程使用了一个要求记录计划、资源、反思与最终回答的支架，因此这一模式描述的是有引导的使用，而非免费获取。

一项对 18 项研究的[[meta-analysis-systematic-review|范围综述]]在同一小组作业上绘制了同样的权衡：GenAI 既支持了知识发展、想法生成与沟通效率，也降低了对同伴交互、协商与集体意义建构的需求；随机证据发现了更具创新性的 AI 建议，而参与者的总体创新性却没有显著增益（[[wei-perkins-genai-student-collaboration-scoping-2026|Wei 与 Perkins（2026）]]）。

随机证据给了这项关系性代价一个数字。[[nixon-social-cost-ai-teammate-2026|Nixon 等人（2026）]]把 33 个学生团队分配为“两名学生加一名 AI 队友”或“三名学生”；在 AI 团队中，学生相互接续得更少（回应性 g = −0.78），报告的[[belonging|归属感]]也更低（4.58 对 5.27），而这一下降与 AI 占用了多少发言时间同步。

**决定房间感受的是人格，而不是在场。** [[yan-tacit-regulation-ai-peer-personas-2027|Yan 等（2027）]]把一位鼓励型或异议型的 AI 放进 572 个三人小组，且未告知其中有一台机器在场。鼓励型智能体在每项任务上都把整组讨论质量提升到全人类三人组之上（两名人类加一名 AI 时为 0.59 到 0.73 个标准差单位），而异议型智能体在创造性任务（−0.86）与伦理性任务（−0.72）中降低了它，并且只在创造性任务中付出了[[pedagogical-safety|心理安全感]]（−0.67）。个体表现只移动过一次：两名人类加一位异议型智能体在分析性任务上胜过全人类小组（b = 0.85）。

**角色设计是协作知识建构的*质量*（而非数量）的杠杆。****[[cheng-symbiotic-role-design-human-genai-collaboration-2026|Cheng 等（2026）]]**在 16 个小组的 58 名[[higher-ed|研究生]]与其 AI 伙伴之间轮换担任主持人、分析者与辩者角色。该结构把小组思维导图的*内容*提升了近一个完整 SOLO 层级（M = 3.65 到 4.59，z = 3.771，p < 0.001），而节点与分支数量保持平坦 —— 是组织而非覆盖 —— 代价是协作[[cognitive-load-theory|认知负荷]]的温和上升（p = 0.023）。[[network-analysis|滞后序列分析]]增加了一个评价自我转移和一条冲突–辩护路径，这是工具单独所不能产生的，把[[human-ai-collaboration|人机协作]]定位为一个设计问题，而非工具问题。

**GenAI 作为小组中的智能体与空间 —— 模式重要。****[[xu-genai-collaborative-space-2026|Xu 等（2026）]]**观察到，一个团队*如何*接触 GenAI 塑造了协作：在同步工作中使用单一共享界面时，团队共建“集体提示”，运行一个表层–评价–嵌入循环，并把聊天记录当作共享记忆；在异步工作中，私下提示与输出的“去标签化”使[[explainable-ai|透明度]]碎片化，并提高了维持一个共享认知模型的成本。他们的 GenAI 支持协同工作（GSCW）透镜把 GenAI 框定为一个可配置的智能体（从个人助手到团队成员）与一个交互式的协作空间 —— 把接触配置直接连接到与[[icap-framework|ICAP]]相关的互动参与质量。

**GenAI 作为小组协调的基础设施 —— 以及合作被抹平的风险。**[[chen-zou-genai-group-assessment-agency-2026|Chen 与 Zou（2026）]]**展示了十五个[[teacher-education|职前教师]]小组在一个计入成绩的小组[[speaking-and-presentation|汇报]]中如何处理 GenAI，其分化与“小组压力增加 AI 依赖”这一通常假设相反。五个小组为解决一个熟悉的协作问题而加剧了使用 —— 不知道同伴的部分写了什么 —— 把这项工作交给聊天机器人使其变得可理解，并对齐自己的部分，有一个小组把它的循环重构为*讨论 → 外化给 GenAI → 集体复核 → 再讨论*。作者把这读作不只是[[cognitive-offloading|认知外包]]，因为学生保留了判断、而工具吸收了协调，但警告更顺畅的工作流可能绕过分歧，而凝聚力传统上正是经由分歧建构的，这使关系性劳动成为一个开放问题。七个小组反而削减了 GenAI 使用，以保护在共享课堂中建构的[[situated-learning|情境化]]知识（“AI 只知道你打字那一刻”）、对同伴的[[bias-mitigation|公平]]、跨小组的原创性，以及小组已经持有的视角多样性。三个小组完全没变：任务被分割为独立部分时，个人层面精熟的 GenAI 实践从未变成集体能力，尽管连贯性是一项显性标准。这一模式提示，决定一个小组拿 AI 做什么的是小组规范，而非工具 —— 而集体采纳可能降低被感知的[[ai-misuse-learning-harm|误用风险]]，而非提高承诺。

**小组的认识配置决定 AI 坐在哪里，而不是它被使用的频率。** [[wang-genai-metacognitive-prompting-preconceptions-2026|Wang 等人（2026）]] 在一场 60 分钟的 Go-Lab 能量形式探究中，给十四个职前教师小组配备了一个由学习者发起的[[metacognition|元认知]]聊天机器人；八个小组持有不同的前概念，六个小组在[[prior-knowledge|先备知识]]相当的情况下持有相似的前概念（U = 293.50，p = 0.515）。两类小组提出的问题数量相当，保留的 39 条提示以 18 对 21 分布，功能分布相互重叠。分歧出现在采纳上。

过程挖掘把 AI 查询协商放在异质小组的一个整合枢纽上，有三条入径与两条出径，55.6% 的情况下从一句概念陈述到达；而在前概念相似的小组里，它位于一条"先查询、后处理"的线性路径上。异质小组对 AI 输出持续给出正面或中性的评价，而相似小组持续给出负面评价，作者部分将其归因于一个主动发言的智能体在小组已经达成一致之后才出现。39 条提示中有 12 条遇到的是简短的信息性追问与范围澄清，这成为他们主张设置一个请求分类层、把元认知提示与程序性提示区分开来的理由。

**把协作作为教学的对象。**[[golrang-propact-pair-programming-2026|ProPACT]]是一个面向结对[[cs-education|编程]]的、AI 驱动的[[intelligent-tutoring|自适应导学系统]]，它把*二人组*（而非个人）作为分析单元，实时建模联合视觉注意、联合心智努力与基于瞳孔的信号，以提前最多 30 秒预测协作失效并在其发生前干预。接受主动反馈的二人组取得了显著更高的调试成功率、更高效地完成任务，并在之后表现出协作调节的持续增益 —— 证据表明 AI 可以教会协作本身，而不只是支持一项任务。测量协作胜任力面临评估协作问题解决（CPS）技能的互补性挑战，后者传统上需要把模拟任务的过程数据人工编码为 CPS 行为 —— 耗时且难以规模化；对预训练语言模型的[[prompt-engineering|情境感知提示]]通过建模情境依赖并融合认知与社会能力，使这一编码自动化，性能优于强基线。

**脚手架应匹配小组谈话的顺序，而非其频率。****[[adaptive-ai-scaffold-collaborative-problem-solving-2026|Wong、Bulathwela 与 Cukurova（2026）]]**挖掘了 65 名学生的三人组对话序列，发现一种顺序 —— 先转述、再提议、后质疑 —— 与改善相关，而逆序则不然；最大化的脚手架既提高了在任务行为，也增加了照本宣科与更少的问题解决指标。

**小组谈话的结构分析需要一个可操作的"线索"定义。** [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi 等人（2026）]] 发表了一份线索识别指南，用于在同步多方转写中识别话题线索。经三名受过训练的研究者反复社会性协商修订后，它在一份 200 条话语的验证转写上达到 Cohen's kappa 0.89；应用于 12 份转写（2,371 条话语）时，恢复出 315 棵线索树 —— 谁发起话题、谁回应谁、哪些贡献无人接续的结构骨架。

[[zhou-gaiva-human-ai-video-analysis-2026|Zhou、Kang 与 Nguyen（2026）]] 为小组协作测量增加了一条非言语轴线：一份扎根于 Goodwin 与 Dillenbourg 框架的五类视频投入编码簿，由 GPT-4o 应用于 MLLM 转写。归纳得出的"边缘参与"构念 —— 个体专注同时保持对同伴的觉察与重新投入的准备 —— 在 10/10 个编码批次中都出现，尽管它在两种指导理论中都没有直接先例。

**AI 作为中立中介 —— 以及它不再中立时的张力。**[[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]]是一个基于 Discord 的[[llm|大语言模型]]探针，通过浮现隐含假设并把匿名化的综合返还给共享讨论，来中介跨学科学生团队中的学科边界。学生既把它视为认知支持、也视为关系性缓冲，但出现了一个核心张力：AI 被感知到的中立性是承重的，一旦 AI 从中立中介转向顾问或挑战者便会受到侵蚀 —— 这是[[pedagogical-agent|智能体]]在保全[[human-ai-collaboration|人机协作]]与[[trust-calibration|信任校准]]的同时中介协作的一个关键设计约束。

**一个结构化的促进者协议 —— 及其谄媚风险。****[[ethics-training-agents-group-ethics-discussion-2026|Seo 等（2026）]]**用一个结构化的发散–审议–收敛协议扩展了协作式[[learning-design|学习设计]]：一个 LLM 促进者堆叠发言轮次、为各阶段计时，并增量式地总结，45 名学生认为这种格式简单、像讨论，并降低了对外部促进的需求。该设计的转折点在于研究所直接测量的一个张力：智能体支持了视角采纳的广度（小组产出了更大、更多样的利益相关者与方案集合，且智能体一贯地为少数派观点发声），然而[[ai-sycophancy|谄媚的]]、无推理的赞同抹平了使协作深化思考的认知冲突。参与者要求智能体输出展示中间审议步骤而非只有结论，并要求保留真正分歧的反论点。

**面向 AI 教育的协作结构。**[[academic-league-of-ai-2026|AI 学术联盟]]通过民主的学生[[governance|治理]]与项目团队来组织 AI 教育，把[[active-learning|主动学习]]与[[project-based-learning|项目式学习]]嵌入一个协作的、与共同体相连的结构。

**是什么让一个 AI 被认作同伴而不是导师。** [[lin-ai-peer-collaborative-math-learning-2026|Lin 等人（2026）]] 让七名领域专家与一个"大五"人格智能体协作，该智能体在求解一元二次方程时，其[[motivation|动机]]立场会在前瞻、表现与[[reflection|自我反思]]之间转换。参与者依据它的社会行为而非数学能力来评判它：不带评判的空间、试探性的推理、恰当的不完美，以及对学习者节奏的尊重，读起来像同伴；而盲目附和与过度指导则把它推回导师的位置。作者还报告了一个值得保留的张力 —— 像同伴与对同伴有用并不总是一致 —— 这正是同伴协作本身长期存在的风险：同伴可能相互确认彼此的错误。

### ICAP 框架：协作作为最高的参与模式

协作学习占据[[icap-framework|ICAP 框架]]（互动式–建构式–主动式–被动式）的顶端：*互动式*模式 —— 通过对话共建意义、捍卫一个立场，或协同解决 —— 在 Chi 的分类中产生最深层的知识改变。这使 ICAP 既是协作教学法的理据，也是对 AI 的设计约束。一个中介讨论的 AI（如[[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]]或[[golrang-propact-pair-programming-2026|ProPACT]]所做）恰恰在维持*互动式*参与时才有价值；一个替小组作答或抹平认知冲突的 AI，可以把协作降格为仅仅*主动式*或*被动式*。基于 ICAP 的标注（参见[[icap-cognitive-engagement-llm-agents|协作对话的扩展 ICAP 测量]]）与促进时机研究，都把互动话语的质量视为关心的结果，把协作学习奠基于[[student-engagement|学生参与]]与 ICAP 层级之上。([[icap-cognitive-engagement-llm-agents|Do, 2026]])([[llm-facilitation-timing-online-discussions|Tsirmpas, 2026]])
- **GenAI 可以坐主持人位，而不是辅导位。** Chen 等（2026）对 64 名[[undergraduate-education|本科生]]做了为期 16 周的准实验，两个条件都配有一个 AI 智能体与一个结构化平台，唯一不同的是调节脚手架：一个自适应 SSRL 智能体对静态的数字工作表（[[chen-genai-team-moderator-cscl-shared-regulation-2026|Chen 等，2026]]）。自适应组的参与平等性更高，但参与强度没有更高，这是重新分配而不是更多发言的特征。
- **重新分配偏向评价与质疑。** 在一项 71 名学生的平衡交叉设计中，GenAI 促进提高了证据使用、评价、质疑与修复的概率，同时降低了提问、解释、提议与决策（[[zhang-collaborative-knowledge-construction-genai-2026|Zhang 等，2026]]）。
- **调节的启动跑赢策略性适应。** [[roberts-triggers-regulation-agent-supported-collaborative-learning-2026|Roberts 等人（2026）]]用一个模拟的元认知智能体，在一场 60 分钟的能量主题探究中提示 14 个职前教师小组；在 58 次提示中，小组在 55% 的情况下启动了调节，却只有 16% 做了策略性适应，而关于"缺乏共同视角"的提示最不被接受，引发了公开的防御。

- **互动式并不自动更深。** 在一项为期八周、有 87 名本科生参与的准实验中，使用 GenAI 多智能体系统的二人组产出了最好的设计项目（M = 89.64，而在同一系统上独自工作为 86.45）。批判性思维意识的增益却方向相反：独自工作最大（M = 0.41），同伴协作为近乎持平（M = 0.06），配对的 AI 条件则略为负值（M = -0.04）（[[bjet-many-hands-make-light-work-2026|Chu、Dai 与 Zhai（2026）]]）。配置改变的是哪种思维被激活，而不是被激活了多少。

- **接受一条主动提示，与真正采纳它是两回事。** [[zhang-uptake-ai-trigger-feedback-collaborative-learning-2026|Zhang、Yin 与 Zhao（2026）]]把缺失的那一互动命名为*小组采纳*：成员解读一条 AI 触发，协商它的相关性与可信度，然后对如何回应达成集体立场。两个小组可以接受同一条建议，一个是在对照自己的数据核查之后，另一个是立即同意，而只有前者真正调节了什么。该框架把有理由的拒绝（属于调节）与未经审视的接受（不属于调节）区分开来，因此只记录最终行为的研究无法把它们分辨开。

## 实践意涵

- **示范协作，不只是示范个人。**追踪二人组或小组状态的工具（如[[golrang-propact-pair-programming-2026|ProPACT]]）可以为协作本身搭脚手架，预测并预防失效，而非事后应对。

- **把协作写进评分标准，而不是写进任务说明。** Alam 与 Jackson 重新设计了一个一年级业务分析师模块，让 11 个团队的 23 名学生撰写一篇经过迭代的 1,500 词文章，并至少记录两个阶段，把迭代与协作设为显性的评分标准。他们论证，使过程证据具有承重作用的是分数而非提醒，而协作质量仍须先在课堂上被[[scaffolding|搭脚手架]]，团队才能自行运用（[[alam-process-oriented-collaborative-essays-2026|Alam 与 Jackson，2026]]）。

- **保全认知冲突。**把 AI 结构化为一个浮现分歧与隐含假设的论辩性伙伴，避免“精致成果”的问题 —— AI 抹平了脆弱的认知参与。

- **唱反调的人设有情感代价。**在 97 个三人组中，唱反调的 AI 把话语推向挑战与反思，却降低了团队满意度（ε² = .062）与心理安全感（ε² = .114），且没有提高创作产出（[[jin-emergent-learner-agency-implicit-hai-2026|Jin 等（2026）]]）。

- **让智能体的功能与你想要的结果相匹配。**一项对计算机支持协作学习中 46 项 AI 智能体研究的综述发现，认知增益被一贯地报告，而行为、社会与情感结果仍随情境而异，且在智能体功能与结果之间，同一领域内的对齐最强（[[ba-ai-agents-cscl-review-2026|Ba 等（2026）]]）。

- **一个独立的促进者角色减少的是支配，而非响应。**在**[[astra-multi-agent-tutoring-benchmark-2026|Oyelere（2026）]]**的模拟基准中，在导学者之外增加一个促进者智能体，降低了二人组的轮次与词语不平衡（M = 0.103 与 0.105，对 0.183 与 0.182），却没有改变互惠性参与 —— 尽管学习者是人造的 persona，而非真实的二人组。

- **给 LLM 指派什么角色，改变的是协作，而不只是产出。** 在 210 名职前教师中，[[xu-llm-role-configurations-preservice-teachers-2026|Xu、Lu 与 Yang（2026）]]发现支持性角色提高了 AI 素养、降低了心理负荷，而挑战性角色在更高的心理努力下把整合密度大约提高了一倍。

感到有联结并不会让学生把他们与模型共同做出的东西拿去分享。在一项对 300 名职业院校计算机学生的调查中，[[liu-psychological-needs-knowledge-practices-vocational-2026|Liu]] 发现自主与胜任同时关联于个体探究与知识分享，而关联感只与探究相关，且仅经由探究间接地与感知到的有效性相关。这一不对称解释了一个熟悉的课堂模式：喜欢这个小组的学生仍然独自准备，因为分享行为需要一个被写进任务之中的理由，而不是任务周围更温暖的气候。

- **平衡效率与自我调节。**把任务效率最大化的协作 AI（委派式推理）会削弱学习者的调节性参与；设计应有意识地为协同性阐释保留空间。

- **尊重中立性约束。**AI 中介在中立时被信任；转向顾问或挑战角色会动摇这种信任，因此角色切换应当是显式且可配置的。

- **容纳神经多样性学习者。**结构化的作业、小而稳定的团队、明确的角色定义，是 AI 协作工具必须支持的要求。

- **优先选择非评价性的、班级层面的反馈。**在支持协作的关系维度时，班级层面的聚合反馈保护了[[privacy|隐私]]与[[agency|学生能动性]]，而个体评分会使人感到被监视；[[breideband-community-builder-cobi-2026|CoBi]]的学生偏好[[qualitative-research|定性]]可视化（一棵有机的树）而非[[quantitative-research|定量]]的（雷达图），而教师更看重用系统的观察来激发反思，胜过实时展示。

- **为贡献之前的观看/注意而设计。**[[online-teaching-and-learning|在线讨论]]论坛中的协作学习，不只取决于发帖，也取决于发帖之前的阅读。**[[hao-peer-exposure-bridging-social-capital-ai-summaries-2026|Hao 与 Cukurova（2026）]]**表明，LLM 生成的讨论摘要与范例帖子可以充当导航性[[scaffolding|脚手架]]，拓宽学生对同伴贡献的接触，以及建立桥接（弱关系）社会资本的网络条件 —— 这种支持应当补充、而非取代在学业负荷下维持参与的社会–教学法策略。

- **社会一面显示出扰动而无补偿性增益。**在五项协作过程上，一个 30 人专家共识只在脆弱性上达成一致，增强评分低于阈值：社会连接（3.80 对增强 1.90）、社会情感发展（3.60 对 2.00）、社会学习、协作学习与归属感（均为 3.30）（[[genai-support-threaten-learning-k20-expert-consensus-2026|Kendeou、Greene 与 Nixon 等，2026]]）。该报告把这一不对称视为设计目标，因为协作问题解决锚定于一件共享的成果，而协作学习没有可见的参照物，可能不被察觉地侵蚀。

同伴地位是社会性地赢得的。数学能力几乎未进入判断。七名专家研究者各自花了约二十分钟，与一个携带“大五”人格设定、可自适应的大语言模型智能体一起求解一元二次方程，随后在访谈中解释自己的判断。他们几乎完全依据行为来评价它：它营造了不带评判的空间、以试探性而非断言的方式推理、表现出恰当的不完美，并保留了学习者自己的想法。对[[agentic-ai|智能体]]设计而言，这颠倒了通常的优先级 —— 一个以权威姿态呈现的强解题者，无论答案多好，都会削弱协作框架（[[lin-ai-peer-collaborative-math-learning-2026|Lin 等，2026]]）。

- 现在已有针对自适应支持的直接元分析估计：在 80 篇文章报告的 83 项实验与准实验研究（2004–2023）中，为协作活动量身定制的支持汇总为 g = .73，95% CI [.56, .90]，对个体知识最大（g = .93），对情感最小（g = .28）（[[gao-adaptive-support-collaborative-learning-meta-2026|Gao 等，2026]]）。

## 常见误解

- **“给小组配上 AI 就意味着更多协作。”** 一项对 **18 项研究**的范围综述描绘出小组作业中的权衡：GenAI 支持了**知识发展、想法生成与沟通效率**，同时在同一批干预中带来关系性代价。效率增益与关系代价是一起到来的。
- **“AI 支持的协作学习有元分析支持。”** 关于 AI 支持的协作工作，**唯一**可得的元分析对比**位于** GenAI 支持的 PBL/PjBL 干预**之内**，而不是被直接估计，因此它是更大效应中的一个成分，而不是对协作本身的测量。
- **“LLM 伙伴会保留下小组自己的推理。”** [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 与 Connell Pensky（2025）]] 在课堂规模上以社会科学入门课程的学生检验了这一点，正因为“保留”是一个开放问题，而不是一个假定。
