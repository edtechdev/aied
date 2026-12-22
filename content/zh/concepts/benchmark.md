---
title: 基准
created: "2026-08-09T16:52:03-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
technology: [generative-ai, llm]
assessment: [assessment]
connected_faqs: [reporting-interpreting-aied-research, checking-whether-educational-ai-works, choosing-and-testing-educational-ai-models, making-simulated-students-behave-like-learners]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation, benchmark]
translation_of: concepts/benchmark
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [ai-ed-evaluation, bias-mitigation, human-in-the-loop-ai, formative-assessment, knowledge-tracing, generative-ai, automated-essay-scoring]
connected_articles: [tutor-case-bench-challenging-behaviors-2026, standardized-assessment-llm-english-proficiency-2026, omniphys-multimodal-physics-benchmark-2026, assessment-latent-structure-human-llm-2026, cdpk-pedagogy-benchmark-llms, jeon-isd-agent-bench-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, authentic-products-authenticated-processes-2026, llm-cognitive-diagnosis-handwritten-math, educlaw-bench-pedagogical-llm-agents-2026, responsible-assessment-ai-era-stanford-2026, anvil-ai-educational-animations, icle-plus-plus-essay-scoring, teaching-monster-pck-benchmark-2026, cfes-p24-multimodal-slide-auditing-2026, diagramir-educational-math-diagram-evaluation, eeg-familiarity-automated-assessment-2026, algorag-rag-theoretical-cs-education-2026, muse-vlm-artistic-image-benchmark-2026, studentbench-ai-human-tutoring-gre-2026, bloom-classifier-ai-assisted-questions-2026, llm-benchmark-secondary-science-topics-2026, llm-tutor-pedagogical-metric-degradation-2026, nkrumah-ai-skill-extraction-engineering-2026, yu-cc-eval-tcsol-benchmark-2026, chowdhury-geodial-multimodal-tutoring-dataset-2026, jia-castle-student-tailored-safety-2026, sun-rubric-spans-short-answer-scoring-2026, schorr-human-llm-disagreement-learner-intent-2026, pal-dice-intervention-necessity-tutoring-2026, edgell-l2-bench-second-language-evaluation-2026, yacobson-benchmarking-standard-chemistry-exams-llms-2026, kachroo-different-students-different-physics-teacher-2026]
connected_resources: [gradebench, raid-benchmark-leaderboard, fab-ai-benchmark-leaderboard]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **基准（benchmark）** — 用于测量 AI 模型在教育任务上表现的标准化测试套件与评估框架。基准使跨模型与跨方法的可复现比较成为可能，对评估教育中 AI 系统的可靠性、公平性与 [[pedagogy|教学]]质量至关重要。

## 值得思考的问题

- 基准是测量 AI 模型在教育任务上表现的标准化测试套件。阅读之前，你认为多数 AI 基准实际测的是什么——而它为何可能与一个好导师所需要的东西不同？
- 一个教学法基准测试的是教学知识——[[teacher-role|教学]]策略、考核方法、特殊教育教学法——而非内容知识。为何一个把学科掌握得极好的 AI 仍可能教不好它，而一个忽视教学法的基准为何会漏掉这一点？
- 这里有一条 [[research-methods-aied|方法论]]教训：你如何验证一个基准，会剧烈改变结果，朴素的验证所报告的表现远高于严谨的、试验独立的方法。模型开发者或厂商可能如何被诱惑去把验证设计得好看，而你又如何识破？
- 基准表现常常不能迁移到真实世界的效用。你能想出一种 AI"赢"了基准却在真实课堂失败的情形吗——而这道落差告诉你，单靠基准分数有什么局限？
- 基准设计本身可以编码或放大偏见。如果一个基准由某些任务、某些语言、来自某些人群构成，它最终测量的是谁的学习——又忽略了谁的？

## 引言

