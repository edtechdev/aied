---
connected_resources: [deeptutor, openmaic, learnharness, ai-tutor-pro-teaching-assistant-pro]
title: 智能辅导
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [ai-agents-support-students-instructors, developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works, making-simulated-students-behave-like-learners, when-should-an-ai-tutor-help, ai-tutor-memory, ask-ai-for-help-not-answers, future-directions-aied]
type: concept
pedagogy: [scaffolding]
technology: [adaptive-learning, intelligent-tutoring, knowledge-tracing, student-modeling]
assessment: [feedback]
discipline: [stem education]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/intelligent-tutoring
source_updated: "2026-12-18T11:04:00-05:00"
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
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [scaffolding, adaptive-learning, cognitive-diagnosis, llm, student-modeling, knowledge-tracing, feedback, ai-feedback-quality, socratic-method, personalized-learning, self-regulated-learning, generative-ai, ai-education, metacognition, pedagogical-safety, privacy, educational-policy-ai, guardrails, k-12, speech-and-voice-technologies, ocr-handwriting-recognition]
connected_articles: [tararina-its-educational-achievement-systematic-review-2026, rai-calibrating-tutor-initiation-2026, rotter-access-timing-scaffolding-2026, west-spark-support-clarity-asynchronous-2026, owston-ai-tutor-pro-pedagogy-privacy-trust-2026, leite-its-k12-meta-analysis-2025, learnlm-eedi-expanded-rct-2026, cen-sonkar-muse-llm-tutors-multi-solution-2026, ai-proof-learning-cognitive-offloading-2026, tutor-case-bench-challenging-behaviors-2026, visual-access-proactive-ai-tutoring-handwritten-math-2026, rho-disengaged-conversational-behaviors-2026, kestin-ai-tutoring-outperforms-active-learning-rct-2025, ai-standardized-patient-scaffolding-medical-2026, ko-hughes-vsd-student-centered-its-2026, prompt-engineering-personalization-ai-teaching-assistant-2026, deceptive-overgeneralization-adaptive-learning-2026, turano-ai-tutoring-not-a-monolith-2026, real-time-ai-feedback-technical-skills-2026, mishra-control-vs-agency-history-2025, making-ai-tutoring-productive-mastery-math-2026, one-click-away-khanmigo-two-year-school-experiment-2026, yasir-llm-tutoring-agents-2026, instructor-designed-ai-tutors-foreign-language-sdt-2026, measuring-llm-tutors-teach-vs-solve, ai-tutoring-quality-k12-methodologies-2026, zhang-tutormoments-2026, graph-its-adaptive-algorithms-2026, adaptive-scaffolding-cognitive-engagement-its, stanford-evidence-base-ai-k12-2026, hazra-safetutors-pedagogical-safety-2026, kar-mathbuddy-affective-math-tutoring-2025, virtual-tutoring-computer-assisted-learning-takeup-2026, learnlm-improving-gemini-learning, teachlm-post-training-llms-education, pradeesh-outcome-knowledge-tracing-affinity-2026, reddig-maclellan-personalized-feedback-llm-2026, schuetze-knowledge-tracing-forgetting-2026, riedmann-reinforcement-learning-education-review-2026, yin-arthur-ai-teaching-assistant-engineering-econ-2026, ai-tutoring-micro-rct-gcse-science-2026, misconception-acquisition-dynamics-llms-2026, studentbench-ai-human-tutoring-gre-2026, guardrails-ai-teaching-assistants-programming-2026, liu-course-integrated-ai-tutoring-rct-2026, guided-ai-tutor-impasse-resolution-2026, lyu-data-driven-redesign-tutoring-2026, regulatutor-long-term-personalized-tutoring-2026, alam-goblins-math-platform-2026, llm-tutors-process-synthesis-2026, worden-foundationalassist-knowledge-tracing-dataset-2026, multi-sourced-ai-tutor-non-native-english-2026, wu-hybrid-human-ai-tutoring-architecture-2026, gnadlinger-educator-perspectives-its-design-2026, asher-llm-tutoring-scaffolded-error-correction-2026, muttineni-llm-tutor-cross-session-leakage-2026, li-ai-vs-human-tutor-mathematics-2026, robledo-ai-tutoring-foundational-literacy-2026, hooshyar-neuro-symbolic-ai-education-third-wave-2026, nguyen-deepe-f-vietnamese-agentic-llm-2026, watanabe-dialogue-format-learner-characteristics-2026, li-tutor-engagement-rl-2026, lyu-ai-learning-modes-gemini-2026, garcia-ortiz-adaptive-tutoring-reengagement-2026, zhu-genai-tutoring-message-sequences-unaided-math-2026, castanares-decision-models-short-answer-grading-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **AI 辅导／智能辅导** —— 利用 AI 提供个性化、自适应、可扩展的教学支持：既包括建模学生知识、调整教学并支撑 [[problem-solving|问题解决]] 的经典智能辅导系统（ITS），也包括基于 [[llm|LLM]] 构建的对话式与智能体式辅导。其有效性取决于 [[pedagogy|教学法]]设计（[[scaffolding|脚手架]]、反馈质量、自主性与指导的平衡），而非仅取决于模型本身——参见 [[measuring-llm-tutors-teach-vs-solve|Yao et al. (2026)]] 与 [[socratic-method|苏格拉底方法]]。

## 值得思考的问题

- 人们说 AI 辅导的效果取决于教学法设计——支架、反馈质量、自主与指导之间的平衡——而不是底层模型。如果必须选一个，你认为哪个设计选择最能决定学生是否真正学到了东西？
- 经典 ITS 因精确与透明而受到称赞，却因僵化而受批评；而 LLM 辅导灵活，却可能产生幻觉或绕过学习。你认为恰当的平衡在哪里，为什么？
- 大规模实地证据发现，学生确实尝试过 AI 辅导，却很少有效地使用它——只在少数出错环节中与之互动，且往往只是索取直白的答案。为什么学生有机会使用一个强大的辅导工具，却不能以有助于学习的方式使用它？
- 本页将建模学习者并据此调整教学的传统 ITS 与开放式对话式辅导作了对比。当一个辅导工具能进行自然对话，却不清楚自己为何做出某个决定时，我们得到了什么，又失去了什么？
- 一项研究发现 AI 造成了"有益的减速"——每道题花的时间更多——但只有当它嵌入到让错误具有后果的掌握式工作流中时才改善了学习。这对如何组织努力使其有回报有何启示？
- 如果提示的设计可能无意中让学生绕过学习，那么一个设计良好的提示系统应该是什么样子——既能支撑学生的挣扎，又不直接给出答案？

## 引言

AI 辅导涵盖使用人工智能——特别是 [[llm|大语言模型]]与结构化的智能辅导系统——为[[learners|学习者]]提供个性化、自适应且可扩展的教学支持。AI 辅导形式多样：进行苏格拉底式对话的对话式辅导、引导问题解决的支架式反馈系统、个性化内容排序的 [[adaptive-learning|自适应学习平台]]，以及维持长期 [[student-modeling|学习者模型]]的智能体式辅导。AI 辅导的效果关键取决于教学法设计选择——支架、[[ai-feedback-quality|反馈质量]]以及 [[agency|自主性]]与指导之间的平衡——而不是仅取决于底层模型。

历史上，**[[mishra-control-vs-agency-history-2025|Mishra et al.]]** 将 ITS 置于 AIED 的谱系之中：从 1960—70 年代的专家系统与 Anderson 的 ACT／ACT-R 认知辅导系统，其结构化控制与 Papert 的 [[constructivist|建构主义]]形成对照。

[[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi 与 van der Merwe（2026）]] 表明，辅导的角色是由任务设计而非由系统设定的：同一个语言模型、以相同方式配置，在基于问题的九年级数学任务中维持了延展的对话，而在结构化的程序性任务中塌缩为事务式的答案。

## 学习者建模家族中的 ITS

智能辅导是 [[student-modeling|学习者建模与自适应教学]]家族中经典的*应用侧*成员。它的规范架构——领域模型、[[student-modeling|学生模型]]与教学法模型——正是该家族所描述的"建模学习者，然后调整教学"这一管线。ITS 消费由 [[knowledge-tracing|知识追踪]] 与 [[cognitive-diagnosis|认知诊断]] 产出的学习者表征来选择题目并提供支架式引导，这就是辅导与这些建模方法如此紧密耦合的原因。在家族内部，ITS 与 [[adaptive-learning|自适应学习]]（实时调整机制）和 [[personalized-learning|个性化学习]]（更宏观的目标）并列，作为将学习者模型转化为教学的 [[edtech-platform|平台]]。

这一规范蓝图里没有为教育者留出位置。在 21 项课堂部署的 ITS 研究与 435 条抽取出的陈述中，有 160 条涉及教育者，但其中 66 条讲的是学习者分析与监控，23 条是编写与配置，18 条是[[educational-development|专业发展]]，只有 5 条涉及教学支持（[[gnadlinger-educator-perspectives-its-design-2026|Gnadlinger 与 Kriglstein，2026]]）。仪表盘告诉教师学生做了什么；这份文献中几乎没有内容告诉他们如何用该系统去教学，而这正是作者提出的"教育者界面"（Educator Interface）想要填补的缺口。

## ITS 与基于 LLM 的辅导

[[llm|LLM]] 的出现为辅导领域带来了一种富有成效的张力。传统智能辅导系统（ITS）提供精确性与透明性——你确切知道系统为何做出某个决定——但缺乏灵活性。LLM 辅导提供自然对话与广博知识，却可能产生幻觉、过度支架化，或完全绕过学习。现代的 [[research-methods-aied|研究]]日益探索**混合方法**，把结构化的 ITS 组件与 LLM 的灵活性结合起来。[[reddig-maclellan-personalized-feedback-llm-2026|Reddig、Arora 与 MacLellan（2025）]] 在 Apprentice Tutor 大学代数 ITS 中具体展示了这一点。在提示中提供 GPT-4 辅导器的界面结构与贝叶斯 [[knowledge-tracing|知识追踪]] 技能估计，把因式分解上的逻辑错误诊断从 40% 提升到 81%（整体错误识别提升到 87.8%），并产出约 66% 针对错误的提示。这直接证明把 LLM 嵌入 ITS 的结构化框架能够约束生成、抑制幻觉式诊断，并产出具备上下文感知的纠正性反馈，尽管仍有约三分之一的提示过于笼统、不正确或直接泄露答案。

混合并非单一架构。[[hooshyar-neuro-symbolic-ai-education-third-wave-2026|Hooshyar 等人]] 2026 年的一篇立场论文区分了松散、紧密与混合三种整合方式，并为有意义的神经符号设计设定了三项检验：教育知识必须是机器可操作的，必须以可识别的方式影响学习或推理，且其贡献必须是可检视、可修订的。按这一标准，把一份评分标准或课程文件放进提示并不算整合；而一条约束学习者模型的前置规则，或一条检验所生成提示的明确教学法约束，则可以是。这一区分让设计者能够说明混合辅导工具中哪一部分在做教育的工作——以及哪一部分只是流畅的界面。

护栏通常校准到了错误的单位上。[[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni 等人（2026）]]表明，逐轮与逐会话的检查都会把一个完整解答放给一个改换数字的练习变体，因为作业题的任何数值都不出现在其中；改为按每位学习者、跨会话匹配回复中键入的解答结构，把这种泄露削减了 86% 与 82%，而诚实完成率保持在 98%。

把教学法训练进模型是与提示模型不同的另一条路径：LearnLM 将教学法数据混入 Gemini 的 [[llm-training-and-fine-tuning|后训练]]阶段，在教育专家偏好评测中胜过 GPT-4o（+31%）、Claude 3.5 Sonnet（+11%）与基础版 Gemini 1.5 Pro（+13%）；并且由于是共同训练而非事后微调，这些优势在未来的基础模型发布中依然保留（[[learnlm-improving-gemini-learning|LearnLM Team（2025）]]）。

TeachLM 认为稀缺的成分是真实的学习者—辅导者互动：在 100,000 小时的一对一辅导数据上微调后，它大约使学生发言时间翻倍，对话轮次增加 50%，而此前一个基于提示工程的辅导工具未能缩小与人类辅导者的差距（[[teachlm-post-training-llms-education|Perczel、Chow 与 Demszky（2025）]]）。
- **提供参考策略能提升弱辅导工具，而非强辅导工具。** 向模型提供案例文献中记录的策略，使 11 个模型中的 10 个的即时回应成功率平均提高了 9.9 个百分点——Llama 4 Maverick 从 41.0% 升至 64.8%——而最强的模型保持在 71.3% 不变（[[tutor-case-bench-challenging-behaviors-2026|Park et al.（2026）]]）。
- **获得辅导的机会不等于从中学习。** 将 153 名证明课程的学生随机分配到更早使用聊天机器人与反馈界面，使作业分数提高 2.56 分，却未改变无辅助的考试成绩，且每 100 条聊天机器人消息对应 3.02 分的下降（[[ai-proof-learning-cognitive-offloading-2026|Chen et al.（2026）]]）。
- **有效的替代解法暴露了回应性缺口。** 在 150 道有多个正确解法的编程题上模拟对话时，四个开放权重辅导工具以暴力解法开场的比例为 22.2% 到 32.1%，而给出最优思路的只有 13.0% 到 19.4%（[[cen-sonkar-muse-llm-tutors-multi-solution-2026|Cen 与 Sonkar（2026）]]）。

智能辅导系统是 [[ai-education|教育中的 AI]] 中最古老、研究最充分的领域之一。与通用 LLM 辅导不同，ITS 传统上采用结构化方法：领域模型（教什么）、[[student-modeling|学生模型]]（学习者知道什么）与教学法模型（如何教）。这些组件使得细粒度地跟踪学生进度、诊断误解并自适应地排序成为可能。

### ITS 研究要点

- **辅导平台的微观随机试验：** [[ai-tutoring-micro-rct-gcse-science-2026|Harrison et al.（2026）]] 在 GCSE [[biology-education|生物]]、[[chemistry-education|化学]]与 [[physics-education|物理]]中开展了一项为期四周、多站点的个体随机评估，对象是 Medly 平台，929 名学生中有 644 人完成了后测。与常规 [[self-directed-learning|自主]]复习相比，分配使用该平台产生的效应量为 Hedges' g = 0.33（95% CI 0.18 至 0.48），三个科目均为正向估计，且没有证据表明存在因弱势（Pupil Premium）而产生的差异效应（Pupil Premium g = 0.28 对比非 Pupil Premium g = 0.35）。
- **一项美国 K-12 元分析把平均效应定在 g = 0.271。** 跨 18 项实验，示例解答与学生主动请求的提示承载了效应，而自动触发的提示没有；实施超过六个月的项目则衰减至不显著的 g = 0.110（[[leite-its-k12-meta-analysis-2025|Leite 等，2025]]）。
- **比较边界画在哪里，决定了头条结论。** 在 2015—2026 年的 89 项研究中，80% 报告了优势；但若把 15 项以"同一软件关闭某个模块"为对照的研究算作主动对照，这一比例便从 85% 降到 39%（[[tararina-its-educational-achievement-systematic-review-2026|Tararina et al.（2026）]]）。
- **出错之后，应支架化练习，而不是讲解错在哪里。** 一项有 400 名成年人参与的预注册实验发现，苏格拉底式的练习—反馈循环比个性化错误讲解多获得 0.24 SD，而在通用讲解之上再做个性化并没有带来任何额外收益（[[asher-llm-tutoring-scaffolded-error-correction-2026|Asher et al.（2026）]]）。
- **[[lak2026-hint-button-unproductive-use|提示按钮研究]]** 表明，传统 ITS 的提示设计可能无意中助长绕过策略，因此需要更精细的 [[scaffolding|脚手架]] 方法。
- **[[deeptutor]]** 提供了一个完全 [[open-source|开源]] 开放的智能体式辅导框架，具有引用有据的辅导与难度校准的 [[automated-question-generation|题目生成]]能力。
- **[[huang-interpretable-knowledge-tracing-2026|可解释的知识追踪]]** 通过从 LLM logits 产出可解释的认知量，回应了不透明性问题。
- **约束条件是投入度与结构，而非能力（大规模实地证据）。** [[one-click-away-khanmigo-two-year-school-experiment-2026|Khanmigo（Oreopoulos & Low 2026）]] —— 一项在 18 所中学开展、为期两年的整群 [[rct|随机对照试验]] —— 发现 96% 的学生尝试过该 AI 辅导工具，但在出错环节中真正与之互动的中位数比例仅约 17%（大多是直白的答案或点击提示），因此学习收益（约 0.06–0.08 SD）与不使用 AI 的练习相当。[[making-ai-tutoring-productive-mastery-math-2026|NUMI（Oreopoulos et al. 2026）]] 发现 AI 造成了"有益的减速"——每道题花的时间更多、出错后的恢复更好——但延迟学习只有在让错误具有后果的掌握式工作流中才可靠上升。教训是：AI 辅导的价值更多取决于**让学生有效地使用它**并构建让努力有回报的结构，而不是原始模型能力。([[virtual-tutoring-computer-assisted-learning-takeup-2026|Oreopoulos, 2026]])
- **一个辅导外挂能帮助弱骨干模型，却可能伤害强骨干模型。** [[regulatutor-long-term-personalized-tutoring-2026|RegulaTutor（Li 等人 2026）]] 用证据关联、[[self-regulated-learning|自我调节学习（SRL）]]基础的阶段包装模型，在四个本地检查点上把历史证据准确率平均提高了 25.7 个百分点。被评判的教学质量几乎未变（+0.016），且在测试的最强骨干模型（GPT-5.6-sol）上证据增益发生逆转（−4.87 个百分点）。
- **面向 OBE 辅导的结果导向知识追踪。** [[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh et al.（2026）]] 用循环模型追踪学生对成果导向教育（OBE）课程成果的掌握情况，该模型用 [[curriculum-design|课程]]验证过的 OBE"亲和映射"（课程成果与项目成果之间）取代学习得到的概念关系，并加入记忆增强神经网络以刻画跨成果的影响。在真实的 [[engineering-education|工程]]项目数据上达到 89.81% AUC，超过 DKT、DKVMN、EKT 与 SimpleKT 基线——这是一种与项目自身成果对齐的掌握信号，可用于成果导向辅导中的自适应选题。
- **在未来的会话上验证掌握模型，而非回溯拟合。** ITS 用于选题的掌握估计可能无法跨时间泛化。[[schuetze-knowledge-tracing-forgetting-2026|Schuetze、Yan 与 Carvalho（2025）]] 发现 BKT、BKT-with-Forgetting 与 AFM 只有在回溯拟合于连续重学数据集的所有会话时才能复现学习趋势。但在**基于时间的交叉验证**（训练一个会话以预测下一个会话，即真实的辅导场景）下，它们把表现高估了 47–58%，无法捕捉 [[retrieval-spacing-interleaving|间隔效应]]，还可能对练习条件给出错误的排序。依赖此类追踪器的辅导工具应当以前向滚动的方式评估，并考虑保持间隔与会话间的遗忘，而非假定掌握会一直持续。
- **在非结构化手写解答题上诊断错误。** [[yin-arthur-ai-teaching-assistant-engineering-econ-2026|Arthur（Yin et al. 2026）]] 把 ITS 式反馈扩展到工程经济学课程中的计算类公式题——这是一个纸笔解答缺乏以往 AI 辅导工作所依赖的结构化数字数据的领域。它没有使用通用 LLM，而是为每道题配备专门的 [[machine-learning|XGBoost]]"解答诊断骨干"——在经过策划的、随机掩码增强的已批改提交数据上训练，仅从学生提交的数字预测教师[[rubrics|评分标准]]中的错误标签（精确率 0.81，召回率 0.79）——并配合基于对话的交互，仅当诊断置信度低于 0.8 阈值时才迭代地请求中间答案。这是知识库原则的一个具体案例：即便无法获得完整的手写解答，知识 grounded 的分类器也能处理解答诊断。
- **带后台评估器的轮次级自适应辅导。** MeduAI-SP [[pedagogical-agent|辅导智能体]]（[[ai-standardized-patient-scaffolding-medical-2026|Yang et al.，2026]]）示范了这种模式：一个独立的评估器将每位学生的发言对照一份 30 项与 OLDCARTS 关联的病史采集清单及沟通标准进行监测，仅在需要时才触发提示（4,815 条消息中的 24.1%）。语料分析揭示了这类支持最需要出现在哪里——学生发言中 62.2% 是现病史，但只有 4.3% 是共情／支持性沟通，2.6% 是 [[summative-assessment|体格检查]]。这表明 ITS 式的 [[medical-education|临床]]辅导应当针对使用不足的问诊环节与后期遭遇中的推理阶段，而不仅是症状采集；同时模拟病人的保真度已高到足以支撑结果研究（仅约 0.68% 的病人发言显示出明显的保真度问题）。
- **由课程自身教学法构建的 AI 辅导工具战胜了该课程：一项与 [[active-learning|主动学习]]对比的 RCT。** 在哈佛最大的入门物理课程中开展的一项交叉 [[rct|随机对照试验]]（194 名符合条件的学生）中，一个用与课堂授课相同的七项研究型实践定制构建的辅导工具，产生了中位数 4.5 的后测成绩，而课堂内主动学习为 3.5（基线中位数 2.75）。线性回归的效应量为 0.63；在任务上花费的时间中位数为 49 分钟，课堂内为 60 分钟，报告的学习投入度（4.1 对 3.6）与[[motivation|动机]]（3.4 对 3.1）更高（[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin et al.，2025]]）。作者把优势定位在课堂无法持续维持的两项实践上——按需提供的个性化反馈与自定进度——并警告说该辅导工具应当补充而非取代课堂内教学。
- **教师中介大致使实施保真度翻倍（全学区实地证据）：** [[alam-goblins-math-platform-2026|Goblins（Alam 等人 2026）]] —— 一个向某大型亚利桑那学区全体 6—8 年级数学教师推广的教师中介 [[multimodal|多模态 AI]] 数学平台 —— 以每周仅 2 题的适度参与门槛触达了 6,065 名学生中的约 51%，而此前评估中 Khan Academy 与 IXL 的门槛分别为 5% 与 12%。
- **其中剂量驱动效应（同一研究）：** 一项加权倾向得分设计将使用情况与区内 MAP 增长的 0.11 SD 相关联（国家标准条件增长指数上为 0.24 SD），并呈现清晰的剂量梯度——每周 10—19 题为 0.18 SD，20 题及以上为 0.31 SD，所有每周 3 题以上的剂量均显著（p < 0.01）。探索性亚组显示，有个别化教育计划（IEP）的学生（+0.122 SD）、[[multilingual-learning|英语学习者]]（+0.191 SD）与西班牙裔学生（+0.084 SD）的关联更大。该设计是准实验性的——使用上的自选择是作者点名的弱点——但保真度与剂量—反应直接实例化了约束条件的教训。

