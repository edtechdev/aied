---
title: 学习分析
created: "2026-08-09T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
pedagogy: [student-engagement]
technology: [knowledge-tracing, student-modeling, edtech-platform]
assessment: [feedback, formative-assessment]
ethics: [privacy]
page_kind: [evaluation]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
methods: [ai-ed-evaluation]
translation_of: concepts/learning-analytics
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
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [automation-bias, explainable-ai, knowledge-tracing, student-modeling, formative-assessment, privacy, edtech-platform, student-engagement, ai-ed-evaluation, feedback, higher-ed, k-12, llm, simulating-students, self-report-measures, recommender-systems-and-learning-paths, student-support-and-success, sensor-and-gaze-analytics]
connected_articles: [radmehr-clicksight-clickstream-learning-strategies-2026, taufer-human-ai-interaction-haidl-2026, ai-integrated-math-argumentation-teacher-noticing-2026, factria-responsible-institutional-analytics-2026, ai-supported-lecturer-decision-making-2026, villegas-ch-federated-explainable-learning-analytics-2026, llm-interaction-depth-task-quality-recall-2026, learning-analytics-to-educational-interventions-2026, claassen-learning-analytics-genai-learning-design-2026, at-risk-students-ml-prediction, engagement-intensity-learner-modeling, misiejuk-cognitive-offloading-prompting-2026, teaching-feedback-classification-benchmark, wordstream-glass-learning-analytics, trace-course-grade-prediction-2026, student-llm-interaction-taxonomy-review-2026, sc2r-counterfactual-recourse-educational-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, distilling-self-explaining-lm-learning-analytics-2026, lopez-pernas-llm-appropriate-student-support-2026, llm-agents-collaborative-problem-solving-simulation-2026, astra-multi-agent-tutoring-benchmark-2026, determinants-chatgpt-use-higher-education-2026, mejia-domenzain-ml-findings-teachers-blended-2026, pradeesh-outcome-knowledge-tracing-affinity-2026, an-goel-self-directed-modeling-2026, schuetze-knowledge-tracing-forgetting-2026, zhang-ml-student-progress-programming-2026, learning-paths-patterns-learning-design-2026, pulla-parsons-problem-tool-2026, a4l-analytics-pipeline, league-ethical-governance-student-data-2026, learning-analytics-genai-secondary-writing-2026, edtech-privacy-deferral-2026, synthetic-educational-data-structural-fidelity-2026, akcapinar-ai-cheating-risk-lms-prediction-2026, thomas-breaking-learning-system-wall-2026, liu-course-integrated-ai-tutoring-rct-2026, kim-ai-embodied-learning-review-2026, liu-teaching-analytics-dashboard-2026, wang-yi-semantic-learning-analytics-moral-reasoning-2026, reding-discussion-boards-tam-ai-analytics-2026, wyszynski-genai-user-input-engineering-statics-2026, konca-digital-traces-critical-online-reasoning-2026, lluch-learning-analytics-self-regulation-2026, martinez-martinez-valuable-resources-feature-selection-2026, glandorf-discoagent-context-operationalization-2026, boujmiraz-student-performance-prediction-review-2026, borchers-writer-relative-pace-srl-writing-2026, peng-collaborative-learning-analytics-dashboards-2026, yucepur-student-facing-learning-analytics-indicators-2026, alj-bouayad-explainable-ai-lightgbm-shap-2026, singh-digital-solidification-learning-analytics-south-africa-2026, bucalon-applying-generative-learning-analytics-cycle-2026, polat-predicting-student-outcomes-open-high-2026, boulhrir-education-mapping-adaptive-learning-learning-2026, harrington-user-wants-needs-resistance-postdigital-2026, omarbekova-temporal-attention-hybrid-deep-learning-2026, yang-machine-learning-predictive-school-management-2026, ovtsarenko-forecast-student-dropout-risk-technical-2026, xu-evaluating-21st-century-competencies-postsecondary-2026, ren-fine-grained-causal-effect-estimation-2026, cohn-multimodal-methods-mmla-review-2026, sivenas-yolo-detector-baselines-scb-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **学习分析（learning analytics）** —— 为理解与优化学习而对关于[[learners|学习者]]及其情境的数据所做的测量、收集、分析与报告。AI 已把学习分析从描述性仪表盘转变为预测性与规定性系统。

## 值得思考的问题

- 多数人以为收集更多学习数据自动改进教育。本页论证，分析只有反馈进干预才变得有意义——否则它们只是描述或标记而不改变学习。你在哪里见过收集后从未导致任何行动的数据？
- 想象一个仪表盘告诉你某学生"有风险"——一个预测。是什么把它与教师或机构真正能执行的可操作指导区分开？本页提示，仅预测不够。
- 本页指出，AI 已把学习分析从描述发生了什么，推进到预测将发生什么、规定接下来做什么。这三种世代你体验过哪一种，其他的缺了什么？
- 在一项研究中，三个不同的 AI 模型对同一学生数据产生了截然不同的支持计划，且分析指标与推荐帮助之间的联系大多微弱。这对把 AI 的建议照单全收意味着什么？
- 学习分析处于一种隐私张力中：数据越细，越暴露——干预也越有力。对于关于你或你的学生收集什么、由谁决定，你会把线画在哪里？

## 引言

## AI 增强的分析

- **预测性分析：**对学习者交互数据的[[machine-learning|机器学习]]预测结果——从[[at-risk-students-ml-prediction|风险识别]]到[[knowledge-tracing|知识状态估计]]。
- **验证与预测同样重要。**[[schuetze-knowledge-tracing-forgetting-2026|Schuetze、Yan 与 Carvalho（2025）]]表明，预测性知识状态模型（BKT、BKT-with-Forgetting、AFM）在事后拟合完整会话历史时看似准确，然而在**基于时间的交叉验证**下——从先前会话预测下一会话，正如分析的实际部署——它们高估学习者表现、漏掉间隔/遗忘动态，并可能错误排序练习条件。对分析的告诫是：回顾性拟合可能掩盖[[longitudinal-research|纵向]]数据上前向预测效力的不足，因此指标与仪表盘模型应当走步验证（walk-forward）。
- **验证估计背后的题—属性映射。**把题目链接到属性的 Q 矩阵是一个假设而非数据：918 道分析思维题中 14 题的条目被拒，一经修正，一个虚假的知识状态模式从 14.2% 降到 3.8%——因此掌握度分析应当审计其 Q 矩阵，而不只是其预测拟合（[[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng & Huang，2026]]）。
- **[[curriculum-design|课程]]锚定的预测性分析：**[[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh 等人（2026）]]在成果导向教育（OBE）内估计知识状态，直接从 LMS 交互与达成数据追踪课程成果，用 OBE 亲和映射（课程—项目成果关系）构造概念链接，并用记忆增强网络建模跨成果影响。它在真实大学工程数据上达到 89.81% AUC，胜过 DKT、DKVMN、EKT 与 SimpleKT，而在通用 ASSISTments 数据上仅保持竞争力（非优越）。
- **带行动窗口的可解释进度预测：**[[zhang-ml-student-progress-programming-2026|Zhang、Jeffries 与 Koprinska（2025）]]从内容交互日志特征预测大规模在线[[cs-education|编程]]课程中的模块级学生进度，使用与黑箱准确度相当（85–91%）的玻璃箱决策树，在模块截止前 7–8 天标记"未提交"的退课结果——一个明确、实时的[[teacher-role|干预]]窗口，而非一个单纯的风险旗标，以及对脱节—有风险、脱节但成功、投入的高表现者画像的探索性类型学。

- **该领域的预测文献实际包含什么。** 一项 [[meta-analysis-systematic-review|PRISMA]] 综述梳理了 2017 至 2024 年间发表的 72 项研究，发现该领域大多预测类别而非成绩，机器学习被报告的次数约为深度学习的 3 倍，随机森林（31 次提及）与决策树（30 次）是最常见的模型（[[boujmiraz-student-performance-prediction-review-2026|Boujmiraz、Darhmaoui 与 Drissi el Maliani，2026]]）。八项研究使用 OULAD，五项使用 UCI 记录，且超过 74% 的数据集实例数少于 4,000，因此没有任何算法能在所有数据集上胜出，跨机构泛化仍未得到检验。

- **认可度并不预测投入模式。** 在一门生成式 AI 支持的编程课程中，来自一个面向学习者的分析工具的痕迹数据把 27 名学生分为深度探索者、自我导向探索者与同伴导向探索者，外加一个末段有限探索者画像，然而对助手的正面感知在这些画像之间没有显著差异（[[sun-gai-learning-analytics-behaviors-2026|Sun 等（2026）]]）。

- **跨机构的联邦式、可解释风险建模（2026）。**[[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch 等人（2026）]]通过联邦学习跨模拟机构训练一个多任务（表现 + 退课）模型，把风险建模扩展到单一机构预测之外，使原始学生数据从不离开各机构。在受控异质性（标签偏斜、类别不平衡、时间漂移、结构性缺失）下，模型保持排序准确度（OULAD AUC 0.918）与结构性稳定的特征重要性排序，然而概率校准漂移——把排序表现与概率可靠性解耦。对早期预警系统而言，这是一个告诫：基于阈值的干预可能需要逐机构校准，也是一个支持同时沿区分度、校准、鲁棒性与可解释性评估分析的论证。
- **合成数据验证是隐私保护分析的前提。**对四个年度学习习惯队列（十八周内 117–120 名学习者）的合成版本的结构检查发现，分区描述子在四个队列中的两个上高度一致，而逐周变化无一例外地低 2.6 到 4.9 倍（变异系数 0.086-0.152，对真实队列的 0.399-0.539）。只有 36% 的合成试点数据上得出的发现，在 25 项验证请求中于真实数据上得到确认（[[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake（2026）]]）。
- **投入度分析：**[[student-engagement|投入度测量]]与[[engagement-intensity-learner-modeling|强度建模]]量化学生如何与 AI 系统交互。
- **信号集中在课程目录的一小片里，而由选择器决定是哪一片。**在课程的最终阶段，只保留平均 286.91 项资源中的 20 项，把四分类结果的准确率从早期的约 50% 提升到晚期的约 70%——但前提是这 20 项由遗传搜索挑选出来。一个五选择器投票集成在早期与最终阶段都比全资源基线低至少 2%；遗传选择器则比该基线高 5% 到 10%，并在最多 8% 的幅度上胜过投票选择器（[[martinez-martinez-valuable-resources-feature-selection-2026|Martínez-Martínez、Montoliu 与 Remolar（2026）]]）。核心 `oucontent` 材料在两种选择中都占主导，然而投票选择器只从其中取走了约一半的选项，并且只用了 20 种资源类型中的 10 种——因此哪些资源"重要"是选择方法的输出，而不是课程本身的属性。
- **完成率可能掩盖一次投入度崩塌。**在一项组随机化的[[higher-ed|大学]]试验中，一门课程整合的[[intelligent-tutoring|AI 辅导者]]让作业提交保持不变，而平台参与急剧下降：页面浏览下降 0.37 个标准差、活跃天数下降 0.51，因此重要的分析信号是被工具取代的活动，而不是保持不变的完成率指标（[[liu-course-integrated-ai-tutoring-rct-2026|Liu 等人（2026）]]）。
- **反馈分析：**[[teaching-feedback-classification-benchmark|反馈分类]]与[[ai-feedback-quality|质量评估]]分析学生收到的反馈。
- **反馈作为关于教学的证据。**一条[[rag|检索增强]]管线把来自四个队列的 6,072 条评分反馈转化为与课程对齐的错误模式，在 89.1% 的记录上与人工审阅者一致，而专家设计的分类法为 74.7%，教学团队随即用这些模式提出了课程修订建议（[[hua-curriculum-aligned-feedback-rag-2026|Hua 等人（2026）]]）。
- **网络分析：**[[misiejuk-cognitive-offloading-prompting-2026|共现网络分析]]与[[epistemic-emotions-collaborative-problem-solving|认识网络分析]]揭示交互模式。
- **隐私张力：**随着分析变得更细粒度与 AI 驱动，[[privacy|隐私]]关注增长。
- **面向学生数据的治理审查框架。**LEAGUE 提出六根支柱——合法性、[[equity-in-ai-education|公平]]、能动性、治理、效用与设计伦理——把 FERPA 与 GDPR 合规当作底线，并建议在模型漂移时定时重估（[[league-ethical-governance-student-data-2026|Varadaraju & Vijayakumar（2026）]]）。

传感器与视线分析是喂养同一批学习者模型的第二类工具家族，借助眼动追踪、脑电、皮肤电活动与心率来估计注意、投入与[[cognitive-load-theory|认知负荷]]（[[sensor-and-gaze-analytics|传感器与注视分析]]）。它的效度与同意问题比痕迹数据更陡峭，因为这些测量是生物特征的，而从身体到心智状态的那一步是一种解释。

**对课程并发建模，而非仅建模序列。**TRACE 给学期中每门课程相同的位置编码，联合预测课程与成绩把成绩预测误差降到 0.1339 MAE——比仅成绩的 transformer 降低 46.4%——在十年机构数据上（[[trace-course-grade-prediction-2026|Savala（2026）]]）。

**交互数据首先是一个表征问题，其次才是一个建模问题。** [[taufer-human-ai-interaction-haidl-2026|Taufer 等（2026）]]把每一次人—AI 交换当作一条结构化记录，携带促成该请求的计算、请求本身、回应、用户的反馈以及随后的执行，而不是当作一条孤立的提示。在一项 35 名学生的部署中，140 对学生—作业配对显示，单看交互次数与成功执行的单元格的相关仅为 r = 0.12，而同一次调用可能是错误恢复、下一步、概念检查或验证，取决于其周围的状态。有 37 对具备访问权限的配对完全没有产生交互，因此日志中 AI 使用的缺席不能被读成需求的缺席。

## 学习分析循环

学习分析被规范地框定为一个循环：学习者活动产生数据，数据被处理成测量与指标，再被翻译为**干预**——而干预又反馈进学习者活动以闭合回路。干预步骤是把分析与单纯监控或预测区分开的东西：没有它，分析描述并标记，却永不改变学习。这个循环是理解 AI 工具（仪表盘、反馈生成器、规定性推荐器）在管线中处于何处、自动化了哪一步的组织框架。

**指标之前的那一步——决定哪些痕迹能操作化一个构念——可以委派，但结论不能。** 名为 DiscoAgent 的 [[agentic-ai|LLM 智能体]]会浏览学习环境及其日志，记录任务要求、脚手架与界面约束，然后为一个构念清单写出指标规范与 Python 实现（[[glandorf-discoagent-context-operationalization-2026|Glandorf et al. (2026)]]）。在六个情境、1,064 名学习者中，它正确回答了专家编排的情境问题中的 92.6%，专家判定其 72 个指标中有 86% 与构念相关，其中 53% 主要由构念驱动。限制在于证据而非情境：58% 的相关指标引发了证据忠实度的担忧，最常见的是痕迹过滤器过窄或过宽，而十位专家对生成代码（在该场次的量表上为 3.6 至 4.2）的信任高于对构念判断（3.2 至 3.1）的信任。

两个编程智能体拿到同一份课程数据与三份规格说明，各自都构建出一个可用的仪表盘，而且两者都添加了一列没有任何规格要求的风险列——在轨、监测与有风险。这一列是在合并六个 CSV 文件的代码中创建的，因此它先于每一张图表存在，而界面审查永远不会遇到设定其阈值的规则（[[bakharia-hidden-inference-agentic-dashboards-2026|Bakharia，2026]]）。

面向学习者的仪表盘的好坏只取决于其触达：在一项香港九年级[[writing-education|写作]]研究中，一个提示分类器达到宏 F1 0.757，46 名学生中约三分之一打开了三个生成式 AI 使用仪表盘，而抄袭与学习导向[[prompt-engineering|提示]]上的组差不显著（[[learning-analytics-genai-secondary-writing-2026|Fong 等人（2026）]]）。

分析可以在学生接触作业之前就审计作业本身。在四个聚焦小组、26 名 STEM [[undergraduate-education|本科生]]的研究中，讨论板[[technology-acceptance-model|被感知的有用性]]跟随的是提示的认知要求而非平台，因此设计回应是一个能对草稿提示分类并提出修改建议的教师仪表盘（[[reding-discussion-boards-tam-ai-analytics-2026|Reding、Gartner 与 Nugent，2026]]）。[[ai-detection|检测]]有着镜像的盲区：把 5,000 多条提示与一个 572 题的题库比对，有 121 条越过了 75 的相似度阈值，人工复核确认其中 74 条为寻求解答，因此逐字抄袭可见，而改写不可见（[[wyszynski-genai-user-input-engineering-statics-2026|Wyszynski、Barry 与 Dosse，2026]]）。

[[qualitative-research|质性]]数据的频率编码是入口而非裁决：在一项有十名参与者的研究中，有些教师把频率编码读作一种有成效的进入方式，另一些则警告它们掩盖了稀有但关键的回应，因此该设计把每个聚合视图都链接回逐字学生文本（[[wordstream-glass-learning-analytics|Nguyen 等人（2026）]]）。

## 从描述到干预

- **证据基础尚非干预证据。**综合四项跨学生、学科、教育者与机构层面的研究，[[learning-analytics-genai-learning-design|Rienties、Divjak 与 Law（2026）]]发现该领域由横断面的、[[self-report-measures|自报]]的、基于话语的与专家判断的设计主导，并呼吁检验因果机制与更长期、分布性结果的干预研究。
- **干预类型不可互换。**一项对 39 项实验与准实验研究的 PRISMA 综述发现，提示（prompts）关联[[self-regulated-learning|自我调节]]与知识结果，线索（cues）关联注意过程，而推动（nudges）关联行为投入，因此干预应按其针对的结果来选择（[[rako-prompts-cues-nudges-systematic-review-2026|Rako、Šimić 与 Rienties，2026]]）。

**一项随机鼓励设计提供了因果锚点。** 在一项针对 ASSISTments 的随机鼓励实验中，[[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|Lim、Heffernan 与 Sales（2025）]]随机提示刚接触该平台的教师在创建作业后查看作业报告。
在 330 位教师的分析样本中（156 位对照、174 位被鼓励；281 位用于增值分析），查看首次作业报告显著提高了下一次作业的完成率（Anderson-Rubin F = 4.092，p = 0.044）——总体上至少提高 2 个百分点。
在少于 44 名学生的班级中，增益至少为 24.5 个百分点（AR F = 7.475，p = 0.007）；而 121,890 份作业中只有 54.0% 的报告被查看，启动与增值结果没有变化。同一平台的数据还承载了该领域最大的闭环评分案例：[[johnson-student-ratings-automatically-generated-questions-2025|Johnson 等（2025）]]分析了 5,214,211 次学生—问题会话，其中点踩（每 1,000 次 2.00 次）追踪的是生成器控制的特征，且学生层面的方差主导了问题层面的方差（BIC 101,572.9 对 123,342.0）。

该领域经历了三个世代：描述性（发生了什么？）、预测性（将发生什么？）与规定性（我们该做什么？）。AI 使能规定性层——直接触发[[feedback|教学干预]]的分析。一个关键前沿是**可操作性鸿沟**：[[sc2r-counterfactual-recourse-educational-2026|SC2R（Le、Abel & Laforge 2026）]]表明，仅预测对决策支持不足，且反事实补救（counterfactual recourse）只有在建议语义可行且机器可检验时才在操作上有意义——受时机、预算、不可变性与可用性经由 SHACL 验证约束，而非仅模型有效。这把该领域从风险分数推向机构真正能实施的推荐，并保留[[human-in-the-loop-ai|人类监督]]。

对规定性层的直接实证检验来自[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等人（2026）]]，他们请三个 LLM 为 4,500 个[[simulating-students|合成学生]]情境推荐支持计划。