基准是 [[ai-education|AI 教育研究]]的证据基础。它们提供标准化的数据集、任务与指标，使研究者能比较模型、追踪进展、识别失效模式。在研究中，基准出现在多个领域：
- **[[cstutorbench-slm-tutors|CSTutorBench]]** 评估用于 CS 辅导任务的小型语言模型。
- **[[anvil-ai-educational-animations|ANVIL]]** 把 AI 生成的教育动画与人类制作的替代物做基准比较。
- **[[teaching-feedback-classification-benchmark|教学反馈基准]]** 评估 [[ai-feedback-quality|反馈质量]]分类的跨语言迁移。
- **[[cdpk-pedagogy-benchmark-llms|教学法基准（CDPK + SEND）]]** 测试教学知识——教学策略、[[assessment|考核方法]]与 [[special-education|特殊教育教学法]]——而非内容知识，并在 97 个模型上报告了一条成本对准确率的"价值前沿"（多数通用基准测内容知识；教学法是一个独特的、对教育至关重要的维度）。
- **[[jeon-isd-agent-bench-2026|ISD-Agent-Bench]]** 在 25,795 个教学设计情境上基准测试基于 [[llm|大语言模型（LLM）]] 的 [[learning-design|教学设计]]智能体，显示扎根于经典 ISD 框架（ADDIE、Dick & Carey、快速原型）的混合智能体优于纯理论或纯技术——这是一项对 [[agentic-ai|智能体式 AI]]在教育中的设计有直接含义的基准结果。

- **[[tutor-case-bench-challenging-behaviors-2026|TutorCaseBench]]** 把导师评估置于有文献记录的案例之上，而非模拟画像：来自特殊教育与教育心理学案例的 923 段对话，其中 11 个模型中最强的一个在 55.8% 的开放式案例中匹配了一项有文献记录的干预。

- **学习者适配作为一条显式的基准判据。** Teaching Monster Challenge 为适配一个指定的学习者画像打分，但其自动 LLM 评判只分离出一条弱尾——顶层系统得分接近其上限，且其排名与人群偏好不一致（Spearman ρ = −0.17）（[[teaching-monster-pck-benchmark-2026|Lin et al.（2026）]]）。

## 基准在 AIED 中为何重要

基准与 [[ai-ed-evaluation|人工智能教育评价]] 和 [[assessment-validity|评估效度]] 相连——没有严谨的基准，关于 [[intelligent-tutoring|AI 辅导]]有效性的主张就不可验证。它们还与 [[bias-mitigation|偏见缓解]] 相交，因为基准设计可以编码或放大偏见。基准表现与真实世界效用之间的张力在多篇文章中被探讨，连接到 [[generative-ai|生成式人工智能]] 应用中的 [[transfer-of-learning|学习迁移]] 关切。

