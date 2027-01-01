---
connected_resources: [splatworks]
title: 多模态人工智能
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-education, ai-literacy]
technology: [generative-ai, intelligent-tutoring, llm, multimodal]
assessment: [assessment, educational-measurement]
discipline: [stem education]
level: [higher ed]
confidence: high
translation_of: concepts/multimodal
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [generative-ai, llm, knowledge-graph, intelligent-tutoring, ai-literacy, prompt-engineering, feedback, assessment, educational-measurement, item-response-theory, student-modeling, socratic-method, scaffolding, ai-ed-evaluation, benchmark, higher-ed, equity-in-ai-education, privacy, stem-education, inclusive-learning, ai-technologies, virtual-and-augmented-reality, speech-and-voice-technologies, arts-and-media-education, sensor-and-gaze-analytics, ocr-handwriting-recognition]
connected_articles: [elkington-human-centred-assessment-value-2026, burriss-multimodal-composition-critical-ai-literacy-2026, student-attention-estimation-fairness-2026, omniphys-multimodal-physics-benchmark-2026, drawedumath-vlm-struggling-students-2026, multimodal-learning-genai, syal-multimodal-dialogue-stem-2026, multimodal-ai-feedback-learning, multimodal-prompting-ai-literacy, multimodal-item-parameter-estimation-2026, ai-guided-learning-audiovideo-2026, multimodal-knowledge-graph-educational-reasoning, mllm-scientific-visualization-literacy, multimodal-affective-its-presentation, kar-mathbuddy-affective-math-tutoring-2025, llm-cognitive-diagnosis-handwritten-math, nuclear-diffusion-text-to-image-learning-2026, privacy-aware-classroom-incident-recognition-2026, genai-cybersecurity-ocr-multimodal-instruction-2025, cfes-p24-multimodal-slide-auditing-2026, ai-grading-handwritten-physics-2026, lu-ai-multimodal-writing-critical-thinking-2026, cvengros-grading-handwritten-chemistry-ai-2026, geovad-bench-visual-chain-of-thought-geometry-2026, muse-vlm-artistic-image-benchmark-2026, ai-assisted-physics-lab-report-assessment-2026, kim-ai-embodied-learning-review-2026, gao-homework-in-the-wild-mllm-perception-2026, istrate-multimodal-pedagogy-teaching-learning-assessment-2026, shen-computer-vision-education-multimodal-foundation-models-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **多模态人工智能** — 跨多种模态 — 文本、图像、音频、视频与结构化数据 — [[ai-technologies|处理、理解或生成内容的人工智能系统]]，以及这些系统提出的教育问题。在[[ai-education|人工智能教育]]中，多模态人工智能以三种不同角色出现：作为[[learners|学习者]]创造并参与其中的*学习内容*（[[multimodal-learning-genai|多模态学习]]）、作为必须解释图表与图形的辅导系统的*能力边界*（[[syal-multimodal-dialogue-stem-2026|多模态辅导]]），以及作为用来评价理解的*评估信号*（[[multimodal-item-parameter-estimation-2026|多模态测量]]）。

## 值得思考的问题

- 想想你曾经难以用言语解释的一张图、一幅受力图或一张示意图。这段经历对一个试图帮助解决图像密集问题的纯文本[[intelligent-tutoring|人工智能导师]]的局限说明了什么？
- 一个[[physics-education|物理]]导师约 96% 的时间能正确回答基于文本的问题，但在意义嵌于图表中的问题上降到约 74%。在阅读之前，你认为是什么造成了这种“多模态干扰” — 而你能想到一个不涉及重新训练模型的解决办法吗？
- 你很可能已经用人工智能工具生成过文本与图像。你有没有发现“[[prompt-engineering|为图片而提示]]”与为文本而提示不同？学生把抽象想法转译为精确视觉提示可能需要哪些技能？
- 多模态人工智能可以评论文文、生成带音频旁白的反馈，甚至从图文题中重建考试题目统计量。从纯文本到多模态评估信号的转变，对[[bias-mitigation|公平性]]与效度意味着（或冒了）什么？
- 人工智能支持恰恰在那些建立深层[[stem-education|STEM]]理解的图表密集问题上较不可靠，这一事实如何可能在学习者之间造成[[equity-in-ai-education|公平]]差距？谁受影响最大？
- 多模态系统可以把文本译为音频或视觉以支持包容性学习，但它们也促成细粒度的课堂感知。有帮助的多模态可达与监控之间的界线在哪里？

## 引言

人工智能中的多模态指跨不同表征形式而非仅文本工作的能力。现代[[generative-ai|生成式人工智能]]与[[llm|大语言模型（LLM）]]系统日益接受并产出图像、音频与视频，为教育开启新可能与新风险。扎根于社会符号学理论 — 它认为意义跨模态而制，不只是词语 — 多模态人工智能改变了[[teacher-role|教学]]、学习与评估如何被设计与评价。（[[multimodal-learning-genai|Varga-Atkins (2026)]]）

## 教育中多模态人工智能的三副面孔

### 1. 多模态学习与内容创作

多模态人工智能使学习者能跨文本、图像、音频与视频产出并参与内容。一份关于用生成式人工智能进行多模态学习的教育者指南把这些工具定位为“赛博社会”伙伴：它们补充 — 但不能取代 — 人类的意义建构。（[[multimodal-learning-genai|Varga-Atkins (2026)]]）

- **多模态情境中的[[ai-literacy|人工智能素养]]**是分层的：对多模态平台的基本觉察、中间的共创与对输出的[[critical-thinking|批判性评价]]，以及对多模态活动与评估的高级设计。（[[multimodal-learning-genai|Varga-Atkins (2026)]]）
- **多模态提示**本身是一项要求很高的认识论实践。为图像与文本都进行提示的学生发现，“为文本提示与为图片提示之间的提示素养是不同的” — 把抽象意义转译为机器可读的多模态提示，需要精确的视觉词汇，并暴露系统局限与偏差。（[[multimodal-prompting-ai-literacy|Hashemi (2026)]]）
- **多模态评估**从论文转向结合文本、图像、音频与视频的制品，教育者用人工智能来[[scaffolding|搭建]]创作与[[feedback|反馈]]的支架，而非取代学习者自己的产出。（[[multimodal-learning-genai|Varga-Atkins (2026)]]）

- **模态选择是一种教育判断，而不是一个容器。** [[elkington-human-centred-assessment-value-2026|Elkington（2026）]]论证，在书面、口头、数字与多模态格式之间选择，决定了对学习者而言什么成为可能、对评估者而言什么变得可见，并把受控的模态选择算作一种生成性约束，而非行政细节。
- **学习者多模态创作作为批判性思维支架带有一种权衡。** [[lu-ai-multimodal-writing-critical-thinking-2026|Lu 等人（2027）]]表明，让小学生把书面叙事转为人工智能生成的图像与短视频，支持了解释、分析、评价与解释方面的持续增益 — 却没有支持推断。因为视觉使故事意义显性化，学生报告对仅从文本推断隐含意义的需求降低；是同侪[[collaborative-learning|协作]]而非多模态工具恢复了推断的场合。多模态人工智能作为意义建构伙伴的价值因维度而异，并取决于刻意重新引入那种外部化可能短路掉的推断性与[[self-regulated-learning|自我调节]]工作的[[learning-design|教学设计]]。
- **学习者多模态[[composition|创作]]作为批判性人工智能素养。** [[burriss-multimodal-composition-critical-ai-literacy-2026|Burriss 等人（2026）]]分析了 22 名十一年级学生就自选的人工智能[[ethics|伦理]]议题 — 经由学校监管的笔记本电脑与电子“通行证”的监控、[[privacy|知情同意]]、惩罚性的算法指控 — 制作的 90 秒到 3 分钟视频公益广告，把它们当作经由活动图像、声音、文本与学生自己的身体创作而施行的[[critical-ai-literacy|批判性人工智能素养]]。在全部七部影片中，伤害被描绘为从人—机器纠缠中涌现而非仅从工具涌现（一部被拟人化的“人工智能跟踪者”在七部中的三部由真人演员扮演），而 18 份单元结束回应中有 15 份说创作改变了他们对人工智能伦理的理解。作者论证，多模态制品既*展示*又*传达*批判性能力 — 生产性制品、[[reflection|反思]]与公民话语可以充当[[assessment|评估]]证据，这是纯文本素养在结构上会漏掉的东西。

### 2. 多模态辅导与能力边界

当基于大语言模型的导师必须解决意义嵌于图形、受力图、示意图或表格中的问题时，其准确率急剧下降 — 这就是**多模态干扰效应**。（[[syal-multimodal-dialogue-stem-2026|Syal (2026)]]）

- 在 OpenStax 物理题上，纯文本准确率约 96% 降到图像密集题上的**约 74%**，这在各模型族间一致。（[[syal-multimodal-dialogue-stem-2026|Syal (2026)]]）
- **视觉处理错误** — 未能从图形或图表中提取信息 — 主导错误分类，且是最可纠正的失效模式。
- 一个简单的结构化对话干预（让模型描述它看到什么，只纠正*可观察*的误读而不泄露物理，然后重新提示）把准确率恢复到**约 95%**，且零重新训练。（[[syal-multimodal-dialogue-stem-2026|Syal (2026)]]）
- 这是一个**公平关切**：在图像密集问题上工作的学生 — 恰恰是在 STEM 中建立深层概念理解的问题 — 目前得到的人工智能支持比在纯文本练习上的学生更不可靠。
- **构建一个视觉辅助比阅读一个更难。** 在 GeoVAD-Bench 上，提供一个专家辅助图把准确率提高（+3.3 到 +7.0 分），但让模型构建自己的辅助线使差距扩大 10.0 到 13.5 分 — 两个模型的表现比完全没有视觉推理时更差（[[geovad-bench-visual-chain-of-thought-geometry-2026|Dong 等人（2026）]]）。
- **边界是一种剖面，而非一个水平 — 而艺术意象落在模型处理良好的区域之外。** [[muse-vlm-artistic-image-benchmark-2026|MUSE（Zhu 等人，2026）]]在 1,174 件委托艺术作品上以 12 项任务评价 30 个开放与专有 VLM，各维度上的能力差异比任何聚合分数所暗示的更宽：场景分类接近成熟（30 个模型中 23 个高于 75.0，中位数 81.0），而[[affective-computing|情绪检测]]最高只到 39.5，需要模型*阐明*其证据的开放式任务在语义相似度上得 50.90（视觉线索识别）与 49.18（情绪原因推断）。组合性与视点依赖的推理失败得最厉害 — 在基准真值未规定明确横向或纵向关系之处，90.0% 与 73.3% 的模型仍断言其一，只有 43.3% 正确把女孩置于纵深，且没有模型解决单个题目的全部三个维度。失败还会级联：一个误扎根的角色随后被一个由邻近视觉语义（蝴蝶、鸟）构建的流畅理由所论证 — 这是辅导中最危险的结局，因为解释读起来像是有能力的。对基于图像的[[language-learning|语言学习]]，这主张对课程实际使用的意象做维度级验证，而非引入一个通用的多模态分数，并把下述 grounding 检查点延伸到[[situated-learning|情境化的]]艺术内容（[[muse-vlm-artistic-image-benchmark-2026|Zhu (2026)]]）。

- **在课程真实的、依赖图形的数学题上，上限很低——而拒绝作答是校准过的退路。** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau 与 Heffernan（2025）]]在 376 道图形承载任务关键约束的图像必需[[math-education|初中]]数学题上评价了六个多模态模型。
在有图像时，推理模型 o4-mini 解出 57.7% 的题目，o3 解出 52.4%，而非推理家族为 34.0%–42.6%；当图形被隐去时，模型在 95.4%–98.9% 的运行中拒绝作答而非猜测——这种弃答模式可被导师读作缺失情境的信号，而不是学习者的错误。

