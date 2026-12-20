---
title: 量化研究
created: "2026-08-24T02:05:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
assessment: [educational-measurement]
research_method: [survey, experiment]
confidence: high
methods: [quantitative-research, research-methods-aied]
translation_of: concepts/quantitative-research
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_concepts: [longitudinal-research, research-methods-aied, qualitative-research, mixed-methods-research, educational-measurement, item-response-theory, rct, learning-gains, student-engagement, self-efficacy, technology-acceptance-model, self-report-measures]
connected_articles: [access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, acceptance-ai-english-tools-2026, tian-genai-learning-adoption-pathways-2026, teacher-education-ai-literacy-sdt-2026, jin-glat-genai-literacy-assessment, ai-lms-middle-school-longitudinal, adaptive-pretesting-retention, synthetic-educational-data-structural-fidelity-2026, liu-course-integrated-ai-tutoring-rct-2026, sriram-ethical-ai-medical-education-bibliometric-2026, li-nursing-genai-interaction-self-regulated-learning-2026, wang-ai-disruption-design-innovation-competence-2026, callejon-gil-explainable-ai-entrepreneurial-intention-2026]
---
*本页是英文页面的机器翻译，尚未经母语者审校。*

> **量化研究** —— 一族收集与分析 *数值* 数据以描述模式、检验关系、估计因果效应的实证方法。在 [[ai-education|教育 AI]] 中，量化方法量化 AI 工具是否以及如何影响 [[learning-gains|学习成果]]、[[student-engagement|参与]]、[[motivation|动机]] 与 [[self-efficacy|自我效能感]]，并为 AI 使用的心理与行为机制建模。它们提供了 [[qualitative-research|质性方法]] 为深度与情境而让出的广度、精确性与因果推断力。

## 值得思考的问题
- “使用 [[intelligent-tutoring|AI 导师]]的学生得分更高” —— 在读之前，这是一个关于因果还是相关的断言，什么单一证据能把一个变成另一个？
- 一项横断面调查能检验复杂的的中介模型，却永远不能确立因果。为何两个变量即便互不为因也可能在调查中相关？你能想到一种在教育中真正被这种相关误导的方式吗？
- 量化工具的好坏只取决于它测量什么 —— 而本页指出工具可能测量错误的构念。当你填一份关于“信心”或“参与”的自陈问卷时，它实际可能在捕捉什么，你如何查清？
- 随机对照试验把[[learners|学习者]]随机分配到条件以估计因果效应。什么使随机分配如此有力，当“处理”是一个可能有帮助、而某些学生被拒绝使用的 AI 工具时，会出现哪些实践与[[ethics|伦理]]问题？
- 纵向设计追踪同一批学习者随时间的变化 —— 这对区分 AI 抬高的表现与持久学习至关重要。为何高分数的一次快照无法揭示学习是否真的发生？
- 量化工作提供广度与因果力；质性工作提供深度与意义。在读这份配对之前，你认为仅凭数字最可能在什么地方就一个学习主张误导了你，你会加入什么方法来核验？

## 引言
量化研究横跨描述性设计（测量流行率与模式）、相关/观察性设计（检验变量间关系）与实验及准实验设计（估计因果效应）。统一它们的是把观察系统地化归为数字、以统计分析之，并把 **信度、效度与可推广性** 置于优先 —— 这正是 [[educational-measurement|教育测量]] 的核心关切。

## 主要的量化路径
### 纵向与面板设计

对同一批学习者的重复测量把相关变成一条轨迹：面板模型把稳定的特质与特定场合的变化分开，成长模型估计跨波次变化的形状与速率。这些设计家族、在 AI 研究中真正咬人的威胁（流失、工具漂移、受辅助的表现）以及更强的范例，都在[[longitudinal-research|纵向研究]]中讨论。

### 调查与相关研究
横断面调查测量自陈的态度、感知、动机、[[self-efficacy|自我效能感]] 与技术接受，常以回归或结构方程建模（SEM/PLS-SEM）来检验假设的关系与中介。这类方法主导着本知识库的语料，尤其在接受、动机与心理机制问题上。[[acceptance-ai-english-tools-2026|对 AI 辅助英语工具的接受]] 以 SEM 建于 [[technology-acceptance-model|TAM]] 之上；[[tian-genai-learning-adoption-pathways-2026|生成式 AI 采用路径]] 使用 PLS-SEM、fsQCA 与重要性—表现映射；[[teacher-education-ai-literacy-sdt-2026|教师 AI 素养]] 使用奠基于 [[self-determination-theory|自我决定理论]] 的因子验证问卷。