- **诊断类基准暴露证据上的过度自信。** 在 [[llm-cognitive-diagnosis-handwritten-math|MathCog]] 中，全部 18 个受评 LLM 在 3,036 条教师标注的手写数学判定上的宏 F1 均低于 0.5，过度归因证据强度并编造证据引文，作者用 OverAttr 与 FalseAttr 指标量化了这些失败。
- **当失效的是指标而非系统：** [[algorag-rag-theoretical-cs-education-2026|AlgoRAG]] 在全部 179 道理论 [[cs-education|计算机科学]]考题上得 BLEU-4 = 0.0000，而一个六判据的教学[[rubrics|量表]]给出 0.7620，因为逻辑上等价的证明在记法、变量名与证明策略上惯常不同。零分更多说明 n-gram 重叠，而非答案质量，这是反对把表层指标当作形式化领域 AIED 系统头条数字的一般性论证。
- **构念层面的反事实基准。** CFES-P24 把多媒体学习原则表达为确定性的、可逆的幻灯片变换，以审计 MLLM 是否响应特定的教学设计构念，而非产出看似可信的整体评分。一次冻结试点显示，构念识别（操作、原则、修复、证据定位）为 8/8，而比较性判断（方向 6/8）与严重度校准（0/8）失败——主张分层记分卡胜过综合分数。([[cfes-p24-multimodal-slide-auditing-2026|Ma, 2026]])
- **把[[hallucination-risk|幻觉]]与能耗放进评估，而非只有准确率。** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al.（2026）]]把幻觉按检索到的开源许可片段做蕴含式评分（与专家判断 κ = 0.76），并记录每次查询 1.8 mWh，其消融把检索排在第一：一个不带检索的本地 LLM 得 52.3%，低于 55.4% 的 TF-IDF 基线。
- **在生成内容上，验证可以胜过判断。** [[diagramir-educational-math-diagram-evaluation|Kumar et al.（2025）]]把生成的数学图表回译为一个受模式约束的中间表示，并运行确定性规则检查，与人工评分者的一致率（Cohen's κ 0.48–0.56）高于 LLM-as-a-Judge（0.39–0.47），并让一个小模型以 10 倍低的成本达到最佳评判者的水平。
- **生理学基准中的试验独立评估。** [[eeg-familiarity-automated-assessment-2026|Nanayakkara 与 Halloluwa（2026）]]为基于 EEG 的熟悉度预测基准测试了 15 个 ML/DL 模型，并显示验证方案的选择剧烈改变头条结果：标准分层交叉验证允许时间泄漏，报告高达 0.9853 F1，而试验独立的 Group K-Fold 验证把峰值降到 0.6038 F1。其教训——时序/泄漏感知的评估对可信的教育基准至关重要——延伸到 EEG 之外，适用于任何使用序列或时间结构数据的基准。
- **分布偏移是泄漏之外的第二条基准轴。** 一个同时报告分类器分布内分数与其迁移分数的基准，报告的是两个不同的量。一个 Bloom 层级分类器在其精编题库上维持 macro F1 0.88，在两套 [[automated-question-generation|AI 生成题集]] 上落到 0.48 与 0.20，而在带标注的分布外数据上重训恢复到 0.82，于是单一的分布内排行榜数字高估了部署后工具的实际表现（[[bloom-classifier-ai-assisted-questions-2026|Castanares et al.，2026]]）。
- **评分规则结构是评分基准的一条迁移轴。** RUSPAN 在一次遍历中为所有评分规则层级打分，并遮蔽各评分规则片段使它们不能相互注意；没有这个遮蔽，当语言与评分规则结构同时变化时，表现会下降。在 PT-ASAG 上，遮蔽模型恢复了持续的增益，显示一个评分基准的迁移既取决于语言，也取决于评分规则的措辞（[[sun-rubric-spans-short-answer-scoring-2026|Sun 等（2026）]]）。
- **一个为测试跨语料迁移而建的语料。** ICLE++ 为议论文标注整体分与十项特质分，以暴露 [[automated-essay-scoring|AES]] 研究对 ASAP 的依赖——其限时的、仅母语者的作文把长度与质量混为一谈；在特质标注上训练的模型比仅在整体分上训练的模型跨语料迁移更好（[[icle-plus-plus-essay-scoring|Li & Ng，2026]]）。
- **一个以人为常模的基准，可能对 LLM 测的不是同一个构念。** [[assessment-latent-structure-human-llm-2026|Strugatski et al.（2026）]]比较了人与[[multimodal|多模态]] LLM 在一份[[chemistry-education|化学]]诊断与一项[[quantitative-research|定量]]推理考试上的反应结构；LLM 与人之间的因子一致性低于人–人基线，平行分析保留出不同的因子数。
- **可靠性是一条基准轴：重复运行与跨模型一致性把可解题与模型特异题分开。** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau 与 Heffernan（2025）]]让六个模型各自在 376 道需要图像输入的数学题上运行三次，并发布了共识测试台。
题目层面的运行稳定性保持在 79.0%–85.4% 的一致率，跨模型族的平均两两 Cohen's kappa 为 0.54，而六个模型都在多数正确下解出的 76 道题（“金标”）加上 3/3 解出的 61 道题（“超金标”）成为可复现的基准子集——单次运行的准确率是部署决策的薄弱依据。
- **一个基准的人类参照本身就是一个可靠性估计。** 在一项学习者意图标注基准中，两个零样本 LLM 的一致度接近人类—人类水平（κ 0.67 对 0.73），但它们与人类参照的一致度仅为 κ ≤ 0.53；驱动分歧的是模糊性与相互竞争的解释，而不只是模型错误（[[schorr-human-llm-disagreement-learner-intent-2026|Schorr 等（2026）]]）。
- **视野（horizon）是一条基准轴，而非细节。** [[educlaw-bench-pedagogical-llm-agents-2026|Lee et al.（2026）]]把一个[[pedagogical-agent|导师智能体]]放进与一个[[simulating-students|模拟学习者]]持续 30 天的关系中，发现每个适配器都在第 5–10 天前触顶，没有一个适配器在超过一个基础模型层级上引领学习增益，且五个评分轴大体相互独立。
- **一个与人类导师对照、而非与排行榜对照的辅导基准。** StudentBench 把 2,383 名成人随机分配到 AI 辅导、真人专家辅导与一个视频对照组，使用新写的 GRE 题目，发现汇总后的 AI 辅导在统计上与人类辅导等价（p=.015），并高出对照 5.5–6.9 个百分点。其教学质量排行榜由 2,028 次专家两两比较构建，排名的是教案与会话行为，而非学生学了多少（[[studentbench-ai-human-tutoring-gre-2026|Northcutt et al.（2026）]]）。
- **审计基准本身如今已是一项独立的研究贡献。** 三项 2026 年的产物把基准工作推过了排行榜聚合。EduFair-Bench 固定一个模拟学生、改变人口学属性，把辅导基准变成一次公平性审计，带回合级教学指标（[[edufair-bench-pedagogical-fairness-llm-tutors-2026|Zhao et al. (2026)]]）。GeoVAD-Bench 诊断中间视觉建构——感知、辅助线质量、利用——而非 600 道 [[math-education|几何]]题上的最终正确性（[[geovad-bench-visual-chain-of-thought-geometry-2026]]）。对六个 [[physics-education|物理]]基准的专家重新评分，量化了这类分数携带的误差：被审计的拒绝中 57.20% 是题目缺陷，38.00% 是评分者错误，只有 4.80% 是真正的模型失败（[[frontier-models-physics-benchmark-audit-2026|Ansari (2026)]]）。三者共同论证：一个基准分数应始终连同它自身被审计过的误差预算来读，这与 [[assessment-validity|评估效度]] 对课堂工具所要求的同一门纪律。
- **安全基准可以把学生画像纳入构念。** CASTLE 包含 92,908 个双语场景，横跨 15 个风险领域与 14 项学生属性，而全部 18 个受评模型在其平均安全度量上得分低于 5 分中的 2.5。因此同一个答案可能对一个学习者安全、对另一个有害，所以一个一般性的安全分数并不确立针对学生的安全（[[jia-castle-student-tailored-safety-2026|Jia 等（2026）]]）。
- **基准可以跨资源与年龄情境审计表现。** L2-Bench 在一套经效度验证的能力分类法上给第二语言学习设计任务打分，再按资源水平与学习者年龄的组合作交叉表。若干模型在低资源任务与较年轻学习者上得分更低，而每个模型都违反了普遍标准，如文化敏感性、CEFR 级别、资源意识或数据隐私；负面标准容易被一个聚合分数隐藏（[[edgell-l2-bench-second-language-evaluation-2026|Edgell 等（2026）]]）。
- **会话层面的基准需要匹配的问题变体。** DICE-Bench 配对 10,273 个简单、来源与困难变体，保持相同的数学技能，然后在共享的轮次预算下为成功、轮数、过度干预与不安全接受打分。这一设计使克制变得可测量：一个经过校准的行动策略把过度干预从 0.420 降到 0.028，同时比 SocraticLM 更经常解出全部三种变体（[[pal-dice-intervention-necessity-tutoring-2026|Pal 等（2026）]]）。
- **把标注与问题生成解耦，作为一种建构范式。** 多数基准为每个条目或图像构建任务专属的问题–答案对，这使扩展到新任务昂贵、使数据难以跨任务复用，并对问题形式与复杂度只留有限控制。MUSE 颠倒顺序：把每件艺术品一次性标注为一份可复用的、关于其视觉与语义内容的结构化表示，然后由预定义的生成规则实例出 12 项任务，于是一张图产出一个多视角评估实例，难度与格式被当作显式设计变量，而非副产品（[[muse-vlm-artistic-image-benchmark-2026|Zhu (2026)]]）。其相关性证据是该设计的第二重论证——12 项任务测量相关但不冗余的能力（Jigsaw Puzzle 与多数其他任务弱相关，ρ = 0.25 到 −0.10），而在六个外部基准上，通用多模态分数不均匀地迁移到艺术性教育图像（BLINK Jigsaw 对 MUSE Jigsaw ρ = −0.20），这是反对把任何单一聚合分数读作教育相关能力代理的构念覆盖论证（[[muse-vlm-artistic-image-benchmark-2026|Zhu (2026)]]）。
- **多模态产出生成是多数基准遗漏的那条轴。** [[omniphys-multimodal-physics-benchmark-2026|Chen et al.（2026）]]给 15,246 道从[[secondary-education|初中]]到[[higher-ed|大学]]的物理题与 19,850 张图像评分，含一个图表编辑子集：合成或编辑结构化物理图被证明比答题更难，领先模型严格掌握率仍低于 70%。
- **K-12 科学覆盖与饱和问题。** 一个 NGSS 对齐的[[secondary-education|中学]]科学基准（1,078 + 1,150 个合成条目，三评审验证）发现九个开放权重模型单次准确率高于 90%，而经典题目统计却显示高难度值与低区分度：模型大小不预测表现，作者追问这份试卷是否太容易（[[llm-benchmark-secondary-science-topics-2026|Schroeder (2026)]]）。这是"把基准自身的题目统计与排行榜并读"的领域特定案例。
- **一个平凡基线与 IRT 真值，作为对头条准确率的检验。** [[worden-foundationalassist-knowledge-tracing-dataset-2026|Worden et al.（2026）]]从 1,722,169 次 ASSISTments 互动构建 FoundationalASSIST，保留题目文本与学生真实回答，把[[knowledge-tracing|知识追踪]]任务对一个 51.3 百分比的"总是正确"基线评分，并依据在同一数据上拟合的二参数 IRT 估计来读模型能力。四个前沿模型只比平凡基线高约五个点（最佳 56.2 百分点），在判断题目区分度上低于随机，而且——一个为此目的而建的基准能看见的失败——在正确答案上预测正确率 85.4%，在错误答案上只有 12.6%，所以它们的表面技能是乐观偏误。
- **评分者的配置本身就是一个变量。** [[llm-graders-computer-science-exams-2026|Habibullah et al.（2026）]]在一场双评的 570 人考试上扫过 171 种评分配置，发现一段简短的"严格评分者"前言把 17 个开放权重模型中的 14 个推出评分带，然后在一场独立的 1,038 人考试上用 162 种配置复现，结果复现了脆弱性但未复现其方向。最佳配置（MAE 1.64/35，低于人工评分者相互之间达到的 2.61/35）因此并不证明 LLM 评分可行——不过一个在汇总人工标签上训练的 LoRA 适配器，把五个小模型带到与人类持平，同时几乎抹去了画像敏感性。
- **约束语料，使能力主张可归因。** [[li-littlelearner-pedagogically-controlled-knowledge-exposure-2026|Li et al.（2026）]]把 FineWeb-Edu 过滤为 880 亿 token 的美国 K–5 材料，并从头在其上训练一个 5B 模型，然后通过行为探针而非分数检查接缝：在 Beyond-K–5 段落上的保持接近零，在 Beyond-K–5 的 Jeopardy 条目上崩塌，即便在 pass@1024 下解出的 Grade 8 MathCAMPS 题也少了一半以上。因为先前暴露是已知的，在扩展、[[llm-training-and-fine-tuning|后训练]]或上下文示例之后出现的能力便可归因于干预；作者还报告，这条界线不是人形塑造的，因为模型有时在一项下游技能上胜过人类，却在它的先决条件上失败。
- **评分规则是仪器的一部分。** [[crediting-assisted-work-inflates-mastery-2026|Srivastava（2026）]]在相同的 ASSISTments 2012–13 事件序列上运行四种知识追踪更新规则，只在它们如何为提示辅助行打分上不同，并把比较置于一道栅栏后预注册，这道栅栏在注册文件出现之前扣下确认一半的学生。把任何完成都计分，仅略胜过一个技能–难度常数（985,813 个被评分事件上的合并 AUC 0.604 对 0.595），并把 93.9 百分比的"学生–技能"对宣布为已掌握，而按"把辅助行读作失败的首次尝试"的规则则为 72.8 百分比（0.658）——一般教训是：掌握标签由证据规则定义，而非由日志定义。
- **把模型能力报告为一个校准过的水平，而不仅是准确率。** [[standardized-assessment-llm-english-proficiency-2026|Min et al.（2026）]]把 624 个专家标注条目映射到具名熟练度水平上，使用 2,050 条学习者回答，发现前沿模型超出校准后的天花板——一个百分比会隐藏的限度。

