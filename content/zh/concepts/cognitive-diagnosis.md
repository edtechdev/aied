---
title: 认知诊断
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
technology: [intelligent-tutoring, knowledge-tracing, learning-analytics, student-modeling]
assessment: [assessment, educational-measurement, psychometrically-aware-ai]
confidence: high
translation_of: concepts/cognitive-diagnosis
source_updated: "2026-12-18T11:04:00-05:00"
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
connected_concepts: [knowledge-tracing, knowledge-graph, student-modeling, educational-measurement, item-response-theory, assessment, intelligent-tutoring, adaptive-learning, personalized-learning, automated-assessment, learning-analytics, ocr-handwriting-recognition]
connected_faqs: [ai-diagnosing-student-misconceptions]
connected_articles: [llm-cognitive-diagnosis-handwritten-math, correct-answer-trap-misconceptions, llm-misconception-difficulty-easy-trap, llm-student-misconception-identification, student-math-competence-clustering, moon-cognitive-agent-compilation-problem-solver-modeling-2026, educlaw-bench-pedagogical-llm-agents-2026, huang-interpretable-knowledge-tracing-2026, xie-hillm-cd-2026, yasir-llm-tutoring-agents-2026, zhang-ct-ai-training-test-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, personalized-neural-cognitive-architecture-search-2026, pradeesh-outcome-knowledge-tracing-affinity-2026, privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026, llm-common-modeling-mistakes-formalisms-2026, mechanics-cognitive-diagnostic-physics-2026, exrec-exercise-recommendation-knowledge-tracing-2025, llm-distractor-generation-student-reasoning-2026, misconception-acquisition-dynamics-llms-2026, pivot-generative-video-tutors-stem-2026, colearn-agentic-tutor-co-learning-loop-2026, omniedu-open-educational-foundation-models-2026, culturally-embedded-ai-diagnostic-assessment-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **认知诊断**——从学习者的作答或行为推断其潜在知识状态——即他们掌握或缺乏的具体概念、技能与误解。它是[[knowledge-tracing|知识追踪]]在评价侧的对应物，聚焦于刻画学生*知道*什么，而不只是预测他们接下来的表现。

## 值得思考的问题

- 认知诊断从学习者的作答中推断其潜在知识状态——他们掌握或缺乏的具体概念、技能与误解——而不只是预测下一个分数。在阅读之前，你预期"预测一个学生的成绩"和"诊断他真正不懂什么"之间会有什么差别？
- 一个关键观念是"正确答案陷阱"——正确答案掩盖了有缺陷的推理。你是否曾经因为学生答对了就确信他懂了，后来却发现底下藏着一个误解？诊断能在分数无能为力的地方如何把它揭示出来？
- 认知诊断是学习者当前所持的静态、细粒度快照；知识追踪则追踪掌握程度随时间变化的动态。为什么一个智能导师需要两者——既要知道哪里错了，又要知道接下来该教什么？
- 这里的一条设计原则是把诊断与反馈分开：LLM 导师会确认正确步骤，却会过度拒绝有效的推理、过度认可错误，而准确的诊断并不必然产出可行动的反馈。为什么知道哪里错了，仍然可能产不出有帮助的下一步？
- LLM 时代的诊断从选择题扩展到开放式、手写和会话式的作业。如果一个 AI 从它无法完全理解的作业中诊断出一个误解，可能会出什么问题——你会如何验证这项诊断本身是可信任的？

## 引言

知识追踪通常估计的是随时间变化的单一标量掌握度，而认知诊断产出的是更细粒度的画像：哪些知识成分已掌握、哪些是脆弱的、哪些误解存在。这一画像是[[personalized-learning|个性化学习]]、[[intelligent-tutoring|智能辅导]]和[[adaptive-learning|自适应学习]]的基底。

### 认知诊断如何运作

- **诊断模型：**心理测量模型（通常位于[[item-response-theory|项目反应理论]]和[[educational-measurement|教育测量]]之下）从正确与错误作答的模式中推断潜在技能状态，有时经由把题目映射到多个知识成分的认知诊断模型。
- **自动模型搜索：**由于没有单一诊断模型适合每一位学习者，由[[machine-learning|AutoML]]驱动的方法（例如个性化神经认知架构搜索）为异质的学习者画像生成诊断模型——整合[[multimodal|多模态]]教育数据，以支持对学习过程的动态分析和逐学习者的认知诊断，而不依赖静态的[[summative-assessment|考试]]结果和简单的统计指标（[[personalized-neural-cognitive-architecture-search-2026|Jia and Dong (2026)]]）。
- **作答数据：**诊断所利用的是对评价的作答、提示、[[help-seeking|求助行为（Help-Seeking）]]以及在任务上花费的时间——比原始分数更丰富的信号。
- **基于 LLM 的诊断：**较新的方法用[[llm|大语言模型]]从开放式或手写作业中进行诊断，并识别错误背后具体的[[misconceptions|关于 AI 的误解]]（例如"正确答案陷阱"——一个正确的回答掩盖了有缺陷的推理）。两项 2026 年的结果为这项诊断的边界划定了范围。[[omniedu-open-educational-foundation-models-2026|OmniEdu（Liang 等人，2026）]]把诊断性推理作为四项技能之一，在一个包含 4B、9B 与 27B 变体的开放模型家族中进行训练。知识状态诊断在其中排在最后——27B 上为 54.04%、9B 上为 53.55%，相差如此之近，以至于三倍的参数量并未弥合差距。[[colearn-agentic-tutor-co-learning-loop-2026|CoLearn（He 等人，2026）]]的 LLM 评分器在合并作答上与真实掌握度的相关为 r = 0.68，但在最弱能力层级内仅 r ≈ 0.15（r ≈ 0.48 为中等，0.41 为强），因此诊断可靠性与学习者能力水平的关联，不亚于与模型本身的关联。
- **这是谁的错？** 如果[[ocr-handwriting-recognition|手写识别]]软件把一个被划掉的答案读成最终答案，导师可能会诊断出一个学生刚刚纠正过的[[misconceptions|误解]]。在更新他们的[[student-modeling|学习者画像]]之前，先问学生他们保留的是哪个答案、为什么。
- **生成的掌握度画像并不自动就是稳定的。** 三个大语言模型为 69 名学生估计了跨 12 项[[cs-education|编程]]技能的掌握度，其画像与 DINA 参照只呈弱一致，平均绝对误差为 13.18 至 14.58 个百分点——比一个对每名学生都预测 DINA 中位数的常数基线（9.01 个百分点）还要差（[[mrittika-llm-programming-skill-profiles-stability-2026|Mrittika 等，2026]]）。重复同一个提示使 10% 至 34% 的掌握度判定越过 50% 阈值，因此单一生成的画像应被当作一次有噪声的观察，而不是一个学习者状态。
- **在群体规模上诊断常见错误，而不是一次一个作答。**[[llm-common-modeling-mistakes-formalisms-2026|Killich 等人（2026）]]反转了通常的方向：不是诊断一个学习者的错误，而是由一个[[llm|大语言模型（LLM）]]提出候选的纠错变换，把不正确的形式化映射到正确形式化，横跨整个教育数据集，且每个候选在保留之前都经过算法验证。在 6,106 对正确与不正确的命题逻辑形式化上，该工作流发现了 248 个变换簇，解释了 5,156 对（84.44%），而此前技术水平的手工挑选错误为 4,370 对（71.57%），并且它找回了文献中由领域专家手工识别的那些错误。聚类把候选排序为单一变换、等价变换和层级分组，由此得到的相关图可以为教师可视化；同一条流水线迁移到了模态逻辑和正则表达式上，其中仅"以析取代替合取"这一个变换就覆盖了其 334 对簇中的 98.80%。这是一条通往误解清单的路径，而诊断模型在拟合之前正需要这份清单。
- **正确解的恢复，而不是错误模拟，才是瓶颈。** 模型在 95.2% 的干扰项轨迹中构造出了解法，并以 0.92 的准确率模拟了一个具体的 Eedi 误解，但即便提供正确答案，与人编干扰项的匹配率也只是从 0.52 升到 0.56——失效发生在上游，即解法恢复上（[[llm-distractor-generation-student-reasoning-2026|Zengaffinen 等人（2026）]]）。
- **OBE 课程中的结果层面诊断：**[[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh 等人（2026）]]在成果导向教育中诊断学习者达成了哪些课程成果，办法是把成果当作知识概念、经由专家验证的课程成果与项目成果之间的 OBE 亲和映射提供概念关系（这是对隐式学得的注意力或图关系的显式替代）。他们使用一个记忆增强模块估计一个成果的达成如何影响其他成果——在真实工程项目数据上优于 DKT、DKVMN、EKT 和 SimpleKT 基线（89.81% AUC）。
- **从为别的东西设计的量表来诊断。**[[mechanics-cognitive-diagnostic-physics-2026|Le 等人（2026）]]表明，一个 CD 模型可以从从未为诊断编写的题目中提取目标层面的信息。把 FCI、FMCE 和 EMCS 的题目映射到导论力学中的 14 个细粒度学习目标，并对来自 807 门课程的 24,394 份后测作答拟合 DINA，他们发现三套量表中有两套拟合良好（FCI RMSEA² = 0.033；EMCS = 0.022）。分类准确率在 22 个"目标—量表"组合中的 19 个达到或超过低风险[[formative-assessment|形成性]]基准。起约束作用的是属性结构，而不是题目质量：专家编码几乎原封不动地通过了模型审查——DINA 只提议修改 754 个"题目—目标"编码中的 14%，而编码者采纳了其中 20 个（2.7%）——然而模型无法区分三个*概念上嵌套*的能量目标（势能 0.675、能量守恒 0.705、动能 0.745），因为其中任意两个共享约 70% 的题目（Jaccard 重叠 0.67–0.73），违反了 DINA 的合取独立性假设，而同一量表上的动量目标达到了 0.820–0.917。更细的属性拟合得也更好而非更差：14 目标结构在三套量表上都比同一团队早先的四广义技能结构改善了模型拟合。限制掌握度能分得多细的，是题目重叠，而非编码错误。
- **用于个性化学习路径的贝叶斯 DINA：**[[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng 和 Huang（2026）]]把贝叶斯 DINA 模型（在 EdNet 数据集上训练，N=5,000）与知识空间理论和最短补救路径算法结合来生成个性化学习路径，并经由隐马尔可夫模型状态转移实证检验[[cognitive-load-theory|认知负荷]]的中介作用（在 120 名学生上验证）——同时应对传统 DINA 模型由稀疏性驱动的收敛问题，以及个性化路径有效性背后未经检验的心理机制。
- **用语言基础替代 ID 嵌入。**[[process-grounded-language-cognitive-diagnosis-2026|Liu 等人（2026）]]用 LLM 构建的概念图式和过程基础的证据取代离散的学生、习题和概念标识符，从作答记录中校准每位学生的后验状态。在三个[[math-education|数学]][[online-teaching-and-learning|平台]]数据集上，该框架在 XES3G5M 上达到 83.51% ACC / 85.37% AUC、在 MOOC 上达到 87.16% ACC，而收益恰恰集中在经典认知诊断模型退化的地方：新概念（比 KCD 高 +4.60 ACC）和缺失的 Q-matrix 条目（+4.52）。消融掉结构化证据会把 MOOC 准确率从 87.16% 压到 78.95%，因此改进来自语言导出的结构，而非模型规模。（[[process-grounded-language-cognitive-diagnosis-2026|Liu et al. (2026)]]）
- **文化嵌入的任务可以先于 AI 分析。**[[culturally-embedded-ai-diagnostic-assessment-2026|Anggara 等人（2026）]]让印度尼西亚 178 名初中学生在 AI 作答分析之前先完成带文化情境的开放式任务；AI 诊断与专家评估一致（ICC = 0.81），而文化嵌入与符号性数学表现（β = 0.42）及参与度（β = 0.37）相关。
- **策略配置可以被诊断，而不只是知识状态。** 从 36,234 次语法游戏动作中估计的五个维度，在排除当前错误计数的同时以 AUC 0.826 预测下一次成功，且在学生之内变化（ICC = 0.14）而非之间变化（[[configuration-aware-diagnostic-adaptive-scaffolding-2026|Geoffre 等（2026）]]）。
- **诊断需要持续维护，而不只是一次拟合。** 图诊断模型在学生、习题与概念之间传递消息，因此新增一名学生就会扰动数跳之外邻居的嵌入，长期建立的掌握度画像会在没有任何关于这些学生的新证据的情况下漂移。一个[[machine-learning|持续学习]]包装器把每个节点的嵌入拆成阶段独有与阶段通用的两半，只在新近阶段上更新而非在全部历史上更新，它在 AUC 上胜过朴素微调（ASSIST-17 上 0.7108 对 0.7046），而完整重训练在排序质量上仍然领先（0.6950 对 0.6702）（[[liu-graph-continual-learning-cognitive-diagnosis-2026|Liu 等人（2026）]]）。

## 为何重要

准确的诊断让教学针对真实的缺口，而不是一个笼统的"能力"分数——使[[automated-assessment|自动化评估]]能够解释学生*为何*出错、使[[feedback|反馈回路]]系统能够补救具体的[[student-modeling|知识状态]]。糟糕的诊断产出反面：教学瞄准了错误的概念。这正是[[psychometrically-aware-ai|具备心理测量意识的 AI]]在预测准确度之外强调[[assessment-validity|诊断效度]]的原因。

### 与知识追踪和智能辅导的关系

认知诊断位于[[intelligent-tutoring|智能辅导]]架构的核心，是[[knowledge-tracing|知识追踪]]在评价侧的对应物：

- **诊断 vs. 追踪——互补的时间视角。**[[knowledge-tracing|知识追踪]]追踪掌握度的*时间动态*——估计一个标量知识状态如何在习题间演化并预测下一次作答。认知诊断产出学习者当前持有哪些知识成分、技能或误解的*静态、细粒度快照*。导师两者都需要：用知识追踪排序接下来该教什么，用认知诊断知道*实际*错在哪里。基于[[item-response-theory|IRT]]和[[educational-measurement|测量]]的诊断模型，以及把题目映射到多个成分的认知诊断模型，把诊断这一侧实例化。

- **LLM 时代的诊断。**[[llm|LLM]]把诊断从选择题作答扩展到开放式、手写和会话式的作业，识别错误背后具体的[[misconceptions|关于 AI 的误解]]（例如正确答案掩盖缺陷推理的"正确答案陷阱"）。[[xie-hillm-cd-2026|HiLLM-CD]]用 LLM 做自动概念树构建和层级熟练度推断，弥合诊断与追踪。[[privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026|Boyapati 等人（2026）]]进一步通过 ε-局部差分隐私把诊断联邦化到多个商业 LLM API 之上，表明在没有任何模型看到原始学生数据的情况下，准确、保护隐私的诊断是可行的。
- **把诊断与反馈分开是一条设计原则。** LLM 导师能可靠地确认正确步骤，却会过度拒绝有效的推理、过度认可错误——而准确的诊断并不必然产出可行动的[[feedback|反馈]]。因此 ITS 设计应把诊断组件与反馈/[[scaffolding|脚手架]]组件分开（[[yasir-llm-tutoring-agents-2026|Yasir (2026)]]）。

## 关联

认知诊断连接到[[knowledge-tracing|知识追踪]]、[[student-modeling|学习者建模与自适应教学]]、[[educational-measurement|教育测量]]和[[assessment|评估]]。它的洞见滋养[[intelligent-tutoring|智能辅导]]和[[adaptive-learning|自适应学习]]，而 LLM 时代的工作把它与[[intelligent-tutoring|AI 辅导]]中的误解识别联系起来。

## 这对实践意味着什么

**对教师**

- 把系统的诊断当作一个待检验的假设，而不是判决。在一个为诊断而训练的模型家族中，知识状态诊断是最弱的能力。
- 问这个诊断命名的是不是一个你能据以行动的构念。一个映射到你项目的成果层面诊断，往往比一个细粒度的误解标签更有用。
- 在你的学科有规则之处，预期基于变换的发现会找到你未曾预料的错误模式；那 248 个被发现的簇，是策展清单并不完整的证据。

**对开发者**

- 两个方向都要测量：识别错误答案与产出正确答案。95.2% 的解法恢复数字提示生成是容易的一半，而失效模式在识别一侧。
- 在领域结构允许之处，优先选择发现而不是静态清单，并对照一个参照集报告覆盖度，使比较可读。
- 不要在没有说明它测量哪个构念、以及它如何独立于产出它的信号而得到验证的情况下，交付一个诊断分数。

## 常见误解

- **“诊断对模型而言是一个已解决的能力。”** [[omniedu-open-educational-foundation-models-2026|OmniEdu（Liang 等人，2026）]]把一个开放的 4B/9B/27B 模型家族中的四种能力之一监督为诊断性推理，而**知识状态诊断仍是四者中最弱的**。诊断是那项抵抗了产出其他能力的训练的能力。
- **“模型能模拟学生错误，因此能诊断它们。”** 瓶颈在相反方向。模型在 **95.2% 的干扰项轨迹**中构造出解法，并以 **0.92 的准确率**模拟了一个具体的 Eedi 误解，然而限制它们的是**提供正确解**，而不是模拟错误。生成一个看似合理的错误答案，比识别一个更容易。
- **“诊断需要一个手工构建的误解清单。”** 在 **6,106 对**正确与不正确的命题逻辑形式化上，一个工作流发现了 **248 个变换簇，解释了 5,156 对（84.44%）**，而参照集的手工挑选错误为 **4,370 对（71.57%）**。发现匹配或超过了专家策展，并且迁移到了模态逻辑，因此清单是一个起点，而不是天花板。
- **“诊断只有在命名一个误解时才有用。”** 诊断学习者达成了哪些课程成果，是把成果当作知识概念来处理，并经由专家验证的亲和映射提供概念关系。对成果导向的项目而言，那是更可行动的单元，尽管它更粗。