- **与专家级人类辅导在统计上等效。** 在来自 2,383 名成年人的 2,469 次会话中，汇总后的 AI 辅导在 GRE [[learning-gains|学习收益]]上与真人一对一专家辅导持平（p=.015，针对 ±0.25-SD 界限；调整后的差异为 -0.58 个百分点），两者都超过视频对照组约六个百分点。十二位辅导者中有六位通过了个体等效性检验，其中 Gemma 4 31B 以低 918 倍的单百分点成本达到了与人类相当的学习收益（[[studentbench-ai-human-tutoring-gre-2026|Northcutt et al.（2026）]]）。

- **等效的增益可能掩盖更稀薄的交流。** 一项针对 24 名中学生的学生内比较发现，AI 辅导工具在 434 项数学输出中有 405 项正确（93.32%），但在 307 次对学生作业的评判中只有 272 次正确（88.60%），其中 13 次完全错误（[[li-ai-vs-human-tutor-mathematics-2026|Li 与 Johnson（2026）]]）。会话进行到 19 个对话轮次，而与专家人类辅导则为 47 个轮次；学生使用了 108 个词，后者为 294 个词。

- **基于提示的 LLM 辅导微观个性化（2026）：** [[prompt-engineering-personalization-ai-teaching-assistant-2026|Basu、Kakar 与 Goel（2026）]] 完全通过提示工程，在单个问题的粒度上对 Jill Watson [[llm|大语言模型（LLM）]]／[[rag|RAG（检索增强生成）]] [[teacher-role|教学]]助手进行个性化——基于六个学习者维度（[[metacognition|元认知]] [[self-assessment|自我评价]] 自我评估、抽象度、冗长度、感知、加工方式、理解程度）对回答进行条件化，并用 [[bloom-taxonomy|布鲁姆分类法]]分类器对每条查询的认知需求进行分类，在不重训模型的情况下生成 96 种学习者画像。对 2,910 条回答的 NLP 分析与一项人类研究发现，回答的抽象度、冗长度、复杂度和加工风格出现了与预期效果一致、可感知的差异。它证明了以回答形式（而非内容）进行的调整，是已部署辅导工具中实现 [[adaptive-learning|自适应行为]]的一条可扩展、模块化的路径。

