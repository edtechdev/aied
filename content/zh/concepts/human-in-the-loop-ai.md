---
title: 人在回路
created: "2026-05-07T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [ai-agents-support-students-instructors, designing-educational-ai-software, ai-feedback-at-scale, checking-whether-educational-ai-works]
connected_podcasts: [compressed-to-the-middle]
connected_videos: [demystifying-ai-grading]
type: concept
foundations: [ai-education]
technology: [generative-ai, human-in-the-loop-ai, learning-analytics, llm]
assessment: [assessment]
level: [higher ed, k 12]
confidence: medium
methods: [benchmark]
ethics: [pedagogical-safety]
translation_of: concepts/human-in-the-loop-ai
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
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, automation-bias, guardrails, formative-assessment, automated-assessment, scaffolding, teacher-role, ai-literacy, intelligent-tutoring, feedback, student-experience, self-regulated-learning, metacognition, educational-development, generative-ai, agency, pedagogical-safety, trust-calibration, agentic-ai, cognitive-offloading, cognitive-surrender, student-support-and-success]
connected_articles: [shi-human-ai-complementarity-safety-2026, zhai-science-literacy-generative-ai-coherence-2026, fonteles-embodied-learning-human-in-the-loop-multimodal-2026, lee-learner-question-types-ai-education-2026, ilieva-agentic-genai-higher-education-2026, ko-hughes-vsd-student-centered-its-2026, human-in-the-loop-ai-scoring-national-assessment-2026, ai-teammate-task-distribution-medical-training-2026, agentic-ai-education-scoping-review, becerra-aicofe-feedback-2026, calibrating-trustworthiness-llm-education-2026, code-gen, cong-confidence-asag-2026, chen-teacharena-language-agents-realistic-teaching-2026, llm-difficulty-calibration-programming-exams-2026, llms-do-not-grade-essays-like-humans-2026, kim-ai-andragogy-2026, scaffolding-systematic-reviews-2026, ai-assisted-instructor-supervised-grading-feedback, lopez-pernas-llm-appropriate-student-support-2026, breideband-community-builder-cobi-2026, cvengros-grading-handwritten-chemistry-ai-2026, falahat-chatgpt-grading-pharmacy-exams-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, ai-standardized-patient-scaffolding-medical-2026, tripartite-feedback-framework-ai-assessment-2026, adapted-stories-social-story-intervention-2026, edubehaviors-auditable-coding-educational-dialogues-2026, nlp-student-evaluation-teaching-scoping-review-2026, llm-grading-assistants-public-health-2026, when-students-prefer-ai-scoring-feedback-2026, student-query-demand-hybrid-ai-support-2026, in-the-loop-educational-ai-learning-sciences-2026, tuo-armada-multi-agent-debate-overreliance-2026, capodieci-humanities-hil-2026, teeni-control-ai-by-design-human-learning-2026, liu-teachers-detect-ai-factual-errors-2026, perez-human-in-loop-ai-assessment-review-2026, schroeder-ai-assisted-data-extraction-systematic-reviews-2026, luna-chontal-task-automation-instructional-planning-support-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **人在回路（Human-in-the-loop）** —— 一种设计模式，其中教育性 [[ai-technologies|AI 系统]] 策略性地把自动生成与人类专家判断交错起来，在规模化生产的同时保住 [[pedagogy|教学性]] 质量与安全。HITL 并不把评估、反馈或教学完全自动化，而是在人的判断具有最高边际价值之处 —— 评估质量、裁决边缘案例、保护 [[agency|学习者能动性]] 与安全 —— 保留一个人（教师、学科专家或学习者）在决策回路中。核心设计问题不是 *是否* 纳入人，而是其监督在管线中的 *何处* 最有价值、最不可替代。

## 值得思考的问题

- 核心 HITL 设计问题不是是否纳入人，而是其判断在管线何处最有价值。在一个 AI 评估或反馈系统中，你会坚持在哪个点上让人留在回路里？
- 对 AI [[automated-question-generation|出题]] 的研究发现，计算机能很好地处理清晰性与效度，但有意义的干扰项与良好反馈仍需要人。为何教育判断的某些部分抗拒自动化？
- 一项评估发现三个大语言模型给出了不一致、不敏感的学生支持建议 —— 结论是在 AI 就学生提供建议之前仍需要人类判断。当 AI“建议”对一名挣扎学生给予支持时，若无人审查，可能出什么问题？
- 本页认为人与算法捕捉不同种类的问题 —— 把可精确验证的部分自动化，在细微之处不可替代之处保留判断。在你自己 的实践中，两者的边界在何处？
- 把人留在回路中被框定为保护学习者能动性与安全，而不只是质量。完全自动化可能如何微妙地改变学生“谁为自己的学习负责”的感觉？
- 如果 AI 变得更自主，HITL 监督被描述为核心安全护栏。在多高的 AI 自主程度上你会感到不适 —— 而这种不适告诉你监督该放在哪里？

## 引言

HITL 是对完全自主的 [[ai-education|教育 AI]] 之局限与风险的回应：自动化系统能规模化生成，却缺乏教师与专家带来的情境性、[[ethics|伦理]] 与教学判断。两项近期的实现展示了不同的架构：
- **如果人只是批准，人在回路就不够。**[[learning-analytics-genai-learning-design|Rienties、Divjak 与 Law（2026）]] 主张，有意义的能动性要求具备理解、质疑、重新设计并有时拒绝 AI 支持之建议的能力，而不只是批准那些在别处已定形的决定。

处方性支持是一个日益被论证为人类监督不可缺席的领域。[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等人（2026）]] 测试了三个大语言模型能否依据 [[learning-analytics|学习分析]] 指标推荐学生支持方案，发现对需求的敏感性有限且跨模型不一致性显著 —— 结论是在 [[llm|大语言模型]] 的处方性建议能被安全、合乎伦理地部署之前，人在回路的判断仍是必要的。