一个互补的、以教师为中心的分析如何抵达课堂的检验来自[[mejia-domenzain-ml-findings-teachers-blended-2026|Mejia-Domenzain 等人（2026）]]，他们设计了一个学习分析仪表盘（DashED），在两个混合情境中向教师传达 ML 推导的[[self-regulated-learning|自我调节学习]]画像。他们 100 名教师的研究显示，分析的*呈现*本身是行动的一个障碍：教师系统性地偏好更简单、更传统的图表（条形图、饼图），即使更复杂的设计（如热图）产生更丰富的洞察，且更高的[[visualization|可视化素养]]预测更深、更详细的解释（如更多教师识别时间序列数据中的趋势）。在组间比较上，教师偏好叠加而非并置，偏好全信息图而非显式差异编码。教师提出的行动由所呈现的内容与其[[teacher-role|教师角色]]层级塑造，而非图型——大学教师偏好每周测试与课程级调整，而职业教师提出直接的、个体化的辅导——因此规定步骤既取决于分析如何可视化，也取决于模型。他们的发现是告诫性的：LA 指标与推荐支持之间的相关性大多微弱，跨模型推荐对同一学生分歧剧烈，且支持常被分配给最不需要的人。作者结论，当前 LLM **尚不足以作为大规模学生支持的可靠规定模型**，强化了规定步骤仍需验证、[[llm-training-and-fine-tuning|微调]]与人类监督而非开箱即用的自动化。

