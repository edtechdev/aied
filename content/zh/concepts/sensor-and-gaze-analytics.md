---
title: 传感器与注视分析
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
translation_of: concepts/sensor-and-gaze-analytics
source_updated: "2026-12-16T10:25:44-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **传感器与注视分析** —— 使用眼动追踪、脑电图、皮肤电活动、心率变异性以及由摄像头推导的姿态，来推断[[cognitive-psychology|注意]]、[[student-engagement|参与]]、[[cognitive-load-theory|认知负荷]]与情感等学习者状态。在[[ai-education|教育中的 AI]]里，这些信号承诺提供测验与自我报告无法给出的、连续的、非言语的学习视角。它们也处在这一领域最难的推断问题的中心：传感器记录的是身体，不是心智，而每一项关于学习者思考或感受的主张，都是叠在那份记录之上的一种解释（[[kim-ai-embodied-learning-review-2026|Kim 与 Han，2026]]）。

## 值得思考的问题

- 一个网络摄像头可以显示你的眼睛在整堂课期间都停留在视频播放器内。这是否意味着你在注意？
- 如果一个导师能实时估计你的认知负荷，它应当不问你就据此行动吗？
- 学生的注视可能因为抽动、视觉障碍或文化规范而离开屏幕。对这名学生来说，一个“低注意”标记意味着什么？
- [[higher-ed|大学]]是否应被允许为改进课程而收集大脑与心脏数据，而真正的知情同意需要什么？
- “75% 的参与度准确率”听起来很精确。传感器实际触及了参与的哪一层，又漏掉了哪一层？
- 监考如今读取姿态与头部运动。检测不当行为与评判一具身体之间的界线在哪里？

## 引言

传感器与注视分析描述了一类把学习者的物理测量转化为教育推断的方法。这些测量包括眼睛停留的位置与时长、头皮的脑电活动、汗腺反应、心率逐拍变化，以及头部与躯干的位置和运动。这些推断包括注意、参与、认知负荷、困惑、压力，以及在[[assessment|评估]]情境中的疑点。本页关注的正是这一测量层：关于更宏大的计划及其主张，见[[affective-computing|情感计算]]；关于导师在获得一项推断后应当如何基于它行动，见[[affective-tutoring|情感辅导]]。

其吸引力很直接。[[self-report-measures|自我报告]]是回溯性的且粗糙，测验只在少数时刻采样学习。传感器连续运行，且几乎不占用学习者的意识努力。这种组合使传感成为[[learning-analytics|学习分析]]与[[student-modeling|学生建模]]的核心，也催生了大量文献 —— 其中传感在技术上令人印象深刻，而解释却很单薄。

一项把 AI 与[[embodied-learning|具身学习]]配对的、涵盖 23 项研究的[[meta-analysis-systematic-review|系统综述]]把这种失衡具体化。分析与评价占编码 AI 角色的 40.0%，识别与检测占 22.5%，而反馈与教练仅占 15.0%。传感类角色占角色标签的 62.5%，参与式角色占 35.0%（[[kim-ai-embodied-learning-review-2026|Kim 与 Han，2026]]）。这一领域更擅长观察[[learners|学习者]]，而非改变接下来发生的事。

## 每种信号实际测量什么

**注视与注视停留。** 眼动仪报告眼睛指向何处、停留多久、何时扫视，以及分散得多广。WebGazer 这类基于屏幕的系统从网络摄像头估计注视，而眼镜式设备直接追踪眼球。TutorLoop 把注视转化为两个量：注意是内容区域内注视点的百分比，工作负荷是注视熵，其理由在于分散的注视反映认知负荷（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。面向儿童的注视感知助手 Ollie 则在一幅图中定义兴趣区域，当孩子看向其中之一时触发叙述（[[gaze-informed-ai-children|Wu 等人，2026]]）。

**脑电图。** EEG 以高时间分辨率记录头皮上的电压波动。它是这一族信号中唯一直接触及皮层活动的信号，这也是它吸引评估研究的原因。实用的教育系统使用干电极与少量通道：E3Sense 采用四个 125 Hz 的干式 EEG 通道，并分析其中两个额部通道（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。研究级设备走相反的路：Kosmyna 等人（2025）使用 32 通道 EEG，比较学生用[[llm|大语言模型]]、搜索引擎或不使用工具写作的情形，发现 LLM 组的神经连接最弱（[[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna 等人，2025]]）。该研究也是对单通道证据最清晰的警告，因为其核心主张依赖于一次可选的分组交叉环节，而 54 名参与者中只有 18 人参加。