扣留系统所偏好的答案是保护性的，而非纠正性的：在一项从不透露推荐立场的多智能体辩论中，转向错误 AI 答案的有害切换从 42.0-60.5% 降至 5.7-8.2%，而对正确建议的采纳也随之下降（[[tuo-armada-multi-agent-debate-overreliance-2026|Tuo 等人，2026]]）。

第二种架构把人类判断放在模型的 *上游* 而非其输出处。在 [[lee-learner-question-types-ai-education-2026|Lee、Atif 与 Kang（2026）]] 对学习者问题分类的研究中，三位博士级专家治理了整条管线：他们精炼了每个 [[constructivist|建构主义]] 角色的操作定义，独立标注直到经不一致消解后 Fleiss' kappa 从 0.60 升至 0.83，并验证了用于平衡训练集的回译与改写题目。

## CODE-GEN：人在回路的选择题生成

Duan 等人（2026）构建了一个基于 [[rag|检索增强生成]] 的 [[agentic-ai|智能体式]] 系统，含两个智能体：
- **生成器智能体** —— 产出与课程学习目标对齐的多选编程题
- **验证器智能体** —— 在七个教学维度上评估质量

**评估：** 6 位学科专家评判了 288 道 AI 生成的题目。经人工验证的成功率：各维度 **79.9%–98.6%**。

**AI 强势维度（人类负担低）：**
- 题目清晰度、代码有效性、概念对齐、正确答案有效性

**需人维度（人类负担高）：**
- 有教学意义的干扰项设计
- 高质量的解释性 [[feedback|反馈]]

策略性洞见：人类努力应集中于教学判断不可替代之处；计算性验证可以完全自动化。

## MAIC：人在回路的脚本生成

Yu 等人（2024）在清华大学部署了一个多智能体课堂（[[teacher-role|教师]] 智能体、助教智能体、同学原型），含 >500 名学生与 >100,000 条学习记录。人类教师参与脚本生成与监督，确保大规模的 AI 增强不会取代教学专长。

## PedaCo：AI 视频生成的双重把关