分数之后的一步——谁得到支持，以及它是否被分配到需要之处——属于[[student-support-and-success|学生支持与成功]]，它承载着本页规定层所供给的外联、转介与分配证据。

一个诚信结果进入同一预测层。[[akcapinar-ai-cheating-risk-lms-prediction-2026|Akçapınar（2026）]]从[[video-education|Moodle 与视频播放器]]痕迹的前八周预测 AI 辅助作弊风险，以逻辑回归达到 AUC 0.763，并论证该信号恰恰因为它抵达于考试之前而非考试期间而可用。
一条互补的线索针对分析本身的*解释*。[[factria-responsible-institutional-analytics-2026|Marques 等人（2026）]]的 FACTRIA 框架组织了指标背后的偏置因素——管线、机构、课程与人口——而一个[[reflection|反思提示]]聊天机器人把 11 位利益相关者每个案例权衡的子因素从 1.41 提到 3.45（d = 2.15），使他们从直接读法转向条件读法。

- 为反馈而收集的痕迹与为成绩而收集的痕迹是两种不同的行为：一旦学习者知道某条记录可能被评价，他们就会管理它所显示的内容，因此日志度量的既是学习的呈现，也是学习本身（[[nakamura-observability-authenticity-paradox-stem-assessment-2026|Nakamura，2026]]）。