实际的设计含义是在多模态辅导中设置一个**视觉 grounding 检查点**：一个刻意步骤，系统在尝试求解之前先描述它看到什么，使学生或人类监督者有机会纠正感知错误。（[[syal-multimodal-dialogue-stem-2026|Syal (2026)]]）

- **照片是比渲染图形更严苛的考验。** 在 100 道由学生拍照并与干净数字副本配对的作业题上，15 个前沿模型损失了 21.0 至 60.0 个百分点的准确率（平均 33.9），而在经审计的配对失败中，87.8% 是感知性的 — 字形误读、空间关系颠倒，或把铅笔痕迹当作印刷内容（[[gao-homework-in-the-wild-mllm-perception-2026|Gao et al. (2026)]]）。

[[ai-assisted-physics-lab-report-assessment-2026|Abreu 等人（2026）]]补充了一个先决约束：一个公式、图形或单位可能出现在报告中却从未从处理过的文档中被检索出来，因此与教师的分歧可能是提取失败而非推理失败 — 这使提交格式成为评估设计的一部分。

### 3. 多模态评估与测量

多模态人工智能同时拓宽了评估的*内容*与用于打分的*信号*。

- **多模态反馈系统**整合结构化文本、幻灯片引用与流式音频旁白。在一项研究中，[[ai-feedback-quality|人工智能多模态反馈]]在学习上与教育者反馈相当，而在学生感知上*显著优于*它。（[[multimodal-ai-feedback-learning|Zhao (2026)]]）
- **多模态项目反应估计**使用微调的多模态大语言模型，直接从图文题上预测的选项概率重建项目特征曲线（IRT / 3PL），把多模态人工智能连接到[[educational-measurement|教育测量]]与[[item-response-theory|项目反应理论]]。（[[multimodal-item-parameter-estimation-2026|Ormerod and Kim (2026)]]）
- **教育视觉语言模型评价**与[[mllm-scientific-visualization-literacy|多模态大语言模型素养]]把该领域的评价工具包延伸到多模态推理与[[visualization|可视化]]。（[[drawedumath-vlm-struggling-students-2026|Lucy (2026)]]）（[[mllm-scientific-visualization-literacy|Do et al. (2026)]]）
- **多模态对手写[[chemistry-education|化学]]的评分暴露了一种格式依赖的能力边界：** [[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros 与 Kortemeyer]]用一个多模态推理大语言模型，对照[[rubrics|评分规则]]图像逐页评阅 296 名学生的一份手写普通化学期末卷，文本答案与化学反应方程评分可靠（归一化 F1 最高），但绘图与作图*比随机还差* — 背景网格在视觉上分散人工智能视觉，而科学图示/化学结构仍难解释 — 这强化了多模态人工智能的视觉对表征密集的工作并不稳健，最好配以对图形题的[[human-in-the-loop-ai|人工让渡]]来部署（[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros and Kortemeyer (2026)]]）。
- **构念识别与比较判断是可分离的技能。** [[cfes-p24-multimodal-slide-auditing-2026|Ma 等人（2026）]]把六项多媒体学习原则表达为可逆的幻灯片编辑加上视觉等价的假对照，发现两个模型都恢复了每一个操作、原则与修复（8/8），而严重度校准完全失败（0/8） — 一个合成分数会掩盖是哪一层失败。
- **公平增益可以被验证到存在。** 一个多模态注意力估计器只以微弱优势胜过纯视觉基线，而其针对性别的 MAE 差距正则化器把验证差距从 0.02 切到 0.005，却在留出被试上加大了差距与最差组误差 — 因此需要子群感知的、被试级重复的验证才能在部署前可信（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人（2026）]]）。
- **多模态评分可以在题目级评分滞后之处复现一种选拔结果。** 对 10,364 页手写奥林匹克与[[higher-ed|大学]]试卷评分时，一个大语言模型与阅卷人总分在 r = 0.93–0.96 上匹配，并把同样五名学生放进奥林匹克队，而部分一致只达到 70%：是第二读者证据，而非一个记录在案的评分者（[[ai-grading-handwritten-physics-2026|Pathak 等人（2026）]]）。
- **图表生成是一个能力前沿，而非已解决的问题。** 在一个对多模态输出评分的 15,246 题物理基准上，合成或编辑结构化物理图被证明比答题更难，而领先模型仍低于 70% 的严格掌握 — 证据表明视觉*生产*落后于视觉*理解*（[[omniphys-multimodal-physics-benchmark-2026|Chen 等人（2026）]]）。