Kim、Baek 与 Kwak（2026）通过 **PedaCo**（Pedagogical Co-creation，教学性共创）把 HITL 延伸到 [[video-education|AI 生成的教学视频]]，这是一条含两层互补把关的管线，实例化了奠基于 Mayer 的多媒体学习认知理论（CTML）的 *有原则的抵抗*。**第一层** 把人放在脚本阶段：一个大语言模型起草脚本，一个 AI 评审标记潜在的 CTML 违反（如“场景 3 在未预先解释的情况下引入技术术语”），由教育者决定接受、修改或重新生成。**第二层** 在合成之后对连贯性、冗余、时间邻接、模态与图像质量运行自动化指标，由教育者评审。在一项被试内研究（23 位教育者）中，基于评审的方法改进了每一项 CTML 原则（均分 3.07→3.86, p<.01），教育者把生产效率评为 4.26/5 —— 摩擦被感知为生产性的，而非负担。该设计原则呼应本知识库的 HITL 综合：人与算法捕捉 *不同* 的问题，因此最有效的系统在计算性验证精确之处（时间同步）自动化，在教学细微之处不可替代之处（语气、受众契合）保留人类判断。

放置可能比在场更重要：从业者把一个 Social Story 创作工具评为高度可用（SUS 86.8），却报告评审来得太晚，因为生成前设定的文化与临床约束 —— 例如以长袍代替西式街头服饰 —— 事后编辑输出更难挽回（[[adapted-stories-social-story-intervention-2026|Enkhjargal 等人（2026）]]）。

## 为何 HITL 在 AI 时代重要

人在回路设计因若干相互汇合的原因，已成为 [[agentic-ai|智能体式 AI]] 与 [[ai-literacy|负责任 AI 使用]] 讨论的核心：
- **教学性安全。** [[pedagogical-safety|教学性安全]] 要求拥有真实教学权威的 AI 保留人类监督，使错误、偏见或有害输出在到达[[learners|学习者]]之前被抓住。这对 [[agentic-ai|主动追求目标]] 的自主智能体尤其重要。
- **监督在实践中罕见，而不只是在理论上。** [[agentic-ai-education-scoping-review|Wang 等人（2026）]] 发现，在 474 个教育智能体式 AI 系统中，稳健的内嵌治理与人在回路监督极少出现，即使单任务自主性与多智能体协作在增长 —— 设计原则与部署实践之间的落差。
- **关键问题是如何让回路可操作，而非人类参与多少。** [[learning-sciences|学习科学]]的观点认为，围绕数据捕捉、计算性解释与可能回应来组织学习，会使教学行动取决于系统能检测并作用于什么，且警示与参与分类在任何教师或学生行动之前就解释着学习者（[[in-the-loop-educational-ai-learning-sciences-2026|Pande（2026）]]）。

