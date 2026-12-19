---
title: 护理教育
created: "2026-09-17T14:04:21-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [learner-identity]
pedagogy: [professional-training, self-efficacy]
technology: [generative-ai, simulation]
ethics: [equity-in-ai-education]
discipline: [nursing education, medical education]
audience: [medical educators, curriculum designers, instructors, researchers]
level: [higher ed]
page_kind: [synthesis]
confidence: high
translation_of: concepts/nursing-education
source_updated: "2026-12-16T03:20:22-05:00"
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
connected_concepts: [medical-education, simulation, affective-computing, self-efficacy, higher-ed, learner-identity, professional-training, equity-in-ai-education, cognitive-offloading, technology-acceptance-model, anxiety-and-stress, ai-literacy]
connected_articles: [hardie-genai-nursing-scoping-review-2026, zhang-nursing-genai-simulation-meta-synthesis-2026, alrazeeni-transforming-nursing-education-ai-2026, jiang-ai-powered-simulation-nursing-education-2026, sun-llm-nursing-education-professional-identity-2026, akbaba-nursing-ai-experiences-tam-2026, dag-ai-perceptions-career-anxiety-health-2026, genai-counter-learner-groupthink-2025, dabkowski-nursing-academics-genai-2026, harerimana-remote-proctoring-nursing-scoping-2026, xiang-ai-nursing-education-kas-framework-2026, rony-nursing-educators-ai-tpack-2025, el-arab-ai-nursing-education-practice-umbrella-review-2025, ghimire-nursing-students-ai-pedagogy-2025, agency-gap-ai-writing, li-nursing-genai-interaction-self-regulated-learning-2026, shankar-institutional-ecosystems-ai-nursing-2026, aalhe-ai-co-designer-feedback-partner-2026, federated-learning-at-risk-student-prediction-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **护理教育** —— 为使护士取得执业资格所做的培养，也是[[professions-education|健康职业教育]]中当前被研究得最多的子领域。AI 经由虚拟病人与人体模型的[[simulation|模拟]]、基于[[llm|LLM]]的学习与临床推理支持、[[automated-assessment|自动化评价]]以及面向高危[[learners|学习者]]的自适应平台进入护理课程。它的对象独具一格：护理胜任力融合了精神运动技能、关系性实践与[[learner-identity|职业认同]]的形成，因此一项提升测量表现的技术，可以同时侵蚀造就一名护士所需的成长工作。

## 值得思考的问题

- AI 支持的模拟可靠地改善知识与[[self-efficacy|自我效能]]，但对复杂精神运动技能呈现不一致、有时为负的效应。AI 在何处是正确的[[teacher-role|教师]]，又在哪里房间里必须有人在场是不可让步的？
- 护理学生把 AI 描述为临床压力中的情感慰藉。这是一种值得设计的支持，还是关系性[[sociocultural-learning|学徒制]]资源不足的信号？
- 健康科学学生中的 AI 焦虑与求职焦虑同步。教 AI 素养是解药，还是它反而凸显了[[educational-policy-ai|机构政策]]本应处理的那种威胁？

- 护理 AI 课程可以按文献讨论的内容来排序，也可以按临床环境能支持的内容来排序。当基础设施不可靠时，一个项目是否应当深入教授伦理与评价，并通过低成本模拟抵达操作技能，而不是等待工具到位？

## 引言

护理教育是本知识库中经验记录最密集的临床线索：对 AI 应用的全系统综述、对 AI 驱动模拟的[[mixed-methods-research|混合方法]]综合、对学生与教师经验的[[qualitative-research|质性]]研究，以及对 LLM 研究的批判性整合综述，彼此并列而立。这使护理成为检验更宽的[[ai-education|教育中的 AI]]领域就[[professional-training|临床培训]]所作断言的有用试金石。

必须把它与[[medical-education|医学与健康职业教育]]区分开来。后者把护理视为医学、药学、牙科与相关健康学科中并列的一个项目，并把其叙述组织在"可规模化的临床胜任力"这一共同问题周围。护理文献增添了那一页无法承载的三样东西。第一，是一道 AI 已被记录的好处止步的胜任力边界；第二，是一个明确的*职业认同*框定，其中问题是"谁成为护士"而非"学员能做什么"；第三，是一个劳动力层 —— 学生对 AI 取代护理岗位的焦虑，以及教师把护士视为医疗数字化变革的塑造者而非接受者的看法。

这一领域还精炼了三个相邻概念。从[[simulation|模拟]]它继承了保真度之争，但把缺陷改名为"真实性鸿沟"。从[[affective-computing|情感计算]]它取来情感的测量，然而其最强的论断是：情感性结果改善了，而互动中的情感深度并未改善。从[[self-efficacy|自我效能]]它取来核心的中介变量，同时告诫说在低风险情境中建立的信心可能无法迁移到临床情境。在这一切之下，是工作负担、可及性与评价诚信这一普通的[[higher-ed|高等教育]]问题，被执业许可与病人后果所强化。

## AI 如何出现在护理教育中

- **四个应用领域，反复出现的风险。** [[alrazeeni-transforming-nursing-education-ai-2026|Alrazeeni 等（2026）]]综述了 28 项实证研究（2010–2025 年 4 月），把 AI 应用归入[[personalized-learning|个性化学习]]、[[simulation|基于模拟的培训]]、[[automated-assessment|自动化评估]]与带预测性[[learning-analytics|分析]]的机构[[curriculum-design|课程]]管理。技术不平等、教师准备度缺口以及[[privacy|隐私]]与偏见关切反复出现。他们的建议是具体的 —— 把 AI 模拟嵌入急救培训，为高危学习者部署[[adaptive-learning|自适应平台]]，用自动化工具做实时[[formative-assessment|形成性]][[feedback|反馈]]，采纳诊断准确度作为影响度量 —— 在 6–12 个月的多站点试点中追踪[[learning-gains|学习成果]]与[[trust|信任]]。

- **一张覆盖 103 项研究的应用、态度与伦理地图。** [[hardie-genai-nursing-scoping-review-2026|Hardie 等（2026）]]在来自 31 个国家的 103 篇文章中发现四种用途（内容生成、模拟、个性化学习与辅导、评价）；其中 59 篇为实证，44 篇为评论。表现方面的发现参差不齐，采纳追随感知有用性与 AI 素养，而除三篇评论外，所有评论文章都提出了伦理关切，最常涉及隐私、偏见与诚信。

- **模拟：在知识与信心上强，在技能上有条件。** [[jiang-ai-powered-simulation-nursing-education-2026|Jiang 等（2026）]]遵循 PRISMA 的混合方法综述覆盖 19 项研究（N = 1,253，多为准执照学生），涵盖[[generative-ai|生成式 AI]]/LLM、AI 驱动的虚拟病人与人体模型、AI 增强的 VR/[[virtual-and-augmented-reality|混合现实]]与[[conversational-ai|聊天机器人]]。最强的设计 —— 三项[[rct|RCT]]加对照准实验 —— 显示认知知识与包括[[self-efficacy|自我效能]]与沟通信心在内的情感性结果有显著增益，但对复杂精神运动技能的效应不一致，且一项 RCT 发现 AI 辅助模拟*劣于*标准化病人模拟。质性元聚合同时解释了吸引力与限度：学习者重视安全、可重复、不带评判的练习，它弥合了理论-实践鸿沟，但也报告了一个**真实性鸿沟** —— 机器人式的对话、缺失的非语言线索、没有触觉检查 —— 加上抬高了外部[[cognitive-load-theory|认知负荷]]与状态焦虑的技术不稳定。作者推荐一条阶梯式连续谱：AI 用于预习、问诊与基础推理；人类模拟者与标准化病人用于复杂精神运动与情感负荷沉重的工作；人类引导的复盘与[[ai-feedback-quality|AI 反馈]]并列。

- **学习者对 GenAI 模拟的体验汇聚为四个主题。** 一项对 14 项研究的元综合（GRADE-CERQual）发现：可及的排练伴随感知到的信心增益、AI 中介的互动支持沟通与推理、真实感被关系性与技术性限制所削弱，以及核验、反馈与[[reflection|反思]]作为感知到的保障（[[zhang-nursing-genai-simulation-meta-synthesis-2026|Zhang 等（2026）]]）。这把 GenAI 定位为与既有模拟模态并行的受监督排练伙伴。

- **接受度是真实的，且是关系性的。** [[akbaba-nursing-ai-experiences-tam-2026|Akbaba 与 Calik Kus（2026）]]访谈了 28 名参与者（16 名学生、12 名教师），并通过[[technology-acceptance-model|技术接受模型]]对转写做演绎分析。TAM 成立：易用性、有用性、意向与使用塑造了采纳。角色分工是实用的 —— 学生把 AI 用于演示、视觉内容、临床病例分析与护理计划；教师用于课程材料、[[meta-analysis-systematic-review|文献综述]]、[[writing-education|学术写作]]与行政 —— 暗示应量身定制而非统一培训。两项发现延伸了 TAM 的认知框架。参与者把 AI 描述为心理社会支持，一个在临床压力中提供安慰与保密反思空间的"伙伴"。还有一处：在高量情境中 AI 在[[empathy|共情]]上*得分高于护士*，[[sun-llm-nursing-education-professional-identity-2026|Sun 等（2026）]]把它解读为**结构性共情抑制**：过劳使真实的共情表达难以为继，算法的一致性填补了空缺，而构成认同的意义转移到了算法上 —— 把政策问题从"这个工具有多有效？"重构为"是什么条件让它显得必要？"

- **公开的秘密：实践跑在政策前面。** [[ghimire-nursing-students-ai-pedagogy-2025|Ghimire 与 Qiu（2025）]]访谈了澳大利亚一所学校的 17 名毕业年级学生，10 名本地生与 7 名国际生，发现使用已常态化，而机构却在劝阻："最大的讽刺是每个人都知道我们在用 AI"（SN9）。学生用它做个性化学习、弥合理论与实践以及管理时间，国际生还用它做语言与文化适应。他们的主题命名了[[digital-divide|数字鸿沟]]与学生驱动的课程变革需求，这把采纳重构为学生已经在做什么与项目承认什么之间的落差。

- **教师把风险读作职业性的，而非程序性的。** [[dabkowski-nursing-academics-genai-2026|Dabkowski 等（2026）]]访谈了澳大利亚与新西兰的 22 位护理学者，发现他们在缺位、迟到或未经他们参与便写就的政策之间周旋，同事态度严重分歧，并在*替代*而非使用上划了一条线。反对在发展意义上是先于程序性的：为病情恶化的病人场景生成答案，意味着推理从未被练习，参与者警告未来的这一届将不适于执业 —— "Copilot 不会教你成为护士。"评价实践已在走向监考考试、[[oral-assessment|口头答辩]]与过程证据，而学术不端被读作不安全临床捷径的预演，这把[[academic-integrity|学术诚信]]重构为一个关于谁可以安全执业的问题，而非合规流程。学者们要求与本专业[[ethics|伦理]]守则挂钩的护理专用指南、贯穿[[curriculum-design|课程]]的 GenAI 素养，以及带单元共建的[[educational-development|员工发展]] —— 而非一刀切的禁止。
- **焦虑作为劳动力信号。** [[dag-ai-perceptions-career-anxiety-health-2026|Dağ 等（2026）]]调查了 821 名健康科学学生（其中包括护理），发现[[anxiety-and-stress|AI 焦虑]]与求职焦虑之间存在中等正相关（r = 0.233，p < 0.001），且在控制社会人口学变量后 AI 焦虑是显著的预测因子（β = 0.234，p < 0.001）。他们认为 AI 焦虑不是一种技术态度，而是塑造学生如何看待自己职业未来的心理因素 —— 指出干预应指向[[ai-literacy|AI 素养]]与职业咨询，而非工具化。
- **群体思维与[[collaborative-learning|跨专业]]团队。** [[genai-counter-learner-groupthink-2025|Wiss 等（2025）]]把一个生成式[[agentic-ai|AI 智能体]]（CALIE）放进十二支新组建的跨专业团队（横跨包括护理在内的七个健康专业项目），在一场 180 分钟的虚拟[[problem-based-learning|问题导向学习]]中[[prompt-engineering|提示]]它注入争议性观点。165 名学习者中有 158 人完成问卷；该智能体作为工具被评为最有用（M = 3.49），其次是反馈的有用性（M = 3.21），作为团队一部分最弱（M = 2.88），所有两两差异均显著（F(2, 156) = 26.01，p < .001）。引导者的立场事关重大，且拒绝了该智能体回答的学习者仍把它们当作一种社会许可的发声方式 —— 与 AI 的分歧本身就完成了团队工作。

## 课程应当覆盖什么，以及地图在哪里单薄

- **一张十二部分的能力地图，因为护理领域此前没有。** [[xiang-ai-nursing-education-kas-framework-2026|Xiang 等（2026）]]从 PubMed、Embase、Web of Science 与 CNKI 筛选 1,750 条记录，最终纳入 23 项研究（2022 至 2026 年，15 个国家，其中 15 篇为综述）。他们把研究映射到知识、态度与技能模型上，产出三个维度与 12 个子维度：基础、技术与伦理及应用知识；[[critical-thinking|批判性思维]]、责任、伦理价值观以及开放性与适应性；以及操作、应用、协作与评价技能。他们比较了现有护理框架，发现它们无法转化为课程：N.U.R.S.E.S. 覆盖角色，AI-ABCs 覆盖目标，CARE 覆盖提示结构，而没有一个是提供[[pedagogy|教学]]路径或评价方法的。
- **注意力聚集在写作容易的地方。** 伦理知识（14 项研究）、责任（14）、应用技能（16）与评价技能（18）拥有共识；技术知识（9）、应用知识（9）、操作技能（9）与协作（7）则没有。这正是本页从结果证据所记录的同一道边界，只是从胜任力一侧抵达：该领域对 AI 伦理该说什么知道得最多，对临床安全所依赖的操作层知道得最少。
- **所提供的补救是面向资源不足项目的排序规则。** 先教基础与伦理知识，再教技术知识；先教批判性思维、责任与伦理价值观，再教开放性与适应性；先教评价与协作，再教复杂操作技能。通过[[simulation|模拟]]抵达技术层，而在高保真或虚拟现实模拟负担不起时，通过带预录材料的屏幕案例、开放获取的模型演示与公开数据集的引导式工作抵达。离线替代方案被明确命名，包括案例讨论与 AI 工作流的概念演示。所述动机是公平：如果课程顺序跟随基础设施的分布，那么研究集中于美国（5 项）与中国（3 项）就从一项书目计量事实变成一项课程问题。
- **[[quantitative-research|量化]]锚点是输入的证据，而不是本综述的结果。** 伦理知识已被证明能预测 AI 整合（标准化系数 0.636，p 低于 0.001），而积极的知觉未来取向能提高学生的伦理价值观（0.308，p 低于 0.05）。评价承载更强的临床锚点：一个 AI 系统以高于 0.97 的组内相关评分治疗性沟通，而一个[[rag|检索增强]]的实现把最终决定保留给教师的专业判断。

## 胜任力、认同与证据缺口

- **替代是设计变量。** [[sun-llm-nursing-education-professional-identity-2026|Sun 等（2026）]]对 47 个国家 489 项研究的批判性整合综述，用一个标准重构了护理中的 LLM 研究：一个 LLM 所替代的认知与参与性工作，对所发展的胜任力而言是*外在的*还是*构成性的*。替代文档记录与常规检索会释放[[cognitive-psychology|工作记忆]]；替代一整条推理链、一个伦理辩护或一份个体化的护理计划，则移除了学习的对象。证据并非假设 —— 仅用 ChatGPT 作为资源的学生在伦理标准与临床推理上显著低于教科书对照组，而一项整合了 AI 的课程在分数更高的同时，产出更少个体化、逻辑更弱的护理计划，构成表现-学习解离。他们的**职业认同张力模型**在任务、胜任力与认同三个层面将其形式化：在有工具可得的情况下测量的结果，可能指标的是流畅的表现而非持久的能力，因此项目应采用延迟的、无工具的后测与[[transfer-of-learning|迁移]]任务。
- **证据是倒置的。** 同一综述的缺口地图发现，没有任何针对职业认同或[[career-development-and-readiness|职业发展]]的随机或准实验研究，针对关系性与伦理胜任力的只有三项，且没有超过 12 个月的随访 —— 而受控的证据集中在认知与技术结果上。
- **监控被记录为感知，而非行为的改善。** [[harerimana-remote-proctoring-nursing-scoping-2026|Harerimana 等（2026）]]横跨六项研究（1,567 名学生）梳理了护理评价中的[[remote-proctoring|远程监考]]，发现被监控的学生几乎普遍报告威慑效应（在一个研究生项目中一致同意率为 98–100%），而唯一的对照表现研究发现，现场监考队列在准备度考试上显著高于远程监考队列。焦虑双向流动 —— 有些学生在家更平静且免于奔波，另一些在被注视时无法专注且害怕[[legal-issues-and-risks|错误指控]] —— 且六项研究中有四项报告了连接故障，一项报告了限电，使[[equity-in-ai-education|公平的]]可及性成为起作用的约束，而非考试安全。作者的立场是：远程监考应是若干工具之一，受数据保护标准治理，并与诚信设计与[[authentic-assessment|真实性评价]]配套，而非被当作默认的保障。

- **就绪度在同一院系内部也会分裂。** [[rony-nursing-educators-ai-tpack-2025|Rony 等（2025）]]收集了 14 次半结构化访谈与三次焦点小组，共 16 名参与者、30 名护理教育者，来自孟加拉国的三所护理学院。以[[tpack|技术教学内容知识（TPACK）]]解读，转写把就绪度缺口放在同一批员工内部，而不是机构之间："我的一些同事天生擅长技术，但我觉得自己需要额外帮助才能跟上"（P3），对照的是不可靠的连接与无人提供过的培训。伦理浮现为[[governance|治理]]担忧多于课程主题，数据保管是反复出现的问题（"谁能访问它，它又是如何被使用的？"），而[[bias-mitigation|算法偏见]]居其次。在没有培训与基础设施的情况下强制采用 AI，在这份叙述中读起来更像一项无经费的期望，而不是就绪度失败。一篇回应本研究的已发表来信把这一论点放到机构层面而非个人层面（[[shankar-institutional-ecosystems-ai-nursing-2026|Shankar (2026)]]）。
- **宽广的综述基础并不等于深厚的基础。** [[el-arab-ai-nursing-education-practice-umbrella-review-2025|El Arab 等（2025）]]阅读了 18 篇既有综述，发现它们在同样的三个优先事项上汇聚：伦理与社会影响、护理教育的转型，以及整合策略。其下的综述大多仍停留在描述层面，而 von Gerich 等报告 93 项研究中有 34 项完全没有处理伦理考量，因此金字塔顶端的共识只是摘要之间的共识。
- **主动性是设计变量，而不是学习者特质。** [[agency-gap-ai-writing|Jin 等（2026）]]把 79 名医学与护理学生及毕业生随机分配到一种等待提示的反应式智能体，或一种驱动序列化问题的主动式智能体，工作对象是由一场四人病房模拟生成的视觉材料。[[network-analysis|认知网络分析]]以很大的效应量分开了两种条件在观念如何连接上的差异（Cliff's delta 为 -0.56 与 -0.78），然而最终写作分数没有差异。他们的**主动性差距**同时命名了两种失效模式：一个要求主动性超过学习者所有的智能体，以及一个对不再需要它的学习者过度指挥的智能体。
- **在另一学科上校准的风险模型，几乎到处都给这一学科打上标记。** [[federated-learning-at-risk-student-prediction-2026|Kovor 等（2026）]]考察了跨项目—学科分区的隐私保护风险预测，而作者自己的示例是：一个护理项目可能有 30–35% 的高风险学生，而同时期的医学项目为 15–18%。联邦逻辑回归保留了集中式性能的 99.3–99.9%，因此跨项目建模的障碍是组织性的而非统计性的，但同样的分布意味着引入的阈值会失灵。他们发现论坛活动在每个学科中都排在最后，被归因于临床实习——那里的同伴学习是面对面发生的。
- **学生 AI 使用调查报告了一种相关，却称之为机制。** [[li-nursing-genai-interaction-self-regulated-learning-2026|Li 等（2026）]]调查了一所机构的 1,020 名护理学生，其中 98.8% 已在课程作业中使用生成式 AI，发现[[student-ai-interaction|AI 互动]]与教育性互动相关（r = 0.378），而[[self-regulated-learning|自我调节学习]]是更强的预测因子（beta = 0.520）。结构模型是恰好识别的，因此它按构造复现数据，无法为三个变量排序，而互动量表计的是频率与一项同伴规范，而不是学生用模型做了什么。

- **边界条件。** 各线索汇聚到同一份克制上。AI 在结构化、可重复的目标上有最佳证据 —— 基础沟通、问诊、健康教育、知识习得 —— 在复杂精神运动技能、情感负荷沉重的互动与长期职业养成上证据最弱。接受度一贯为中等偏高，但对 AI *反馈*的接受取决于信任：学习者偏好被感知为善意的来源，胜过被感知为仅是有能力的 AI。这些综述在地理上也偏窄，以非受控设计与[[self-report-measures|自评]]为主，且在模拟综述中呈现近乎一致的正向模式，这引起了发表偏倚的担忧。

## 对实践的启示

**面向教师**

- 不要凭知识与自我效能的增益，就用 AI 模拟来发展复杂的心理运动技能。为心理运动终点保留有监督的刻意练习，把 AI 用在它的证据最强之处。
- 直接处理就业焦虑，而不是把它绕道送进 AI 素养模块；与求职焦虑的相关性说明，关切在于职业的未来，而不是学习者的工具熟练度。
- 把智能体定位为工具与反馈来源，这既符合学习者的偏好，也符合产生了更强评分的那个设计。

**面向教师发展者**

- 把就绪度当作一种分布，并瞄准其较低的一端，因为没有培训与连接支持的强制采用，会复制它本要弥合的缺口。
- 与所描述的人共同设计分析：在一个已发表的案例中，护理教师与学生一起构建了一个 AI 驱动的学习分析仪表盘，而教育者保留对其所支持判断的责任（[[aalhe-ai-co-designer-feedback-partner-2026|Ford (2026)]]）。

**面向开发者**

- 分别报告心理运动与知识结果，因为它们在此文献中会分歧。
- 首先为工具与反馈这两种角色而设计；把智能体作为团队成员的框定，并不是学习者所要求的。

**面向研究者**

- 分别报告执照前学生与在职护士样本，并且如果胜任力主张要在临床上有意义，就研究向受监督实践的过渡。

## 常见误解

**“AI 支持的模拟全面改善护理胜任力。”** 益处止于一个有记录的边界。AI 支持的模拟可靠地改善知识与 [[self-efficacy|自我效能]]，但对**复杂心理运动技能的效果不一致，有时为负**，而在一个由心理运动胜任力定义的职业里，它不是边缘结果。凭知识增益而采用模拟的项目，其证据针对的是另一个终点，而执照考试考的不是这个。

**“护理中围绕 AI 的劳动力焦虑其实是技能差距，所以 AI 素养培训就是补救。”** 这种焦虑关乎就业，而不是胜任力。一项对 **821 名健康科学学生**的调查发现，[[anxiety-and-stress|AI 焦虑]] 与求职焦虑之间存在中等程度的正相关（**r = 0.233，p < 0.001**），在控制变量之后 AI 焦虑仍是显著预测因子。素养教学处理的是“不会用某个工具”的恐惧，它处理不了“没有工作”的恐惧，而文献的专业身份框架，即谁成为一名护士而不是受训者能做什么，正是这一问题该归属的地方。

**“学习者希望 AI 智能体作为协作者。”** 他们希望它们作为工具。在 **165 名学习者（158 人完成）**中，智能体**作为工具**被评为最有用（**M = 3.49**），其次是反馈的有用性（**M = 3.21**），而**作为团队的一部分**评分最低（**M = 2.88**），所有两两差异均显著（**F(2, 156) = 26.01, p < .001**）。把智能体定位为团队成员的设计，是在逆学习者的偏好而行，而不是领先于它。

**“任何模拟研究都可推广到临床实践。”** 本页所综述的证据基础（**19 项研究，N = 1,253，多为执照前学生**）主要基于课堂与实验室，而从模拟胜任力到受监督实践的转化，恰恰是 AI 辅助模拟本身不会排练的那一步。

**“护理的 AI 胜任力意味着会操作工具，所以培训应当从工具开始。”** 框架文献走向相反。综述者发现被一致处理的维度是伦理知识、责任、应用与评价技能；技术与操作使用正是该领域最少发言的地方。一个先买工具许可证的项目，建的是地图上证据最薄的部分，而它可能用来替代课程的具名框架——N.U.R.S.E.S.、AI-ABCs 与 CARE——恰恰是那些没有评价方法的框架。