- **课堂规模上的近迁移，而无标准化测验收益。**[[learnlm-eedi-expanded-rct-2026|LearnLM 团队、Google 与 Eedi（2026）]]把 10 所英国公立学校的 1,179 名学生随机分入四个组、为期 10 周。在获得支持后，56.5%–56.9% 的学生正确回答了第二道诊断题，而标准补救条件下为 43.4%；Star Maths 的效应为 −0.01 到 +0.02 SD。辅导工具对 94,385 份草稿中的 94.7% 未作改动即予通过，并在 114,935 份草稿中于抵达学生之前拦下了 6 处错误。

### ITS 核心概念

- **[[knowledge-tracing|知识追踪]]** —— 随时间建模学生知道什么（贝叶斯方法、深度学习方法、基于 IRT 的方法）
- **[[cognitive-diagnosis|认知诊断]]** —— 细粒度地评估学习者掌握了哪些知识成分与 [[misconceptions|关于 AI 的误解]]；作为 [[knowledge-tracing|知识追踪]] 的评估侧对应物，为辅导工具的教学法决策提供输入
- **[[student-modeling|学习者建模与自适应教学]]** —— 更广义的学习者表征，包括情感、投入度与误解
- **[[adaptive-learning|自适应学习]]** —— 根据学习者状态个性化内容排序的系统
- **[[scaffolding|脚手架]]** —— 提供恰到好处的支持，使人能够取得进展而不泄露答案
- **[[desirable-difficulties|有益的挣扎]]** —— 让学生与困难搏斗，而不是过度帮助
- **[[feedback|反馈回路]]** —— ITS 中诊断、引导并验证的反馈循环

