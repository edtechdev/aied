---
title: 模拟学生
created: "2026-08-12T22:10:30-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
connected_faqs: [checking-whether-educational-ai-works, making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research]
connected_resources: [learnoids]
foundations: [agentic-ai, teacher-role]
technology: [cognitive-diagnosis, generative-ai, intelligent-tutoring, knowledge-tracing, llm, pedagogical-agent, simulation, student-modeling]
audience: [instructors]
confidence: high
translation_of: concepts/simulating-students
source_updated: "2026-12-17T20:22:47-05:00"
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
connected_concepts: [learners, simulation, virtual-labs, student-modeling, ai-assisted-educational-research, knowledge-tracing, cognitive-diagnosis, agentic-ai, pedagogical-agent, intelligent-tutoring, adaptive-learning, personalized-learning, generative-ai, llm, learning-analytics, teacher-role, ai-avatars-and-synthetic-instructors]
connected_articles: [muller-role-prompted-gpt-empathetic-communication-2026, radmehr-alps-simulated-students-long-horizon-2026, rudolph-llm-simulated-counselling-clients-2026, hachimi-ii-learner-behavior-modeling-student-simulation-2026, tutorloop-sensor-cognitive-feedback-2026, llm-student-simulation-teacher-insights, llm-student-simulation-misconception-faithfulness, llm-educational-simulation-adhd, simulating-students-java-programming-errors-llms, adaptive-virtual-patient-psychotherapy-training, medeasy-ai-standardized-patients, simulating-students-diverse-cognitive-levels-2025, inside-llm-student-simulator-reasoning-2026, teachlm-post-training-llms-education, educasim-cs1-instructional-practice, bondurant-shaughnessy-ai-pedagogies-practice-2026, cogevolution-student-cognitive-evolution-agent-2026, lopez-pernas-llm-appropriate-student-support-2026, llm-agents-collaborative-problem-solving-simulation-2026, studentsim-llm-student-simulators, ai-web-agents-lesson-design-2025, simulating-learner-task-selection, durable-skills-measurement-ai-teammates-2026, agent-based-educational-science-2026, meds-math-education-digital-shadows-2026, swim-student-writing-simulation-2026, misconception-acquisition-dynamics-llms-2026, llm-distractor-generation-student-reasoning-2026, llm-simulating-student-scientific-thinking-2026, simulated-students-tutoring-dialogues-2026, simulating-novice-students-machine-unlearning-2026, student-development-agent-risk-free-simulation-2025, preservice-teachers-noticing-ai-simulations-2026, beagle-grounded-learner-emulation-2026, llm-goal-selection-self-directed-learning-2026, li-tutor-engagement-rl-2026, duan-kaser-knowledge-aligned-student-error-simulator-2026, abukhanova-ai-student-teachers-lesson-planning-2026, dai-support-teaching-practice-self-efficacy-2026, fadel-learnoids-one-million-synthetic-students-2022]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **模拟学生（simulating students）** — 用基于 LLM 的智能体来建模[[learners|学习者]]的行为、认知与社会动态，服务于教育研究、设计与培训。模拟学生使研究者能够评估教学法、建模多样的学习者画像、在教育 AI 部署前进行测试，以及培训教师——这些任务若要系统性地用真实学习者完成，则困难、缓慢或受伦理限制。

## 值得思考的问题

- 如果你必须构建一个 AI「学生」来练习你的教学，什么会让它足以令人信服？——以及为什么一个总能给出正确答案的系统，实际上可能是真实学习者的拙劣替身？
- 有能力的 AI 的完美答案与真实学生的不完美答案之间的错配，就是「能力悖论（competence paradox）」。你在自己与 AI 相处的经历中哪里见过这种张力？你认为让模拟学习者真正逼真需要什么？
- 有哪些 [[ethics|伦理]] 与实际的理由，使你宁愿在模拟学生而非真实学生上测试辅导系统或 [[curriculum-design|课程]]——而你又怀疑这种权衡会引入哪些效度风险？
- 一个模拟学生可以「认识论上忠实（epistemically faithful）」而不在表面上像人。在往下读之前，你想象中的「可信的表面」与「学习者真正所知之真实模型」之间有何区别？
- 你会如何判断一个由模拟学生产生的发现是否可信到足以改变你教真实学生的方式？

## 引言