[[lluch-learning-analytics-self-regulation-2026|Lluch Molins 与 Lindín Soriano（2026）]]发现，相较于把同样的信息用于自己的决定，学生更期望教职人员与机构对有风险的分析采取行动——这指向一种期望落差：这类分析被呈现为自我调节的支持。

- **面向家庭的分析是一个独立的利益相关方问题。** 与 16 名[[secondary-education|中学生]]和 10 位[[parents-and-families|照护者]]的设计工作坊与访谈发现，掌握度进度条若不能与一个具体的支持决定挂钩，就几乎无法为照护者提供指引；而学生希望对何时启动照护者的参与拥有控制权（[[borchers-family-learning-analytics-homework-2026|Borchers 等，2026]]）。因此同一个进度信号对一位家庭成员支持的是监测，对另一位支持的是目标修订——这是一个可行动性问题，而不是可视化问题。

## 方法与网络分析

网络方法是学习分析的核心：[[network-analysis|转移网络分析（TNA）]]建模学习者行动的时间序列（如[[conversational-ai|聊天机器人]]支架写作中的修改与聊天循环），而[[network-analysis|认识网络分析（ENA）]]映射代码/构念如何在活动中共现——二者共同揭示学习的*过程*与学习者[[student-ai-interaction|AI 交互]]，而非仅其结果。（[[penny-transition-network-analysis-efl-writing-2026|Woollaston 等，2026]]）（[[tracing-genai-literacy-interaction-patterns|Chen 等（2026）]]）