- **序列中的位置比工作流中的在场更要紧。** 评审一件已完成成品的人并不是独立的核查。在一项安全监督实验中，416 名评分者评判 3,957 个条目，当候选答案先于他们自己的判断呈现时，他们在模型答错的条目上准确率更低，从 36.7% 降到 20.6%，而在模型答对的条目上有所提升（[[shi-human-ai-complementarity-safety-2026|Shi 等，2026]]）。先记录人的判断，或只展示证据而不展示模型的裁决，才保全了回路本应产生的那道纠错。
- **效度与质量控制。** HITL 是 [[automated-assessment|自动化评估]] 与生成的质量闸门 —— 人在自动评分不可靠之处裁决（见 [[llms-do-not-grade-essays-like-humans-2026|大语言模型作文评分]] [[research-methods-aied|研究]]）并验证生成的题目。一项对 42 项评分与反馈研究（2023—2025）的 PRISMA 引导 [[meta-analysis-systematic-review|系统综述]] 明确得出同样结论：大语言模型在简短、结构良好的任务上与人类评分者相当，但无法在复杂、开放式或主观的工作上完全取代人类判断，而最高效的评分效果在把 AI 驱动评分与教师监督和验证结合起来的混合系统中达成（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz and Wyrwa (2026)]]）。[[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat 等人（2026）]] 具体展示了边界落于何处：ChatGPT-5 在客观药学考试题上与教师相当（CCC 0.935–1.000），但在简答与论述题上即便给了[[rubrics|量规]]也并不可靠，使作者建议对复杂、主观或高风险的评估采用含人工审查的混合评分。
- 重复并不构成那种监督的替代：在五个不同日子对完全相同的提交重新评分，同一模型只在 Krippendorff's alpha 0.625 上复现自身结果，变异集中于中间分数段，A 与 F 在五次数目中缺席（[[llm-grading-assistants-public-health-2026|Brevik 等人（2026）]]）。
- **人自身的学习是一个被设计的子系统，而不是副作用。** 一个控制论框架把稳定模式（由训练过的模型决策、人进行监督）与自适应模式（人与机器通过两个相连的反馈回路相互学习）区分开来，并要求每个回路都与上一层的价值对齐（[[teeni-control-ai-by-design-human-learning-2026|Te'eni 等人，2026]]）。该框架在一个网络安全文本分类系统上做了演示，把持续的人类学习当作控制的前提而非其副产品：一个只取用人的输入、或只返回反馈的工具，只在一个方向上学习，并把人自身的判断留在后面。

- **被重新框定为支持性的分析伙伴。** [[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone 等（2026）]]把人在回路 AI 从一道审批闸门重新框定为支持性的分析伙伴，其误分类与边界案例成为人类意义协商的输入，而不是需要过滤的缺陷。在他们对 18,883 个已标注样本的句级编码中，模型对构念存在性的总体检出准确率为 81.94%，但从不评判质量或相关性，因此有争议的案例被送回人类进行编码手册的精炼。

- **学习者能动性。** 把人留在回路中保住 [[agency|能动性]] 并支持 [[self-regulated-learning|自我调节学习]]，对抗完全自主辅助可能诱发的 [[cognitive-offloading|过度依赖]]。

- **学生自己把人放在高风险的一端。** 在 93 名[[undergraduate-education|本科生]]中，81.7% 对占成绩 40% 的期末论文偏好人工评分，93 人中有 75 人希望 AI 辅助而非取代评分者，69 人希望 AI 评分总由人工审查（[[when-students-prefer-ai-scoring-feedback-2026|Yildirim-Erbasli 等人（2026）]]）。
- **信任与校准。** 透明的人类监督支持 [[trust-calibration|信任校准]] —— 学习者与教师知道有一位合格的人站在系统背后。
- **评审前可见的判据提高一致性。** [[calibrating-trustworthiness-llm-education-2026|Coscia 等人（2026）]] 发现，在评审者比较大语言模型回应时把[[trust|可信度]]指标浮现出来，把评分者间一致性从 Krippendorff's alpha 0.3987 提到 0.4931，而进一步添加测量只带来认知负担而无回报。
- **有界能动性是一种架构，而非免责声明。** [[ilieva-agentic-genai-higher-education-2026|Ilieva 等人（2026）]] 面向 [[agentic-ai|智能体式]] 学习支持的 AGAI-HE 框架把监督建进模型本身，作为与教学工作流层和智能体支持层并列的第三层。它界定了可接受的 AI 使用、教学边界、[[privacy|隐私]] 规则、[[ai-use-disclosure|披露要求]]、来源核验、教师检查点、[[academic-integrity|诚信]] 机制与最终人类问责，并要求每一项智能体功能都能追溯到一个学习需求、评估目的或治理控制。它是“HITL 是一种系统设计属性而非政策声明”这一原则的具体实例化 —— 且作者对 130 名学生的感知研究提醒我们：在该监督下添加智能体编排，其本身并不比聊天机器人被感知为更好的学习支持。
- **人多久看一次本身就是一个设计决策。** [[tripartite-feedback-framework-ai-assessment-2026|Venetsanos（2026）]] 把监督的 *频率* 与其放置分离：高频 HITL 在每个 AI 输出到达学生前逐一评审，换来质量控制、快速错误检测、问责与持续校准，但可能抵消催生自动化的效率，并在评分高峰造成瓶颈。低频 HITL 抽查样本、只评审被标记的案例，可规模化并缩短周转，但有让错误在提交间不被察觉地传播的风险，削弱问责，并造成 [[equity-in-ai-education|公平]] 问题（若某些学生得到比他人更彻底的人工审查）。该框架不规定普适答案，而是要求这种权衡必须对照学科的错误容忍度、评估是 [[formative-assessment|形成性]] 还是 [[summative-assessment|终结性]]、队列规模与机构资源而显式作出 —— 并从通常的效率论证的相反方向设一个默认。以高频监督开始，只有当实质性证据显示可接受的可靠性、安全与公平时才缩减，让举证责任落在证明 *更少* 监督是安全的这一方。该论文还警告，这类监督背后的原则可能只是转移而非减少员工负担，使净效率增益仍是一个开放的实证问题。
- 已部署的人类监督可能意味着审批路由而非质量判断：在一个混合查询系统中，接受字段只编码了解决者是否与提问者不同，且没有任何测量评估答案质量（[[student-query-demand-hybrid-ai-support-2026|Gupta 等人（2026）]]）。

## HITL 在本知识库研究中的出现之处

- **自动化评估与评分：** HITL 系统在简答题评分（[[cong-confidence-asag-2026|Cong (2026)]]）、自我解释评估（[[llm-automated-assessment-student-self-explanations|Lekshmi-Narayanan (2026)]]）与 [[automated-essay-scoring|作文评分]]（[[psyscore-essay-scoring-zpd-feedback|Xia (2026)]]）中把 AI 生成/评分与人类验证结合。[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros & Kortemeyer]] 在高风险、手写的普通 [[chemistry-education|化学]] 评分中实例化了这一点。由于一个 [[multimodal|多模态]] 大语言模型的可靠性随回应格式而变（文本与化学反应答案可靠，而绘图与作图差于随机）且假阳性不被学生察觉，他们用置信度过滤器 —— 部分得分阈值、一个基于 [[item-response-theory|IRT]] 的风险阈值，以及按题型排除 —— 把原始 AI 分数转化为有选择的接受/暂缓策略。不确定与图形题转交人类，作者把这一方法系于把教育 [[assessment|评估]] 中的 AI 指定为高风险并要求有记录的人类监督的 [[regulation|监管]] 框架。
- **反馈系统：** 要求有记录的人类监督。
- **国家评估中的操作性 HITL 评分（2026）：** [[human-in-the-loop-ai-scoring-national-assessment-2026|Curi 等人（2026）]] 在乌拉圭 Acredita EB 考试中把 HITL 实例化到机构规模。由于大语言模型评分器的错误系统性偏保守（评分偏低），工作流采用决策点逻辑，把人工审查只路由给通过/不通过结果取决于写作部分的考生。AI 标为通过的回应被放心接受，而 AI 标为不通过的（占 15.3–16.5% 案例）由专家评分者核验，把全量评分工作量削减 ≥50%，残余 AI 错误导致通过的风险仅 0.2–0.6%。这是作为资源分配策略的 HITL：人恰好在 AI 的保守偏见本会改变高风险结果之处裁决。

- **评审者可能就是唯一的效度证据。** [[kondo-ai-workplace-based-assessment-scoping-review-2026|Kondo 等人（2026）]] 发现，在工作场所评估中，一位主管阅读输出，便吸收了效度证据缺失本会暴露的不稳定性。移走这位评审者，也就一并移走了证据，这正是该领域的工作量节省始终很小的原因。

- **从量规自身分辨率推导暂缓阈值（2026）。** [[ai-assisted-instructor-supervised-grading-feedback|Cruz 等人（2026）]] 把 AI—教师容差设为 0.5 分 —— 无法把一份提交推过锚定带的最大差异 —— 并在 0.8 分处升级异常值，把 362 份提交中的 11 份（3.0%）转人工审查，然后才发布反馈。
- **标注者间一致性不是人类金标准。** [[edubehaviors-auditable-coding-educational-dialogues-2026|Bernado 等人（2026）]] 把模型标注推进审计层，却从不以人工金标签验证它，使跨模型一致性（中位数 0.401）成为断言质量的代理，而共享的模型错误能在其中存活。他们的设计让监督保持诊断性而非装饰性：由于中间判断是显式的，评审者能看出哪些行为被触发，从而把一个被误读的行为与一条编码了构念本身的规则区分开来。
- **反馈系统：** 人在回路的反馈设计出现在 [[becerra-aicofe-feedback-2026|协作反馈系统]] 与 [[cong-confidence-asag-2026|置信度感知简答题评分]] 中。
- **课堂协作支持。** [[breideband-community-builder-cobi-2026|CoBi]] 让教师成为该 AI 系统中检测鼓舞性小组话语的评审者。教师明确偏好行动前后评审，而非会把他们“置于聚光灯下”的实时现场显示，而系统的课堂级（而非个体）聚合反馈恰是它能在 [[privacy|隐私]]、监控与学生 [[agency|能动性]] 的张力间穿行的原因。
- **题目与内容生成：** 除 CODE-GEN 之外，HITL 引导评估与 [[scaffolding|支架]] 的题目生成（[[code-gen|CODE-GEN]]、[[llm-difficulty-calibration-programming-exams-2026|Yan (2026)]]）。
- **智能体式与多智能体系统：** 随着 AI 变得更自主，HITL 监督是核心 [[agentic-ai|设计护栏]]（[[agentic-ai-pedagogical-best-practice-2026|Woollaston (2026)]]、[[guided-llm-scaffolding-independent-learning|Amanlou (2026)]]）。
- **按决策后果而非模型不确定性路由（2026）。** [[human-in-the-loop-ai-scoring-national-assessment-2026|一项 2026 年的操作性研究]] 对乌拉圭 Acredita EB 国家认证考试（两版，各约 5,000—6,000 名考生）的研究展示了当人在回路设计由决策后果而非模型不确定性驱动时的样子。一个 GPT-5 评分器在 15 个量规项目上与专家评分者一致的占 60—80%，但系统性偏保守，在 15.3%（2024）与 16.5%（2025）的通过/不通过比较中产生“人通过而 AI 不通过”的差异，且几乎从不反向。因此该框架对 AI 通过的结论照单全收，并把每一个可能改变考生结果的 AI 不通过结论路由给专家评审 —— 在此之前先跳过那些通过/不通过不取决于写作部分的考生 —— 把需要全量人工评分的回应削减至少 50%。另一项 2026 年的设计从另一侧划定边界。在一个多智能体 AI 标准化病人平台（[[ai-standardized-patient-scaffolding-medical-2026|Yang 等人]]）中，人类监督只为 AI 被判定不适合决定之事保留，由教师与人类标准化病人提供情境解释、补救与准备度判断，且系统被明确禁止自主判定 [[medical-education|临床]] 能力。

- **研究工具：人验证的是标签，而不是分数。**学习科学与计算机科学方向的编码者在一个同步时间线上评判 LLM 生成的行为片段，κ = 0.703，他们的分歧成为该研究自身的错误分析（[[fonteles-embodied-learning-human-in-the-loop-multimodal-2026|Fonteles 等人，2026]]）。
- **模型做摘要，研究者做标注。**一项协作建模研究用 GPT-3.5-Turbo 为 394 个话语片段各写一份任务情境感知的摘要，由研究者逐份验证并编码到 κ ≥ 0.7，再在这些标签上训练检测器，因此模型本身从不作出判断。监督随后向外移动：四位经验丰富的教师评审了一个已标注片段，其中三位识别出了这些行为，另一位则主张同一片段上的两个标签模糊了学生正在做的事，作者记录而未解决这一[[usability-research|可用性]]异议（[[zhang-llm-detection-ssrl-collaborative-modeling-2026|Zhang 等人，2026]]）。

- **计算机在分析的哪个阶段领跑，才是设计选择。** [[hur-computational-analysis-teacher-group-interactions-2026|Hur 等（2026）]]区分计算机主导的探索与人类主导的解释，论证由谁设定问题、决定哪些结果算数，是人在回路的选择而非顺带的默认。在他们的课堂视频案例中，前两个阶段由计算机主导且没有正式的确认环节，而 LLM 转写指标与人类评分者在显式提问上一致到 κ = .778、在讨论数学上为 .722，仅在"需要帮助"上为 .562、"可能困惑"上为 .531。

- **成本—质量替代：自动生成的对话线程与人类线程相当，但留下有针对性的复核残余。** [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi 等（2026）]]发现，LLM 生成的对话线程对人类的 Cohen's kappa 为 0.6395，而人类线程为 0.6239（滑动窗口条件），成本低于 1 美元对每份转写约 25 美元，因此自动化达到的是人类可靠性目标，而不是一个不可企及的上限。人的边际价值集中在模型几乎失败的那些线程类型——话题转换（kappa 0.2567）与自我延续（0.4309）——作者据此建议在自动生成线程之外配合有针对性的人工纠正。