模拟学生是一种 [[research-methods-aied|方法学]] 工具：它们是替代真实学习者的智能体，使辅导系统、课程与教学策略得以在不招募人类学生队列的情况下被评估与迭代。[[llm|大语言模型]] 使这一范式比此前的规则式模拟学习者更具可扩展性与语言真实性，同时也带来了新的效度挑战。

由 AI 中介的近似物使本页关心的问题更为尖锐：模拟代表的是谁，以及教师应当注意什么。在数学教师教育中，[[bondurant-shaughnessy-ai-pedagogies-practice-2026|用于演练的文本式模拟学生作业与聊天机器人伙伴]] 延伸了早已组织职业培训的那些实践近似。一项 [[conversational-ai|聊天机器人]] 研究产生了四种不同的提问画像，而职前教师的 [[self-assessment|自评]] 与观察者记录的互动质量并不吻合，这使得能在演练后增加追问与探索性提问的自动化[[feedback|反馈]]成为一个有用但不充分的指引。模拟器、候选教师与反馈必须放在一起阅读。一个模拟让教师注意到什么，同样由其设计所决定：在 [[preservice-teachers-noticing-ai-simulations-2026|Galiç 等人（2026）为期三周的等号干预]] 中，17 名职前数学教师在注意（attending）、解释（interpreting）与塑造（shaping）之间移动，而非经过一个固定序列，但一对一、基于文本的设置使塑造坍缩为提问与 [[prompt-engineering|提示]]，而错误概念优先的设计把注意力拉向错误检测而非学生优势。模拟器挑选了候选教师得以演练的教学切片。

仅靠监督微调，只能弱条件化模拟器于所提示的能力，因为其目标奖励的是复现回应文本，而非把回应质量与能力挂钩。[[cross-ability-preferences-item-difficulty-2026|Fernandez 等人（2026）]]改用由学生 IRT 能力差距构成的配对做直接偏好优化来对齐模拟器，在 CodeWorkout 上，这种配对击败了所有直接的难度预测基线，并在 1B 规模上于每一个难度指标上都胜过 SMART 模拟器，同时产出分布上更真实的回应。

## 为什么模拟学生

- **评估教学法：** 以受控、可重复的方式，跨多种学习者画像测试教学路径。
- **建模多样学习者：** 捕捉认知水平、学习风格、[[prior-knowledge|先前知识]] 与 [[misconceptions|关于 AI 的误解]] 上的差异——这些差异在真实队列中难以汇集。
- **测试教育 AI：** 在系统实际上线前验证辅导与 [[assessment|评估]] 系统，并生成训练数据。
- **[[teacher-education|教师培训]]：** 让教师与模拟的、往往不完美的学习者练习辅导与课堂管理。

- **模拟覆盖的是最容易的学生，而其中很少经过验证。** 12 名辅导 LLM 学生的教师报告了语言过于复杂、缺乏情感、不自然的专注以及知识跳跃等问题，而这些模拟只覆盖了真实学生行为四个象限中的一个——同时只有 3% 的模拟学习者研究会对其做用后验证（[[llm-student-simulation-teacher-insights|Martynova 等人，2026]]）。

## 核心挑战：真实的不完美

学生模拟的决定性困难在于：LLM 被训练成「有用的助手」，产出正确、打磨过的答案。而真实学生是不完美的——他们会犯特征性的错误，持有错误概念，并渐进地学习。一个回答完美（或过于随机）的模拟学生并不是学习者的有效模型。研究将此表述为 **能力悖论**：被要求模拟部分知识水平学习者的广义能力 LLM，会产生不真实的错误模式与学习动态。[[llm-simulating-student-scientific-thinking-2026|Nguyen 与 Cao（2026）]] 为这种漂移指明了方向。以 49 份与 NGSS 对齐的科学课中的课堂嵌入式学生想法为参照，六个模型把多数想法保持在预期的知识范围内，约三分之二达到或低于目标阅读水平，但在学习者最年幼之处恰好超出：[[k-12|小学与初中]]的想法更常超出目标年级的知识范围与阅读水平，而整个语料偏向更广的推理、更专业的词汇，以及比课堂想法更少的 uncertainty markers（「也许」「似乎」）。模型选择也不是单维的——一个与课堂想法高度匹配的系统，仍可能把它们抛到年级之上，因此修复通常是教学式的：一次显式的年级重新提示就把多数模型拉回范围内。应对它需要约束模拟，使其反映真实的认识状态——学习者知道什么、错误如何结构化、状态如何演化——而非模型的全部能力。相关技术包括以 [[knowledge-graph|知识图谱]] 或 [[knowledge-tracing|知识追踪]] 模型为基础的认知原型、显式的认识状态规约，以及学习的状态转移模型，而非简单的以人格为条件的角色扮演。