**fNIRS 超扫描。** 同时记录两名学习者，测量的是脑间同步，而不是单个大脑：[[ai-exemplar-attribution-creativity-education-2026|Xiaoyong 等人（2026）]]发现，归于人类的[[rubrics|范例]]提升了运动前区同步与想法独特性，归于 AI 的范例则使其下降，且两种行为上的增益在撤除后都未能保持。

**皮肤电活动。** EDA 测量汗腺导电率，是交感唤起的指标。它对压力、努力与情绪强度都有反应，却无法在它们之间区分。同一构念出现在腕带中，也出现在由眼动仪框架固定、相距几厘米的额部电极中（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。

**心率与心率变异性。** 心率反映唤起，逐拍变异则标示自主神经恢复。在一项 458 名学生佩戴 Oura 戒指的为期一年的研究中，情绪耗竭式的语言与较低的睡眠效率和较低的心率变异性相关（[[affective-text-wearable-student-health|情感文本与可穿戴传感，2026]]）。两项测量都不能确定原因。

**基于摄像头的姿态与运动。** 监考系统可以逐帧提取十七个身体关键点，并推导姿态偏离、头部运动趋势与上半身运动（[[arif-automated-online-proctoring-yolov11-2026|Arif 等人，2026]]）。这测量的是运动。把它称为可疑行为，是另一个缺乏支持的步骤。

这些信号在采样率、噪声与仪器负担上各不相同。E3Sense 把十二个 EEG 窗口、六个眼动窗口与三个 EDA 窗口对齐为一个 166 维的共享 120 秒表征（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。EduGage 同时运行七类设备，并得出结论：轻量化的组合承载了大部分可用信号（[[engagement-assessment-video|Leng 等人，2026]]）。

## 这些信号被用来做什么

**[[video-education|视频学习]]中的参与检测。** E3Sense 让 30 名大学生为每个视频的五个片段评分，共产生 450 个评分。一个融合模型在留出的参与者上达到 75.0% 的“差一级以内”平衡准确率，而众数基线为 63.0%（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。EduGage 在 16 名参与者和 715 个探测窗口上报告 MAE 为 0.81、差一级以内准确率 83.75%（[[engagement-assessment-video|Leng 等人，2026]]）。两者都把这些估计视为近似值。

**课堂中的注意估计。** 一个[[multimodal|多模态]] Transformer 在 DIPSER 这个包含 57 名受试者的自然情境数据集上融合面部图像与可穿戴信号，达到 MAE 0.283。它相对纯视觉基线的优势并不大，作者得出结论：面部特征是主要的信息来源（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。

**认知负荷与反馈时机。** TutorLoop 使用由注视推导的注意与工作负荷，通过一个[[reinforcement-learning|强化学习]]智能体在四种[[feedback|反馈类型]]中选择。在 187 名参与者中，完整系统比基线介入得更少，却提升了注意并降低了工作负荷（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。

**监考与诚信。** 基于姿态的监考在其自建的标注场景集上报告了接近天花板的成绩：99.56% 的准确率与 0.9957 的 AUC（[[arif-automated-online-proctoring-yolov11-2026|Arif 等人，2026]]）。可穿戴 AI 从另一侧改变了同一问题。智能眼镜消除了监考所依赖的注视下垂与姿态移动，Corbin 及其同事把这一状况称为双重透明（[[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin 等人，2026]]）。

**情感与[[well-being|福祉]]。** 考试期间收集的生理信号能预测成绩类别，随机森林在 30 次重复中达到 0.96 的均值（[[physiological-signals-exam-outcomes-ml|Yamazaki 与 Rimal，2026]]）。最强的预测因子是皮肤电活动、加速度计运动与皮肤温度。那是唤起与运动，不是理解。

**评估研究。** EEG 已被检验为熟悉度与心理表征的直接测量。两条路线都有前景，也都仍属探索性，下一节将讨论这一点。

## 推断的缺口

上述每一种用途都依赖一条链：一个生理或行为事件、由它计算出的特征、在标签上训练的模型，以及一项关于心理状态的主张。每一环都在漏。

标签往往是最弱的一环。E3Sense 预测的是学习者自己的片段评分，而其中 63% 的评分落在两个“投入”层级上。模型可以通过学习分布而非状态来取得好成绩。当研究者加入学习者自己对参与的定义后，准确率从 64.6% 升至 71.5%，这说明标签与信号部分测量的是不同的东西（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。