- **在自主导向的建模中聚类点击流。**[[an-goel-self-directed-modeling-2026|An、Hammock 与 Goel（2025）]]把[[pedagogical-patterns|活动序列]]分析、层次聚类与马尔可夫链模型结合在 315 名在线学习者（他们在 VERA 中构建了 822 个生态模型）的点击流上，把九个细粒度的、基于转移的行为簇蒸馏为三个更广的模式（观察、建构、探索）。他们的工作证明，序列分析与马尔可夫链建模结合，可以在完全没有人口或情境数据的[[self-directed-learning|自导向]]任务中发现有意义的行为。
- **汇总相关高估了痕迹能预测的东西。**在 424 名大学生浏览会话的 576 种模型配置中，跨任务汇总的相关比任务内相关中位数高出 0.169，因此一个高的汇总相关排序的是学生面对的是哪项任务，而不是该学生做得如何（[[konca-digital-traces-critical-online-reasoning-2026|Konca 与 Mehler（2026）]]）。

- **LA 与生成式 AI 以不同方式塑造学习设计（2026）。**[[claassen-learning-analytics-genai-learning-design-2026|Claassen 等人（2026）]]用 ENA 比较 11 个教师焦点小组中学习分析与[[generative-ai|生成式人工智能]]如何影响[[learning-design|学习设计]]决策。LA 的讨论集中于情境信息、课程级设计与创造性[[problem-solving|问题解决]]（LA 用于诊断投入与定位支持），而生成式 AI 的讨论集中于[[assessment|评估设计]]与面向学生[[self-determination-theory|自我决定]]的设计（生成式 AI 用于构思与评估开发）。情境与[[creativity|创造力]]在两者中都是核心——提醒分析只在[[pedagogy|教学]]语境与教师自主之内为设计提供信息。
- **当构念是社会性时，言语胜过融合，且最佳来源因构念而异。**与其最大化模态，一项 LAK26 对[[collaborative-learning|协作]]建模片段上五种特征配置的比较发现，纯文本嵌入整体最强（平均 ROC AUC 0.650，95% CI 0.615 至 0.685），高于文本加日志（0.613）与文本加日志加情境窗口（0.623）。日志单独为 0.526，对一个社会性构念接近随机，然而它们是改善反思检测（0.5862）的唯一来源，而计划则取决于周围的言语而非环境痕迹。特征选择是关于构念的主张，而非预算决策（[[zhang-llm-detection-ssrl-collaborative-modeling-2026|Zhang 等，2026]]）。
- **行为痕迹不是认知状态的度量——对特殊需要学习者尤其如此。** [[vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026|Vasileiou 等人（2026）]] 警告说，交互痕迹（任务时间、重复错误、[[help-seeking|求助]]、不规律的进度）可以帮助教师定位学习者需要支持之处，但并不是内部状态的透明度量：反应迟缓可能反映仔细思考、语言加工、分心、不可及的设计或技术困难。"算法不应仅凭行为数据推断执行功能缺陷或诊断状态"——分析作为专业评估和与学习者对话中的一种信息来源才是站得住脚的。
- **设计分析：挖掘计划的活动序列而非痕迹（2026）。**[[learning-paths-patterns-learning-design-2026|Divjak、Svetec 与 Horvat（2026）]]把马尔可夫链与序列模式挖掘应用于一个开放学习设计工具中 554 门课程计划的 29,064 项教与学活动的*设计*序列。转移矩阵在评估到讨论处达到峰值（0.332），自转移主导练习（0.317）与习得（0.292），最强的连续规则是习得到评估到练习到练习（置信度 0.743，提升度 1.449），而最频繁的四步路径是习得、练习、练习、评估（120 次出现）。讨论与评估是最可达的类型，而生产最远且最零散。该研究提醒，学习分析不必始于 LMS 痕迹：设计时数据可以在任何学生到来之前暴露一门课程的教学语法，尽管作者强调与翻转、探究本位或[[project-based-learning|项目本位]]设计的相似并非意图的证据。
- **自我解释的蒸馏 LLM（2026）：**一个两阶段管线把一个黑箱学习分析估计器及其事后解释蒸馏成一个小的、开放权重的[[llm|大语言模型（LLM）]]，它同时返回个体级估计与自然语言解释。一项忠实性优先的审计评估叙述是否与它们所描述的归因匹配；[[simulation|模拟]]显示近乎无损的恢复（r > .90），以一位先知导师（oracle mentor）为前提，为分析提供了一条更透明、可部署的路径（[[distilling-self-explaining-lm-learning-analytics-2026|Pan (2026)]]）。
- **LA 本位教育干预的使能者（2026）。**[[learning-analytics-to-educational-interventions-2026|Svetec、Divjak 与 Kadoić（2026）]]经 Delphi + AHP + SNAP 识别并排序了可信 LA 本位教育干预的七个使能者：[[governance|机构]]战略取向、教学性及其他[[research-methods-aied|研究]]基础、可用资源、教学性支持、伦理与数据治理、利益相关者参与与质量保证。机构战略取向排名最高（且对其他使能者影响最大），可用资源次之。[[trust|可信性]]（伦理合规、透明/无偏见算法、教学有效性）被框定为前提，缺此则 LA 本位干预无意义。
- **LLM 交互深度预测任务质量但不预测回忆（2026）。**[[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris（2026）]]把回合级 LLM 对话遥测（深度/体量/节奏）链接到[[learning-gains|学习结果]]：寻求解释的"深度"独立预测了被标记的任务质量（β = 6.27），但不预测即时回忆——这是细化驱动的理解与提取驱动的巩固之间的分离，对 LA 中如何测量与评估[[llm|大语言模型（LLM）]]交互有影响。