**继续参与的意愿是一条独立的保真度轴。** 模拟学生必须能够离开，而助手模型从不离开。在七个教育对话语料上对行为、情感与认知参与（0–4）进行盲评：真实学生配真实导师平均为 2.06、2.09 与 1.37；真实学生配 LLM 导师为 2.48、2.42 与 1.87；LLM 学生配真实导师为 2.79、2.68 与 2.26；完全合成的对话为 2.99、2.98 与 2.65（[[li-tutor-engagement-rl-2026|Li 等人，2026]]）。每个合成的一方都抬高了分数，这意味着一个针对它训练的导师，是在针对一个异常乐于参与的学生训练。代价出现在一个经过教学法训练的导师遇到能够退出的学生之时：其泄露解法的比率从 8.2% 升至 53.2%，且 22.4% 的对话提前结束。

另一种杠杆是移除知识而非约束输出。在 Mistral-7B 中抑制 16 个定向知识成分，使准确率从 10% 遗忘比例下的约 0.75 降至 40% 时的 0.5 以下，而基座模型保持在 0.85 附近，且被抑制的知识可经监督式再学习与教练引导的对话恢复（[[simulating-novice-students-machine-unlearning-2026|Song, Guo 与 Lin，2026]]）。

人格稳定性是一个交互设计问题，而非模型选择问题：将五个 LLM 与三种提示设计和四种[[neurodiversity|ADHD]] 强度人格交叉，脚本化的任务锚定式交互消除了观察者评定的行为漂移——比无脚本对话低至 97%——且在没有显式人格指令时，基线学生表征偏向高 ADHD 症状（[[llm-educational-simulation-adhd|Gonnermann-Müller, Haase 与 Leins（2026）]]）。

- **错误多样性是模拟的目标，而非噪声。** KASER 训练一个学生代码模拟器，以代码相似性、错误匹配与多样性作为奖励；在真实的 Java 与 Python 提交上，它在逐学生错误预测与逐问题错误覆盖上优于提示与微调基线（[[duan-kaser-knowledge-aligned-student-error-simulator-2026|Duan 等人（2026）]]）。
- 相反方向的失败也会发生：在一项盲测研究中，专家标注者把 196 份 LLM 生成的 Java 提交中的 164 份（83.7%）误判为人类所写，因此模拟器的错误在功能上可与真实错误无从区分——尽管随问题难度上升，与真实错误的一致性下降（[[simulating-students-java-programming-errors-llms|Keramati 等人，2026]]）。

角色扮演提示的 LLM 在感知轴上同样失败。[[thome-perceived-text-complexity-student-profiles-2025|Thome 等（2025）]]让 ChatGPT-4o 与 Claude Sonnet 3.5 分别以 193 名真实学生中每一名的身份，对德语句子评定难度。即便揭示了 12 个标签，模型最终仍差于均值基线——RMSE 1.171 与 1.252，对比 1.070——且把标签分布放错了位置：两者都在“容易”标签上达到峰值，而学生把测试句子中的 45.27% 判为“非常容易”。以人格为条件的角色扮演尚未复现目标受众体验文本的方式。

[[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang 等（2026）]]为学生模拟增加了一条问卷作答轴，从每个人的访谈记录生成 BREQ 作答，使访谈内容改善了一些模型的对齐与多样性，而人口学信息贡献甚微。LLM 的作答在每种条件下都低于人类的变异度，且题目层面的模仿并未重建测验层面的心理测量结构，因为只有带访谈提示的 Claude 改善了相对自主性指数上的对齐。

以预测出的行为模型为条件生成无需[[llm-training-and-fine-tuning|微调]]即可奏效：一个免训练框架从 [[knowledge-graph|知识图谱]] 构建每个学生的认知原型，并据此为 beam-search 候选打分，报告模拟准确率提升 100%（[[simulating-students-diverse-cognitive-levels-2025|Wu 等人，2025]]）。其质量随学生的认知水平提高而上升，因此较弱的学习者仍是更难模拟的情形。
- **预测学习者，而不是充当学习者。**[[hachimi-ii-learner-behavior-modeling-student-simulation-2026|Jiang 等（2026）]]把模拟重构为第三人称预测：一个由学习者历史构建的学生模型提供先验，一个推断出的学习者状态约束下一步行动，而模拟所得的能力分布按 Wasserstein-1 距离比真实分布近 2.4–8.4 倍。