[[assessment-validity|效度验证]]可以把模型抬高。一项针对 EEG 熟悉度预测的十五个模型的基准，在分层交叉验证下达到 0.9853 F1。而尊重时间结构的、与试次无关的 Group K-Fold 把峰值降至 0.6038 F1，对照的是 25% 的机会水平（[[eeg-familiarity-automated-assessment-2026|Nanayakkara 与 Halloluwa，2026]]）。第一个数字描述的是泄漏；第二个描述的是学习。

**这种膨胀是系统性的，而不是某个实验室的失误。** 把 14 个数据集放在同一个与个体无关的协议下重新运行，把该领域报告的准确率压向机会水平。在中国 EEG 数据集上，原始的用户相关评估给出的 87.6% AUC，在测试学习者变为未见过的之后变成 59.1%，而没有任何一种模态——EEG、面部视频、眼动追踪或生理信号——明显超过机会水平（[[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi 等人，2027]]）。更简单的分类器匹配或胜过了深度模型与联邦模型，这正是信号单薄时的样子。走神是这一测试案例；协议才是论证本身，因为每一项主张传感器读取了某种心理状态的说法，都是关于泛化到模型从未见过的学习者这一主张。

**走神检测器可以命中其指标却什么也没检测到。** Bodonhelyi 等人（2026）表明，当阈值在不平衡数据上调参时，少数类 F1 有一个下限：把每个片段都标注为走神会得到 F1 = 2p/(1+p)。一个广泛的网络摄像头流水线在两个参与度数据集上越过了这个下限，达到 91.2 AUROC，但在三个走神基准上没有任何配置显著超过它，而且两名对标签盲评的人类评分者处于随机水平。他们得出结论：视频可能只看见那些在行为中显现出来的注意解耦片段（[[bodonhelyi-mind-wandering-observability-2026|Bodonhelyi 等，2026]]）。

神经相关物不是分数。由 EEG 重建的图像在 55 个参与者—视频观测上与测验成绩相关，R² = 0.79。正确作答的项目也比错误项目表现出更高的语义相似度。然而有一名参与者产出了高质量的重建却作答错误，因此重建质量不能被读作正确性（[[seeing-cognitive-representations-eeg-reconstruction|Su 等人，2026]]）。

注意不是学习。在 TutorLoop 中，注意与学习的相关为 r = 0.017，而工作负荷呈负相关，r = -0.168（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。一个最大化注意信号的系统所优化的东西，接近于噪声。

信号也可以反转构念。在 37 段录制的护理[[simulation|模拟]]中，一个微笑检测器与观察者评定的[[empathy|共情]]呈负相关（r = −0.322），而身体接触检测与四项观察者测量的一致度为 0.46 至 0.54；观察者把对着痛苦病人的微笑读作不合时宜，而模型读作面部动作（[[nissan-nursing-empathy-computer-vision-2026|Nissan 等人，2026]]）。

传感器可以记录到共在，而研究却声称它记录的是互动：[[hur-computational-analysis-teacher-group-interactions-2026|Hur 等（2026）]]发现，一个基于姿态的检测器只达到 55% 的召回率，在人工编码者在师生小组互动中识别出的 20 个事件中只捕捉到 11 个。[[teacher-role|教师]]在 49.2% 的编码片段中位于小组边界之内，而学生看向教师的比例只有 25.4%，两种比较中都没有任何音频特征发生变化，因此该管线登记的是空间上的共在，而非持续的互动。

生理剖面不是诊断。考试压力模型从唤起与运动预测成绩类别，而作者坚持：输出应当与个人处境和心理健康背景并列，而不是进入高风险决策（[[physiological-signals-exam-outcomes-ml|Yamazaki 与 Rimal，2026]]）。

最后，采集不是整合。Kim 与 Han 发现，多数多模态研究并行收集数据流，只有一项在事后对齐了面部情感、注视与人脸检测，而没有任何一项在学习者使用系统时实时融合其输入（[[kim-ai-embodied-learning-review-2026|Kim 与 Han，2026]]）。一页同步的通道看起来可以像学习者的模型，而它只是一份记录。

## 感知学习者的伦理

**同意被制度权力削弱。** 必须上课或必须参加考试的学生无法自由拒绝摄像头或可穿戴设备。人口学属性甚至可能不是自愿提供的：DIPSER 的性别、年龄与族裔标签是由计算机视觉模型从图像推断的，而非参与者提供（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。为了检验模型是否公平地对待某人而推断此人是谁，本身就是一种画像行为。