- **优势：** 大样本；广泛、低成本的覆盖；检验复杂的中介模型；对难以观察的态度可行。
- **局限：** 横断面数据不能确立因果；自陈偏倚；方便抽样限制可推广性；中介从协方差推断，而非操纵。这些局限的工具侧处理见 [[self-report-measures|自陈测量]]。
- **一个饱和的中介模型无法检验自身的排序。** 一项对 1,020 名护理学生的单波调查把 1.36 的总效应拆成一个 0.92 的直接效应与一个经由 [[self-regulated-learning|自我调节学习]]的 0.44 的间接效应（占总量的 32.35%），而该模型的自由参数与观测协方差一样多，因此在构造上就复现了数据（[[li-nursing-genai-interaction-self-regulated-learning-2026|Li 等（2026）]]）。
- **一个"部分"的标签可能建立在一个几乎触及零的区间上。** 在 438 名中国大学生中，由 AI 使用通往表现的直接路径为 β = 0.18，95% CI（0.02, 0.34）（[[yuan-ai-assisted-learning-engagement-performance-2026|Yuan 等（2026）]]）。
**一个近乎为零的总间接效应可能掩盖两条仍然存在的路径。** 在一波对 568 名设计学生的自陈调查中，间接关联经由促进聚焦为 0.0929、经由预防聚焦为 -0.0884，合计 0.0045，而直接路径承载了总效应的 98.7%（[[wang-ai-disruption-design-innovation-competence-2026|Wang 等（2026）]]）。

### 实验与准实验研究
实验把学习者随机分配到条件（如 AI 导师 对 人类导师，或 AI 支架 对 无辅助）以估计对结果的因果效应。**随机对照试验（[[rct|RCT]]）** 是内部效度的金标准。[[access-not-enough-ai-tutoring-2026|一项关于人类支持加 AI 辅导的随机田野研究]] 与 [[genai-can-harm-teaching-rct-2026|一项关于教学中生成式 AI 的随机对照试验]] 用分配来隔离因果效应。**准实验** 设计（前/后测、不随机的匹配组）在完整课堂中更可行，但在因果主张上更弱。

[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin 等人（2025）]] 转而采用被试内交叉设计：每个学生对同一份[[physics-education|物理]]内容见两次，一次在课堂[[active-learning|主动学习]]课中，一次通过课程自带的 AI 导师，每次前后都有测试，于是每个学习者充当自己的对照，人际差异相互抵消。

- **优势：** 最强的因果推断；干净的结果测量；支持效应量估计与效力主张。
- **局限：** 昂贵且缓慢；人为条件降低生态效度；快速变化的 AI 工具很快使实验过时；小样本不足以检出效应；在扣留有帮助的工具上有伦理约束。
- **一项组随机化的可得性试验需要一次采用核查。** 在处理组课堂中，大约只有 15% 的学生曾使用过该导师，因此该研究的意向性处理估计反映的是引入该工具的效应，包括它所携带的许可与替代，而非单次使用课程的孤立效应（[[liu-course-integrated-ai-tutoring-rct-2026|Liu 等人（2026）]]）。

### 纵向研究
纵向设计追踪同一批学习者随时间的变化，捕捉单时点测量会错失的变化、成长与持久学习。[[ai-lms-middle-school-longitudinal|一项纵向学习管理系统研究]] 追踪学生一整个学年。纵向设计对区分 AI 抬高的表现与 [[genai-performance-vs-learning|持久学习]] 至关重要。

数据集之间的比较需要一个固定的工作点。一项对合成教育数据的结构检验发现，按各自阈值分析每个数据集会反转一个在共享点上成立的对比，且其代理比较只需合成数据与自身的置换 —— 一个基于置换的零假设而非绝对阈值（[[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake（2026）]]）。

### 计算与心理测量式的量化
量化方法也包括通过工具直接测量构念 —— 这是 [[educational-measurement|教育测量]] 与 [[item-response-theory|项目反应理论]] 的领域。本知识库的 [[jin-glat-genai-literacy-assessment|GLAT]] 是一份经 IRT 验证的 20 题量化工具；跨 [[ai-literacy|AI 素养]]、接受与自我效能感的 [[educational-measurement|测量工具]] 提供了调查与实验研究所依赖的经过验证的量表。

文献计量分析是又一个量化家族：[[sriram-ethical-ai-medical-education-bibliometric-2026|Sriram 等人（2026）]] 通过国家、机构与关键词共现网络梳理了 1,403 篇 [[medical-education|医学教育]] 出版物，读出的是一部文献的形状而非对其研究的评价，正是这一点使他们“[[governance|治理]]研究尚未跟上能力测试”的结论成为关于该领域而非关于学习的断言。