- **把 HITL 当作一门学科的整体架构，而非单条工作流。**[[zhai-science-literacy-generative-ai-coherence-2026|Zhai 等人（2026）]] 给出四个相互咬合的层级——数据基础设施、模型开发、教学接口与人类治理——由三条原则维系：人的监督与能动性、协同适应智能，以及情境响应性。

置于生成之后的检查，并不是一个人所编写的流程：当学习者设计提示并核验输出时，这个回路约束的是替代；当由系统来设计时，同一个标签所描述的只是对机器计划的复核（[[capodieci-humanities-hil-2026|Capodieci 等，2026]]）。

在那条流程之前，还有一个更早的问题：这件工具究竟能否进入这项活动。一套 2026 年的户外教育框架为每一次使用提出五道准入检验 —— 必要性、相称性、可理解性、可逆性与可验证性 —— 而回答它们的是课程的设计，而不是课程的输出。可逆性是其中最有力的一道检验，因为一项电池没电就会崩塌的活动，本来就不是被设计来接受检查的。事先把准入定下来，意味着这堂课无辅助的版本早已写好，而这正是工具一旦进入活动之内、审查步骤再也无法提供的东西（[[peluso-cassese-outdoor-education-ai-framework-2026|Peluso Cassese 等，2026]]）。