### 历史背景

ITS 领域已产出一批里程碑式系统（Cognitive Tutors、Andes、AutoTutor），并持续演进。[[zerkouk-comprehensive-review-its-2025|Zerkouk et al. 的 ITS 综合综述]]梳理了这一演进过程。结构化 ITS 与开放式 LLM 辅导之间的张力，在 [[correct-answer-trap-ai-tutor|正确答案陷阱]]研究与 [[rethinking-scaffolding-llm-tutors|为 LLM 辅导重新思考支架]]中得到探讨。

### 使用 LLM 的 AI 辅导：实践指南

对于部署 AI 辅导工具的教师与构建它们的开发者，知识库的发现可以转化为具体做法：

**评估辅导工具是否"教"，而不只是"解"。** 一个在解题排行榜上名列前茅的模型不一定是好的辅导工具——解题能力与支持学习的行为只是部分相关（r ≈ 0.42），一些模型在按教学法评分时排名会发生变化。应当**分别报告并审视解题分数与教学法分数**，优先选择在引导性提问、校准过的提示和非泄露式支架上得分的辅导工具，而不是那些快速给出答案的工具。([[measuring-llm-tutors-teach-vs-solve|Yao et al., 2026]])([[ai-tutoring-quality-k12-methodologies-2026|Udeshi, 2026]])

- **教学法质量是底线，而非学习已发生的证明。** 一项对 88 项 LLM 辅导研究的结构化审计将该领域编码为五阶段循环——学习者状态推断、教学法行动、辅导工具训练、评估、[[simulating-students|学生模拟]]——发现教学法评估普遍存在（77/88），但只有 10 项研究报告了人类学习增益，仅 1 项涉及迁移或延迟保持（[[llm-tutors-process-synthesis-2026|Adak 等人（2026）]]）。
- **辅导工具所体现的教学法取决于它被训练和测试时所面对的学生。** TutorRL-7B 一开始被训练为在面对一个配合的助手 LLM 学生时保留答案，它在与该学生的对话中有 8.2% 泄露了解答，而在面对一个可以结束对话的用户模型时这一比例达到 53.2%；这些对话中有 22.4% 提前结束（[[li-tutor-engagement-rl-2026|Li et al., 2026]]）。加入一个逐轮的投入度奖励——可直接从学生模拟器发出结束对话 token 的概率中免费读取——再加上一个评判式学习奖励，把泄露率降至 1.1%，把退出率降至 4.6%（面对同一个会脱离的学生），并把评判式学习从 0.080 提升到 0.142。这一评估教训超出了该系统本身：用一个从不离开的学生所测得的泄露率只是最理想的情形。

- **一项大型多学科随机试验发现，一个有充分依据的辅导工具产生了不利影响。** [[liu-course-integrated-ai-tutoring-rct-2026|Liu et al.（2026）]] 将 2,379 名[[undergraduate-education|本科生]]与 30 位教师随机分组，覆盖 13 个区块和美国某公立大学 12 个学院中的 11 个，考察能否使用一个基于每位教师自身课程材料做检索增强的 GPT-4o 辅导工具，该工具嵌入 LMS 并引用幻灯片与讲课视频的时间点。在精确匹配样本中——同一门课程的不同班次——获得该工具使期末成绩下降 4.12 分（0.37 SD），GPA 尺度上的字母成绩下降 0.13 SD；而全样本未显示出显著的学业成就效应；两个样本的投入度都下降了（记录的参与 -0.90 SD，活跃天数 -0.51 至 -0.61 SD）。只有约 15% 的受处理学生使用了该工具，使用者平均约四次会话，但班级层面的行为差异很大；在 3,460 条被分类的请求中，73.8% 是直接索要答案的请求，而非练习或针对学生自己尝试的反馈。作者将其解读为技术整合与教学整合之间的落差：没有任何一个处理组的教师报告把该工具整合进作业，大多数保留了默认的直接教学模式，因此课程 grounding 与便捷访问并没有带来有效的使用。