## 量化研究在教育 AI 中的出现方式
- **效力与因果主张。** 随机对照试验与准实验检验 AI 工具是否改善学习（[[access-not-enough-ai-tutoring-2026|Robinson (2026)]]、[[genai-can-harm-teaching-rct-2026|Sungu et al. (2026)]]、[[adaptive-pretesting-retention|Akgun and Toker (2026)]]）。

- **预注册与复制。** [[chatbot-outreach-course-performance-2026|Meyer 等人（2026）]] 在试验前陈述其假设与分析计划，并把随机对照比较汇集于两个学期与两门大规模异步课程之上，于是估计立于一个固定计划与一次复制之上，而非单个样本。
- **机制建模。** SEM/PLS-SEM 检验 AI 采用与学习的中介与调节（[[tian-genai-learning-adoption-pathways-2026|Tian (2026)]]、[[acceptance-ai-english-tools-2026|Wu (2026)]]、[[teacher-education-ai-literacy-sdt-2026|Chiu (2026)]]）。

- **区分个体内与个体间效应的面板模型。** [[genai-reliance-human-agency-collaborative-learning-2026|Wu 与 Lu（2026）]] 在三波协作写作数据上估计随机截距交叉滞后面板模型，它把学生间稳定的差异与个体内的时间顺序分离开来 —— 正是这种区分让“依赖加深先于所感知[[agency|能动性]]的下降”而非仅仅是与之相伴的读法得以成立。
- **测量与量表开发。** 本知识库记录了量化工具的开发与验证（[[jin-glat-genai-literacy-assessment|GLAT]]、[[educational-measurement|教育测量]]）。

- **表现对持久学习。** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui（2025）]] 把 120 名学生随机分入 AI 辅助或传统学习，并在干预 45 天后以一次意外的 20 题测验测量保持，于是结果是经历延迟后存活下来的东西，而非会话结束时出现的东西。

## 实践启示
研究者可以在招募之前预注册主要结果与设计能够检测到的最小效应，因为这一承诺决定了几项相关结果中哪一项被相信。

研究者可以在意向性治疗估计之外，报告有多少被分配参与者曾使用该工具，这样提供访问就不被读作使用的效应。

研究者可以在延迟之后而非仅在会话结束时测试学习，因为这样做的设计把表现与持久保持分开了。

研究者可以偏好带有测量基线或随机顺序的设计，而不是单波协方差模型，因为完全参数化的模型按构造复现其数据。

政策制定者可以在一项涉及数千学生的研究被称为大型时，询问聚类数量与采纳率，因为按教师分配会使有效样本只剩几十个。

研究者可以在比较数据集之前固定一个工作点，因为按各自阈值分析每个数据集会反转一个在共享点上成立的对比。

## 优势与局限
- **优势：** 精确与统计效力；对已界定总体的可推广性；因果推断（配合实验设计）；高效的大样本覆盖；跨研究可累积且可比。
- **局限：** 只捕捉可测量的东西，常遗漏过程、意义与情境（见 [[qualitative-research|质性研究]]）；自陈偏倚；工具可能测量错误的构念（见 [[educational-measurement|测量问题]]）；相关而非因果；相对于 AI 变化可能显得人为且缓慢。
- **汇总可能在综述尺度上失败。** 一项针对[[higher-ed|高等教育]]中 [[generative-ai|GenAI]] 的 103 项研究 PRISMA 综述没有做[[meta-analysis-systematic-review|元分析]]，因为设计、比较对象与测量过于异质，转而报告结果类型学的一致度为 κ = 0.781（[[hawi-genai-higher-ed-uses-outcomes-risks-2026|Hawi 与 Samaha（2026）]]）。

量化与 [[qualitative-research|质性]] 方法互为补充 —— 量化工作提供广度与因果力，质性工作提供深度与意义。[[mixed-methods-research|混合方法设计]] 把二者结合。完整的方法比较以及实验、调查、质性与其他设计之间的对照见 [[research-methods-aied|教育 AI 研究方法]]。

## 常见误解
- **"意向性处理估计描述了工具做了什么。"** 在一项组随机化的可得性试验中，**处理组课堂里约 15% 的学生曾使用过该导师**，其 ITT 估计反映的是**引入**该工具的效应，而不是使用它的效应。低采用率使一个 ITT 数字成为关于实施的陈述，而把它报告为工具效应则夸大了被测量的东西。
- **"任务上的表现就是结果。"** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui（2025）]]把 **120 名学生**随机分配到 AI 辅助或传统学习，并测量**保持**，这是把即时表现与持久学习分开的设计。一项止步于任务的研究，测量的是较容易的那个量。
- **"跨数据集比较是直截了当的。"** 一项对合成教育数据的结构检验发现，**按每个数据集各自的阈值来分析，会反转一个在共享工作点上成立的对比**。该比较的符号取决于一个分析选择，而这正是一个预注册的工作点所要防止的那种脆弱性。