多模态还有第二种含义：融合来自学习者身体而非内容的信号，其中眼动追踪、脑电、皮肤电活动、心率变异性与摄像头姿态为注意、投入与[[cognitive-load-theory|认知负荷]]的估计提供输入。这条感知线索位于 [[sensor-and-gaze-analytics|传感器与注视分析]]，其效度与同意问题不同于多模态内容所提出的那些。

## 用于语言与无障碍学习的多模态人工智能

多模态系统也扩展可达与[[personalized-learning|个性化]]。人工智能引导的音频[[video-education|视频]]学习工具调整播放速度、产出多模态视频摘要，并支持发音练习。（[[ai-guided-learning-audiovideo-2026|Kawamura (2026)]]）多模态知识图跨图像与文本为教育任务推理，（[[multimodal-knowledge-graph-educational-reasoning|Meem (2026)]]）而多模态表征通过跨模态翻译信息（例如文本到音频或视觉）改善[[inclusive-learning|包容性学习]]。领域应用包括手写数学评分与诊断、（[[llm-cognitive-diagnosis-handwritten-math|Kim (2025)]]）带多模态信号的[[affective-tutoring|情感辅导]]、（[[multimodal-affective-its-presentation|Suen and Hung (2026)]]）（[[kar-mathbuddy-affective-math-tutoring-2025|Kar (2025)]]）专门领域的文本到图像学习、（[[nuclear-diffusion-text-to-image-learning-2026]]）以及隐私感知的多模态课堂感知。（[[privacy-aware-classroom-incident-recognition-2026|Parmar et al. (2026)]]）Bird（2026）演示了一种文本内部的多模态形式：把一个微调的 ELECTRA 变换器与计算语言学特征分析相融合，按英国关键阶段对英国文学分类，融合模型（F1 0.996）远超每一个单模态基线 — 证据表明结合表征形式（即使在文本之内）可以胜过单模型方法。