- **一条评分规则可以被它所训练的模型钻空子。** 一个通过重复同一个最佳决策来最大化的[[adaptive-learning|适配性]]指标显示，基准设计应公布 argmax、把适配性作为差值评分，并报告高于随机的基线（[[llm-tutor-pedagogical-metric-degradation-2026|Domínguez Figaredo 与 Fernández De la Cruz, 2026]]）。

匹配规则是测量本身的一部分，而且它的影响并非边际性的。[[nkrumah-ai-skill-extraction-engineering-2026|Nkrumah 及其同事（2026）]]把 11 种配置——嵌入模型、[[generative-ai|生成式]] LLM 方案与一个 ReAct 智能体——对照一个经 ESCO 标注、含 1,696 项金标技能的 926 份招聘样本基准打分，然后通过一条八层匹配流水线重新打分。这条流水线从精确字符串匹配一直延伸到 0.85 的嵌入相似度阈值，在全部 11 种配置上，测得的召回率提升了 11 到 72 个百分点。最大的跃升为 70.9 个百分点，出现在带思维链的 Gemini 2.5 Pro 上——它的描述在语义上匹配金标标签，却极少在字面上匹配，作者把这一摆动解读为证据：精确匹配评估所测的，格式与能力各占相当。

## 基准都在哪里