**为教学法结构而设计，而非为使用频率。** AI 辅导的教育回报取决于工具*如何*被使用和设计，而不是被使用的频率。围绕课程目标、学习者水平与经策划的知识库来限定范围的教师定制辅导工具，胜过非结构化的通用 [[conversational-ai|聊天机器人]]使用（[[instructor-designed-ai-tutors-foreign-language-sdt-2026|Lee et al., 2026]]）。一项预注册的随机实地实验将该论断与一个现实的替代方案（而非无 AI 的基线）做了对照：在线 MBA 公司金融模块中的 86 名学生被分配到基于该模块自身讲授、阅读材料与习题集的辅导工具，或保留标准资源且可自由使用消费级 AI 的对照组。受辅导学生多获得 55 分中的 6.63 分（95% CI [+1.95, +11.31]，p = .007），而达到关系性质量或以上的简短书面回答比例从 8% 上升到 49%，对照组为从 8% 到 27%。渠道是零差异——语音几乎使互动密度翻倍，交付成本高 2.8 倍，但每周掌握度仅相差 11 分中的 -0.01 分（p = .98）——这使得交付形式成为一个采纳与投入的杠杆，而非一种学习技术。对照组也没有缩小差距：九名报告使用外部 AI 的学生并不比八名报告未使用的学生获益更多（55 分中 +10.3 对 +12.8，p = .45）。

- **一种学习模式可以提高工具内表现，却降低学习。** 在一项有 54 名商业分析硕士生参与的两项课堂研究中，Gemini 的 Guided Learning 模式使练习表得分高于教师主导的教学，但 Guided Learning 组在即时后测（67% 对 81%）和新情境题目（61% 对 82%）上的得分更低；46 名学生中仍有 30 名更偏好教师（[[lyu-ai-learning-modes-gemini-2026|Lyu et al.（2026）]]）。作者将这种差异归因于引导式提问能建立使用工具的熟练度，却在无辅助理解上留下缺口。

- **自托管是一种部署约束，而不只是隐私偏好。** 一个越南辅导框架自行托管模型，因为学生记录不能离开该国，且通用模型并未扎根于国家课程（[[nguyen-deepe-f-vietnamese-agentic-llm-2026|Nguyen 等人（2026）]]）。其 LastSet 解码器每轮选择一小组缓存的上下文条目，报告在 256k 上下文长度下解码速度最高快 3.1 倍，在报告的基准上与稠密准确率相差约两个百分点以内。该评估是技术性的；未测量任何学生的学习结果。

**使用迭代式的实时评估来持续改进。** 由于 LLM 是不透明的，应把评估当作改进的引擎：为一小批质量与 [[student-engagement|投入度]]指标建立度量，在模型、[[prompt-engineering|提示]]、个性化与智能体上开展实时实验，让数据驱动变更——这与 Khan Academy 应用于其 [[k-12]] 辅导工具（Khanmigo）的方法相同。([[ai-tutoring-quality-k12-methodologies-2026|Udeshi, 2026]])

**支持学习者的自主性、胜任感与归属感。** 当 AI 辅导工具感觉像一个安全、结构化的练习空间，而不是答案机器时，效果最好。提供即时、不带评判的 [[feedback|反馈]]；把辅导工具限定在学习者的水平上，使胜任感可以达成；并保持学习者的能动性，让辅导工具成为其他教学的补充（而非替代）。([[instructor-designed-ai-tutors-foreign-language-sdt-2026|Lee and Kwon, 2026]])

**防范答案泄露。** LLM 辅导的核心失效模式是把答案直接给出，这会立即抬高表现却损害持久的学习。应使用苏格拉底式提问、校准过的提示与非泄露式支架——并在无辅助的 [[transfer-of-learning|迁移]]任务上测量结果，而不只是在工具内部的表现。([[measuring-llm-tutors-teach-vs-solve|Yao et al., 2026]])([[socratic-method|苏格拉底方法]])

**只有当护栏位于模型之外时，护栏才成立。** 一个物理部署用一个廉价的分类器执行其提示阶梯，在昂贵的模型运行之前先拒答离题消息。它直接拒绝关于已收作业或考试的问题，在三次拒绝之后让辅导工具暂停当天剩余的时间，并按课程日历而非学生所说的任何内容计算考试日期、在考试日锁定问题求解（[[benslama-depthstem-misconception-anchored-physics-2026|Benslama，2026]]）。它所依据的知识是讲义清单、[[misconceptions|误解]]目录，以及学生可以带进考场的印刷公式表；因此，教室里可以查阅的内容与辅导工具可以引用的内容是同一种文件，且服务器上没有存储任何对话记录。
- **仅含编号的引用会击败检索。** 在一门 400 人数据科学课程的双语 RAG 辅导工具中，引用"P2 Q10"的帖子检索效果很差，直到一个抽取阶段把它们改写为独立的问题，之后 97.46% 的编程引用得以解析（[[multi-sourced-ai-tutor-non-native-english-2026|Shen et al.（2026）]]）。

- **让学生先画完一条线。** 试着在共享白板上写一个分数。画完分数线后暂停一下。如果辅导工具对缺少分母提出异议，就给学生一种在检查作业时发出信号的途径。等分数写完整后，再测试 [[ocr-handwriting-recognition|手写识别]]。
- **视觉通道把辅导转向检查作业，把主动性转向修复。** 当手机摄像头对准页面时，正确性反馈从辅导消息的 40% 上升到 63—69%，错误识别从 20—22% 上升到 41%；而一个在 5,047 次作业分析中有 96% 都在等待的主动式辅导工具，被评为支持性（7 分中的 5.53 分）而非打断（2.45 分）（[[visual-access-proactive-ai-tutoring-handwritten-math-2026|Kotalwar et al.（2026）]]）。

**把诊断与反馈分开。** LLM 辅导工具能可靠地确认正确的步骤，却会过度拒绝有效但非最优的推理，并过度认可不正确的解答——而准确的诊断并不必然产出可操作的反馈。([[yasir-llm-tutoring-agents-2026|Yasir, 2026]]) 这种耦合关系也反向起作用：[[reddig-maclellan-personalized-feedback-llm-2026|Reddig et al.（2025）]] 发现，即使在误诊错误之后，GPT-4 仍有约 74% 的时候能给出相关、笼统但正确的反馈（通过重述概念或期望的答案格式），然而几乎所有事实上不正确的反馈都跟在错误诊断之后——因此错误识别仍是可操作辅导的关键。混合架构效果最好：让知识 grounded 的分类器处理解答诊断，而 LLM 专注于开放式支架与对话。
- **公平性审计正成为辅导评估的一部分。** EduFair-Bench 固定模拟学生的条件，仅改变人口统计属性，表明辅导质量在不同学习者之间并不一致，且针对奖励的教学法调优并不能自动消除这些差异（[[edufair-bench-pedagogical-fairness-llm-tutors-2026|Zhao et al. (2026)]]）。