## 挑战与设计含义

1. **缩小多模态差距。** 多模态辅导系统应包含视觉 grounding 与结构化对话支架，而非假定视觉能力稳健。（[[syal-multimodal-dialogue-stem-2026|Syal (2026)]]）
2. **把多模态提示当作可教技能对待。** 人工智能素养课程必须处理模态特定的提示、跨模态的一致性与对多模态输出的批判性评价。（[[multimodal-prompting-ai-literacy|Hashemi (2026)]]）
3. **保全人类的意义建构。** 多模态人工智能应当增强而非取代学习者自己对跨模态意义的建构与评价。（[[multimodal-learning-genai|Varga-Atkins (2026)]]）
4. **把评价延伸到多模态效度。** 当人工智能给多模态制品评分或生成它们时，必须检视[[assessment-validity|评估效度]]、偏差与可靠性。（[[multimodal-item-parameter-estimation-2026|Ormerod and Kim (2026)]]）（[[ai-ed-evaluation|人工智能教育评价]]）
5. **留意公平与隐私。** 图像密集问题上不可靠的支持与多模态感知的数据需求，都带有公平与隐私含义。（[[syal-multimodal-dialogue-stem-2026|Syal (2026)]]）（[[privacy-aware-classroom-incident-recognition-2026|Parmar et al. (2026)]]）
6. **把流水线匹配到内容。** 一个网络安全实验室助手的多模态大语言模型更好地处理了密集视觉幻灯片，而[[ocr-handwriting-recognition|OCR]]与语言模型结合的方式在以文本为中心的幻灯片上提供了可比的指导价值，计算成本却显著更低（[[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel et al., 2025]]）。
7. **采集多路流不等于整合它们。** 一项对 23 项 AI-for-[[embodied-learning|具身学习]] 研究的综述把多模态工作分为三个层次——并行采集的流、在共享时间轴上对齐的流、在一个模型内部融合以估计学习者状态的流——并把多数研究放在第一层，把图像与文本或动作与文本配对，却从未把它们连接起来。一项研究在事后对齐面部情感、注视与人脸检测；最接近融合的做法用马尔可夫过程从腕带与骨骼信号建模联合状态，而且在会话结束后运行，而不是用于告知学习者收到的反馈。没有一项被综述的系统在使用过程中融合其输入（[[kim-ai-embodied-learning-review-2026|Kim 与 Han（2026）]]）。