CogEvolution 建模认知动态而非静态人格——一个[[icap-framework|ICAP]] 深度感知器决定每次状态更新的幅度，一次进化式更新保持在最近发展区半径之内——达到 R²LC = 0.92，而静态智能体为 0.45，去掉 ICAP 模块则坍缩到 0.58（[[cogevolution-student-cognitive-evolution-agent-2026|Zhang 等人，2026]]）。

**漂移是一个视野问题，而不是人格问题。** [[radmehr-alps-simulated-students-long-horizon-2026|Radmehr 等（2026）]]表明，逐轮生成会随轨迹变长而丢失被分配的人格画像，而在生成行动之前先规划与画像对齐的片段，则即使每种画像只有三条真实轨迹，也能保持密度与评判者评定的一致性。

## 保真度优先于表面真实性

效度是核心关切：一个模拟学生只有在其行为是**认识论上忠实**的——反映预期学习者的知识状态——而不只是语言上似真时才有用。研究警告要警惕 [[ai-sycophancy|谄媚]]，即「模拟学生」仅仅附和辅导者，而不表现出它本应体现的错误概念。这与 [[trust-calibration|信任校准]] 以及一个更宏大的问题相连：如何评估一个智能体是真正建模了某个构念，而非复现表面行为。

这一失败被量化了：在从 4B 到 120B 参数的七个模型上，模拟器无论反馈如何都以近乎一致的比率翻转到正确答案，因此输出相似性无法说明其背后的信念状态，而以 Selective Flip Score 为目标进行训练则使忠实度提升至多 +0.56（[[llm-student-simulation-misconception-faithfulness|Do, Sonkar 与 Sachan（2026）]]）。

**模拟来访者移除了澄清阶段，受训者的行为也随之改变。** [[rudolph-llm-simulated-counselling-clients-2026|Rudolph 等（2026）]]在 GeCCo 类别系统下比较了 64 段人—人聊天咨询角色扮演与 74 段人—LLM 对话（Mixtral 8x7B，4-bit），发现 LLM 来访者直接披露其提示中嵌入的问题，而不是绕着它转。咨询者因此在 17.63% 的编码行为中到达问题解决，而人类来访者条件下为 10.67%，更多依赖事实性反映而非促进性引导，并更常以客套收尾（11.95% 对 5.95%）。设计后果是：主要建立在模拟来访者之上的课程，训练的是会谈的后半段；引出对方不情愿的叙述恰恰是模拟来访者跳过的那一步，因此让来访者有所保留的提示可以把它恢复。

模拟病人可以产生一种「感觉得到的」增益，却没有行为改变的证据。一次角色提示的 GPT-4o 对话把医学生的自评沟通胜任力提高了 0.94 分，而他们对这次反馈有用性的评定与增益无关，也没有对照组把练习与新鲜感区分开来（[[muller-role-prompted-gpt-empathetic-communication-2026|Müller 等，2026]]）。

## 与其他概念的关联

模拟学生处于 [[simulation|模拟]]、[[student-modeling|学习者建模与自适应教学]] 与 [[knowledge-tracing|知识追踪]] 的交汇处。它是 [[generative-ai|生成式人工智能]] 在教育中的一种独特用途（建模学习者而非辅导他们），也是 [[agentic-ai|智能体式 AI]] 多智能体系统的一个应用。它支撑 [[intelligent-tutoring|智能辅导]]、[[adaptive-learning|自适应学习]]、[[personalized-learning|个性化学习]] 与 [[teacher-role|教师角色]] 的发展，并与 [[professional-training|专业培训]] 中的患者模拟（如 [[special-education|特殊教育]] 与 [[medical-education|医学教育]] 场景）相重叠。在范式层面，[[agent-based-educational-science-2026|Zhang, Jiang 与 Tang（2026）]] 将其推向评估之外：他们的立场论文认为教育科学在理论与数据、方法工具之间存在结构性错配，并提出基于智能体的教育科学（agent-based educational science）——由智能体建模学习者、教师、[[parents-and-families|家长]] 与同伴。在这种进路中，模拟装置本身（而非单个智能体）充任研究仪器，生成时间上延展的发展轨迹与反事实设计，这些在课堂中运行则缓慢、昂贵或伦理上不可行，经验数据被重新定位为校准、验证与边界条件。该论文报告了没有任何此方面的实证验证：学生发展智能体仅在概念上被规定，作者自己的综述也承认 [[llm|LLM]] 仍然缺失个体间变异，而验证生成式社会模拟仍是该领域未解的挑战。因此，「模拟将改变证据与复制如何运作」这一主张只是一个提案而非已证明的结果。