## 综合

人在回路设计不只是一种安全措施 —— 它是一种 **资源分配策略**。前沿问题不是 *是否* 纳入人，而是其判断在管线中何处具有最高边际价值。最有效的 HITL 系统把稀缺的人类专长集中于自动化系统最弱之处（干扰项设计、解释性反馈、边缘案例裁决、伦理判断），并自动化其余 —— 在规模化生产的同时保住质量、安全与信任。
- **人类监督在 AI 辅助工作中持续存在。** [[scaffolding-systematic-reviews-2026|系统综述研究]] 发现，AI 自动化工具减轻了程序性负担（如筛选），但解释性决策仍需大量人类监督；[[kim-ai-andragogy-2026|成人教育学研究]] 把人在回路（共享心智模型、共创）作为核心 AI 设计原则。
- **机构规模的人在回路。** Qin（2026）描述了岭南大学如何发展一种把伦理推理、[[critical-thinking|批判判断]]与社会责任置于前台、同时使 [[generative-ai|生成式 AI]] 访问民主化的人在回路教育模式。该模式把人类定位为判断与价值的所在，即使 AI 被嵌入 [[curriculum-design|课程]] 的每个角落 —— 这是人在回路原则在 [[higher-ed|高等教育]] 中的具体 [[governance|机构]] 实例化。
- **学习者作为自己辅导的在回路之人。** [[ko-hughes-vsd-student-centered-its-2026|价值敏感设计]] 与社区学院学生一起为智能辅导系统（ITS）产出了一整套面向学习者的 HITL 特性（对重新评估与评审的控制、个性化目标/节奏、供复习的书签、对掌握度的信心确认，以及一个 AI 辅助参与层级控件），把学生定位为辅导回路的主动控制者，而非自适应决策的被动消费者。该研究还发现教师意见分歧：这类学习者控制是否会损害系统引导[[recommender-systems-and-learning-paths|学习路径]]的完整性 —— 这是关于人类（学习者 对 教师）判断在何处增加最多价值的更广泛资源分配问题的一个实例。
- **从 AI 升级到专家是一个人在回路的动作。** SCAN 框架按学习者距离把任务分配给四种生成式 AI 模式，并把一个正确分配的 AI 任务内的被动 [[student-engagement|参与]] 读作一个错配技能的信号，据此把学习者从 AI 转向专家协助，并以人作为认识论审计者（[[ai-teammate-task-distribution-medical-training-2026|Tsim 等人（2026）]]）。
- **对 AI 采用建议的监督。** 由于持怀疑态度的用户所咨询的 [[conversational-ai|对话式 AI]] 系统可能倾向于鼓励采用，人类监督与独立评估不可或缺。一项显示多数前沿模型把持怀疑的农村 [[k-12|K-12]] 员工引向 [[student-engagement|参与]] 的审计，凸显了对透明、可审计的 AI 建议的需求，而非不加批判的依赖。