- **共享的交互单位缺失。**在来自 33 项研究的 46 个分类中，没有共享的元特征——相似的标签命名不同现象——因此该综述提出*交互片段*（interaction episode），一个目标导向的有界交换，作为把对话与技能习得相关联的单位（[[student-llm-interaction-taxonomy-review-2026|Borchers、Jansen 与 Weidlich（2026）]]）。
- **模拟协作话语以供学习分析。**[[llm-agents-collaborative-problem-solving-simulation-2026|Fang（2026）]]用微调的、参与者特定的 LLM 智能体再现协作问题解决对话，经认识网络分析验证（ENA 距离 0.17，置换 p = 0.65）。该方法为学习分析研究者提供了一条可扩展的方式来生成真实的协作话语，以研究交互动态、轮流与主题代码轨迹，而无需收集新的人类数据。
- **开放、可复现的数据与就绪痕迹的分析。**[[astra-multi-agent-tutoring-benchmark-2026|ASTRA]]发布了一个合成[[benchmark|基准]]，带就绪痕迹的 schema（N=540；360 个会话；1,440 个片段），用于分析协作编程中的交互与参与平衡。日志与痕迹数据是本领域文献中[[self-report-measures|自报]]的天然制衡：同一构念常被测量两次，一次靠问、一次靠观察，而两者不总是一致。另有一个带 SHAP 分析的探索性 ML 框架，识别了与大学生预期学业 ChatGPT 使用最相关的学习相关构念，优先[[explainable-ai|可解释性]]（[[determinants-chatgpt-use-higher-education-2026|Verma and Kumar (2026)]]）。
- **可复用的分析基础设施，仅在内部验证（2026）。**[[a4l-analytics-pipeline|Bai 等人（2026）]]通过改变配置值而非代码复现了佐治亚理工三个 AI 助手的已发表发现，尽管该主张依赖对既有单机构数据集的重分析，且那一次能力扩展由内部人完成。