基准并不总是一篇论文。如今有三个界面承载了大部分实际阅读，而它们在让读者能核查什么上各不相同。

排行榜把一个基准变成一场持续的比较。[GradeBench](/resources/gradebench/) 以 45 门大学课程的 464 份手写 STEM 作答为对象，对照教师实际选用的评分细则题项给前沿模型打分，最佳模型达到 57.3% 的细则精确匹配。成本轴比排名更重要：一个落后 0.8 分的模型，每千份作答的成本约为其七分之一。它测量的是评分，而不是学习。

检测器排行榜回答的是另一个问题。[RAID 排行榜](/resources/raid-benchmark-leaderboard/) 跨领域、解码设置与对抗攻击给[[ai-detection|检测]]模型打分，而在 1% 假阳性率下的真阳性率才是机构规模下真正重要的那一列——在那里，1% 就是几百名学生。

有些基准的存在是为了比较可及性而非能力。[Fab AI](/resources/fab-ai-benchmark-leaderboard/) 从教学法、基础读写、SEND 与视觉推理四个方面评估面向中低收入国家教育的模型，并在分数旁列出价格、参数量与开放权重栏目。这一分布——前沿模型在九十几的低段，低于 20 亿参数的开放模型在 21% 到 43% 之间——把部署上的取舍摆得明明白白。