同一群体的一个实证伴侣作品是：一个学生发展智能体在 MAIC 平台上预测 42 名真实学生课程后的非认知结果，在全部五个维度上都以 RMSE 击败了课程前的均值基线（[[student-development-agent-risk-free-simulation-2025|Jiang 与 Zhang，2025]]）。其目标是发展而非行为——智能体的状态输入到它的下一批行动——而以智能体做原型设计被认为可让学生置身于研究最不确定的阶段之外。

## 模拟学生与学生建模

关键区分在于**表征一个真实学习者**与**生成一个合成学习者**。[[student-modeling|学习者建模与自适应教学]] 是为一个实际学生构建计算表征的实践——他们知道什么、感受如何、需要什么——使自适应系统能为*那个*学习者个性化教学。而模拟学生则按需*创造*虚构学习者，目的不是服务某个真实个体，而是代表一个队列，使教学法与 [[ai-technologies|AI 系统]] 能离线接受测试。

两者是互补而非竞争的。一个高保真的模拟学生通常*包含*一个学生模型（一个认识状态、一套错误概念、一份 [[student-engagement|投入]]画像），并依赖 [[student-modeling|学习者建模与自适应教学]] 与 [[knowledge-tracing|知识追踪]] 所形式化的同样构念。两者共享的效度挑战也是同一个：表征必须忠实反映学习者的真实状态，而非系统的默认行为。但*目的*不同——学生建模诊断真实学习者以便对其行动；模拟制造学习者以便测试或训练。这就是为什么模拟学生研究日益被用于审计 AI（见下文），而学生建模研究仍面向在线 [[adaptive-learning|自适应学习]] 与 [[personalized-learning|个性化学习]]。

**数字孪生**一词被同时用在这两侧，但它不该如此。实验台架的孪生镜像的是设备状态，属于[[virtual-labs|虚拟与远程实验室]]；而学习者的孪生则是一个被维护得足够新、可以向前推演的学生模型——这正是模拟学生之所需，也是模拟学生借用其数据模型、却不借用这个隐喻的原因。

镜像问题则朝相反方向运行。[[ai-avatars-and-synthetic-instructors|AI 化身与合成教师]]模拟的是教书的人而不是学习的人，因此模拟学生让一种方法接受审视，而合成教师站在学习者面前，学习者既是受益者也是评判者。

## 双轴保真度：行为匹配与引导响应

[[studentsim-llm-student-simulators|StudentSim（Yang 等人，2026）]] 把效度问题形式化为两条必须同时成立的要求：**行为保真度（behavioral fidelity, F）**——模拟器与一个学生自身回应的匹配程度，以及**引导响应度（guidance responsiveness, R）**——它向辅导指引所指向之处的可靠更新程度。其 [[benchmark|基准]] StudentSimEval 把公开学习者语料（国际象棋、第二语言英语写作、[[math-education|数学]]）铸造成标准化的按学生协议，任何模拟器都可在其上拟合并对留出记录打分。两段式的**先合并后专门化**（pooled-then-specialized）流水线（一个共享的行为模式池加一个按学生的适配器）产出了一族在两条轴上都强的模拟器，优于领域特定的状态追踪（R 弱）与纯提示的 LLM 角色扮演（F 弱）。这给了该领域一个具体的双轴词汇，用以判断一个模拟学习者究竟是真正有用还是仅仅似真——并且作为概念验证，一个冻结的 StudentSim 被用作国际象棋辅导 [[reinforcement-learning|强化学习]] 循环中的奖励，产出的辅导者在专家评定中比用前沿 LLM 模拟器奖励或无 RL 训练出的辅导者更准确、引导更好、更个性化。