- **更多的支架与更多的上下文并不自动更好。** 一项针对 132 名 Python 入门学生的 2×2 随机试验比较了四个 GPT-4o 教学助手，它们仅在系统提示与所提供的上下文上有所差异。苏格拉底式助手加完整题目上下文这一最接近教学法直觉的配置，在"支持完成任务"上的评分显著低于其余三个（平均排名 48.63，μ = 3.53）（χ²(3) = 12.14，p = .007）。苏格拉底条件发送了更多查询（无上下文时每道题 μ = 11.1），而无上下文条件的学生写出更长的消息，自行完成语境工作；完整理解式事后解释的比例最低（48%）与外部 LLM 使用率最高（23%）也出现在苏格拉底 + 完整上下文条件中（[[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. 2026]]）。

### AI 辅导作为关系强度的谱系

来自 [[turano-ai-tutoring-not-a-monolith-2026|斯坦福 SCALE／NSSA 简报（Turano et al. 2026）]] 的一个统一视角，把 AI 辅导重新框定为**不是单一整体，而是一个谱系**，其定义维度是*关系强度*——学生与辅导者之间人际连接的深度与一致性。该简报把模式从完全由人类主导的辅导（面对面或远程），到**人类主导、AI 支持**（AI 在幕后辅助辅导者）与**AI 主导、人类支持**（有人监督并介入），再到**纯 AI 辅导**（没有直接的人类监督）逐一映射。核心发现是：随着直接人际关系的减少，证据基础变得更薄，关于学生安全、发展影响与长期效果的未解问题不断累积。

- **AI 增强而非取代高影响力辅导。** 该简报的核心信息是，AI 最好用于在高影响力辅导（定期的在校时段、小组比例 ≤ 1:4、训练有素且稳定的辅导者、数据驱动的教学、经审查的材料、牢固的学生—辅导者关系）内部*提升辅导效果与教育者能力*——而不是替代驱动 [[learning-gains|学习收益]]的人本关系。这与知识库更宏观的发现一致：经过教学法设计的 AI 辅导胜过通用聊天机器人（[[stanford-evidence-base-ai-k12-2026|斯坦福证据基础]]、[[genai-higher-education-systematic-review-2026|伞形综述]]）。
- **剂量，而非模型能力，才是约束条件。** [[turano-ai-tutoring-not-a-monolith-2026|该简报]] 报告说，AI 主导的辅导只有在被排入课表、受到监督并在在校时段内受到保护时，才继承了剂量证据基础（每周约 90 分钟）；在一项对 181,000 名使用补充数学平台学生的研究中，只有 5% 达到推荐时长，41% 从未登录，而教师／学校／学区因素解释了 57% 的使用差异。这与上文实地实验的证据（[[one-click-away-khanmigo-two-year-school-experiment-2026|Khanmigo]]、[[making-ai-tutoring-productive-mastery-math-2026|NUMI]]）相互印证：决定 AI 辅导是否有帮助的是投入度与整合，而非原始能力。
- **人类监督改善了投入度与对齐，但没有改善剂量。** 该简报的 RCT 发现，人工关怀提高了[[primary-education|小学生]]对 AI 平台的使用投入，却既未达到与收益相关的剂量，也未改善阅读成绩。实践含义是：按与人类主导辅导相同的条件来安排和监督 AI 辅导，并为投入度的落实而设计——端侧 AI 辅导重新引入的自愿加入要求，恰恰是实时的在校辅导所消除的东西。
- **关系是不可还原的要素。** [[turano-ai-tutoring-not-a-monolith-2026|该简报]] 强调，AI 尚不能复制人际关系，而关系建设（尤其是一贯的辅导者—学生配对）能改善投入度、出勤、动机与结果。开发者们描述的是利用 AI 的长处而非替代关系——这一设计立场与 [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] 和 [[kar-mathbuddy-affective-math-tutoring-2025|情感式辅导]]研究相互呼应。
- **安全与隐私是不可妥协的护栏。** 对于直接面向学生的 AI，该简报呼吁建立严格的学生数据隐私保障、对学生安全的 [[guardrails|护栏]]，并关注无监督交互的深度——关于 AI 伴侣对发展中思维与亲社会发展的影响，仍存在开放问题。
- 在 149 名学生被随机分配到人类辅导者、Khanmigo Lite 或不加引导的搜索的研究中，人类辅导在两个部分都带来最低的感知难度，压力比例为 5.8%，而 AI 辅导为 19.2%、搜索为 32.0%；这一梯度随关系强度变化，而学生自报的努力程度则反向而行（[[ennion-human-tutoring-genai-tutoring-search-2026|Ennion 与 McLellan，2026]]）。

这一关系强度框架是对该领域的"并非单一整体"式的反命题：评估任何 AI 辅导工具，都应首先追问*它复现、改变了还是舍弃了有效辅导的哪些条件*——而不是抽象地问"AI 辅导是否有效"。该简报的人本基线也可能完全缺席：一项在三所夸拉州教育学院开展、为期六周的前测／后测研究，给 240 名 [[vocational-education|技术教育]]学生提供了一个基于尼日利亚技术课程微调的本地化辅导工具，报告其实践技能增益约为 120 名常规教学同龄人的两倍。那里的实践课师生比超过 100:1，反馈延迟数天，因此作者的理由不是增强，而是 [[equity-in-ai-education|公平]]意义上的*替代*——替代稀缺的教学人员——把辅导工具定位为面向乡村学院的产能补贴，而非充裕人类辅导的补充。其中两项设计选择承载着实践者的教训：辅导工具会解释错误，而不只是标记错误；"Clarify"功能用约鲁巴语或努佩语重述技术术语，适应学习者的语言情境而不只是知识状态。提示而非答案、以及一个容许失败的安全空间，被认为带来了 AI 辅助组中多数人报告的信心提升，而对照组不到一半。证据仅具指示性——没有效应量、未指明基础模型、[[self-report-measures|自报]]的信心——但它标出了该简报留下的边界，即要求 AI 顶替缺席的教学产能的那种情境。它把辅导页与 [[k-12]] 政策（[[educational-policy-ai|教育人工智能政策]]）、[[privacy|隐私]]、[[pedagogical-safety|教学安全性与心理安全感]]，以及贯穿全文的人机协同顾虑（[[real-time-ai-feedback-technical-skills-2026|Muritala (2026)]]）联系在一起。

**一维的谱系掩盖了哪些职能被重新分配。** [[wu-hybrid-human-ai-tutoring-architecture-2026|Wu 等人（2026）]]保留了关系强度这一问题，但补充了一份职能层面的说明，区分四种混合架构：AI 交付、人类审核（Eedi + LearnLM），AI 交付、人类支持（一个 AI 素养辅导工具；PLUS），人类与 AI 交替的会话（Saga Technology），以及人类交付、AI 增强（Tutor CoPilot）。真正要紧的区别在于：两个项目可以处在参与谱系上的同一点，却把完全不同的工作分配给人——在他们的 AI Literacy Tutor 中，人只提供投入度与问责；而在 PLUS 中，虚拟辅导者还会读取学习数据，并有针对性地介入教学。

因此设计问题就变成：五项辅导职能——诊断与适应、反馈与支架、练习、关系、问责——分别由谁承担，以及这些交接如何协调。他们的证据综述也给出了同一论证的成本一侧：人类辅导每名学生每年的成本约为 1,022 至 3,100 美元，而 Khanmigo 每名学生每年为 15 美元；与此同时，800 篇关于基于 LLM 的 K-12 辅导的论文中只有 20 篇提供了强因果证据，且没有任何一篇来自美国 K-12 场景。