**生物特征数据不是普通的分析数据。** EEG、EDA 与心率变异性都与健康相邻，在许多司法辖区属于特殊类别数据。它们能揭示睡眠、压力与医疗状况，远远超出课程所需。一个面向儿童的注视感知系统，即便在小型先导中也引来了一位家长的[[privacy|隐私]]异议（[[gaze-informed-ai-children|Wu 等人，2026]]）。

**功能蔓延是常态路径。** 福祉监测变成风险标记，风险标记变成评分证据。Corbin 及其同事展示了这种漂移的评估版本：一旦物理隔离失效，检查就从作品转向身体，学生必须证明自己的眼镜是矫正性的、设备是治疗性的（[[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin 等人，2026]]）。

**[[equity-in-ai-education|公平性]]失败聚集在彼此不同的身体上。** 基于面部的注意估计依赖肤色、眼镜与光照。基于注视的注意惩罚回避目光接触的学习者，包括一些自闭症与[[neurodiversity|神经多样性]]学生。基于姿态的监考会标记抽动、自我刺激行为与文化性的运动规范。那项监考研究并未检验被标记的姿态是否对应不当行为，也未检验检测器是否公平地对待[[special-education|残障学生]]或注视上的文化差异（[[arif-automated-online-proctoring-yolov11-2026|Arif 等人，2026]]）。在这里，[[regulation|监管]]不是修复；它是把错误洗白成规则的一种方式。

**公平性主张需要受试者层面的证据。** 一个针对性的性别正则项把验证 MAE 差距从 0.02 降到 0.005，随后却在留出的受试者上同时提高了差距与最差组误差（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。把单次划分报告为[[bias-mitigation|公平性]]的证明，是一种带有公平代价的设计失败。

**隐私可以被设计进去。** TutorLoop 在客户端运行 WebGazer，使原始注视数据从不离开浏览器（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。这一选择表明，部分成本是架构性的而非固有的。更难的问题是：这种推断是否应当存在。

## 实践启示

- 教师可以不再把注视、姿态或面部标记当作注意或不当行为的证据，因为该信号记录的是身体而非心智状态。
- 评估设计者可以要求在让任何基于传感器的检测器影响成绩之前，先在模型从未见过的学习者上验证。
- 管理员可以在学生无法拒绝而不受学业惩罚时，拒绝把生物特征传感设为课程要求，并可以防止健康监测变成通往评分证据的路径。
- 研究者可以在发表的每一个准确率数字旁报告标签来源、留出划分，以及随机或更简单模型的基线。
- 教师发展者可以向教学团队简报哪些信号会误分类自闭症、残障与文化上不同的学习者，使标记永远不会被读作裁决。
- 教学设计者可以在推断允许时把原始传感器数据保留在设备上，并首先追问该推断是否应当存在。

## 常见误解

**“眼动追踪告诉了你注意在哪里。”** 它告诉你眼睛指向哪里。注视可以停留在幻灯片上，而学习者在想别的事；它也可以因为与注意无关的原因离开屏幕。TutorLoop 的注意测量与学习的相关为 r = 0.017，这接近于毫无关系（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。

**“生理信号是心理状态的直接读数。”** EDA 标示交感唤起，心率变异性标示自主神经恢复。两者都不区分压力、努力与兴奋。一个从 EDA、运动与皮肤温度预测考试成绩的模型，学到的是身体的唤起签名，而不是学生的理解（[[physiological-signals-exam-outcomes-ml|Yamazaki 与 Rimal，2026]]）。

**“高分类准确率意味着系统检测到了该状态。”** 准确率取决于标签、划分与基准率。当验证尊重试次边界时，EEG 熟悉度预测从 0.9853 跌至 0.6038 F1（[[eeg-familiarity-automated-assessment-2026|Nanayakkara 与 Halloluwa，2026]]）。监考的 99.56% 描述的是一个专门构建的标注场景集，而不是真实考试（[[arif-automated-online-proctoring-yolov11-2026|Arif 等人，2026]]）。

**“参与是一件事，所以一个分数就能代表它。”** 这一构念有三条脉络，而传感器主要触及第一条。E3Sense 发现学习者以不同比例通过认知、行为与情绪指标来定义它，而这些定义改变了预测（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。单一数字掩盖了被测量的是哪一层。

**“如果模型在验证划分上公平，它在课堂上就公平。”** 一个在性别组之间拉平验证误差的正则项，让留出集上的差距变得更糟（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。公平性是部署的属性，不是检查点的属性。