## 对实践的启示

教师可以在图表密集的辅导中要求一个视觉接地检查点：系统在求解之前描述它看到了什么以及在哪里看到，学生纠正任何误读。评估设计者可以把图形题转交人工复核，因为对图画与图表的多模态评分低于随机水平，而文字回答得分可靠，并把最终成绩留给教师。课程设计者可以标明 AI 支持最弱的地方，因为准确率在构建学科深层概念理解的图像丰富问题上下降。教师教育者可以教授模态特定的提示，包括跨模态的一致性与对生成的视觉与音频输出的批判性评价。研究者可以在课程实际使用的图像上，于维度层面验证多模态工具，而不是为整个模型引入一个聚合基准分数。管理者可以在采用课堂感知之前要求同意与隐私审查，因为其效度与同意问题不同于多模态内容所提出的那些。

## 常见误解

**“模型答对了，所以它一定读对了题目。”** 把同一道题以干净的数字副本和一名学生的手机照片两种形式呈现。要求模型在解任一版本之前先展示哪些符号是一组的。[[gao-homework-in-the-wild-mllm-perception-2026|Gao 及其同事]]发现，模型常常误读照片中的空间关系。

**"多模态模型能处理多模态问题。"** 当意义由图形而非文本承载时，准确率急剧下降。一个[[physics-education|物理]]导师在基于文本的问题上约 **96%** 的时间答对，但在意义嵌于图表的问题上降到约 **74%**，这就是**多模态干扰效应**。二十二个百分点的能力恰好在学科内容所在之处消失。

**"在提示里加一张图就能解决图表问题。"** 输入模态不是瓶颈，干扰才是。一个收到了图表却仍从周围文字推理的模型，是被交给了信息却没有使用它，这正是除非有人比较两种题目格式、否则这一失败不可见的原因。

**"多模态能力是一架单一的梯子，因此总体最强的模型就是图像密集任务上最好的模型。"** 能力是任务特定的，一个在通用[[benchmark|基准]]上领先的模型可能在受力图上落后。对图像密集的学科而言，相关的检验是那个意义嵌于图形之中的检验。

**"纯文本辅导的局限是麻烦，而不是[[curriculum-design|课程]]问题。"** 在图形*就是*问题的学科里，即物理、化学、几何、工程与医学，纯文本导师的能力边界落在被评估的内容之内，而非其边缘。