学生模拟器复现可观察的行动，但不复现其背后的潜在推理。INSIDE 微调模型在每次行动前生成一段内部对话，使生成推理与真实代码编辑之间的对齐达到最高（熟悉问题 51.8%，未见问题 57.9%），且不损失行动保真度（[[inside-llm-student-simulator-reasoning-2026|Niousha 等人，2026]]）。

## 描述而非模拟：单个智能体胜过模拟群体之时

一个反复出现的问题是：模拟学习者的分布，是否是预测真实学生表现的最佳方式。[[ai-web-agents-lesson-design-2025|Wang, Mitchell 与 Piech（2025）]] 提供了一个惊人的反例：对于在学生参与*之前*评估一次在线 [[learning-design|学习体验]]——预测辍学与完成并给出设计反馈——一个**「描述型」[[agentic-ai|网页智能体]]** 自主走完课程并产出一份丰富的 [[student-experience|学生体验]]描述，其表现优于直接模拟一个学生群体。他们的模拟学生（以人格为条件、按预测完成率采样的智能体）表现出的行为范围远小于真实学习者——在五节测试课上，100 个智能体只复现了真实学生所走路径的约 **4%**——且对课程难度几乎没有洞见，同时计算开销大得多。单条「先描述再预测」流水线（由智能体生成的描述喂给一个 [[llm|大语言模型（LLM）]] 去预测结果）在一门大规模全球 CS1 课程上取得最好的辍学分布预测（mean JSD 0.060，击败所有基线）。这对该领域是一个富有成效的边界结果：当目标是结果预测或设计批评时，模拟一个学生*分布*可能是多余的——甚至适得其反——因为对体验的忠实描述比狭窄的模拟轨迹切片携带更多信号。它也提示模拟的角色可能被限定于这样一些问题（例如审计一个 AI 对多样画像的对待，或培训教师），即覆盖真实的学习者变异比聚合的结果预测更重要。

## 真实数据学生模型与互动式练习

两条 2026 年的线索强化了模拟的实践价值。其一，**真实数据学生模型**——[[teachlm-post-training-llms-education|TeachLM]] 在 100,000 小时真实的一对一辅导师生互动（经严格匿名化）上训练学生模型，产出可对辅导行为进行快速、可扩展、可复现的多轮评估的合成学习者；这解决了纯提示工程的学生模拟器的真实性与多样性不足问题。其二，**互动式教学拟像（instructional simulacra）**——[[educasim-cs1-instructional-practice|EducaSim]] 使用生成式智能体（带人格、课程锚定的记忆，以及一个 LLM-as-judge 的言语神谕）为受训教师模拟一个小班，加入可运行代码与语音互动，外加结构化的课后反馈与[[reflection|自我反思]]，并以大规模 [[online-teaching-and-learning|在线课程]] 的规模展示了低成本、积极采纳的体验式 [[pedagogy|教学实践]]。两者都指向模拟不仅服务评估，也服务动手的教师培养。

第三条 2026 年的线索关乎模拟器*如何*被构建而非它被用来做什么，它收敛于一个结论：提示设定了上限，训练则移除上限。[[swim-student-writing-simulation-2026|SWIM（Do, Kontak 与 Sachan，2026）]] 把学生写作模拟重新表述为能力条件化的作文生成，并比较了以[[rubrics|评分标准]]为基础的提示、在真实分数-作文对上的监督微调，以及带一个源自 [[automated-essay-scoring|自动作文评分]] 的 Proficiency Alignment Reward 的 GRPO，用 Quadratic Weighted Kappa 将每篇生成作文对照其目标特质画像打分。即使对强大的专有模型，提示也只给出有限的控制力（Claude Sonnet 的平均特质 QWK 最佳为 0.577，GPT-5.4 为 0.422，对开源 7B 模型做提示则接近零），它把内容导向的特质对齐得远好于形式（0.695 对 0.458），并产出了一个理想化的高能力学生群体，其归一化 Overall 得分均值为 0.74，而真实学生为 0.58，长度中位数为 304 词而真实学生为 167。监督微调把一个 7B 模型推到 0.474 ± 0.023，GRPO 推到 0.618 ± 0.005，这些增益在两个策略从未训练过的独立评分器上依然成立，且受训模型在没有任何长度监督的情况下恢复了人类分数与长度分布；真实的低能力形式仍是最难的，因为受训模型恢复了句法但写出的拼写与语法错误太少，而提示主要通过表面的破坏来模拟弱点。同样的教训从相反方向出现在 [[misconception-acquisition-dynamics-llms-2026|Liu 等人（2026）]] 中，他们对三个小模型做指令微调使其持有代数错误概念：数据的 *构成* 决定了结果，因为单个错误概念会过度泛化并破坏正确求解，直到混入正确样例，多个错误概念可以无代价地联合训练，且仅看最终答案的监督无法习得任何错误概念。