**基础读写能力增加了一道语言特定的质量门槛。** 一份 2026 年的 Fab AI 面向 AI 阅读辅导工具的指南规定了两个支柱——内容与知识库、[[pedagogical-patterns|教学序列]]——涵盖八个领域，从音—符号对应的准确性到调整支持，同时指出多数证据来自人类辅导（[[robledo-ai-tutoring-foundational-literacy-2026|Robledo 与 Davidson，2026]]）。

### 实践设计与开发指南

**为学习而设计，而不只为表现。** 最强的因果发现是：无护栏的 AI 辅导工具会提高有辅助的练习表现，却*降低*无辅助的学习——即 [[ai-misuse-learning-harm|表现—学习差距]]。应通过支架化**给提示而非给答案**（在揭示输出前要求学生先尝试）来防范照抄答案，并在无辅助、闭卷的测量上验证收益，而不是工具内部的表现。([[generative-ai-guardrails-harm-learning|Bastani, 2025]])([[genai-performance-vs-learning|Yan, 2025]])

**让提示真正有效，而不是可绕过的。** 经典的提示设计可能助长"按键跳过"式的策略，从而跳过学习。优先采用逐步揭示推理步骤的提示（苏格拉底式提问），而不是直接给出下一个答案的提示；并保持有益的挣扎，而非过度帮助。([[lak2026-hint-button-unproductive-use|An, 2026]])([[rethinking-scaffolding-llm-tutors|Neagu et al., 2026]])

**保持 [[human-in-the-loop-ai|人类在环]]。** 让教师编写或策划辅导工具所使用的问题集与误解提示，并让辅导工具的推理过程可见，使其决策可审计。可解释的 [[knowledge-tracing|知识追踪]] 与明确、外置的教学法层，使 LLM 辅导工具的行为可追溯、可复现。([[huang-interpretable-knowledge-tracing-2026|Huang, 2026]])([[didactical-teacher-assistant-dimensional-modeling|Brisson et al., 2026]])

**建模学习者，而不只是对话。** 为 LLM 对话附加结构化的 [[student-modeling|学习者建模与自适应教学]] 与 [[knowledge-tracing|知识追踪]] 组件，使系统能够依据证据调整难度、诊断误解，而不是流畅却盲目地回应——质量同时取决于基础模型与它的适配方式。([[educlaw-bench-pedagogical-llm-agents-2026|Lee, 2026]])

然而，现成的模型可能无法提供这样的证据：[[worden-foundationalassist-knowledge-tracing-dataset-2026|Worden et al.（2026）]] 在 2,548 道数学题上以 IRT 真值为基准，对四个前沿系统做了零样本测试，发现知识追踪仅以微弱优势胜过 51.3% 的全对基线，最好也只达到 56.2%。

**尽可能从开放工具起步。** 开源的智能体式辅导框架（如 [[deeptutor]]）降低了构建一个可检视、可扩展的、引用有据且难度校准的辅导工具的门槛。([[zhao-deeptutor-agentic-personalized-tutoring-2026|Zhao, 2026]])

**依据学习曲线审计知识组件模型，再按数据所示重新设计。** 一项课堂交叉研究把 Huang 等人的数据驱动重设计过程应用于一套中学数学 ITS 的四个单元，选择标准是主题而非重设计的适配性。DataShop 中的学习曲线分析揭示了一项未被建模的插值技能以及被混同的符号处理情形；拆分这些知识组件并加入跳过已掌握步骤的聚焦练习后，任务上的有效时间变得更有成效（38.9 对 31.6 个活跃分钟，p < .001），并在相同的课堂时间内多掌握了五项技能——但学习增益没有差异。零结果由稀薄的练习剂量（两种条件下 AFM 掌握度均低于 70%）与后测缺少新拆分技能的题目来解释。给开发者的两条教训：后测必须覆盖新发现的技能，且自适应的收益受限于学生实际获得的练习量。（[[lyu-data-driven-redesign-tutoring-2026|Lyu (2026)]]）

有效的辅导需要持续适应：[[zhang-tutormoments-2026|Zhang et al.（2026）]] 评估了 LM 辅导工具能否在教师标注的决策点上适应学习者不断演变的理解。他们发现前沿模型默认偏向过度 helpful，很少推动严谨性，而意识到评估的提示能改善但无法完全解决适应性。每一个额外的僵局轮次使下一轮恢复的几率下降 12.7%，且提问的价值随深度递减（脚本化问题 × 深度 AOR = 0.78），而针对学生错误的回应则越发有益（AOR = 1.14）——辅导工具的升级，而不只是它保留答案的做法，必须随着僵局的持续而变化（[[guided-ai-tutor-impasse-resolution-2026|Ahtisham et al.（2026）]]）。关于这种适应中由 RL 驱动的分支，有一个系统性的视角来自 [[riedmann-reinforcement-learning-education-review-2026|Riedmann、Schaper 与 Lugrin（2025）]]，他们对 89 项教育中的 RL 研究的综述发现：经典 RL 策略比 Deep RL 更持续有效，而 RL 适应在为引导类任务（提示、[[feedback|反馈]]）带来显著收益上比在内容排序上更常见。这表明 ITS 如何调整支架，与它使用哪种算法同样重要。
- **调整认知投入的类型，而不只是强度。** [[adaptive-scaffolding-cognitive-engagement-its|Tithi et al.（2026）]] 保持难度不变，通过 BKT 规则与深度 RL 策略改变示例的形式——引导式（主动）或有缺陷式（建构式）——两者都胜过随机分配（后测 72.3 与 72.5 对 65.7）。

