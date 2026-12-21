---
title: 计算思维
created: "2026-08-09T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-literacy]
technology: [adaptive-learning, generative-ai, llm, prompt-engineering]
discipline: [cs education, stem education]
level: [k 12]
confidence: high
translation_of: concepts/computational-thinking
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [cs-education, stem-education, ai-literacy, k-12, prompt-engineering, adaptive-learning, llm, generative-ai, higher-ed, educational-robotics, game-based-learning, project-based-learning, physics-education, scaffolding, critical-thinking, teacher-education, simulation, socratic-method, misconceptions, agentic-ai]
connected_articles: [ai-pbl-computational-thinking-2026, computational-thinking-ai-agent-creation, reshaping-cs-education-genai, prompt-problems-nl-programming-mistakes, llm-computational-thinking-physics-2026, hashmi-socratic-physics-chatbot-2025, visual-query-tracer-declarative-logic-learning, llm-intervention-design-cs-review, academic-league-of-ai-2026, ai-play-framework-early-childhood-2026, edusim-llm-robotic-simulation-education-2026, computational-thinking-educational-robotics-secondary-2026, microbit-robotics-machine-learning-teacher-training-2026, chat-debugging-human-ai-collaboration-circuits, student-misconceptions-conditionals-loops-taxonomy, genai-oop-programming-assessments-2026, game-based-gamified-robotics-education-review-2026, solving-vs-evaluating-genai-solutions, zhang-ct-ai-training-test-2026, computational-thinking-aica-2026, ai-writes-code-student-writes-model-2026, code-to-learn-genai-artifact-construction-2026, astor-computational-thinking-meta-review-2026, tsingidou-ct-robotics-kindergarten-2026, praise-non-programmer-ai-model-implementation-2026, koraneekij-codecraft-computational-thinking-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, huang-ai-literacy-vocational-problem-solving-2026, gutierrez-genai-pedagogical-agent-esd-scoping-review-2026, kaya-preservice-elementary-ai-teaching-efficacy-2026, rahimi-shaping-driven-language-learners-learning-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **计算思维** — 一种涉及分解、模式识别、抽象与算法设计的问题解决方法。在[[ai-education|AI教育]]中，计算思维既是理解AI系统的前提，也是一项AI工具可以帮助发展的技能。

## 值得思考的问题

- 当你通过把问题拆成部分、发现模式、抽象出本质、并设计步骤来解题时——即使没有计算机，你已经在做计算思维。你最近在哪里这样做过？
- 一个常见假设是计算思维等同于编程或"计算机素养"。它们可能有何不同？这一差异对你如何教它又为何重要？
- 研究表明，限制学生评判AI建议能力的，是他们在基本概念上的欠缺——而非AI工具本身。学习者在能够批判性地评估AI产出之前，必须已经理解什么？
- 有人主张计算思维应把[[learners|学习者]]从被动消费AI产出，引向与AI一同构建、批判和设计。一间把学生当作生产者而非消费者的课堂，实际会是什么样子？
- 生成式AI现在能为学生的计算思维成长打分——然而人类与AI在最难的构念"系统思维"上都力不从心。你认为[[assessment|评估]]的自动化应止于何处，为什么？
- 机器人研究发现，只有当概念被显式化并映射到[[curriculum-design|课程]]时，计算思维才会发展，而不能当作孤立的技术练习。教"技术技能"而不点名其下的思维，风险是什么？

## 引言

## AI时代课堂中的CT

本知识库的关联文章汇聚于一个核心主张：计算思维（CT）是学生批判性地与AI打交道所必需的概念基石，它也是被良好设计的AI支持学习最直接加深的技能。下文的证据按四个主题分组，均扎根于所链接的文章。

- **CT作为AI素养与批判性参与的基础。** 若干研究表明，正是CT让学习者能够评估而非仅仅消费AI产出。[[chat-debugging-human-ai-collaboration-circuits|聊天式调试研究]]发现，当[[undergraduate-education|本科生]]借助LLM调试模拟电路时，其*基本概念与批判性思维的欠缺*——而非工具——才是限制因素，因为学生缺乏评判AI建议所需的核心观念。[[llm-intervention-design-cs-review|一项关于LLM干预设计的综述]]同样得出结论：[[cs-education|计算机科学教育]]界从精通语法转向计算思维的推动，正是有效干预与"工具挫败"之间的分水岭。在[[early-childhood-elementary-ai-education|幼儿阶段]]，[[ai-play-framework-early-childhood-2026|AI-Play框架]]通过教孩子"AI是由部件构成的系统"与"AI从例子中学习"，建立起不插电、基于游戏的[[ai-literacy|AI 素养]]——这是CT的发展适宜性第一层。而[[academic-league-of-ai-2026|一个AI学术联盟]]通过[[project-based-learning|基于项目的学习（Project-Based learning）]]把CT连接到真实的公民AI项目，把[[ai-literacy|AI 素养]]嵌入实践。综合来看，这些表明CT是AI素养的可迁移认知内核。
- **教育机器人作为CT的载体。** 机器人是在[[k-12]]与[[stem-education|STEM 教育]]各阶段发展CT方面研究得最多的情境。[[computational-thinking-educational-robotics-secondary-2026|中学研究]]主张，只有当CT概念被显式化并映射到[[stem-education|STEAM]]课程，而非被当作孤立的技术练习时，教育机器人才能提升[[problem-solving|问题解决]]与批判性思维。一项对95项研究的[[game-based-gamified-robotics-education-review-2026|系统综述]]确认，机器人培养了CT、[[creativity|创造力]]与问题解决，且[[game-based-learning|游戏化学习]]适合非正式情境，而游戏化则在正式课堂中占主导并支持项目式学习。[[microbit-robotics-machine-learning-teacher-training-2026|教师培训证据]]显示，一项整合的Micro:bit + 机器人 + [[machine-learning|机器学习]]干预在初始教师教育中产生了显著的CT知识增益（d = 0.638），据此主张机器人应被嵌入，以便未来的教师能够教授CT。LLM可以进一步降低门槛：[[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]]把LLM与机器人仿真耦合，使初学者能通过自然语言控制机器人，让嵌入CT的机器人无需低级编程即可触及。
- **作为"更有能力的同伴"，AI可以在资源不足的机器人课程中承载CT。** 一项针对尼日利亚103名一年级本科生的为期14周准实验发现，AI支持的[[problem-based-learning|问题式学习]]（将ChatGPT与Teachable Machine置于[[sociocultural-learning|最近发展区]]之内）在后测的计算思维与机器人编程[[learning-gains|成绩]]上优于常规教学，且不存在性别调节效应（[[ai-pbl-computational-thinking-2026|AI-PBL机器人研究（2026）]]）。

- **LLM作为CT评估与发展的工具。** [[generative-ai|生成式AI]]提供了可扩展的方式来测量CT并为之提供支架。[[llm-computational-thinking-physics-2026|物理CT评估研究]]表明，LLM在大班[[physics-education|物理教育]]课程中能够镜像人类评分者，为"数据实践"与"计算性问题解决实践"的成长打分——而人类与LLM在更复杂的"系统思维"构念上都感到吃力，这为自动化标出一条清晰的边界。[[visual-query-tracer-declarative-logic-learning|可视化查询追踪]]展示了[[visualization|可视化]]如何为抽象计算提供支架，建构支持CT发展的直觉。[[student-misconceptions-conditionals-loops-taxonomy|条件与循环迷思的分类法]]为[[scaffolding|脚手架]]和自动化的迷思检测提供了细粒度的目标，并与[[misconceptions|关于 AI 的误解]]相连。然而，这些工具只有在[[pedagogy|教学设计]]领衔时才能发挥最好：[[llm-intervention-design-cs-review|该CS综述]]发现，配有支架式[[feedback|反馈]]、贯穿整个学期的"虚拟导师"设计持续改善了CT，而无结构的工具接触则加剧了挫败感。

一旦实现被自动化，持久的素养便发生位移：一份工作坊报告把抽象、计算思维与一个"验证谱"列为应教的技能，并引用了一项近1,000名学生的试验——无限制地接触GPT-4使练习表现提高48%，但在AI撤出后考试成绩下降17%（[[reshaping-cs-education-genai|Lee等人（2026）]]）。

- **CT横跨K-12、教师教育与评估再设计。** CT跨越从[[k-12]]到[[higher-ed|高等教育]]的整个谱系，并正在重塑评估。在幼儿一端，AI-Play把CT与AI素养延伸到学前至K2学习者及非技术家庭。在大学一端，[[genai-oop-programming-assessments-2026|OOP评估研究]]发现2026年的GenAI系统在真实编程考试上优于一般学生，却仍在接口、抽象类与继承上失败——这些反复出现的概念缺口，恰好标出了CT在何处仍难以自动化。[[solving-vs-evaluating-genai-solutions|一项随机A/B交叉研究]]表明，评估与批判任务能产生与生成任务相当的结果，这说明CT可以通过评判有缺陷的AI解法来锻炼，尽管增益需要刻意的支架。支撑这一切的是教师：microbit研究把CT教学直接与[[teacher-education|教师教育]]相连，而[[hashmi-socratic-physics-chatbot-2025|苏格拉底聊天机器人研究]]把CT所要求的精确问题表述与可测量的课程成绩联系起来。

- **一份经验证的工具定位了CT最难之处。** 一项用证据中心设计构建、并通过461名AI编程学生的项目反应理论加以验证的34题计算思维测验，把难度集中在数据表示、逻辑运算符排序与循环结构上，而非均匀分布在整个教学大纲中（[[zhang-ct-ai-training-test-2026|Zhang 与 Zhang（2026）]]）。

- 测量选择改变了结论：在 23 对同构念配对中，计算思维与批判思维的条目有 13 对给出了不一致或混合的结论，因此自报式计算思维问卷与任务式测量常常彼此不符（[[same-construct-same-conclusion-self-report-vs-performance-2026|Fan 等（2026）]]）。
- 计算思维也被作为一种倾向来测量：在一项为期三周的五年级游戏研究中，校正后的[[self-report-measures|自报]]计算思维倾向偏向GenAI班，为 4.325 对 4.037（p = .046，偏 eta 方 = .052，n = 78）。算法知识测验却并未区分二者（80.7 对 74.9），因此倾向测量与知识测量追踪的是不同的构念（[[zhou-genai-contextual-games-computational-thinking-2026|Zhou 等，2026]]）。

子技能画像使前后测设计所报告的那个单一CT分数变得复杂。[[koraneekij-codecraft-computational-thinking-2026|Koraneekij 与 Khlaisang（2026）]]让 28 名非计算机专业的泰国本科生上了八周、每次三小时的课程，把五步[[design-thinking|设计思维]]循环与低代码应用搭建配对，并以三点[[rubrics|量表]]为项目作品评分。平均计算思维从第一次课的 1.13 升到 1.80，再到 2.49，其中算法思维是最强的一支，为 2.08，轨迹为 1.46 到 1.93 再到 2.86。逻辑思维平均为 1.54，在最初两次课之间几乎没有移动（1.04 到 1.29），到第三次课才达到 2.29——这提醒我们，某一个成分的提升并不意味着其余成分也随之提升。

## 作为 CT 实践的系统思维

系统思维是 Weintrop 及其同事为数学与科学提出的计算思维分类法中的四个领域之一，另外三个是数据实践、计算性问题解决实践以及建模与模拟实践。它的定义很精确：**界定系统边界、并把微观层面的相互作用综合为宏观层面行为的能力**。那是一种学习者层面的认知能力——一种关于系统推理的方式——不同于把学习环境当作一个系统来对待的环境层面立场（[[learning-environments-as-systems|作为系统的学习环境]]）。

它也是最先出现评估崩溃的领域。[[llm-computational-thinking-physics-2026|Savage、Shanker、Michlitsch 与 Rebello（2026）]]在一门计算物理导论课程中，依据该分类法为 936 名学生的书面解释编码，先在 10 名学生（60 份回答，Fleiss' κ = 0.53）上校准人类基线，然后以多数投票为 50 名学生（300 份回答）编码。学生在数据实践上成长最多（p < 0.001，d = 1.03），计算性问题解决（d = 0.52）与系统思维（d = 0.45）为中等增益。但系统思维对人类与模型来说都是最不可靠的构念：人类一致度 κ = 0.51、LLM κ = 0.48，而数据实践为 κ = 0.90、建模与模拟为 κ = 0.78。作者的解读是，困难来自构念的复杂性而非模型的不足——一个要求学生既识别组件*又*解释其相互作用与后果的多成分构念，比一个定义良好的构念更难编码。建模与模拟显示出 d = 0.00 出于一个不相关的原因，即天花板效应：教学前均值已达 2 分中的 1.62，因此该项目测量的是基线知识而非成长。

其实际意涵是一个量规设计问题，而不是模型问题。他们的建议是重写量规，使“识别系统组件”与“解释这些组件如何相互作用”分别计分，并把某个整合性构念上较低的自动化一致度读作修订工具的信号，而不是放弃自动化。这正是[[rubrics|量规]]研究从评分一侧得出的同一步移动：校准的工具是仪器，而不是模型。

这一构念超出了物理学。[[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz 与 Castro Samayoa（2026）]]把系统思维命名为 Aoun 所谓的*防机器人*能力之一——批判性思维、系统思维与文化敏捷性——那些由实践建构、而委派无法建构的能力。[[huang-ai-literacy-vocational-problem-solving-2026|Huang 及同事（2026）]]则把自己的“系统性思维”构念与之划清界限，把他们自己的构念当作一个狭窄的四维度测量（结构化、推理、排序、整合），并明确拒绝在广义上称其为系统思维。而[[gutierrez-genai-pedagogical-agent-esd-scoping-review-2026|Gutierrez、Govea 与 Valencia-Silva（2026）]]警告说，投入并不等于系统思维——当一份量规被用来认证一项它并非为此而写的胜任力时，这一区分很重要。

## CT与从AI消费者向生产者、创造者与设计者的转变

CT在AI时代的一个核心目标，是让学生与教师超越对AI产出的*被动消费*，走向*与AI一同并为了AI而创造、构建与设计*——这一议程使CT与建构主义学习（做中学）对齐。本知识库的关联文章日益明确地把这一生产者/创造者/设计者的转向显性化。[[ai-writes-code-student-writes-model-2026|模型作者身份研究]]把GenAI时代的学习即建构重构为一个可测量的"模型作者身份"过程——学生创作、调试并迭代AI模型，而非仅仅消费AI生成的代码或答案。[[code-to-learn-genai-artifact-construction-2026|CtL-GenAI框架]]将其操作化为GenAI时代的[[constructivist|建构主义]]，把学生用AI构建的成果物视为CT发展的引擎。[[computational-thinking-ai-agent-creation|通过创建AI智能体学习CT]]表明，设计而不只是使用AI智能体，直接锻炼了分解、抽象与算法推理。

新的元分析证据使这一图景更清晰。[[astor-computational-thinking-meta-review-2026|一项对128篇CT系统综述的元综述]]发现，该领域正就CT的统一定义趋同——即以使用计算步骤与算法来解决问题的抽象模型进行推理——这正是生产导向学习所要求的模型建构（而非答案消费）思维。[[tsingidou-ct-robotics-kindergarten-2026|CT—幼儿园机器人研究]]表明，即便是幼儿学习者也能通过与机器人一起基于游戏进行建构而成为生产者，运用问题式学习、[[storytelling-in-education|讲故事]]与支架——这是把技术视为自己建构之物而非仅操作之物的第一步。而[[solving-vs-evaluating-genai-solutions|评估与批判研究]]证明，CT可以通过评判并调试有缺陷的AI解法来锻炼——这是一种对AI产出的生产者姿态，能抵御被动消费的陷阱。

实际的结论是：CT教学应被设计为让学习者*用AI造物*——创作模型、构建智能体、构造成果物、批判AI产出——而非接收现成的解法。这既加深了CT，也使[[ai-literacy|AI 素养]]成为参与式的、创造性的，而非仅是概念性的。反过来，教师需要支持，以从使用AI工具走向设计AI增强的学习活动（参见[[teacher-role|教师角色]]与[[professional-training|专业培训]]）。

CT 1.0 与 CT 2.0 的区分可以作为这类课程的设计检查。Tedre 等人（2021）的框架保留了规则性的核心——抽象、分解、算法——并加入数据驱动的实践：清洗和标注数据，然后按特定目的训练模型。[[kaya-preservice-elementary-ai-teaching-efficacy-2026|Kaya 等（2026）]]构建了一个覆盖这两部分、包含十项活动（Scratch 与 Zoombinis、Finch 机器人、Code.org 的 AI for Oceans、Teachable Machine、[[ethics|伦理]]讨论）的为期五周教师教育模块，结果显著提高了 39 名职前[[primary-education|小学]]教师教授人工智能的信心，却没有改变他们“教学会影响学生学习结果”的信念。训练出一个模型，与教别人训练模型，是两种不同的能力；一个模块可以只提供前者。

复用他人的模型属于生产者立场：实现一个已发表的 AI 模型——选择、安装、运行并验证它——可以作为一门可学习的、结构化的技能来教授，为每一个可预见的失败配一条回退路径，且三名没有编程背景的[[chemistry-education|化学]]专业本科生在四个月内复现并扩展了一个酶—底物预测模型（[[praise-non-programmer-ai-model-implementation-2026|Achterweust 等（2026）]]）。

## 实践意涵

对教育者而言，一致的信息是：CT通过*显式、有支架、可观察*的参与而发展，而非通过被动的AI使用。把机器人与对课程的显式CT概念映射相配对；用LLM做[[simulation|模拟]]、自然语言控制以及对CT成长的可扩展评估，同时为"系统思维"这类构念保留人类判断；并重新设计评估，使其强调对AI产出的评估与诊断，而非原始生成。无论在何种情境——幼儿的不插电游戏、[[secondary-education|中学]][[stem-education|STEM 教育]]的机器人，还是[[higher-ed|高等教育]]的虚拟导师——都应把活动构造为让学生必须对分解、模式、抽象与算法进行推理，而非接收现成解法。

## 与相关概念的联系

计算思维是[[ai-literacy|AI 素养]]与[[critical-thinking|批判性思维]]之下共享的认知基础，是[[cs-education|计算机科学教育]]与[[k-12]]计算课程的课程内核，也是[[educational-robotics|教育机器人（Robots in education）]]、[[game-based-learning|游戏化学习]]与[[project-based-learning|基于项目的学习（Project-Based learning）]]最好应服务于的概念目标。当[[llm|大语言模型]]与[[generative-ai|生成式人工智能]]被用作支架工具时，它会加深CT；而学生迷思分类法与CT感知的评估所瞄准要测量的，正是这项技能。教师通过[[teacher-education|教师教育]]与[[professional-training|职场学习]]发展它，而它可在包括[[physics-education|物理教育]]与广义[[stem-education|STEM]]在内的领域间迁移。

- **计算思维预测与AI助手一同学习的能力。** 在AI编程助手课程中，[[computational-thinking-aica-2026|八年级学生]]中计算思维高的人显著优于低CT的同龄人，他们把助手用于理解而非获取答案。

## 常见误解

- **"AI 让计算思维变得不再必要。"** [[chat-debugging-human-ai-collaboration-circuits|聊天式调试研究]]发现，当本科生借助 LLM 调试电路时，**限制因素是其基本概念与批判性思维的欠缺，而非工具本身**。计算思维正是让学习者评估产出而非接受产出的能力，也正是让 AI 辅助得以可用的那种能力。
- **"AI 辅助能在资源不足的情境中拉平起跑线。"** 它在特定条件下可以。一项针对尼日利亚 **103 名一年级本科生、为期 14 周的准实验**发现，AI 支持的问题式学习（ChatGPT 与 Teachable Machine）带来了增益，而作为"更有能力的同伴"的 AI 在其他教学供给缺位之处承载了计算思维。但这是一个关于结构化干预的发现，而不是"给学生一个[[conversational-ai|聊天机器人]]"就会具有的属性。
- **"LLM 无法可靠地评估计算思维。"** [[llm-computational-thinking-physics-2026|物理 CT 评估研究]]发现，LLM 在大班课程中为"数据实践"与"计算性问题解决实践"的成长打分时能够**镜像人类评分者**。扩展 CT 评估的障碍一直是评分者产能，而这一约束正在松动，这把设计问题转向了工具究竟在测量 CT，还是在测量服从。
- **"计算思维是一种恰好能由机器人来教的编程技能。"** 一项**对 95 项研究的[[meta-analysis-systematic-review|系统综述]]**确认机器人培养了 CT、创造力与问题解决，但也确认**情境会调节结果**：[[game-based-learning|游戏化学习]]式的实施适合非正式情境，而游戏化在正式情境中有所不同。CT 是一组迁移并不均衡的实践，因此迁移主张需要它实际使用的那套任务设计。