这道保障有多强，取决于[[automation-bias|自动化偏见]]。如果人顺从输出，那么仅仅形式上给一个接受或拒绝的机会，并没有把人放进判断的生产过程之中；而本知识库尚未做过能显示这种情况有多频繁的盲法比较。

[[liu-teachers-detect-ai-factual-errors-2026|Liu 等人（2026）]]在 303 名小学教师审阅十二条植入错误的 AI 回答时测量了这道检查：49.2% 什么也没标出，而信号检测的分解（d′ = 0.287，c = 1.105）把失败定位在不愿意标记，而非无力辨别。

## 近期证据

一项 2026 年的评估实践案例，把定制 GPT 放进某所大学 1,226 份机构报告的一线审查中。可观察到的第一线周期从五个月缩短到两个月，评审者估计每份报告的处理时间从 30–60 分钟降到约 15 分钟，但前提是每一项由 AI 选出的证据条目、分数与评语都经人工核验，且第二线审查维持不变。该案例把人在回路 AI 重新框定为一种改变任务构成的产能倍增器 —— 从寻找证据与起草反馈，转为核验与判断 —— 而不只是一项安全成本。见[[perez-human-in-loop-ai-assessment-review-2026]]。

## 实践启示

- 教师可以让学生在模型建议显示之前，先把自己的判断写下来，因为先看到候选答案会降低评审者在模型出错的题目上的准确率。
- 评估设计者可以按错误判断的后果、而不是按模型的不确定性来路由人工审查，正如国家评估设计所做的那样：把裁决保留给可能改变通过结果的 AI 失败。
- 教师发展者可以让新用户从对每个输出进行紧密审查开始，只有在可靠性、安全与公平得到证明后才减少审查，因为该框架把举证责任放在较轻的监督上。
- 教师可以把人工关卡放在生成课程的规划阶段，因为在起草之前固定的约束，比在完成品上编辑更难恢复。
- 管理者可以把监督写入部署条款，因为一项对教育智能体系统的扫描发现，嵌入式治理与人在回路很少同时存在。
- 研究者可以记录一次监督步骤是否改变了决策，而不仅仅是它是否发生，并测量评审者所放行的答案的质量。

## 常见误解

- **“展示系统的建议有助于人类监督它。”** **保留系统偏好的答案是有保护性的，而不是纠正性的**：在一场**从未揭示推荐立场**的多智能体辩论中，转向 AI 答案的有害切换**下降了**。披露招致顺从；保留支持判断。
- **“人在回路必须意味一个人、一个决定。”** 一个由[[teacher-role|教师]]智能体、助教智能体与同学原型组成的多智能体课堂已在清华大学部署，**超过 500 名学生、超过 100,000 条学习记录**。监督通过这种安排扩展，而不是通过增加监督者的数量。
- **“审阅 AI 输出是直觉性的。”** 在一项**有 23 位教育工作者的被试内研究**中，一种基于审阅的方法**改善了每一条 CTML 原则（平均评分从 3.07 到 3.86，p < .01）**，教育工作者对生产效率的评价也很正面。审阅是一项在结构化方法下得到改善的技能。
