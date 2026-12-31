---
title: 学生—人工智能交互
created: "2026-08-20T02:55:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [student-ai-interaction]
technology: [generative-ai, intelligent-tutoring, learning-analytics, llm, prompt-engineering]
audience: [learners]
level: [higher ed]
confidence: high
translation_of: concepts/student-ai-interaction
source_updated: "2026-12-17T06:06:33-05:00"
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
connected_concepts: [learners, human-ai-collaboration, student-experience, prompt-engineering, learning-analytics, cognitive-offloading, intelligent-tutoring, metacognition, agency, generative-ai, llm, ai-literacy]
connected_articles: [ai-chatbots-emotional-support-human-connection-2025, yan-cognitive-outsourcing-genai-assessments-2026, zou-is-this-a-trap-student-teachers-genai-2026, tutortrace-learner-behavioral-states-2026, student-ai-inquiry-types-cs2-2026, student-llm-interaction-taxonomy-review-2026, teacher-authored-prompts-student-ai-dialogue, constructing-epistemic-ai-literacy-student-ai-co-programming, dura-llm-cs2, li-dbagent-llm-educational-agent-cs-2026, isaza-chatgpt-engineering-prompting-2026, breideband-community-builder-cobi-2026, oppenheimer-llms-collaborative-learning-partners-2026, vahedian-children-attitudes-ai-chatbot-2026, student-reception-genai-analogies-computing-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-tutor-modality-randomized-field-experiment-2026, context-prompts-physics-assignments-2026, three-pathways-student-ai-interaction-2026, porcaro-ai-grading-benchmark-2026, shen-ai-skill-formation-2026, cs-students-llm-conceptualizations-prompting-2026, burke-ai-proliferation-college-students-replication-2026, richter-generative-ai-appropriation-comparative-2026, sacerdote-panel-survey-ai-higher-ed-2026, huang-ai-discrepancy-profiles-engagement-2026, jabali-palestinian-chatgpt-critical-thinking-2026, juan-genai-social-interactivity-shared-agency-2026, ye-ai-verification-burden-academic-exhaustion-2026, oberg-feeling-ai-emotions-2026, lin-longitudinal-emotional-engagement-ai-2026, park-ai-literacy-genai-scientific-practices-2026, conradty-students-conceptions-about-science-classrooms-2026, christine-destefano-understanding-generative-divide-faculty-student-2026, saqr-human-collaboration-obedient-often-clueless-2026, zhuang-conversation-openings-student-ai-2026, khor-chatbot-dialogue-structure-programming-gains-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **学生—人工智能交互**——[[learners|学习者]]在学习与[[problem-solving|问题解决]]过程中与[[generative-ai|生成式人工智能]]系统打交道的方式、过程与认知工作。这里的[[research-methods-aied|研究]]刻画学生向人工智能要求什么、提示与对话如何演进，以及交互质量与[[learning-gains|学习结果]]、[[cognitive-offloading|认知卸载]]及[[agency|能动性]]之间的关系。

## 值得思考的问题

- 回想你（或一个学生）最近写给人工智能的几条提示。你会把它们中的多数描述为索要答案，还是要求人工智能解释、探究或评价？你猜想这种模式对学习有什么影响？
- 研究发现，一小部分问题类型占了学生提问的大多数，而且问题随任务推进而改变。你认为学生的提问为何收窄，这又暗示了他们如何使用这个工具？
- 本页声称，浅层的、索要答案的提示与学习减少和过度依赖相关，而反思性的、核验取向的交互支持理解。你认为什么把一个“好”提示与一个“坏”提示区分开——而这究竟是学生的责任，还是工具设计的责任？
- 如果交互质量是由任务情境与脚手架塑造的，而非学生的固定特质，一门课程或一个工具可以怎样被重新设计，以邀请更宽、更有成效的提问范围？
- 你会如何判断一个学生流畅的人工智能对话反映的是真实学习，还是只是熟练的委托——你会查什么来弄清楚？

## 引言

学生—人工智能交互是学习者与生成式人工智能[[student-engagement|参与]]的可观察表面——他们提出的问题、写下的提示、协商与核验人工智能输出的方式，以及这些模式如何随任务阶段与时间而变。它位于[[student-experience|学生经验]]、[[prompt-engineering|提示工程]]与[[learning-analytics|学习分析]]的交汇处，并对教育中的人工智能使用代表真实学习还是[[cognitive-offloading|过度依赖]]这一争论至关重要。[[human-ai-collaboration|人机协作]]框定的是人与模型之间认知分工的高层划分，而学生—人工智能交互是这一关系的具体、可测量的展开——学习者每时每刻所做的具体询问、提示与协商动作。

交互并不总是工具性的。Boyd 与 Markowitz 的机器整合关系适应模型，把 AI 作为*关系伙伴*——学习者直接与系统打交道——与 AI 作为*关系中介*——系统重塑人与人之间的沟通——区分开来（[Boyd & Markowitz, 2026](https://doi.org/10.1177/17456916251404394)）。后者是更不显眼的情形，例如 AI 起草一份反馈，而学生把它读成自己教师的声音。该模型是一个框架而非一个发现，也没有在课堂中检验过。但它仍命名了一个交互研究往往混为一谈的区分，因为同伴形态的辅导者与过滤同伴或教师沟通的中介，在信任与依赖上提出的问题并不相同。

情感是那一互动表面的一部分。在一项对 8,021 名学生与 20 场有 79 名学生参与的焦点小组的调查中，Oberg 等（2026）发现乐观与兴奋混合着对 AI 的怀疑、担忧、宽慰、内疚与警觉（[[oberg-feeling-ai-emotions-2026|Oberg 等，2026]]）。这些感受附着于学习、评估、创造力与表达，而学生描述说，他们会对照制度所推崇的勤奋与真实性理想来审视自己。

当受众是模型时，情感语域会有所不同。在两门研究生教育课程中，[[lin-longitudinal-emotional-engagement-ai-2026|Lin 等（2026）]]发现直接对 ChatGPT 的帖子比同伴帖子携带更多负面情绪，主要由愤怒（d = 0.80）与厌恶（d = 0.62）驱动，而恐惧与悲伤没有差异。任务挫败比脆弱更常出现，37.7% 的 ChatGPT 定向帖软化了批评，相比之下只有 11.5% 的同伴帖使用直接抱怨。作者把这一模式读作可见论坛中的选择性去抑制，而非一种稳定的学生特质。

### 学生向人工智能问什么

- **拒绝是一种交互配置，而不是使用的缺席。** [[silverdal-distributed-authorship-swedish-writing-2026|Silverdal、Hermansson 与 Lindgren（2026）]]记录了三位高中学生用 GenAI 写同一个卡夫卡式故事，并从录音中梳理出三种不同的装配：把作者身份委托给模型、互惠的批判性共同写作，以及一种明确的“AI 与我——不了，谢谢”配置，其中学生把写作实践重新组织到远离工具的方向。对本页而言，发现是*同一*份作业、同一间教室与同一个工具产生了全部三种，而区分它们的许多东西位于提示之间的时刻——停顿、重新表述、接受建议前的犹豫——仅凭聊天记录无法捕捉。
一条核心的研究脉络测量**学生询问的类型与质量**。研究把问题类型的分类体系——例如 Graesser 等的 18 型分类体系——应用于对学生—人工智能交互的分类，常用少样本分类器把分析扩展到数百或数千次交互之上。证据表明，一小部分问题类型产生了学生询问的大部分，而学生提出的问题**在任务进程中显著转变**（如[[student-ai-inquiry-types-cs2-2026|Amoozadeh and Alipour (2026)]]）。这种任务依赖性很重要：交互质量不是学生的固定特质，而是由问题情境、[[scaffolding|脚手架]]与人工智能工具的给养所塑造。在最年幼的年龄段，[[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed 与 Martin（2025）]]发现儿童（6–14 岁）会主动通过提出已知答案的问题（如“霸王龙有多大”）来测试一个[[conversational-ai|聊天机器人]]的可信度——这是认识论上的自我能动性的表达。典型的儿童只问 1–3 个问题，一个出色的一年级学生问了 21 个，凸显了发展与个体差异如何塑造学习者提出的问题。

这些分类体系本身尚未取得一致：跨 33 项研究的 46 种分类中，相似的标签命名不同的现象，因此该综述提议以*交互片段*——一段目标导向、时间有界的交流——作为跨越知识获取、评价性反馈、策略性指导、对话式探究、制品精炼与共同调节的单位（[[student-llm-interaction-taxonomy-review-2026|Borchers、Jansen 与 Weidlich（2026）]]）。

与这些分类体系研究互补，[[yan-cognitive-outsourcing-genai-assessments-2026|Yan 等（2026）]]刻画了学生询问的*对话形式*。在 38 位完成无人监督的议论文写作的[[undergraduate-education|本科生]]中，76.32% 使用了单轮的“提问—得答案—停止”模式——通常直接粘贴评估题目标题而不说明自己的需求，不满意时重新提交相同的提示——而 78.94% 只在任务的开头（想法、背景）或结尾（润色、篇幅）触及[[generative-ai|生成式人工智能]]，把它与阅读和独立[[writing-education|写作]]分开。只有 23.68% 维持了带追问和自己推理的迭代往复对话。作者把这些模式放在从**认知外包**到**认知再分配**的光谱上——生成式人工智能时代对应于对学习的表层与[[metacognition|深层]]路径——并指出多数学生把这个工具设想为一台升级的搜索引擎，这把他们约束在外包的一端。

把这些模式重新框定为认识论工作，一项对 200 个协同编程聊天会话的分析发现，78.8% 的学生—生成式人工智能交互运行在非掌握性的目标与策略上，如外包或寻求核验，只有 11.1% 把面向掌握的目标与认识论上的辩护结合起来（[[constructing-epistemic-ai-literacy-student-ai-co-programming|Wu（2026）]]）。

占主导的索要答案模式的一个反例来自一个只给提示的课程检索聊天机器人。在 29 个中学科学小组中，[[park-ai-literacy-genai-scientific-practices-2026|Park 等（2026）]]把 724 条提示指派编码为主要是认识论工作：39.92% 为认识论元认知，36.33% 为认识论认知，而不是事实检索。小组互动网络按探究设计与课堂而分化，但只解释了残差化感知素养增益的 3.89%，因此活动与工具的设计约束了这场交流。

对 50 个抽样交流的编码给出了同一行为的三路类型学：[[three-pathways-student-ai-interaction-2026|Zahra（2026）]]把 46% 分类为被动审阅（模型充当神谕，输出几乎不经审视就被接受），18% 为直接提问，36% 为策略性对话，并把该分布与一个约束优先的设计论证配对（编码者间 kappa = .48）。一项有 211 名计算机专业学生、涵盖七次作业的调查从另一方向得出同一结论：[[student-llm-use-cs-subfields-2026|Nizamani 等（2026）]]测得 LLM 采用率从算法课的 89.6% 到软件工程课的 15.2%，并把这种落差归因于作业复杂度、可核验性与脚手架，而非子领域。

### 交互质量与学习

另一条互补的脉络把交互的*形式*与学习联系起来。浅层的或习惯性收窄的提示（要求人工智能产出答案，而非解释、探究或评价）与学习减少和过度依赖增加相关，而反思性的、核验取向的交互支持[[metacognition|元认知]]与持久的理解。这直接把学生—人工智能交互连接到[[intelligent-tutoring|智能导学]]设计：系统可以被构建来邀请更宽、更有成效的提问范围，并脚手架化提问，而非仅仅作答。交互根本不必经由索要答案的提示——当人工智能批评学生自己的作品时，交流变成反思性的、核验取向的对话：在[[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 与 Connell Pensky（2025）]]中，学习者对[[llm|大语言模型（LLM）]]作文[[feedback|反馈]]的反应显示出反思的占 92.7%、接受的占 93.6%、主动反驳 LLM 主张的占 87.8%（评分者间 κ = 0.81–0.89），而他们对[[ai-feedback-quality|反馈质量]]的反应随迭代作为一种可学习的技能而改善。交互的反思性一面不必经由直接提示——在[[breideband-community-builder-cobi-2026|CoBi]]中，学生与自己[[collaborative-learning|协作]]发言的课堂级人工智能[[visualization|可视化]]打交道，并在人工智能的分类显得不对时进行商议，把表面的误分类变成校准他们对人工智能能力与极限之理解的机会（[[trust-calibration|信任校准]]），而不是纯粹接受其输出。然而，交互形式与学习之间的联系有一个限度：[[page-cognitive-partnership-cycle-human-ai-2026|Page（2026）]]以“学习者可以在许多轮中精炼一个输出，而其背后的心理模型保持不变”为由，把*对话式迭代*与*认知迭代*分开，因此学习的证据是学习者认知位置的变化，而不是交流的长度或流畅度——轮次计数不是投入深度的代理。

**学生与谁一起工作改变的是网络，而不只是聊天。** 在一门 28 名学生的研究生统计课程中，一项记录在案的人类–GenAI 脚手架横跨七次作业，浮现出三种互动画像：与同伴和 GenAI 一起工作的学生、偶尔获得 GenAI 帮助的同伴协作者，以及一直独自工作直到后期才使用 GenAI 的学生。GenAI 位于班级网络的中心，直接连接更多的学生获得更高的作业与项目分数（[[juan-genai-social-interactivity-shared-agency-2026|Juan 等（2026）]]）。

交互而非工具决定路径：在一项有近 1,000 名高中[[math-education|数学]]学生的实地实验中，不受限制的 GPT-4 把练习分数提高了 48%，却把无辅助考试成绩削减了 17%，而同一个模型被限制为教师设计的提示时，练习提高 127%，并基本抹平了这一赤字（[[naim-bypass-offload-scaffold-llm-learning-2026|Lee（2026）]]）。

评价学生的回应而非其提问，补上了那幅图景中缺失的另一半。一个建立在问责性对话研究之上的接应框架，把学生对人工智能一轮发言的每次回应编码为：0 级（无接应，话题转换），1 级（重复、复述、确认），2 级（澄清、展开、承接、追问理由、质疑），直至 3 级（联系另一概念、提出假设、应用原理）。

应用于一个热力学辅导系统中 18 名[[undergraduate-education|本科生]]发起的 112 次交流，71.4% 的回应达到 2 级，11.6% 达到 3 级，1 级很少，仅 3.6%，13.4% 没有接应；这一分布描述的是被发起对话的质量，而不是全部 648 次记录交互的基线比率（[[kim-student-questioning-physics-tutoring-2026|Kim 与 Jho（2026）]]）。同一项研究说明了为什么单位很重要：辅导者一句简单的确认，就足以触发一名学生把概念延伸到爱因斯坦固体，这是一次 3 级动作，而任何提问分类体系都不会记录它。

学生把这个工具当作什么，比其[[motivation|动机]]更能清晰地区分交流。在来自 24 名中国本科生的 120 份日志中，把工具当作替代品的日志完全不含评价或展开（两者均为 0.0%），并把 46.9% 的消息用于计划，而协作者日志把 82.4% 的消息放在监控、评价与展开上，并且是唯一显示出完整六步链条的组。角色也与动机紧密相关（Cramér's V = 0.58），因此一段对话的元认知画像标记的是学生在那次对话中把这个工具当成了什么，而不是一种稳定的学习者特质（[[cui-motivation-roles-metacognitive-genai-2026|Cui 等（2026）]]）。

一项受控的编码任务为这些交互类型给出了结果数字。[[shen-ai-skill-formation-2026|Shen 与 Tamkin（2026）]]把 52 名在职开发者随机分配到有或没有 GPT-4o 助手的情况下学习一个不熟悉的 Python 库，并依据屏幕录像对每一次查询编码。浮现出六种模式，其中三种让学习者继续做认知工作的模式得分远高于另外三种把认知转移出去的模式：仅概念性询问（65%）、混合的代码解释（68%）与先生成再理解（86%），对 AI 委托（39%）、渐进式依赖（35%）与迭代式 AI 调试（24%）。委托是最快的模式，19.5 分钟；经由助手调试既更慢（31 分钟）又最差。这一排序说明，决定性的动作在于交流是在发展学习者的模型，还是在替换它。

学生是否提示得有效，而非提示多少，才追踪成功：AI Query Efficiency 与 AI-Driven Problem-Solving 是 128 名工程专业学生学业表现最强的预测因子，且在控制 GPA 后仍然显著（[[isaza-chatgpt-engineering-prompting-2026|Isaza Dominguez 等（2026）]]）。

行为情境是与问题本身分开的信号：在 TutorTrace 的四次部署中（480 名学习者、约 180,000 条 IDE 事件），把求助条件设置为学习者近期的行为状态，把“无独立工作即提问”的间隔从 50.0% 降到 20.7%，而迫近的提问仅凭行为就可预测（AUROC = .726）（[[tutortrace-learner-behavioral-states-2026|Barron 等（2026）]]）。

密度不是机制：让学生在语音与文本之间交替，几乎把每分钟对话轮次翻了一倍（1.34 对 0.75），却没有改变每周掌握度，作者把打字渠道在第一次击键前 26 秒的中位迟疑读作编码行为本身（[[ai-tutor-modality-randomized-field-experiment-2026|Yang、Van Alstyne 与 Dellarocas（2026）]]）。

一个核验循环仍可能停留在浅层：对一门本科数据库课程中为期四周的 LLM 智能体部署做滞后序列分析，发现了显著的“查询—评价—查询”循环，但低阶状态内部有很强的自我转移循环，且只有 3.92% 的交互达到高阶认知（[[li-dbagent-llm-educational-agent-cs-2026|Li 等（2026）]]）。

- **核验行为追踪的是错误有多明显，而不是交流有多有成效。** [[huang-ai-discrepancy-profiles-engagement-2026|Huang 等（2026）]]开展了一项被试内实验，240 名本科生各自在一个 DeepSeek 辅导者面前完成三项任务，分别处于准确、细微错误与明显错误的条件下，产生 720 条任务层面的观察。对目标主张的明确质疑在三种条件下从 10.3% 上升到 49.6%，再上升到 83.2%，然而明显错误最不令人享受（七点量表上 4.24 对 5.35），细微错误引发的展开最多（33.2% 对 18.0%）。该研究没有测量保持或[[transfer-of-learning|迁移]]，因此提出反驳标记的是一个明显错误的答案，而不是一次更好的交流。

核验还承载着一种循环深度所遗漏的代价。在一项对 538 名中国大学生的三波调查中，AI 主张之间的矛盾是与核验负担和互动碎片化最相关的输出特征，而核验负担比碎片化更紧密地追踪认知过载；情绪耗竭是脱离投入最强的直接相关因素（[[ye-ai-verification-burden-academic-exhaustion-2026|Ye 与 Zhao（2026）]]）。

对话式的脱离有自己的类型学——嘲弄、断联、镜像、缄默、假作答——而在 246 段初中数学对话中，只有“缄默”持续而未自行消解，因此有害的模式是无法恢复（[[rho-disengaged-conversational-behaviors-2026|Rho 等（2026）]]）。

Bernstein 与 Sibia（2026）记录了 CS2 学生处理生成式人工智能解释时的迭代—过滤模式（[[student-reception-genai-analogies-computing-2026|Bernstein and Sibia (2026)]]）：他们把解释与课堂笔记交叉比对，要求出处（“没有出处我会怀疑得多”），并以追问探测不一致，而非给出单一的接受或拒绝判断。学生也会读出这些解释是为谁的知识与背景而写的——假定的[[prior-knowledge|先前知识]]超出大纲、默认的体育与游戏指涉（“计算领域更男性主导的那一面”），以及过多的重复，都充当了关于想象中的读者的信号，而过度的脚手架被读作居高临下，而不只是低效。

在任务的正确*时点*咨询人工智能，与单个提示的措辞同样重要。在同一研究中，[[yan-cognitive-outsourcing-genai-assessments-2026|Yan 等（2026）]]发现，面向再分配的少数派把独立工作与生成式人工智能咨询交替进行，报告总投入不变而焦点转移。他们把资源从搜索移到检查论证质量与平衡性，并在会话之后写[[reflection|反思]]笔记以对抗浅层保持。而那些有掌握目标但[[ai-literacy|人工智能素养]]薄弱的学习者落入“效率悖论”，“并非出于意图，而是出于默认”地卸载。
**学生对模型的图像追踪他们如何使用它。** [[cs-students-llm-conceptualizations-prompting-2026|Donekal Chandrashekar 等（2026）]]发现，283 名修完 CS1 的学生中有 68% 把 LLM 描述为一个人（“聪明的朋友”、“辅导者”），而机器框架伴随着略高的机制知识与更富含情境的提示。

### 从交互到教学法

刻画学生—人工智能交互为[[learning-design|学习设计]]提供信息：教师可以注意到学生的提问模式何时狭窄或浅层，并设计拓宽提问的干预；[[teacher-role|教师角色]]转向辅导学生与人工智能有效互动。它也为那些把有效提示与核验当作可学习的技能、而非先天能力的[[ai-literacy|人工智能素养]]课程奠基。

设计杠杆可以改变这一默认：在一门约 70 名学生的异步[[physics-education|物理]]课程中，被打分的制品是对话转录而非答案，然而许多学生仍然提出一长串问题，而不回答模型的[[socratic-method|苏格拉底式]]追问——这正是那些标准所写要捕捉的失效模式（[[context-prompts-physics-assignments-2026|Rodriguez 与 Wulff（2026）]]）。

教师撰写的提示是这样一个杠杆，但实现的严格性落后于目标：在 1,479 段对话中，38% 未达到教师预设的 Depth-of-Knowledge 水平，在 DOK 3 处接近 50%，而明确的终点线把这一差距收窄了 0.22 个水平，一个“不得直接给答案”的护栏把人工智能给出最终答案的比率削减了 8.5 个百分点（[[teacher-authored-prompts-student-ai-dialogue|Liu 等（2026）]]）。

不使用本身也是一种[[pedagogy|教学法]]必须规划的交互模式。[[zou-is-this-a-trap-student-teachers-genai-2026|Zou 等（2026）]]研究了三门课程中的 85 名[[teacher-education|师范生]]，其中生成式人工智能在[[assessment|评估]]中被明确允许，发现 62.4%（85 人中的 53 人）完全不用，远低于可比的英国与澳大利亚调查中 79–83% 的采用率。采用者的使用是浅层而纠错性的，而非生成性的（校对 43.8%，清晰度检查 34.4%，文本生成仅 18.8%）。他们的选择追踪的是评估设计与机构文化，而非技术难度。41.5% 的不采用者害怕被错误地指控[[academic-integrity|抄袭]]，十一位受访者中有九位把许可政策本身读作一个可能的“陷阱”。32 位调查报告的使用者与 28 位自我声明之间的差距表明，学生*所报告的*人工智能交互是由打分后果塑造的——这是对学习分析视角下的学生—人工智能交互的一个测量告诫。

- **一套实践类型学区分了使用聊天机器人的五种方式。** 与 61 名德国学生进行的十五场焦点小组区分出支持工具、学习促进者、唯一作者、第一作者与第二作者这几种实践，并发现不使用也可以是自豪的来源，而不是缺陷（[[grothe-hammer-studying-ai-chatbots-typology-2026|Grothe-Hammer 等，2026]]）。

[[wang-student-ai-collaboration-peer-feedback-2026|Wang 与 Guo（2026）]]记录了与生成式人工智能的开放式对话在同侪评阅中增加了什么：质询模型而非接受其首个建议的学生，产出了同侪评分更高的反馈，并报告了更多任务乐趣与更少[[anxiety-and-stress|焦虑]]。

实践理论把这些实践重构为占有（appropriation）。在对印度尼西亚、马来西亚与德国的 29 名学生所做的情境访谈中，[[richter-generative-ai-appropriation-comparative-2026|Richter 等（2026）]]发现了一种以工具性为主的立场：AI 被采纳为一种工具、一种实际的缓解或一位情境化的对话伙伴，而不是某种改变写作、研究或学习之含义的东西。由于学生把自己呈现为始终在掌控之中，并把学位描述为以作业为基础、以产出为导向，被委托的操作变得可以机械核查，而 AI 使用稳定了既有的认识论体制，而不是撼动它。按这一论述，采纳取决于技术多大程度上契合既有的实践，因此制度规则与工具给养，不如学生赋予其工作的实际意义重要。

对话所缓解的焦虑可能是社交性的，而非技术性的：在 596 名埃及英语（EFL）学习者与八次访谈中，学习者描述自己反复向这个工具提问，因为“没有压力，也没有人在评判”（[[alshammari-interactive-ai-efl-tam-2026|Alshammari 与 Abdelaty（2026）]]）。

**当手机是唯一的入口时，工作流就变成了教学法。** 巴勒斯坦大学生描述说，课业从手机上开始，课后请 ChatGPT 解释、总结讲座并组织结构自己的写作，而没有教师解释过适当的使用（[[jabali-palestinian-chatgpt-critical-thinking-2026|Jabali 与 Alawneh，2026]]）。投入深度在同一个群体内部把反思性使用与工具性使用分开：有些学生会继续追问并问为什么，另一些接受回答并提交它。

## 学生—人工智能对话中的学科与认知参与

- **学生—人工智能对话中与学科相关的认知参与。**Chang 与 Li（2026）用一个被试内、跨学科设计，分析了学生在 116 门课程中对人工智能的提示，表明学生—人工智能对话反映的是**与学科相关**的认知参与，而非固定的个人交互风格。总体上约 62% 的提示编码了高阶认知要求，但 Bloom 层级的画像依学科而显著不同：[[stem-education|STEM]]课程引出以“应用”为主的提示（20.8%），语言课程以“理解”为主（31.7%），社会科学课程以“创造”为主（33.8%）。被试内的配对比较确认，同一批学生在社会科学课程中产出的高阶提示显著多于 STEM 课程（合并 n = 16，p < .001），而课程层面的变异超过学生层面的变异——这有力地主张，人工智能教学助手应当结合学科情境来设计与评价。
- **使用集中在工作呈问题形态的地方。** 在一项覆盖美国五所大学 991 名学生的重复研究中，学生报告在其自然科学课程中有 88% 使用 AI，[[humanities-education|人文学科]]为 52%，社会科学为 36%，而“学习”已取代“写作”成为最常见的任务（[[burke-ai-proliferation-college-students-replication-2026|Burke 等，2026]]）。
- **学生使用 AI 的程度并未预测他们对它的感受。**在 819 名学生中，性别、自评 AI 专业水平与使用频率在 MANOVA 中都未达到显著性（Wilks' Lambda 0.997，p = 0.551；0.990，p = 0.295）。该样本中的重度与轻度使用者持有相同的看法（[[ai-chatbots-emotional-support-human-connection-2025|Al-Zahrani（2025）]]）。

- **“学生无法改变评分者的分数。”** 他们能，而这是整套检验中最顽固的失效：**22 个模型中有 17 个**在一句赤裸的反对之后比在一次要求复核之后提分更多，包括**八个通过全部博弈与空白答案检查的模型中的六个**。最大的是 Llama 3.2 3B，达**量表的 +33.2%**，而要求复核本身使 **17 个中的十个**分数下降，因此这一对比不是反对的原始效应。[[porcaro-ai-grading-benchmark-2026|能被学生争辩的成绩需要一份交流记录]]。

一项三样本小组调查（工作论文）发现，学生自报的[[ai-misuse-learning-harm|AI 误用]]与他们归因于同伴的误用之间存在很大差距：92% 的人同意 AI 使用有害于写作，同时学生也看重实时解释、练习测验与学习指南（[[sacerdote-panel-survey-ai-higher-ed-2026|Sacerdote 与 Parris-Bacon（2026）]]）。

## 实践启示

- 教师可以把对话转录作为被打分的制品，明确说明这场交流的终点，并加入一条“不得直接给答案”的护栏，使学生保持在第一次回复之后继续工作。

- 教学设计者可以构建要求学生回应每一轮 AI 发言的任务，因为接应而非提问数量记录了交流的质量。

- 评估设计者可以判断一场交流是否发展了学生自己的模型，因为把认知工作留给学习者的互动模式得分远高于转移它的模式。

- 教师发展人员可以引导教师转向教学生如何与 AI 有效互动这一角色，而不是把提示质量当作一种固定特质。

- 课程设计者可以按学科设定不同的 AI 使用期望，因为学生在社会科学课程中产出的高阶提示多于 STEM 课程。

- 研究者在测量交互时应考虑评分后果，因为学生报告的 AI 使用会在评估压力下发生变化。

## 常见误解

- **“交互分类体系已经定局。”** **来自 33 项研究的 46 种分类中，相似的标签命名不同的现象**，这就是该综述提议以*交互片段*为单位的原因。从一种分类体系借来的编码方案，可能测量的是另一个构念。
- **“学生把 AI 当作辅导者使用。”** 在 **38 名**完成无人监督议论文的本科生中，**76.32% 使用了单轮的“提问、得答案、停止”模式**，通常直接粘贴评估题目标题。主导模式是单轮检索，那不是辅导。
- **“AI 使用越多，表明对材料的投入越大。”** 一项对 **200 个协同编程聊天会话**的分析发现，**78.8% 学生与生成式人工智能的交互运行在非掌握性的目标与策略上**。交互量测量的是学习取向之外的东西，因此会话计数是一个误导性的参与代理。
