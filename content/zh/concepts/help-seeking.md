---
title: 求助行为（Help-Seeking）
created: "2026-08-06T10:20:04-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [help-seeking, metacognition, scaffolding, self-regulated-learning, motivation]
technology: [generative-ai, intelligent-tutoring, llm]
connected_faqs: [reducing-over-reliance, study-with-ai, when-should-an-ai-tutor-help, ask-ai-for-help-not-answers]
audience: [learners]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/help-seeking
source_updated: "2026-12-17T11:19:28-05:00"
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
connected_concepts: [learners, self-regulated-learning, metacognition, scaffolding, intelligent-tutoring, student-experience, cognitive-offloading, learning-analytics, k-12, higher-ed, socratic-method, pedagogical-agent, ai-literacy, trust-calibration, affective-tutoring, feedback, active-learning, agentic-ai, student-support-and-success, expectancy-value-theory, achievement-goal-theory, motivation, prior-knowledge, desirable-difficulties]
connected_articles: [leite-its-k12-meta-analysis-2025, taufer-human-ai-interaction-haidl-2026, abdelghani-student-llm-epistemic-proactivity-math-2026, mihaylova-llm-feedback-live-programming-course-2026, humburg-scistory-ai-supported-inquiry-science-learning-games-2025, penquiry-pen-based-llm-qa-2026, tutortrace-learner-behavioral-states-2026, viberg-efficiency-effectiveness-srl-llm-help-seeking-2026, one-click-away-khanmigo-two-year-school-experiment-2026, virtual-tutoring-computer-assisted-learning-takeup-2026, studychat-student-dialogues-chatgpt-ai-course-2026, lak2026-hint-button-unproductive-use, ai-fallibility-warning-help-seeking, regulating-ai-tutor-adolescent-srl, guided-llm-scaffolding-independent-learning, rethinking-scaffolding-llm-tutors, uneven-impact-generative-ai-student-learning-2026, reed-resource-literacy-genai-composition-2026, course-specific-rag-help-seeking-higher-ed-2026, adaptive-scaffolding-contingency-comet-tutor-2026, helpcoach-ai-help-seeking-scaffolding-2026, guided-ai-tutor-impasse-resolution-2026, student-query-demand-hybrid-ai-support-2026, wyszynski-genai-user-input-engineering-statics-2026, huang-multi-agent-self-regulated-learning-cs-2026, habit-over-intention-genai-help-seeking-engineering-2026, zhao-help-seeking-avoidance-gai-anonymity-2026, aishy-genai-help-seeking-computing-2026, kobler-students-llm-usage-pedagogical-alignment-2026, elshall-ai-affordance-alignment-environmental-data-science-2026, fathi-help-seeking-exploring-expectancy-value-2026, wen-governing-learner-interaction-genai-programming-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **求助行为（Help-Seeking）** — 学习者意识到需要帮助并策略性地提出求助的过程，以及这一过程在 AI 支持的学习环境中如何展开。在[[ai-education|AI 教育]]中，求助行为是决定 AI 工具支持还是损害学习的关键：求助的*质量*（[[learners|学习者]]何时、以何种方式、索取什么）强烈影响学习结果，而 AI 导师、提示与[[pedagogy|教学法]]代理正是为了引出建设性的求助行为、而非"直接要答案"而设计的。([[lak2026-hint-button-unproductive-use|An, 2026]])([[ai-fallibility-warning-help-seeking|Nagashima, 2026]])

## 值得思考的问题

- 当你卡住时，你倾向于索取直接答案，还是索取能帮你自己想出办法的引导？你认为每种选择会对你真正记住的东西产生什么影响？
- 研究表明，学生常常打算用 AI 学习，却默认直接索要答案——这种"意图—行为落差"与更差的表现相关。为什么良好的意图这么容易就退化为索要答案？
- 一个始终存在的"提示按钮"会因为暗示"帮助随时可得"而把学习任务变成抄写练习。你能回想起一次因为帮助来得太容易，而让你跳过了本需要进行的思考吗？
- 一项研究发现，仅仅是警告学生 AI 可能会犯错，实际上就增加了他们的求助行为。健康的怀疑态度可能如何改变学生与导师的互动方式，与盲目[[trust|信任]]相比？
- 遇到困难的学生往往是最不可能在无人提示下求助的。如果最需要支持的学生不主动开口，AI 工具和教师应该如何回应？
- 本页提出延迟提示的提供，并把设计问题从"是否"提供帮助转向"如何"提供帮助。对你的学习者而言，一个设计良好的求助体验会是什么样的——又要怎样才会让他们真正采用？

## 引言

求助行为是学习研究中一个成熟构念，与[[self-regulated-learning|自我调节学习]]和[[metacognition|元认知]]密切相关：它要求学习者监控自己的理解、识别差距、判断需要帮助，并提出有效的请求。随着[[generative-ai|生成式 AI]]导师的兴起，求助行为变得前所未有地重要——也出现了新的失败模式。学习者常常*打算*用 AI 学习，却默认直接索取答案；本知识库的研究在多个领域和年龄段都记录了这一差距。经典模型假设请求是为了获取提问者所缺乏的知识。运维支持类需求使这一假设复杂化：在 4,093 条查询中，至少 20.4% 是在询问待提交作业的状态而非索取知识，而受限于检索的助手只满足了这类需求的 1.3% [[student-query-demand-hybrid-ai-support-2026|Gupta 等（2026）]]。([[regulating-ai-tutor-adolescent-srl|Abdelghani, 2026]])([[guided-llm-scaffolding-independent-learning|Amanlou, 2026]])

## 建设性与非建设性求助行为

文献中的核心区分在于：求助行为是支持学习，还是绕过学习。

### 非建设性求助行为

本知识库的研究识别出非建设性求助的具体、可观察模式，尤其在[[intelligent-tutoring|智能导学系统]]中：

- **过早请求提示** — 在做出任何解题尝试之前就请求帮助。即使是不确定的学生，先尝试也能学到更多。([[lak2026-hint-button-unproductive-use|An, 2026]])
- **浅层阅读提示** — 过快翻过提示（以约 4 词/秒为标志），往往直接跳到透露答案的最终提示。([[lak2026-hint-button-unproductive-use|An, 2026]])
- **索要答案胜过寻求学习** — 要求 AI 产出答案，而不是解释或引导。在对 98 名九年级学生使用 GenAI 导师的研究中，互动主要由工具性请求组成；对自身学习的显式监控或评估几乎不存在——尽管学生事先选择了支架式支持。这种**意图—行为落差**与*更低的*后测成绩和更高的额外[[cognitive-load-theory|认知负荷]]相关。([[regulating-ai-tutor-adolescent-srl|Abdelghani, 2026]])
- **在任何独立尝试或人类来源之前就咨询 AI。** [[uneven-impact-generative-ai-student-learning-2026|Manikonda 等（2026）]] 将这一顺序直接测量为**早期依赖** — 在独立思考、传统搜索或询问教师之前就咨询 GenAI——并发现在 118 名 AI 相关课程的学生中，它与更大的负面影响（β = .402，p = .004）和学业收益（β = .301，p < .001）同时相关。在[[ai-literacy|评估素养]]低时这种危害关联消失，而在评估素养高时最强（+1 SD 处 b = .688，p < .001），即最有能力判断 AI 输出的学生报告了最先咨询 AI 带来的最大代价：*先问谁*的选择带有评估答案的熟练度所无法抵消的弊端。研究还表明，用 AI 来组织、评估和拆解问题——即**认知性**而非早期依赖的使用——才是与积极影响相关的模式，因此这种求助失败模式在于顺序，而不在于求助本身。
- **持续求助而无恢复** — 求助一开始是建设性的，但不会永远如此：求助请求是最可恢复的僵局类型（初始时为 47.0%），一旦援助失败就下降得最多（深度六级及以上为 12.5%），因此值得追踪的信号是坚持，而非请求本身 [[guided-ai-tutor-impasse-resolution-2026|Ahtisham 等（2026）]]。
- **当帮助可得时，时机与课程结构塑造了学生如何求助。** 在四门课程中，可选用的 AI 使用集中在考试截止日期附近，而课程整合的工具则引来对作业原题的答案请求；部署情境比学生偏好或系统设计更能预测使用（[[kobler-students-llm-usage-pedagogical-alignment-2026|Kobler et al. (2026)]]）。
- **遇到困难的学生最不可能主动求助** — 这是求助行为的参与面。在[[one-click-away-khanmigo-two-year-school-experiment-2026|为期两年的 Khanmigo 随机对照试验（Oreopoulos & Low 2026）]]中，即使免费使用且强制练习时间，遇到困难的学生也只在约 17% 的错误环节向 AI 导师发消息，且大多只是裸答案或点击——这与教育经济学发现一致：依赖主动性的干预措施覆盖到的最少，恰是受益最多的那批学生。[[virtual-tutoring-computer-assisted-learning-takeup-2026|TWiK（Oreopoulos 等 2026）]]表明降低摩擦能大幅提高参与率（简化注册后首次参与率从 45% 上升到 83%），但入门 ≠ 持续参与（出席仍是间歇性的）。

### 非建设性求助为何损害学习

**可供性视角**解释了一个关键机制：当界面让帮助持续且醒目地可得（例如常驻的"提示按钮"），它就向学习者发出"帮助永远存在"的信号，形成一种非预期可供性，可能把任务坍缩为抄写练习。快速获取最终提示绕过了学习所必需的主动图式建构。([[lak2026-hint-button-unproductive-use|An, 2026]])

### 求助质量是可测量的

两个简单、可解释的指标——过早请求提示和浅层阅读提示——可以从标准的导学日志中计算出来，并且跨学期一致地与[[learning-gains|学习增益]]的下降相关，即使在控制[[prior-knowledge|先验知识]]之后。这使得它们适用于[[learning-analytics|学习分析]][[visualization|仪表盘]]和实时干预，而不像复杂的机器学习"游戏系统"检测器。([[lak2026-hint-button-unproductive-use|An, 2026]])

求助路径也可能完全开在课程之外。在[[lambert-genai-mental-health-support-students-2026|一项针对英国某大学学生的调查]]中，学生使用生成式 AI 最常见的理由是情绪困扰时寻求建议，排在获取[[well-being|心理健康]]洞见之前，也排在把它当作私人治疗师或教练之前——这是一种教师永远看不到、也无法搭建脚手架的求助。[[lambert-genai-mental-health-support-students-2026|Lambert 及其同事（2026）]]把这一模式解读为非正式求助，集中在幸福感较低与有申报残障的学生之中。这把一个设计问题变成了照护义务问题：如果学生第一次倾诉痛苦的地方是一件通用工具，那么通往人类支持的转介路径必须在那次互动内部可见。

## 设计 AI 系统以促进建设性求助

### 为学生提问的方式搭脚手架

在**以推理为中心的求助**方面的显式训练——请求分步提示和验证而非最终答案——比不加批判的依赖产生更好的结果。在一项面向[[undergraduate-education|本科生]]的统计学准实验中，受引导的 LLM 使用（配合面向推理的求助训练）带来了更强的独立表现和更好的[[self-assessment|自我评估]]校准，优于无限制的 LLM 使用。教训是：**仅提供 LLM 访问是一项不完整的干预**；设计挑战在于为*学生如何使用 AI* 搭建脚手架，使其充当推理伙伴而非答案获取工具。([[guided-llm-scaffolding-independent-learning|Amanlou, 2026]])

交互成本是同一问题的另一面。[[penquiry-pen-based-llm-qa-2026|Rhee 等（2026）]]识别出阻止手写学习者向[[llm|LLM]]提问的**指称障碍**和**表达障碍**：指向图表区域或公式中的某一项无法用打字文字表达，而组织语言的努力恰恰落在问题最脆弱的时刻。他们的 Penquiry 系统通过将墨迹吸附到文档元素来解决指称，并通过自动补全把稀疏的墨迹关键词扩展为完整查询；两项各 16 名参与者的迭代研究发现，提问的认知与身体开销显著下降。降低提问成本是产生*更好*的求助还是仅仅*更多*的求助仍悬而未决，作者提出时序自适应自动补全——会话早期进行基础验证、后期给出更高层提示——作为从降低摩擦走向[[scaffolding|支持渐退]]而非永久拐杖的一条路径。

脚手架也可以在任务内部交付，而非任务之前。[[helpcoach-ai-help-seeking-scaffolding-2026|Jin 等（2026）]]构建了 HelpCoach，一个聊天界面的插件，用于评估学生求助的具体程度，并在问题过于模糊时提示修改，使知识成分与脚手架类型显式化。在一项 40 名学习 Web 编程的[[higher-ed|大学生]]的被试间研究中，HelpCoach 参与者在首稿中写出具体问题的比例显著高于任务前训练基线（57.3% 对 40.5%），一周后保留的知识也显著更多（d = 1.100），而第三个任务上的具体性差异不再显著（43.7% 对 32.1%）。作者提醒，记忆增益尚不能归因于更有针对性的聊天机器人回复。

降低提问成本的第三个杠杆是帮助*来自何处*。[[course-specific-rag-help-seeking-higher-ed-2026|Gray 与 Hobbs（2026）]]构建了 Beacon，一个基于某编程模块核准材料的课程专属[[rag|检索增强]]助手，并用 15 名计算机学生和四名学者进行评估。89% 的参与者高度评价其答案与课程材料的一致性，66.7% 表示它支持而非取代了他们的学习，但仅约一半到 60% 的人报告理解或信心有所提升。动机源于本节记录的障碍：这些学生中 62.5% 表示有时在需要时会回避求助，75% 表示在某个话题弄不懂时会[[anxiety-and-stress|焦虑]]，因此提供一个私密的、基于模块的渠道，作为求助讲师前的第一级阶梯。受访的学者则让反面论点保持活力——他们看重 Beacon 不提供完整解答，并担心不受限制的工具让学生跳过某个发展阶段——这正是该设计靠"拒绝完成作业"赢得位置的原因。

资源成本是同一杠杆的一个更新版本。一个面向 AI 辅助编程的设计框架为每次请求附上 token、能耗与用水的估算，其论点是可见的成本应当影响学生寻求多少帮助，而不是劝阻他们开口（[[shahid-scout-token-energy-water-awareness-2026|Shahid 与 Imteaj（2026）]]）；其原型尚未在学习者中评估。

### 通过透明度校准信任

一项 252 名学生的课堂实验发现，**警告学生 AI 可能出错会增加求助行为**。对潜在系统错误的透明改善了学习者与系统的互动——将求助行为与[[trust-calibration|信任校准]]和[[hallucination-risk|幻觉风险]]联系起来。([[ai-fallibility-warning-help-seeking|Nagashima, 2026]])

### 重新思考提示与脚手架的交付

研究并不建议移除帮助，而是建议重新设计帮助的交付方式：

- **延迟提示可用性** — 要求先满足最低投入时间或解题尝试次数，提示（尤其是最终提示）才可访问。([[lak2026-hint-button-unproductive-use|An, 2026]])

- **梯子越往上，爬上去的人越少。**在 CoMeT 中，导师每遇到一个未被回应的决策就上升一级，并在学习者接住时退回；在 515 段被编码的渐退片段中，只有 282 段发生在作答之后：首次提问后的接受率为 37.0%，第三次之后为 21.8%（[[adaptive-scaffolding-contingency-comet-tutor-2026|Hou 等人（2026）]]）。因此延迟帮助取决于一个持续回应提示的学习者，而测得的行为衰减意味着脚手架的后面几级只能到达少数仍然卡住的学生。

- **从*是否*转向*如何*** — 关键的设计问题是如何组织与建设性挫折原则相一致的提示交付，而非是否提供提示。([[lak2026-hint-button-unproductive-use|An, 2026]])
- **[[meta-analysis-systematic-review|元分析]]支持由学生控制的交付方式。** 汇总 18 项美国 [[k-12|K-12]] 实验，示例解答（g = 0.324）与按需提示（g = 0.316）显著，而自动触发的即时提示不显著——不过作者警告，自我调节较弱者可能钻按需功能的空子（[[leite-its-k12-meta-analysis-2025|Leite 等，2025]]）。
- **信息长度是交付研究真正测量过的杠杆。** 在一门真实的编程课程中，在 14,809 个学生练习对上（标准差 204.9 字符），更长的 LLM 提示预示着更差的下次提交正确率、更多剩余尝试与更慢的重交（[[mihaylova-llm-feedback-live-programming-course-2026|Mihaylova 等，2026]]）。[[reading-education|可读性]]几乎没有改变任何结果，因此数量比难度更重要。
- **同一课程部分上的先前提示与整合步骤上更低的成功率相关。** 在项目较早步骤中获得[[feedback|反馈]]的学生有 95.6% 解决了最终步骤，而没有获得反馈者为 98.1%，对数几率系数为 −1.096（[[mihaylova-llm-feedback-live-programming-course-2026|Mihaylova 等，2026]]）。作者并不把这解读为损害，因为寻求提示的学生很可能本来就是会在那里挣扎的人，而这正是本页提出的[[self-regulated-learning|监控]]问题。

### LLM 导师的采用问题

现实中的学生经常**绕过[[conversational-ai|聊天机器人]]的[[scaffolding|脚手架]]**——未必有害，但往往是因为聊天机器人的教学框架与学生自身的学习目标不匹配。因此评估流程必须测量的不只是导师是否提供脚手架，还包括学生是否*接受*了这些脚手架，而不能假定他们会接受。([[rethinking-scaffolding-llm-tutors|Neagu et al., 2026]])

- **可选的帮助按钮无人点击。** 在三个五年级课堂中，学生很少召唤一个设计者刻意留作可选以保护能动性的助手代理，而是转而呼叫[[teacher-role|教师]]，而该代理本为消除的困惑依旧存在（[[humburg-scistory-ai-supported-inquiry-science-learning-games-2025|Humburg 等，2025]]）。
- 在一场为期三周的五年级角色扮演游戏中，GenAI 条件下的全部 42 名学生都向游戏内的教师提问，61.9% 的人把有机会提问列为自己所看重的东西；有几位说他们问的是不敢向真实教师提出的问题（[[zhou-genai-contextual-games-computational-thinking-2026|Zhou 等，2026]]）。

## 求助行为与自我调节学习

求助行为是[[self-regulated-learning|自我调节学习]]的有机组成部分：建设性求助要求学习者监控理解、判断何时需要帮助、选择恰当来源。在 GenAI 情境中，这更加苛求，因为学生还须对 AI 行使[[agency|学习者自主性]]，保持认知警觉而非听命于它。本知识库的研究支持需要[[scaffolding|脚手架]]来促进更具[[agentic-ai|能动性]]和认知主动性的 AI 使用，并强调求助退化为无条件索要答案时[[cognitive-offloading|过度依赖]]与[[cognitive-offloading|认知外包]]的风险。([[regulating-ai-tutor-adolescent-srl|Abdelghani, 2026]])([[guided-llm-scaffolding-independent-learning|Amanlou, 2026]])

大规模证据使替代叙事变得复杂：在中国四个地区的 12,191 名 PISA 2025 学生中，为课业更频繁地使用 GenAI 伴随着更多的学业求助（β = 0.169），而不是更少（[[wu-genai-scientific-literacy-china-2026|Wu 等（2026）]]）。

日志把需求放在时钟上和题目上。在一门 215 名学生的静力学课程中，向教材 ChatGPT 助手发出的提示在周日与周一达到高峰，另一个高峰在凌晨 1 点到 3 点之间，正是答疑时间关闭的时段（[[wyszynski-genai-user-input-engineering-statics-2026|Wyszynski、Barry 与 Dosse，2026]]）。学生索要什么随难度变化：在一门[[graduate-education|研究生]]汇编语言课程中，带提示的尝试更不可能正确（OR = 0.35），而元认知提示集中在中等难度的题目上，在这些题目上带提示的尝试成功几率是 3.79 倍（[[huang-multi-agent-self-regulated-learning-cs-2026|Huang 等，2026]]）。决定帮助是否变得反思性的，是[[item-response-theory|题目难度]]而非提示设计。

### LLM 中介的求助作为四阶段过程

[[viberg-efficiency-effectiveness-srl-llm-help-seeking-2026|Viberg 等（2026）]]表明，在日常 STEM 学习中，LLM 求助不是单一动作，而是分层、依赖情境的四阶段过程。（1）*判断是否需要帮助* — 学生先独立尝试以保全学习价值。（2）*选择问谁* — 先用 ChatGPT 作为低门槛的第一步，再找同学进行概念协商，最后找教师处理复杂或高风险问题。（3）*确定帮助类型* — 从提示和解释到为[[problem-solving|问题解决]]搭脚手架、精简常规工作、拓展学习。（4）*判断所得帮助* — 行使选择性信任，对照课程材料或与真人核实 AI 输出。关键在于，学生更偏好**工具性求助**（增进理解）而非**执行性求助**（获得解答），作者提议将这一区分改编为面向 LLM 的新 SRL [[educational-measurement|测量]]条目。

在全线上的[[composition|写作]]中，工具的可得性并不是瓶颈。[[reed-resource-literacy-genai-composition-2026|Reed（2026）]]观察到，遇到困难的学生不是没有支持的人，而是意识不到何时需要帮助、哪种资源适合任务、或反馈到来后如何评判的人——而流畅的[[generative-ai|生成式人工智能]]输出容易被误当作权威支持。她的应对是让求助*结构化*，而非仅仅可得：设定必需的接触点，解码任务要求、带理由地映射资源、比较反馈来源、以[[reflection|反思]]闭环。

### 让行为情境可见：TutorTrace

[[tutortrace-learner-behavioral-states-2026|Barron 等（2026）]]处理的是[[cs-education|AI 辅助编程教育]]中求助行为的行为前因：人类导师会适应学习者可观察的行为，而不仅是明确请求，AI 导师却缺少这种情境。**TutorTrace** 是一个数据集与流水线，可从底层 IDE 遥测实时计算学习者行为情境（四次部署，N=480；约 180K 事件、13,633 个行为片段、27 个指标），推导出第一次 AI 查询*之前*、连续查询*之间*以及*整个*会话中学习者活动的分类法。这使系统能判断一个查询反映的是**受引导**求助（之前有独立工作）还是**依赖**求助（无独立工作）——在留出预测上 AUROC=.717——并预测即将到来的查询（AUROC=.726）。一项初步课堂评估发现，行为感知提示把无独立工作的查询间隔占比从 50.0% 降到 20.7%。这将[[learning-analytics|学习分析]]遥测连接到[[intelligent-tutoring|自适应辅导]]，表明行为情境可以大规模操作化，以支撑*学生如何求助*，而不仅是回应其明确提问。

**求助的轨迹而不只是其水平预测迁移。**[[abdelghani-student-llm-epistemic-proactivity-math-2026|Abdelghani 等人（2026）]]编码了 112 名[[secondary-education|中学生]]与 LLM 一起建模[[math-education|数学]]问题的 880 个轮次，发现静态构成没有信息量：81.5% 的轮次是请求，只有 2.2% 是显式评价，而请求中 54% 面向理解、46% 面向索要答案。在没有 AI 的情况下进行的后测表现，由会话内的斜率而非其水平预测。面向理解的求助在整个对话中下降（M = −0.20），而这一轨迹为一个已包含前测分数的模型增加了 ΔR2 = .110（β = .34, p < .001）。静态互动特征只增加 ΔR2 = .023（p = .684）。因此求助质量必须被读作一条曲线：一场以概念性问题开场、随后落入答案索求的会话，标志着更弱的无辅助表现，而自我调节的轻微上升（M = +0.103）并未抵消它。

**第二条流水线从基础设施一侧问同一个问题。**[[taufer-human-ai-interaction-haidl-2026|Taufer 等人（2026）]]主张，人机交换本身就是一个数据类别：他们的表示把促成请求的计算状态、请求、回应、用户对它的评估以及随后的执行记录为一个对象。查询随后据此被分类为错误恢复、卡在下一步、概念性求助或验证。在一个覆盖 140 个学生—作业对的 35 名学生 JupyterLab 部署中，单纯互动计数与成功执行的单元只有 r = 0.12 的相关，而有 37 对拥有访问权却从未使用，26 对在其被分配的实验条件之外使用。

- 当导学记录可能被打分时，保留一次请求是理性的，因此求助的缺席不能被读作需要的缺席：同一个日志指标在评估之下意味着不同的东西（[[nakamura-observability-authenticity-paradox-stem-assessment-2026|Nakamura，2026]]）。

## 对实践的启示

1. **刻意设计求助可供性。** 常驻、醒目的帮助按钮会催生绕过策略；延迟访问并结构化交付以支持[[desirable-difficulties|建设性挫折]]。([[lak2026-hint-button-unproductive-use|An, 2026]])
2. **为求助本身搭脚手架。** 训练学习者进行面向推理的请求（分步提示、验证），而不是假定访问等于善用。([[guided-llm-scaffolding-independent-learning|Amanlou, 2026]])
3. **用透明度校准信任。** 警告 AI 可能出错可以增加恰当的求助行为和参与度。([[ai-fallibility-warning-help-seeking|Nagashima, 2026]])
4. **测量采用，而非仅测量脚手架。** 评估学生是否真正参与教学框架，而不只是导师是否提供。([[rethinking-scaffolding-llm-tutors|Neagu et al., 2026]])
5. **支持监控与能动性。** 求助脚手架应强化[[metacognition|元认知]]与[[self-regulated-learning|自我调节学习]]，防范[[cognitive-offloading|过度依赖]]。
6. **触达不开口的学生。** 外联可以在完全不改变学习材料的情况下提高求助行为：一项在大规模本科生课程中开展的预注册实验通过学业聊天机器人向学生发送消息，提高了辅导与补充教学的参与度，中介分析把 17.8% 的成绩效应归因于求助行为的增加（p = .041）（[[chatbot-outreach-course-performance-2026|Meyer 等，2026]]）。

## 当习惯取代开口

求助行为通常被当作一项决策来研究——一次关于开口是否值得付出代价的判断。菲律宾一项针对 392 名[[engineering-education|工程]]专业学生与教育工作者的 2026 年 PLS-SEM 研究表明，一旦嵌入[[generative-ai|生成式 AI]]，这项决策在很大程度上已经做出：**习惯对人际求助被取代的预测为 β = 0.711**，而[[technology-acceptance-model|行为意图]]的预测为 β = 0.039，该路径在统计上与零无法区分。该样本中一半的 GenAI 使用者（49.6%）报告向人求助的频率下降，只有 15.8% 的人在卡住时把真人列为首要资源，而把工具列为首要资源的有 30.4%。

这对如何为求助搭建脚手架有两点含义。第一，针对态度或让开口更有吸引力的干预，是在与一个已经自动化的惯例竞争——它们需要针对惯例，而不是针对信念。第二，唯一*减少*这种取代的构念是对[[academic-integrity|学术诚信]]的关切（β = −0.329），这提示保留人际咨询更可行的途径是强制性的人际检查点——同伴评议、[[oral-assessment|口头答辩]]、有人监督的实验室帮助——而不是发消息。（[[habit-over-intention-genai-help-seeking-engineering-2026|Pao 等，2026]]）

那项调查测量的是习惯；访谈可以说出它如何形成。[[traberg-help-becomes-habit-genai-reliance-2026|Traberg 及其同事（2026）]]描述了 15 名挪威学生身上的一个回路：学业摩擦让工具变得有吸引力，反复有用的协助降低了下次使用前的斟酌，而反复的 AI 辅助练习改变了独自工作的感受。他们关于"划出界线"与"保护思考的自我"的主题显示学生自己在抵抗这个回路，这把实际的杠杆放在困难工作期间的可得性上，而不是放在意图上。

匿名性决定了聊天机器人是否会成为一个人的替代。[[zhao-help-seeking-avoidance-gai-anonymity-2026|Zhao 及其同事]]对中国大学生做了两次调查，发现人际求助回避预测了把学业问题拿去问生成式 AI 的倾向，而这种关联只在学生相信自己求助不会被识别时才强：简单斜率从感知匿名性高于均值一个标准差处的 0.779 降到低于均值处的 0.089。匿名性本身与该倾向无关。这种替代是关系性的而非技术性的，因为把学生推向工具的是被人看见需要帮助的代价，而[[learning-design|课程设计]]可以降低这一代价，聊天机器人却不能。

时机可能比频率更重要。在一项对 11 所孟加拉国大学 80 名计算机学生的调查中，在尝试新作业之前就打开 GenAI 的 20% 学生报告说没有 AI 时信心更低、抄袭比先尝试的同学更多。学生在提问前坚持了多久，比他们每周使用 AI 几天更能预测信心与感知到的技能损失（[[aishy-genai-help-seeking-computing-2026|Aishy et al. (2026)]]）。这使得一项作业的前几分钟成为实际的杠杆点：一个有要求的首次尝试或一次简短的无线索检查点，保护了那个原本会自动化为求助的时刻。

## 常见误解

- **"需要帮助的学生不会开口。"** 一项在大型本科课程中通过学术聊天机器人给学生发消息的**预注册实验**发现，**辅导与补充支持的使用率更高**。推动改变了行为，因此障碍在于[[prompt-engineering|提示]]，而不在于意愿。
- **"求助请求都与学习有关。"** **操作性支持需求**使这个假设变得复杂：在 **4,093 条查询**中，至少 **20.4% 问的是待处理提交的状态，而不是求知识**。对帮助的需求有五分之一是行政性的。
- **"使用 AI 导师就意味着监控自己的学习。"** 在一项 **98 名九年级学生**使用 GenAI 导师的研究中，互动**以工具性请求为主，几乎没有对自己学习的监控或评价**。索要答案并不是该构念意义上的求助。