- **[[deceptive-overgeneralization-adaptive-learning-2026|欺骗性过度泛化（An et al. 2026）]]** 表明，ITS 的掌握停止规则（BKT，95% 阈值）可能在学习者学会*何时克制*一项技能之前就结束练习：过度泛化的学习者在第一批"不要行动"的项目上错误地应用行动的比例达 61.5%–100%，而针对性的克制练习（配合指名约束的 [[feedback|反馈]]）把这一比例降到接近下限。基于正确性的掌握推断对 ITS 的适应性是必要的，但并不充分。
- **面向动态领域的基于图的 ITS。** [[graph-its-adaptive-algorithms-2026|一个基于图的智能辅导系统]]将演进知识空间图与 [[generative-ai|生成式 AI]]内容创建及贝叶斯知识传播相结合——后者显示出最高的知识增益——从而支持动态课程中的自适应学习。
- **面向程序性领域的规则整合式 LLM 辅导。** Looi、Liu 与 Sun（2026）通过一项设计科学研究，针对小学 [[math-education|数学]]中 LLM 辅导的不一致性与教学法不透明性，构建了一个围绕三层架构——*诊断 → 意图选择 → 受约束的回应生成*——组织的规则引导系统。他们把**规则引导的支架**（由可审计、可复现的规则支配）与**临时拼凑的支架**（有帮助但难以审计或复现的做法）之间的区别形式化。经由基于角色的模拟对话与一项 40 名五年级学生的课堂试点评估，规则引导的支架改善了互动的一致性、减少了过早给出答案与过早收尾，并维持了认知投入——而课堂试点也暴露出 [[simulation|模拟]] 未能捕捉到的互动复杂性、碎片化的输入与注意力波动。这是为定义良好的程序性领域 [[guardrails|加装护栏]]的 [[llm|大语言模型（LLM）]] 辅导工具的一份具体蓝图。
- **[[agentic-ai|多智能体]]辅导与 [[automated-assessment|自动评估]]。** 多智能体辅导系统正被用合成的、基于轨迹的评估来测试。ASTRA 支持单独辅导、双人辅导与双人—多智能体等配置，配有社会性有别的智能体，使得在 [[cs-education|程序设计入门]]中可复现地分析互动与参与平衡。与之并行，具备上下文感知的提示能从过程数据中自动编码 [[collaborative-learning|协作式问题解决]]技能，支持大规模辅导评估。
- **依学习者的价值观而设计，而不只是为学习者表现。** [[ko-hughes-vsd-student-centered-its-2026|价值敏感设计工作]] 与社区学院的发展性数学[[higher-ed|学生]]及教师合作，表明 ITS 的 [[ethics|伦理]]维度不是可分离的附加项。直接让学生与教师参与，产出了 16 项与价值对齐的功能，涵盖 [[explainable-ai|可解释性]]（理解检查的解读、学习路径的关联、传达模型的置信度）、[[agency|学习者控制]]（对重新评估、复习、进度与 AI 辅助程度的控制）以及 [[privacy|隐私]]（数据再利用的控制、分享 [[learning-analytics|学习分析]]与 [[affective-computing|情感]]状态的许可提示）。该研究框定了一个持久的设计张力——[[agency|学生能动性]]与系统引导的支架之间——并指出多数机构完全停用了自适应辅导，因此价值知情的设计也取决于 ITS 的 AI 能力实际上如何（以及是否）被部署。
- **可教智能体与脱离投入对话的分类：** [[rho-disengaged-conversational-behaviors-2026|Rho 等人（2026）]] 在 Math Nation（代数与几何）中运行了一个 GPT-4-Turbo 可教智能体，学生需要判断两份已完成的解答中哪一份含有误解、为纠正提供理由，并教导该智能体——一种 [[learning-by-teaching|以教为学]]结构，配有一个单独的导师智能体对解释质量打分。在 6,933 个被打开的问题与 22,143 条被记录的互动之上，他们构建了一个六类别的对话脱离投入分类器（人在回路：1,682 条已标注话语、微调的 LLaMA 3、加权 F1 = 0.910、模型与人的 κ = 0.624），并用它研究了 246 名中学生。其方法论贡献与发现本身同样重要：当一个分类器标注了大部分语料时，流行率结果必须对照人工标注的子集做压力测试——而在这里，头条关联（False Answering 与 Mocking 预测更高的后测成绩）正是在这一测试下烟消云散的。

- **一门课程专属的苏格拉底式助手带来了小幅的感知收益。** 在 4,587 份课程结束调查中，使用 Spark 的学生对支持与清晰度的评分略高于未使用者（Cliff's delta 分别为 0.041 与 0.079），评论的情感倾向没有差异，作者认为这与"更有知识的他人"（MKO）角色相符，而不是学习发生的证据（[[west-spark-support-clarity-asynchronous-2026|West et al.，2026]]）。
- **设计理据本身是一种信任主张。** [[owston-ai-tutor-pro-pedagogy-privacy-trust-2026|Owston（2026）]]把检索练习、引导式对话与语音对话分为三种模式，并主张正是匿名、答案限定在 OpenStax 范围内以及用 Wolfram Alpha 核对，才使一个免费学习工具值得推荐；该文报告了采用方面的实例，但没有学习结果。

两项新研究检验了由谁掌控帮助的时机，而两者都没有发现简单的胜负。在一项有 90 名学生的控制实验中，主动发起辅导相较被动支持没有带来平均增益（伪代码的 CT 熟练度增长 .14 对 .13，p = .81），并且与初始熟练度呈负向交互（β = −0.48）（[[rai-calibrating-tutor-initiation-2026|Rai et al.，2026]]）。一个决定学生何时可以打开 LLM 的[[reinforcement-learning|强化学习]]策略，在无辅助后测中得 5.11 分，而无限制访问为 4.03 分（t(71) = 2.51，p = .014，d = 0.59），并且与完全无法访问没有显著差异（[[rotter-access-timing-scaffolding-2026|Rotter et al.，2026]]）。

**掌握估计会继承模型所遗漏的一切。** 对 8,549 名学生两年的 MATHia 日志做贝叶斯知识追踪，追踪到初学阅读者与非初学阅读者在首次作答掌握度上的真实差距——.687 对 .776——并预测出大致相同的差距（[[stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026|Stinar 等人（2026）]]）。总体公平性指标看起来温和，统计均等为 -0.077，但诸如应用指数这样的单项技能产生了 26% 的预测差距。知识追踪模型并未制造这种劣势；它再现了一种它从未建模的阅读困难，而这已经足以让练习序列对那些学生而言是错误的。

用 LLM 与[[speech-and-voice-technologies|文本转语音]]声音生成的对话式课程，以三种形式——师生、生生与师师——呈现给 222 名[[secondary-education|高中]]一年级学生（[[watanabe-dialogue-format-learner-characteristics-2026|Watanabe 等]]）。与学习者特征的交互只出现在动机上；理解评分并未随形式而异，且没有采用任何客观或延迟的测量。形式是一种设计变量，而非一条匹配规则。

## 实践启示

- 教师可以把辅导工具放在一次计入成绩的尝试和对此尝试的简短反思之后，因为一项课程层面的试验发现，没有这种整合的免费访问降低了期末成绩。
- 管理者可以衡量排定时段内的参与情况，而不是统计许可证数量，因为一项为期两年的试验发现几乎所有学生都尝试过该辅导工具，而使用中位数只出现在少数出错环节中。
- 管理者可以要求供应商分别报告教学质量与解题得分，因为二者只是松散地相互跟随，一个强大的解题者可能是一个糟糕的引导者。
- 项目主管可以检查拟议的辅导工具是否复现了它声称要替代的有效辅导条件，因为随着直接人类参与减少，证据基础会变薄。
- 教师发展人员可以先让辅导工具运行课程实际将布置的任务，然后再扩大规模，因为同一个模型在一种任务设计下维持了对话，却在程序性任务中坍缩为直接给答案。
- 研究者可以针对一个能结束会话的学生测试辅导护栏，因为用一个配合的模拟学生测得的泄露率会多次低估实际泄露。


## 常见误解

**“更强的模型就能做出更好的辅导工具。”** 有效性取决于教学法设计（[[scaffolding|支架]]、反馈质量，以及自主性与指导的平衡），而不是取决于底层模型。最清楚的演示是 Apprentice Tutor College Algebra 这套 ITS：把辅导工具的*界面结构*与贝叶斯 [[knowledge-tracing|知识追踪]] 的技能估计一并交给 GPT-4，所产生的增益是裸模型所没有的，因为如何教学的知识住在模型周围的系统里。

**“把教学法训练进模型与用提示向模型要求教学法，是同一种干预。”** 它们是两条不同的路径，各有不同的证据。LearnLM 把教学法数据混入 Gemini 的后训练，在教育专家的偏好上胜过 GPT-4o（**+31%**）、Claude 3.5 Sonnet（**+11%**）与基础 Gemini。提示指令是这件事的廉价版本，它们无法复制一个其倾向已在教学法数据上被塑造过的模型。

**“智能辅导是 LLM 之前的技术，已被 LLM 取代。”** 谱系是连续的，而 ITS 的贡献正是 LLM 时代仍然缺少的东西。ITS 提供了学习者模型、界面约束与掌握估计；把 LLM 加到这些组件上的现代系统胜过单独的 LLM，这使那门更早的学科成为一种成分，而不是一位前任。

**“AI 辅导工具是单一的一类东西。”** 辅导横跨一条关系强度的谱系，从生成提示到持续对话，而来自谱系上某一点的设计结论不能迁移到另一点。因此教学法设计的问题始终是“哪一种辅导、在做什么任务”，而不是“AI 辅导有效吗”。