在 382 段留出的数学对话上，用七个基于参照的指标对九种模拟方法做基准测试，提示在对话行为（0.4998 对 0.6840）、ROUGE-L（0.1648 对 0.3212）与余弦相似度（0.5460 对 0.7390）上都落后于微调（[[simulated-students-tutoring-dialogues-2026|Scarlatos 等人，2026]]）。然而所测最佳方法——在 8B 模型上做偏好优化——只以微弱优势击败监督微调，且在错误上更差，而一项由三名辅导教师参与的人工评估复现了这一排序。

架构能强制执行提示所不能的：一个神经符号模拟器通过半马尔可夫控制器与缺陷注入的知识追踪施加[[self-regulated-learning|自我调节学习]]结构，达到行为分歧 0.31，而基线为 0.53（[[beagle-grounded-learner-emulation-2026|Wang 等人，2026]]）。把它的元认知词汇注入基线从未超过 0.63，去掉符号控制器则把分歧推到 6.81，而在一次 71 人评定的图灵测试中，其轨迹与真实学生无从区分（52.8%，d′ = 0.15）。

## 用模拟学生审计 AI

除评估教学法之外，模拟学生还充当**审计 AI 系统本身的测试装置**——一种受控方式，用于在 AI 触及真实学生之前，探测它跨多样学习者画像的行为。[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等人（2026）]] 示范了这一点：他们用三个 LLM 生成 4,500 份合成学生情境，审计当前的 [[llm|大语言模型]] 能否作为规定性的 [[learning-analytics|学习分析]] 推荐器，发现对学生需求的敏感性有限，且跨模型不一致性显著。用模拟队列对一个 AI 的推荐做压力测试（而不只是训练或评估辅导者）是该范式日益增长的角色，与 [[ai-ed-evaluation|评估教育中的 AI]] 紧密相关；当审计意在揭示跨学习者类型的差别对待时，则与 [[equity-in-ai-education|公平性]] 相关。

一项更锐利的效度检验追问的是，一个模型究竟是否复现了人类的*选择*：在一项改编的[[self-directed-learning|自我导向学习]]游戏中，五个前沿模型只利用单一解法，而 175 名人类参与者在多个目标之间探索，因此一个代替学习者的模型放弃了模拟本要复现的行为（[[llm-goal-selection-self-directed-learning-2026|Molinaro 等（2026）]]）。

模拟还能预先测试学习者的选择：[[simulating-learner-task-selection|Noh 等人（2026）]] 把 Additive Factors Model 与贝叶斯 [[knowledge-tracing|知识追踪]] 拟合到两个真实辅导数据集，并让 1,000 个模拟学习者在八种策略下选择技能。一条风险规避规则产生的过度练习约为其他策略的三十倍，而一个「刚好低于掌握」的约束将其削减到 1.8×。

第二种审计维度是 [[metacognition|元认知]]与情感性的。[[meds-math-education-digital-shadows-2026|MEDS（Esposito 等人，2026）]] 是一个 28,000 条记录的数据集——14 个 [[llm|模型]] 各 2,000 个合成人格，每个都分别以人类人格和基线助手两种模式运行——记录了在 18 道高中 [[problem-solving|数学问题]]上的准确率，以及 [[self-report-measures|自评]]的信心和它所替代的学习者会报告的 [[self-efficacy|自我效能]] 与 [[anxiety-and-stress|数学焦虑]] 分数。其审计信号是校准差距：Qwen 系列与 Ministral 3B 声称的信心高于 0.90，而准确率停滞在 0.55 附近，而 Grok 4.1 Fast、DeepSeek Chat 与若干 Mistral Small 变体则信心不足，Ministral 14B 与 Anita 24B 保持合理的对齐。同样的运行暴露了一种更安静的保真度失败：人类模式下的人格产出宽广、似真的分数分布，而基线助手返回近乎相同、自信、低焦虑的答案——一幅默认的自我画像，而非模拟学习者的。这通过探测一个模型对自身能力与情感的主张，延伸了上述推荐器审计，并从意想不到的方向锐化了本页的效度警告：由于 MEDS 的人格是构造上加权而非从真实总体抽样，其作者把该数据集呈现为一个用于审计受提示条件化的 [[generative-ai|GenAI]] 行为的观察性资源，并明确声明它并非真实 [[student-experience|学生数据]]的替身。