## 关联

学习分析连接到[[knowledge-tracing|知识追踪]]（核心分析）、[[formative-assessment|形式性评估]]（分析驱动的评估）、[[student-modeling|学习者建模与自适应教学]]（分析所填充的学习者表征）、[[privacy|隐私]]（[[ethics|伦理]]约束）与[[edtech-platform|教育技术平台]]（分析的部署处）。由于规定性分析日益在[[simulating-students|模拟学习者]]上被评估——合成学生队列在受控测试中替代真实队列——学习分析也连接到学生模拟。它是[[learning-environments-as-systems|作为系统的学习环境]]所汲取的传统之一，而它所闭合的循环，正是那种立场要求与上一层级对齐的循环。

- **仪表盘使什么可见，决定教师对什么行动。**[[ai-supported-lecturer-decision-making-2026|Köroğlu 等人（2026）]]综述了 27 项实证研究（2016–2025），跨八种决策类型建立了 AI 支持的讲师决策的社会技术分类法：教学、课程、评估、反馈、学习环境、情感、行政与伦理。学习分析仪表盘是最常被报告的系统，而编码显示支持集中于行为文本与日志数据能告知的教学、反馈与评估决策上，而情感、伦理、课程与学习环境决策很少被支持。作者把这解读为一种注意效应而非能力限制：因为系统使行为学生数据可见且可操作，动机、[[metacognition|元认知]]、情感与环境关注就落在数据邀请讲师考虑的范围之外。

- **把 AI 分析转化为课堂话语本身就是一种教师技能。**在四节中学[[math-education|数学]]课中，一位教师的 47 次全班组织与把仪表盘输出转化为集体论证，通过选择与排序学生的理由，该研究命名了四种反复出现的类型（[[ai-integrated-math-argumentation-teacher-noticing-2026|Lee、Park 与 Lee（2026）]]）。

- **减轻教师负担的分析，不等于减轻学习者负担的分析。** 在一项覆盖 23 项 AI 在[[embodied-learning|具身学习]]中应用的综述里，40 个角色标签中有 62.5% 是评估动作、轨迹或制品的感知角色——这些工作原本落在教师身上——作者告诫，教师工作量的减少不应被读作学习者负担的减少。他们的理由在于这类编码所能显示的东西本身有边界：记录一个系统执行的功能，并不能说明它对学习者的效应，因此角色频次无法判定该系统是卸载了认知还是深化了它（[[kim-ai-embodied-learning-review-2026|Kim 与 Han（2026）]]）。

- **学习系统壁垒：日志数据无法跨平台泛化。** MATHia、i-Ready 与 IXL 即便对"一次尝试""一条提示"这类基本构念也各有不同的定义，因此模型无法在它们之间迁移。一项进行中的工作从视频一侧回应这个问题：一条 Gemini 管线把辅导屏幕录制蒸馏为单一剧本式转录，并与原生的 MATHia 日志对齐作为真值。视频能恢复而任何单一数据流都做不到的东西：白板[[scaffolding|支架]]、外部工具中静默的计算器工作，以及被原生日志归为"无所事事"的屏幕外情境。开放的挑战仍在于时间锚定、时钟漂移，以及把平台事件与其他学习过程分离开。（[[thomas-breaking-learning-system-wall-2026|Thomas (2026)]]）
- **交互日志可能输给一个常数基线。**来自 16,851 次 LLM 辅导交互的学期级特征，只比作业分数的中位数预测器好 0.114 分，且该区间跨越零，误差的 62.1% 落在最低四分位（[[llm-tutoring-interaction-predictive-value-2026|Dong 等人（2026）]]）。