这一区分值得保留。排行榜分数是关于一个固定题目集合的主张，而从来不是关于一间教室的主张，而这三种工具对[[educational-measurement|教育测量]]究竟为了什么并不一致。

任务构成正是排行榜可以隐藏的那部分。[[yu-cc-eval-tcsol-benchmark-2026|Yu 的 CC-Eval]]在六项等权重的教学任务上给十一个免费或轻量级模型打分，发现模型内部的跨任务差异大于模型之间的差异：文化与语用一项从 70.5 到 94.9，而最佳模型在"定位一段文字所违反的课程标准"上只达到 8.9%。

[[chowdhury-geodial-multimodal-tutoring-dataset-2026|Chowdhury 等人（2026）]]发布了 GeoDial，包含 1,341 段师生几何对话，其中约 45% 的回合带有图示高亮；微调后的模型改善了措辞，却没有改善视觉高亮。

## 实践启示

- 教师可以在信任一个排行榜名次之前，先在自身的学生与任务上试用一个工具，因为分布内分数会夸大一个部署后的工具在课堂上的表现。

- 管理者可以向供应商索取试验独立的验证，因为一个容易泄漏的划分把一个模型所报告的表现从合理水平提升到近乎完美。

- 研究者可以在单次分数旁公布运行间的稳定性与跨模型一致性，因为单次运行会把题目误标为已解出。

- 评估设计者可以为一个基准结果附带一份经过审计的错误预算，因为专家重新评分把多数驳回追溯到有缺陷的题目与评分者。

- 课程设计者可以在采纳一个基准关于某个模型或课程的结论之前，先检查该基准自身的题目统计，因为一个测验可以在模型通过它的同时太容易或区分度太弱。

- 教学设计者可以用可逆的构念层面变换来探查一个模型，看它是识别了一条原则，还是只是给出了看似合理的评分。

## 常见误解

- **“排行榜名次告诉你一个辅导者有多好。”** StudentBench 把 **2,383 名成人**随机分配到 AI 辅导、真人专家辅导与一个视频条件，并对照人类辅导者而非其他系统评分。一个只能与其他模型相比的基准，回答的是一个没人需要回答的问题。
- **“模拟画像是辅导者评估的充分基础。”** [[tutor-case-bench-challenging-behaviors-2026|TutorCaseBench]] 把评估建立在**有文献记录的案例**而非模拟画像之上，使用 **923 段对话**。虚构的学生画像让系统得以通过一些并不会发生的案例。
- **“基准可以不检查评判者就被信任。”** 幻觉被按**对照检索到的开放许可片段的蕴含关系**评分（**与专家判断的 κ = 0.76**），评判者在它的分数被使用之前已对照专家验证。未经验证的自动评判者产出的数字意义不明。
