---
title: 自适应学习
created: "2026-08-09T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
pedagogy: [scaffolding]
technology: [cognitive-diagnosis, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, personalized-learning, student-modeling]
confidence: high
translation_of: concepts/adaptive-learning
source_updated: "2026-12-15T17:05:00-05:00"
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
connected_concepts: [online-teaching-and-learning, knowledge-tracing, personalized-learning, intelligent-tutoring, student-modeling, scaffolding, cognitive-diagnosis, llm, learning-analytics, higher-ed, k-12, formative-assessment, behaviorism, ai-technologies, recommender-systems-and-learning-paths]
connected_articles: [adapt-adaptive-lesson-plan-transformer, adaptive-ai-scaffold-collaborative-problem-solving-2026, adaptive-pretesting-retention, adaptive-scaffolding-cognitive-engagement-its, ai-enhanced-pbl-chatgpt-scaffolding-2026, ai-powered-personalized-learning-elementary-fractions-2026, ai-student-engagement-online-learning-review-2025, alsheikh-mapping-ai-integration-higher-education-2026, an-goel-self-directed-modeling-2026, ayasrah-adaptive-assessment-conceptual-mastery-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, bin-bakheet-adaptive-ai-stem-deep-learning-2026, burneo-can-edtech-close-learning-gaps-2026, chudziak-ai-math-tutoring-platform, chung-personalized-ai-tutors-llm-reinforcement-learning-2026, colearn-agentic-tutor-co-learning-loop-2026, configuration-aware-diagnostic-adaptive-scaffolding-2026, context-based-ai-secondary-chemistry-2026, deceptive-overgeneralization-adaptive-learning-2026, graph-its-adaptive-algorithms-2026, khalifeh-redefining-personalized-learning-ai-2026, making-ai-tutoring-productive-mastery-math-2026, mars-momentum-aware-adaptive-rating-assessment-2026, mejeh-fromm-srl-adaptive-learning-feedback-2026, riedmann-reinforcement-learning-education-review-2026, simon-student-engagement-adaptive-learning-2026, stanford-evidence-base-ai-k12-2026, turano-ai-tutoring-not-a-monolith-2026, virtual-tutoring-computer-assisted-learning-takeup-2026, zerkouk-comprehensive-review-its-2025, zhao-deeptutor-agentic-personalized-tutoring-2026, ma-ai-cal-rct-rural-china-2026, ding-adaptive-learning-engagement-career-2026, ulloa-zamora-pi-imi-adaptive-assessment-2026, andrini-why-adaptive-learning-outperforms-game-2026, banat-proposed-vision-developing-adaptive-learning-2026, yermaganbetova-evaluating-impact-integrated-learning-platform-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **自适应学习**——依据个体学习者特征与表现来调整内容、节奏与[[pedagogy|教学策略]]的人工智能驱动教育系统。自适应学习是大量[[ai-education|教育中的人工智能]][[research-methods-aied|研究]]的操作性目标：用[[student-modeling|学生模型]]来个性化教学。

## 值得思考的问题

- “自适应”“个性化”“个体化”与“定制化”学习常被互换使用——但研究表明它们并不相同。你假设每个词意味着什么，这些假设又可能在哪里出错？
- 一个自适应系统依据一个关于你知道什么的模型来调整内容与难度。如果那个模型建立在关于你学习的浅层或不可靠的信号之上，会出什么问题？
- 一个关键发现是，从正确答案推断掌握的系统可能过早停止练习——在你学会何时应克制某个行动之前。你能想到一种技能，反复“做对”却仍让你在真实情境中手足无措吗？
- 过度适应可能移除学生深入学习所需的生产性挣扎。如果人工智能在你一挣扎的那一刻就把事情变简单，学习者到底失去了什么？
- 元分析表明，适应机制——而非具体的工具代际——驱动[[learning-gains|学习增益]]。如果“如何”比“哪个工具”更重要，你在选择自适应软件时应当看什么？
- 基于 LLM 的导学系统如今能适应语言与解释风格，而不只是难度。个性化解释一件事的方式何时有助于学习，何时又可能悄然削弱学习者自身的能动性？

## 引言

## 核心机制

- **测量—建模—适应循环：**[[knowledge-tracing|知识追踪]]估计学生知道什么，[[student-modeling|学生建模]]表征学习者，系统据此调整难度、内容与[[feedback|反馈]]。
- **规模化的个性化：**[[personalized-learning|个性化学习]]系统用自适应算法为每个学生提供独一无二的学习路径。[[deeptutor|DeepTutor]]与[[ai-powered-personalized-learning-elementary-fractions-2026|小学数学分数导学]]在实践中展示了自适应的个性化。
- **内容排序：**[[adaptive-pretesting-retention|自适应预测试]]与[[adapt-adaptive-lesson-plan-transformer|课程计划变换器]]优化所呈现内容的顺序与类型。
- **智能导学系统整合：**[[intelligent-tutoring|智能导学系统]]是典范的自适应[[edtech-platform|学习平台]]，把诊断与适应结合在一起。
- **AutoML 驱动的画像与诊断：**传统的教育模型难以处理多来源、异质的学习行为数据，这限制了学习者画像与诊断模型的开发。一个由自动化[[machine-learning|机器学习]]驱动的个性化神经认知架构搜索框架，把[[multimodal|多模态]]教育数据与异质方法整合，生成针对异质学习者画像量身定制的诊断模型，并支持对学习过程的动态而非静态分析。

- **覆盖是一项设计约束，而非副作用。** [[ayasrah-adaptive-assessment-conceptual-mastery-2026|一项带基于模拟的设计检验的整群随机试验方案]]发现，以先修条件为门控的自适应排序在 8 个概念中覆盖到 6.3 个，而固定序列为 8.0 个，因此该方案把[[curriculum-design|课程]]覆盖设为一项显式下限，而不是让先修门控来决定它。

## 有效性证据

本知识库记录的证据是混合的：当适应建立在可靠的[[student-modeling|学生模型]]上时，自适应系统改善结果，但校准不良的适应可能损害学习。[[personalized-learning|个性化研究]]区分有效的适应与表面的定制。[[khalifeh-redefining-personalized-learning-ai-2026|系统综述]]发现，“自适应”“个性化”“个体化”与“定制化”学习的使用并不一致——因此效应量在很大程度上取决于适应如何被操作化，而该领域呼吁一个统一的框架。

对状态感知式适应性的综述也应当以同样的方式去读。在[[engineering-education|工程教育]]中 17 个直接的生成式 AI 加数字孪生系统中，有 11 个达到了状态感知的耦合，然而可行性与感知类结果远远多于关于学业成就、保持或[[transfer-of-learning|迁移]]的证据（[[xu-simulation-adaptive-tutoring-digital-twins-2026|Xu 等（2026）]]）。

一项遵循 PRISMA 2020 的综述把 959 条记录筛到 22 项高等教育干预，把自适应路径与[[recommender-systems-and-learning-paths|推荐系统]]算作主要的人工智能应用，但多数研究改善的是既有实践而非变革它（[[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh 等（2026）]]）。

**驱动适应的是教学法基础，而非技术能力。**一项对 127 项智能导学研究的 15 年综述发现，多数系统围绕技术能做什么而非一个明示的教学原则构建，并给出智能导学系统的平均增益约为 20%，而人类导学最高达 98%（[[zerkouk-comprehensive-review-its-2025|Zerkouk 等（2025）]]）。

在一项为期两年的学区 RCT 中，约束性的瓶颈是采用率而非适应机制：把报名压缩为一步，仅凭设计变更就把首次会话的采用率从约 45% 提到 83%，而意向处理增益随采用率上升而增长（[[virtual-tutoring-computer-assisted-learning-takeup-2026|Oreopoulos 等（2026）]]）。

- **在把功劳归于适应性之前，先匹配反事实。** 在一项注册的 [[rct|随机对照试验]]中，覆盖中国农村 105 所小学的 8,647 名学生，一个由 AI 驱动的自适应计算机辅助学习（CAL）项目在内容、硬件、时间安排、游戏化与反馈上都与一个非自适应版本相匹配。单靠适应性相对于常规 CAL 得到 −0.037 个标准差，其区间排除了有意义的正向效应（[[ma-ai-cal-rct-rural-china-2026|Ma 等，2026]]）。

一项遵循 PRISMA 的、覆盖 44 项研究的综述发现，参与度文献偏向[[student-engagement|行为参与]]、在智能体参与上最薄，并报告了一种新奇效应——在关于 ALEKS 与 W-Pal 的[[longitudinal-research|纵向研究]]中，一旦工具的新鲜感消退，参与度随时间下降（[[simon-student-engagement-adaptive-learning-2026|Simon、Zeng 与 Fryer（2026）]]）。

- **参与量追踪了增益，但该设计无法说明箭头指向哪一边。** Ding（2026）对 312 名[[secondary-education|高中]]学生开展了一项为期八周的单组前后测研究，学生在每周三次、每次 30 分钟的监督式会话中使用一个 AI 自适应素养平台。素养从 68.4 升至 76.9，[[self-efficacy|学业自我效能感]]从 4.43 升至 5.15，职业选择信心从 3.38 升至 3.76。平台记录的参与度与素养增益相关，β = 0.53；在纳入协变量后，与自我效能感的相关为 0.37、与职业信心为 0.43，但由于没有对照组、平行版本也未做等值化，这些只是关联而非效应（[[ding-adaptive-learning-engagement-career-2026|Ding，2026]]）。该复合指标统计的是活跃时间与完成任务数，而不是学生有多专注地学习；论文的延伸之处在于把[[motivation|动机]]与职业构念视为自适应练习的结果，而不仅是学业成就。

## 人工智能时代：基于 LLM 的适应及其风险

[[generative-ai|生成式人工智能]]扩展了自适应系统能做的事——对话式[[agentic-ai|智能体式]]导学系统、基于[[rag|RAG（检索增强生成）]]锚定的内容，以及由[[llm|大语言模型（LLM）]]驱动的[[intelligent-tutoring|导学]]——它们适应的不只是题目难度，还有语言与解释风格（如[[learnmate2-llm-adaptive-learning|LearnMate-2]]、[[deeptutor|DeepTutor]]、[[chudziak-ai-math-tutoring-platform|多智能体自适应导学]]）。然而，基于 LLM 的适应引入新的风险：没有可靠的[[student-modeling|学生模型]]，适应可能建立在浅层信号上；过度适应可能减少学生所需的生产性挣扎（见[[desirable-difficulties|合意困难]]、[[cognitive-offloading|认知卸载]]）；而个性化与保全学习者[[agency|能动性]]之间的平衡是一个开放的设计问题（见[[agentic-ai|智能体式人工智能]]）。有一种由学习者请求的适应变体完全不需要任何[[student-modeling|学生模型]]：在 Sidorkin（2026）的研究生课程中，阅读材料只在学生提出追问、要求重构、深化、简化或本地化时才调整，而面向理解的请求可靠地产出更密集的[[scaffolding|脚手架]]（比基线文本多 3.4 到 8.7 倍的定义性标记），这就是为什么要求每个阅读至少三个追问，把材料变成了交互。它也把适应的负担移回学习者身上：这里的适应只在学生知道自己该要求什么时才发生。

一个互补的关切是协调。[[gutierrez-aid-cif-agent-mediated-curriculum-2026|Gutiérrez（2026）]]论证，当智能体在一门多班次课程中于使用当下组装内容时，个性化必须封闭在课程的可容许路径集合之内，而生成的内容必须满足事实、逻辑、规范与格式上的容差。这把生成式媒介的可靠性重新表述为一种课程属性，而非模型属性。

## 与个性化学习和智能导学的关系

自适应学习常与[[personalized-learning|个性化学习]]混为一谈，但二者有别。**自适应学习**是*机制*——基于学习者模型对内容、节奏与难度的实时调整。**个性化学习**是更宽的*目标*，即把整个学习体验针对个人裁剪，而实时适应是其一种实现。自适应系统是走向个性化的典范*手段*。[[intelligent-tutoring|智能导学]]是经典的*平台*：智能导学系统把诊断（学生建模、知识追踪）与适应结合，而基于 LLM 的导学系统以对话方式适应。与[[personalized-learning|个性化学习]]一起，自适应学习是[[student-modeling|学习者建模与自适应教学]]家族的应用侧成员——消费由[[student-modeling|学生建模]]、[[knowledge-tracing|知识追踪]]与[[cognitive-diagnosis|认知诊断]]产出的学习者表征。

## 研究证据

- **关于自适应加人工智能工具的[[meta-analysis-systematic-review|元分析]]证据。**[[burneo-can-edtech-close-learning-gaps-2026|一项世界银行的元分析]]在共同量表上合并了 14 项[[rct|RCT]]中的自适应计算机辅助学习、智能导学系统与生成式人工智能，估计平均学习增益约 0.125 个标准差，而两代技术之间没有显著差异——证据表明驱动增益的是适应机制，而非具体的工具代际。
- **可解释评分加时间预算化路由。**[[mars-momentum-aware-adaptive-rating-assessment-2026|Sahu 等（2026）]]保留少数几个显式的学习者标量（评分敏感度、作答质量与动量），并在时间预算下路由题目，把评分更新的波动性相对固定 Elo 削减约一半，而在预测上落后于神经知识追踪（AUC 0.7532 对 GKT 的 0.8658）。
- **在动态领域中比较自适应算法。**[[graph-its-adaptive-algorithms-2026|基于图的智能导学系统研究]]在一个[[knowledge-graph|基于图的知识]]表征框架中，为动态课程比较了多种自适应学习算法（包括贝叶斯知识传播与直觉主义模糊逻辑）。

- **强化学习作为一种适应机制，经实证描摹。**[[riedmann-reinforcement-learning-education-review-2026|Riedmann、Schaper 与 Lugrin（2025）]]综合了 89 项教育中的强化学习研究，发现适应分为与内容相关的（教学排序／内容排程，n = 53）和与引导相关的（提示、[[feedback|反馈]]、活动选择，n = 36）机制——强化学习在引导性适应上对基线取得统计显著优越性的频率，高于在内容排程上。他们建议在自适应学习中使用免模型强化学习，并告诫在所综述的研究中，经典强化学习的表现优于深度强化学习。

- **基于正确性的适应可能过早停止练习。**[[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 与 Stamper（2026）]]发现，从正确性推断掌握的自适应系统，有在学习者遇到“所学行动应当被克制”的情境之前就终止练习的风险——使欺骗性过度泛化无从被发现。他们建议在掌握性停止规则触发之前纳入“不作为”检测任务，使适应检验的是条件性理解（知道何时克制一个行动），而不只是正确性。

- **掌握的一连串答对并不是持久的学习。**在一项有 6,000 名中学生的实地实验中，一个人工智能支持的“三连对”掌握规则把平台定义的达成度提高了约 28.7 个百分点，却没有改善一周后的延迟测验，因此掌握指标需要对照延迟学习来验证，而不能代替它（[[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos 等（2026）]]）。

- **由后测计算出的指数，测的就是后测。** Ulloa-Zamora 等人（2026）提出 Pi–IMI，一套用于评估 AI 支持的自适应环境的六项标准[[rubrics|评分细则]]，并把其算术应用于哥伦比亚一个在线硕士项目的 185 条记录。复合 IMI 与它所依据的后测相关为 0.9197 和 0.9504，而在 44 种权重配置下，自适应组的均值只在 0.307948 与 0.315847 之间变动。作者明确指出，这次应用没有检验任何东西：两个条件使用了不同且未做等值化的题库，基线差距约为 44 分，而专家评审覆盖的是学生从未作答的 24 条感知陈述（[[ulloa-zamora-pi-imi-adaptive-assessment-2026|Ulloa-Zamora 等，2026]]）。这篇论文的贡献在于一份权重明确、可复现的规格，以及一次示范：由学习测量构建的复合指标不能充当独立的[[assessment-validity|效度]]证据。

- **适应认知参与的*类型*，而不只是难度。**[[adaptive-scaffolding-cognitive-engagement-its|Tithi 等（2026）]]发现，BKT 与深度强化学习策略分配引导式（主动）或含错（建构）[[worked-examples|样例]]，在一个 113 名学生的逻辑导学系统中都胜过随机分配（后测 72.3 与 72.5 对 65.7），其中 BKT 对低[[prior-knowledge|先前知识]]的学生最有利，而深度强化学习对高的最有利。

- **更多反馈不是更好的反馈。**在一门为期八周、有 194 名学生的自适应随机过程课程中，指令性、信息性与变革性反馈被吸收的方式不同，而变革性反馈与认知过载相关，而非与更好的调节相关——适应必须匹配学习者的阶段与需要，而不是把反馈密度最大化（[[mejeh-fromm-srl-adaptive-learning-feedback-2026|Mejeh 与 Fromm（2026）]]）。

- **画像是状态，不是特质。** 策略得分主要随情境而非随学生变化，在 234 名小学学习者中平均组内相关系数为 0.14，且 74.6% 的高协调需求失败在没有干预的情况下直接回到又一次失败（[[configuration-aware-diagnostic-adaptive-scaffolding-2026|Geoffre、Yuan 与 Geoffre（2026）]]）。建立在稳定学习者类型上的适应会丢弃大部分信号；读取学习者所处的状态则不会。

- **参与画像作为适应的目标。**[[an-goel-self-directed-modeling-2026|An、Hammock 与 Goel（2025）]]追踪了 315 位在线学习者在 VERA 中构建 822 个模型的过程，把他们的参与分为观察、建构与探索画像，发现学习者倾向于从聚焦建构的行为走向更完整的、由假设驱动的探索，而观察贯穿各阶段持续存在。他们主张，自适应与个性化设计应当识别这些画像，并把反馈对准目标（例如推荐相似模型，或支持更深的概念理解），使表面层的观察者走向更具整合性的完整周期建模。

- **一个被读而未被写的记忆不是适应。**CoLearn 的冻结记忆对照在读取学习者画像的同时提供固定题目，针对真正薄弱技能的题目份额从 0.72 降到 0.57，最终掌握误差高于自适应条件（[[colearn-agentic-tutor-co-learning-loop-2026|He 等（2026）]]）。

- **闭环记忆把导学与练习耦合起来。** [[zhao-deeptutor-agentic-personalized-tutoring-2026|DeepTutor]]存储学生如何出错的三层轨迹森林，让辅导中暴露的薄弱点塑造下一道生成的题目，在个性化指标上带来 +10.8%、在通用智能体推理上带来 +29.4% 的提升。

- **增益来自排序，而不是更聪明的导学系统。**[[chung-personalized-ai-tutors-llm-reinforcement-learning-2026|Chung 等（2026）]]用 LLM 引导的[[reinforcement-learning|强化学习]]训练了一个个性化导学系统，并在台北十所[[k-12|高中]]的一门为期五个月的 Python 课程中部署，把 770 名学生随机分配到自适应与固定“由易到难”的题目序列之间。自适应排序把面对面的、无辅助的[[summative-assessment|期末]]成绩提高了 0.156 个标准差（加入控制后 0.150 个标准差）——而中介分析把这一效应几乎完全归因于参与（经任务时长 0.185 个标准差，经尝试次数 0.149 个标准差），而非更易或更难的题目，且增益对初学者与较低层级学校最大。自适应的杠杆是练习的顺序，而不是对话的质量。

- **把掌握决策保持为基于规则，并把机器学习限于监控。**一个为 30 名六年级学生开设的为期八周的自适应 STEM 项目，以基于规则的掌握支配路径，同时用机器学习追踪表现，使适应可审计，但由于没有前测且每个条件只有一个班，其增益只是一个待本地验证的试点模板（[[bin-bakheet-adaptive-ai-stem-deep-learning-2026|Bin Bakheet 等，2026]]）。

- **适应瓶颈属性，而不是薄弱的均值。**知识状态的转移建模把[[critical-thinking|分析性思维]]排为最难习得、最易丧失——前向转移概率最低 0.31、后向最高 0.22–0.23——这使对被标记属性的重练成为比整体掌握更锐利的适应目标（[[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng 与 Huang（2026）]]）。

- **从过程序列适应，而非聚合分数。**[[adaptive-ai-scaffold-collaborative-problem-solving-2026|Wong、Bulathwela 与 Cukurova（2026）]]通过挖掘 65 名学生三人组对话轮次的*顺序*导出脚手架规则，把自适应学习从聚合的行为或表现测量移向个体过程序列；最大化的脚手架提高了任务内行为，但也带来了脚本化，且该设计尚未被检验。

- **识别快于实施。**在 90 名[[teacher-role|教育者]]中，74 名（82.2%）识别出需要适应的学习者，但只有 50 名（55.6%）实施了任何适应措施；真正的障碍是关于学习者的信息，而非技术，只有 12% 提及技术（[[hilali-adaptive-learning-challenges-2026|Hilali 与 Chergui（2026）]]）。

- **控制权是处理的一部分。**谁控制适应与适应什么同样重要：在 83 项研究中，系统控制在知识上产生 g = 1.05（95% CI [.65, 1.45]），教师控制为 g = .86 [.46, 1.26]，而学习者控制仅达 g = .31 [−.44, 1.05]（[[gao-adaptive-support-collaborative-learning-meta-2026|Gao 等，2026]]）。

## 这对实践意味着什么

**面向教师与设计者**

- 用你需要成立的东西来定义掌握，而不是用平台能看到的东西。28.7 个百分点的达标率增益而没有迁移改善，正是要防范的失败模式：如果标准是连续三次正确，你得到的就是连续三次正确。
- 对任何需要保持的内容，把练习延续到正确性信号之后。使用[[desirable-difficulties|间隔与交错]]复习，而不是信任自适应系统来决定学习者何时算完成。
- 在调参之前先移除注册摩擦。把一步合并掉带来 45% → 83% 的采用率，胜过了此文献中大多数教学法改进。
- 为参与衰减做计划。纵向研究记录了下降；一个依赖持续自愿使用的设计，需要一个让它持续被使用的理由。
- 检查一个系统声称在哪个构念上做适应。行为性参与被研究得最多，对学习的信息量最少；能动性参与在证据基础中最薄弱。

**面向开发者**

- 在引用任何效应量的同时报告“自适应”的操作性定义，因为文献中的定义彼此分歧，合并的数字会继承这种含糊。
- 在你自己的验证中把掌握标准与学习结果分开。如果你的验证测量就是驱动适应的那个信号，它就不是独立证据。

## 常见误解

- **“自适应就是个性化就是个别化。”** [[khalifeh-redefining-personalized-learning-ai-2026|系统综述]] 发现这四个术语在**文献中被不一致地使用**，这意味着报告的效应量在很大程度上取决于适应是如何被操作化的，而不是取决于适应本身。把使用这些词方式不同的研究合并起来的元分析，合并的是不同的处理，平均值描述不了其中任何一个。
- **“在系统中达到的掌握就是学会的掌握。”** 在一项 **6,000 名学生的中学实地实验**中，AI 支持的“连续三次正确”掌握规则把**平台定义的达标率提高了约 28.7 个百分点，却没有改善**迁移测量。该规则优化的是平台自己的标准。这是目前最清楚的证明：掌握信号是学习的一个模型，而不是学习。
- **“基于正确性的适应性知道何时停止。”** [[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 与 Stamper（2026）]] 发现，从正确性推断掌握的系统有**过早终止练习**的风险：系统把一串正确读作理解，撤走了学习者仍然需要的练习。在成功时停止的适应性，可能恰好减掉产生保持的那些练习。
- **“瓶颈在于适应做得多好。”** 在一项**为期两年的学区随机对照试验**中，约束性的因素是**采用率**：仅靠设计改动，把注册压缩为一步就把首次课程的采用率从约 **45% 提高到 83%**，意向治疗增益也随之增长。最聪明的适应，服务不到任何从未抵达它的人。
- **“参与一旦建立就会持续。”** 一项符合 PRISMA 的 **44 项研究**综述发现，参与文献偏向行为性参与，在能动性参与上最薄弱，并报告了一种**新奇效应**：在 ALEX 及类似系统的纵向研究中，参与随时间下降。早期参与不是设计的稳定属性。