## 模拟协作与社会动态

模拟也超越个体学习者，延伸至复现 [[collaborative-learning|协作学习]]的社会动态。**参与者特定的 LLM 智能体**——[[llm-agents-collaborative-problem-solving-simulation-2026|Fang（2026）]] 在个别参与者的对话数据上微调 LLaMA 3.2-3B 智能体，以在协作问题求解模拟中表征每位参与者，把滑动窗口记忆与摘要化的记忆嵌入结合，既保留局部的话轮转换又保留主题连续性，并按经验分布概率性地选择说话者与主题编码。借助 [[network-analysis|认知网络分析（Epistemic Network Analysis, ENA）]]，模拟对话在统计上与真实对话无从区分（ENA 距离 0.17，远在 95 百分位零假设阈值之内；置换检验 p = 0.65），验证了 [[agentic-ai|LLM 智能体]]能复现真实 [[problem-solving|协作问题求解]]的话轮动态与主题编码轨迹。

2026 年关于持久技能（durable skills）的工作把模拟的通常方向反转过来。系统不再模拟学生来审计系统，而是模拟*队友*来评估学生：一个 Executive LLM 生成一项 30 分钟小组任务中每个 AI 伙伴的话轮，把持评分标准，并引导对话以制造目标技能出现的机会（[[durable-skills-measurement-ai-teammates-2026|Globerson 等人，2026）]]）。在来自 188 名参与者的 373 段对话中，技能匹配的引导把可评定证据提高到项目管理的 92.4% 与冲突解决的 85%，显著高于不受约束的独立智能体。AI 评估器是对照两名人类评定者校准的，他们自身的评分者间 Kappa 只有 0.45–0.64——这提醒我们，一个模拟器的上限由人类在该构念上能达到的一致程度设定。

针对模拟器所做的训练还可以迁移：TutorLoop 的强化学习智能体离线针对一个模拟学生训练，未经任何再训练即原样迁移到一个新的真实学习任务（N = 187），其中更稀疏但时机更好的反馈优于更密集的反馈（[[tutorloop-sensor-cognitive-feedback-2026|Xu 与 Zhang，2026）]]）。

## 实践指引

研究者可以在使用后验证模拟器，并报告它覆盖了哪些学习者象限，因为很少有研究这样做，且模拟人群偏向最容易的学生。教师教育者可以为模拟来访者增加一个澄清阶段，或在提示中写入让来访者扣住其问题，使候选人练习引导出不愿开口的陈述。教师发展者可以编写锚定任务的互动脚本以保持人格稳定，因为无脚本对话会漂移，而一对一的文本设置塑造了候选人注意到什么。教学设计者可以在学生接触课程之前，以描述性智能体而非模拟队列来回答结果预测或设计批评的问题。研究者可以同时按行为保真度与引导回应性给模拟器评分，因为表面相似性无法说明答案背后的信念状态。项目负责人可以要求把观察者评定的反馈与模拟演练并列，因为候选人对自己的评价与观察者在同一演练场次中记录的质量并不一致。

## 常见误解

- **"LLM 学生是足够好的代理。"** **模拟覆盖的是最容易的学生，而经过验证的很少**：**十二位教师**辅导 LLM 学生后报告了**过于复杂的语言、缺失的情绪**以及其它与真实学习者的偏离。代理模拟的是易于处理的情形。
- **"被设定知识缺口的学生表现得像有那个缺口的学习者。"** 在 Mistral-7B 中抑制 **16 个目标知识成分**，把准确率从 10% 遗忘比下的约 0.75 降到 40% 遗忘比时的 0.5 以下，而基座模型保持稳定。这种退化是工程化的，这正使它成为受控操纵而非模拟。
- **"人格稳定性是模型选择问题。"** 它是**交互设计问题**：把**五个 LLM 与三种提示设计和四种 ADHD 强度人格交叉**，脚本化的差异追随的是提示设计，而不是模型。选择更好的模型并不能修好一个不稳定的人格。