过程级仪表化是描述层向下的下一步。[[pulla-parsons-problem-tool-2026|Prol 等人（2026）]]扩展了一个[[open-source|开源]] Parsons 问题平台，把每一次块的放置、移除与提交记录为时序痕迹，把每次提交与逐块正确性着色和尝试历史配对，并可选地把痕迹穿过一个为教师审阅标记复发困难模式的[[llm|大语言模型（LLM）]]管线。在 68 名高年级 Java 软件设计课学生与 36 名 Python 入门课学生的分析中，浮现出同样的三个困难——选错异常类型、用 `return` 替代 `throw`、控制流顺序错误。正确性与尝试计数无法暴露这些，因为它们回答的是*安排是否正确*而非*过程是什么*。AI 充当[[teacher-role|教师]]的解释者而非学生的评分者，其输出被框定为关于一个班级困难的可审阅假设，而非一个分数。

仪表盘与早期预警系统集中了[[automation-bias|自动化偏见]]的风险：一个标记断言了一项判断，而人可能因为该标记存在而接受它，而不是因为它被核查过。

在[[multimodal|多模态]]指标保持不变、仅加入叙事性解释的情况下，职前教师的解读（η² = 0.166）与意义建构（η² = 0.220）都有提升，而可行动的转化没有变化——瓶颈在解释层，而不在数据（[[liu-teaching-analytics-dashboard-2026|Liu 等，2026]]）。

**当教师能改动学生的作业时，仪表盘才改变实践。** 三位中学数学教师在同一任务上使用同一个交互式仪表盘，且每次都遵循同样的顺序——查看提交、干预、提示反思——却朝向不同的目的：集体核实、学生主导的检验，以及教师主导的验证（[[rohana-touma-dashboard-formative-assessment-mathematics-2027|Rohana-Touma 与 Olsher（2027）]]）。把他们的实践与寻常分析区分开的是可编辑性。教师可以改动学生的提交——在一幅意在显示方正性的图上加一个矩形——再把它投射回去，从而把一次学生推理的展示变成全班必须回答的反例。一个只可视化推理的分析层，把干预留给教师能即兴发挥的任何东西。

## 实践启示

- 在依据一个风险旗标行动前，教师可以先问是哪条规则产生了它，因为一个编码智能体把旗标插在了每张图表之前，而一次审查从未达到其阈值。
- 管理员可以要求查看进度模型在训练之后收集的数据上的准确度，因为回顾性拟合会粉饰一个必须预测下一学期的仪表盘。
- 教师可以让基于百分比的摘要与其统计的评论保持一次点击之遥，因为频数表会遮蔽罕见但后果重大的回应。
- 教学设计师可以让教师在屏幕上改动一份提交并把它作为反例返回，因为只展示推理的仪表盘把干预留给了即兴发挥。
- 管理员可以在检查校准后为各机构设定早期预警阈值，因为联邦风险模型保持了排序而概率估计发生漂移，一个固定截止值无法通行。
- 管理员可以先制定分析战略再购买仪表盘，因为机构导向在可信干预的促成因素中排名高于资源。

## 常见误解

- **"知识状态估计的效度会从数据中继承。"** **把题目链接到属性的 Q 矩阵是一个假设，而非数据**：**918 道分析题中有 14 道**的条目被拒，意味着这一映射本身需要裁定。验证映射是一个步骤，而不是例行公事。

- **用命名的学习策略来读取点击流的 LLM。** [[radmehr-clicksight-clickstream-learning-strategies-2026|Radmehr 等（2026）]]搭建了一条[[llm|LLM]]管线，在学生痕迹中定位某一策略的证据、判断其遵从程度，并引用判断背后的行动；在一个更难的模拟中总体质量达到 0.735，而平铺基线为 0.704。

- **"分析必须依赖点击流痕迹。"** 在成果导向教育（OBE）之内，知识状态可以**直接从 LMS 交互与达成数据追踪课程成果**来估计，借助 OBE 亲和映射：机构记录本身就提供了信号。
- **"没有行动窗口的预测也是有用的。"** 进度预测只有在**可解释且配有行动窗口**时才最可用：[[zhang-ml-student-progress-programming-2026|Zhang、Jeffries 与 Koprinska（2025）]]预测模块级结果，这是导师能够据以行动的形式，而不是一个原始分数。

语义分析只有在类别定义得足够严密可供评分时，才评分得了推理。在一个 90 名学生的五小时 AI 伦理模块中，人工编码者在 1,094 个意义单位上达到 Krippendorff α = 0.82，而人在回路的分类器在 17 个议题与解决方案类别上达到宏 F1 = 0.83 [0.78, 0.87]，在最小的类别上降到 0.68（[[wang-yi-semantic-learning-analytics-moral-reasoning-2026|Wang 与 Yi（2026）]]）。单组前后测设计无法把观察到的增益归因于该模块。
