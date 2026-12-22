---
connected_resources: [splatworks]
title: 隐私
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [equity-ethics-pedagogical-safety-research, ai-guidance-children-under-13, institutional-ai-policy, ai-monitoring-student-data, ai-tutor-memory, evidence-against-ai-detectors-education]
type: concept
technology: [learning-analytics, personalized-learning]
ethics: [equity-in-ai-education, ethics]
level: [k 12]
confidence: high
institutions: [educational-policy-ai, governance, regulation]
translation_of: concepts/privacy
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [remote-proctoring, learning-analytics, personalized-learning, k-12, ethics, regulation, equity-in-ai-education, governance, educational-policy-ai, pedagogical-safety, legal-issues-and-risks, student-experience, student-support-and-success, ocr-handwriting-recognition]
connected_articles: [stefanile-middle-secondary-ai-guidance-2026, bekos-contextual-leakage-ai-chat-platforms-2026, villegas-ch-federated-explainable-learning-analytics-2026, learning-analytics-to-educational-interventions-2026, automated-online-exam-proctoring-decade-review-2026, agentic-literacy-debt, ai-fatigue-academic-contexts, ai-lms-middle-school-longitudinal, child-safety-genai, eduzone-llm-safety-k12, spritz-ai-disciplinary-mediation-student-teams-2026, teachlm-post-training-llms-education, bassett-ai-detectors-education-2026, privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026, agarwal-ethical-values-norms-aied-2026, harerimana-remote-proctoring-nursing-scoping-2026, edtech-privacy-deferral-2026, kaziya-learner-data-privacy-governance-2026, wells-genai-research-assistant-sociology-2026, li-authorship-attribution-risk-student-texts-2026, eze-anderson-worsley-cartoonification-visual-privacy-2026, zhang-disclosures-add-up-privacy-llm-2026, ironsi-emotional-data-privacy-ai-elt-2026, karran-multi-stakeholder-responsible-ai-2025, xie-privacy-preserving-multimodal-learning-analytics-2027, gutierrez-privacy-aware-learning-analytics-federated-2026, agal-privacy-preserving-synthetic-learner-dataset-2026, abedi-cultivating-literacy-young-learners-blockchain-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **隐私（Privacy）** — 在受 AI 增强的学习环境中，对学生数据、身份与[[agency|自主]]的保护。随着 AI 系统为[[personalized-learning|个性化]]、[[learning-analytics|分析]]与[[adaptive-learning|自适应教学]]收集日益细粒度的行为数据，隐私关切随之加剧。它是[[ai-education|教育中的人工智能]]的一项核心伦理与监管约束：几乎每一个个性化、预测或评价的 AI 工具都依赖学习者数据，这使数据最小化、同意、透明度与安全成为基础性设计要求，而非事后补记。

## 值得思考的问题

- 什么学生数据会让你即使它能改善你的学习，也不愿被收集？个性化在何处变成监视？
- 许多学生“没有有意义的选择”而只能使用被指定的平台，使同意流于名义。你可曾同意过某件事却不真正理解收集了什么、为何收集？真正的知情同意需要什么？
- 同一份驱动自适应个性化学习的学习者数据，也带来误用与伤害的风险。你能说出一个你愿意为之让渡某些隐私的个性化益处 —— 以及你不愿跨越的界线吗？
- 隐私保障可能“默认只保护某些学习者”。哪些学生可能最暴露，隐私又如何连接到公平与[[bias-mitigation|公正]]？
- 持续的 AI 监控 —— 即便出于善意 —— 也能塑造行为与[[anxiety-and-stress|焦虑]]。被注视何时改变了你的行为，这对课堂 AI 感知意味着什么？
- 对儿童而言，隐私延伸到数据保护之外的安全。为什么通用安全工具可能漏掉来自未成年人的、与教育相关的风险，谁又应当在场？

## 引言

隐私是教育中可信 AI 的前提。因为 AI 系统随数据而改善 —— [[personalized-learning|个性化]]需要详尽的学习者画像，[[learning-analytics|学习分析]]需要细粒度的交互日志，而[[llm-training-and-fine-tuning|微调的导学模型]]需要真实的学习者–导学转录 —— 使自适应、可规模化教育成为可能的同一份数据，也带来监视、误用与伤害的风险。本知识库把隐私视为与[[ethics|伦理]]（规范框架）、[[regulation|监管]]（法律要求）、[[governance|治理]]（机构责任）以及[[equity-in-ai-education|公平]]（谁被保护、谁被暴露）不可分割。其隐私文章围绕四个反复出现的问题聚集：规模化收集、同意与透明度、安全与匿名化，以及儿童所应得的独特保护。

## 核心隐私挑战

- **规模化数据收集。**[[learning-analytics|学习分析]]与[[edtech-platform|教育平台]]收集点击流、写作、击键与交互数据。隐私[[research-methods-aied|研究]]考察的核心问题是，这种收集是否与教育收益相称 —— 而[[learning-analytics-to-educational-interventions-2026|可信 LA 研究]]把隐私与数据治理视为前提而非附加项：伦理合规、数据安全与透明的算法，正是使数据驱动的教育变革真正有意义的前提。

- **同意与透明度。**学生与[[parents-and-families|家长与家庭]]很少理解 AI 工具收集什么数据、如何使用、存储于何处。这种机构与[[learners|学习者]]之间的权力不对称是一个反复出现的主题 —— 学生可能没有有意义的选择，只能使用被指定的平台，使“同意”流于名义而非知情。本知识库将此连接到[[trust-calibration|信任]]与[[ai-use-disclosure|披露]]：学习者对 AI 的使用与机构对学习者数据的使用，都取决于对收集什么、为何收集的透明。

- **情感数据是被推断的，而非被披露的。** Ironsi（2026）把情感数据隐私与一般数据隐私区分开来，因为情感是从面孔、声音与互动模式中推断出来的，而不是自愿提供的（[[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi, 2026]]）。这一构念结合了对被监视的觉察、感知控制与边界保护，它并不等同于心理安全；针对所收集数据的通知与同意并不管辖系统所推断的内容。

- **隐私可能藏起情感支持工具所需要的信号。** 在一项四情境的小故事调查中，Karran 等人（2025）发现，在情感-AI 情境中，教师把更高的隐私评为降低信心，因为它减少了透明度，而更低的信心降低了使用意愿（[[karran-multi-stakeholder-responsible-ai-2025|Karran et al., 2025]]）。因此在情感系统中，隐私与可解释性相互权衡，而不是二者都简单地提升信任。

- **委托作为一种隐私机制，而不只是披露。**[[agentic-literacy-debt|Nama（2026）]]认为，[[agentic-ai|自主智能体]]跨会话继承权限且很少撤销，因此每一次不透明的委托都使用户习惯于不加审视地授予访问权 —— 这使关于*智能体而非人何时在行动*的知情同意成为隐私设计的一部分。

- **自主性扩大数据面。**一个智能体式表单填写系统在跨机构服务之间维护一个[[multimodal|多模态]]个人知识库，其评测基于取自 44 家公司招聘网站的 1,301 个唯一字段，作者把隐私保全的知识管理、访问控制与人工确认列为尚未解决的部署要求（[[large-language-models-teaching-learning-higher-ed|Li 等（2026）]]）。

- **安全、匿名化与数据来源。**即便是合法的数据，一旦泄露或被不当处理也会造成伤害。隐私保全技术在本知识库中多处出现 —— [[teachlm-post-training-llms-education|TeachLM]]展示了一条严格的流水线：逐会话同意、在内部服务器上移除 PII、为企业级保密而用真实数据后训练导学模型，表明合乎伦理地获取学习者数据既可能，也是高质量导学的前提。[[ai-lms-middle-school-longitudinal|联邦式与边缘 AI 架构]]使数据留在本地，减少集中收集。浏览器驻留推理把这推得最远：一个 WebLLM 导学系统作为静态站点运行，权重缓存在 IndexedDB 中，学生的代码、提示词与转录从不离开设备，也无需 API 密钥或按次计费 —— 尽管[[equity-in-ai-education|公平]]代价是一种新的硬件能力鸿沟，因为快速、无缝的生成依赖有能力的客户端 GPU（[[browser-sized-agents-slm-webllm-tutor-2026|Suvernev 等（2026）]]）。[[ai-detection|检测]]工具增加了平行的一类数据处理情形：[[bassett-ai-detectors-education-2026|Bassett 等（2026）]]指出，检测器供应商把学生作业存储在第三方服务器上，有时在隐私标准更弱的海外，同时伴随泄露风险与学生写作被商业利用的可能。

- **去标识化取决于可测量的检测质量。** [[ji-de-identification-personally-identifiable-information-2025|Ji 等（2025）]]在学生文本上评测了五种个人身份信息（PII）检测配置。微调后的 GPT-4o-mini 召回率达到 0.9589，成本为每 100 万 token 0.92 美元，约为 Azure AI Language 每 100 万 token 4.90 美元的六分之一。在误报会损害语料可用性的情形下，一个两阶段核验器把精确率提升到 0.8893；而低精确率的失败模式在语义上是破坏性的——把数学段落中的"牛顿"换成"大卫"，或在一个线索是"拿撒勒"的故事里把耶稣基督、马利亚与约瑟标记出来。

- **改写可以在不丢失分析价值的前提下降低可识别性。** 一条把学生帖子分解为内容、结构与风格、并在不共享任何学生的示例分区上聚合的流水线，降低了针对三类攻击者的作者归属风险，同时使下游任务性能与在原始数据上训练的结果相差不超过 1.8 个百分点（[[li-authorship-attribution-risk-student-texts-2026|Li 等（2026）]]）。
- **监视，以及监视与隐私之间的张力。**持续的 AI 监控 —— 即便出于善意 —— 也可能令人感到侵入。关于[[ai-fatigue-academic-contexts|AI 疲劳]]、[[remote-proctoring|远程监考]]与[[cognitive-offloading|过度依赖]]的研究把隐私与学生的[[well-being|福祉]]联系起来：当 AI 持续注视与追踪时，它塑造的是行为与焦虑，而不只是数据流。[[harerimana-remote-proctoring-nursing-scoping-2026|Harerimana 等（2026）]]编目了[[remote-proctoring|监考]]系统实际采集的内容 —— 面部图像、身份文件、包括 360 度环视的房间扫描、麦克风音频、面部识别、屏幕录制、锁定事件，以及击键与鼠标追踪，移动端监考还增加了 GPS 与自拍核验。他们发现，在符合其纳入标准的六项研究中，隐私与算法问责基本缺席，只能由相邻研究补足：一项被引调查中 83% 的受访者表达监视恐惧，58% 感到不适，72% 担忧数据隐私，而跨境供应商合同使 GDPR 与南非 POPIA 等工具所能提供的控制有限。保留与处理这些数据所带来的法律暴露 —— 谁是控制者、保存多久、谁可访问、同意是否真正自愿 —— 在[[legal-issues-and-risks|法律问题与风险]]中有梳理。

- **[[sensor-and-gaze-analytics|脑电图]]解码暴露注意力。**神经解码把隐私问题扩展到行为日志之外：[[seeing-cognitive-representations-eeg-reconstruction|Su 等（2026）]]从学习者在视频教学中的脑电图重建了他们所观看的内容，使解码出的表征异常暴露，而敏感神经数据的治理仍未落定。

- **个性化与隐私的权衡。**[[personalized-learning|个性化学习]]需要详尽的学习者数据才能运作，这与隐私形成结构性张力。本知识库探索在个性化与数据最小化之间取得平衡的路径 —— 足够调适的数据，但不至于让学习者被完全暴露。这是“多大程度才算相称？”这一问题的实践形态。

- **数据管理作为一项核心伦理价值。**[[agarwal-ethical-values-norms-aied-2026|Agarwal 等（2026）]]是一项对 25 篇文章的[[meta-analysis-systematic-review|系统综述]]，把数据管理（以数据/信息为定义的条目）列为[[ai-education|教育中的人工智能]]的六项主要伦理价值之一，与不歧视、人类监督、善意、可解释性与教育适切性并列。该综述发现这些价值紧密耦合且可能冲突 —— 例如可解释性对准确性/隐私、不歧视对数据管理 —— 产生伦理困境，且没有任何关于数据管理的规范直接面向终端用户，使学习者在伦理文献中大体处于被动。

- **隐私被推迟，而非被决定。**对教育科技专业人士的十二次访谈与对 48 个平台隐私政策的审计显示，隐私被认可为重要，却在产品生命周期中被一再推迟，责任被下放给云服务商、政策文件与下游学校。薄弱的隐私反馈使这种模式保持不可见，因为沉默看起来就像安全的证明（[[edtech-privacy-deferral-2026|Nair 与 Greenstadt，2026]]）。

- **监考的伦理证据基础薄弱。**一项对 80 项研究的综述发现，35% 未披露其数据集，40% 只评价单一模型，30% 无法复现，只有 25% 处理了伦理问题；误报 —— 标记正常行为 —— 仍是一项核心可靠性风险（[[automated-online-exam-proctoring-decade-review-2026|Malhotra 与 Chhabra（2026）]]）。

- **聊天界面泄露对话本身。** 在审计 42 个 AI 聊天平台之后，[[bekos-contextual-leakage-ai-chat-platforms-2026|Bekos 等（2026）]]发现 21 个平台把对话标题发送给第三方追踪器，七个教育平台平均每个约有 367 次追踪器请求，其中五个泄露了上下文。

- **披露会跨轮次累积。** 在一项针对六轮咨询对话的合成基准中，一个保留了先前轮次所泄露信息的本地防护，把对准标识符与第三方身份的精确重建率从 0.835 降到 0.390，而教育记录的含义仍保持 0.939 的可恢复度（[[zhang-disclosures-add-up-privacy-llm-2026|Zhang 等，2026]]）。

- **胜任力与权限各自失效。**一项关于学习者数据保护的“假设与理论”框架指出两类对比鲜明的失效：[[teacher-role|教师]]意识到隐私问题，却缺乏行动的权限或经批准的可替代方案；而机构提供了受保护的服务，教师却披露了不必要的信息，或接受了缺乏支持的推断（[[kaziya-learner-data-privacy-governance-2026|Kaziya 与 Lungu（2026）]]）。该框架把每一次收集、传输、推断或披露学习者数据的决定作为分析单元，将已展现的胜任力与机构层面的使能分别度量。

**教师受到与监视学生相同的系统的监视。** 一项 2026 年的 AAUP 调查收集了若干情形的记述：AI 扫描课程大纲中诸如 DEI 或性别之类的词，[[higher-ed|大学]]邮箱账户被外部公司使用，以及必修平台内建的、无法关闭的聊天机器人功能（[[aaup-state-of-ai-in-higher-education-2026|AAUP，2026]]）。这些都没有被描述为经过同意，受访者表示他们无从得知哪些保护适用。这一点值得与监考区分开来：系统不是在看着一名学生参加考试，而是在看着被雇来教书的那个人，借助的是机构所控制、而供应商可以读取的基础设施。

## 儿童安全与 K-12 保护

[[k-12|K-12]]情境要求更强的隐私保障，因为学习者未成年。这使隐私延伸到数据保护之外的[[pedagogical-safety|教学安全]]：儿童使用的工具必须不只保护他们的数据，还要保护他们免受伤害。[[child-safety-genai|儿童安全研究]]表明，通用安全分类器常常漏掉来自儿童、与教育相关的不安全提示，警告学校不能假定标准模型保障能保护较年幼的用户 —— 他们需要儿童特定的评价、基于事件的测试，与[[human-in-the-loop-ai|人工监督]]。这一框定把隐私连接到[[equity-in-ai-education|公平]]：默认安全与隐私实践保护了谁，反映了一个系统把谁的安全与自主视为不可谈判。

- **年龄门槛是法定的，而非合同约定的。**一款条款写着“13 岁及以上”的产品并不能因此规避 COPPA：当服务面向儿童、或提供者明知用户未满 13 岁时，该规则即适用，因此年龄筛查与数据最小化应写进部署条款，而非供应商的宣传文案。在 GDPR 第 8 条与第 12 条下，可核验的家长同意的可比下限通常为 16 岁，并须附适龄告知（[[stefanile-middle-secondary-ai-guidance-2026|Stefanile，2026]]）。

## 对实践的启示

- **把隐私当作设计要求，而非政策事后补记。**[[teachlm-post-training-llms-education|TeachLM]]的例子表明，同意、匿名化与安全的数据处理可以被建入数据流水线本身 —— 这是合乎伦理地来源那些使[[intelligent-tutoring|AI 导学系统]]有效的真实数据的模型。

- **为数据最小化而设计。**偏好只收集调适所需之物的路径（边缘/联邦式 AI、设备端处理），而非默认囤积交互数据。**[[privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026|Boyapati 等（2026）]]**为[[cognitive-diagnosis|认知诊断]]展示了这一点的一种具体联邦式形式：多个商业[[llm|大语言模型]]API 协作诊断，同时在聚合前于本地对每个模型的预测加入 ε-局部差分隐私噪声，使没有供应商看到原始学生数据 —— 这是一种隐私保全的架构，在不集中敏感学习者轨迹的同时保持[[intelligent-tutoring|AI 导学]]可用。联邦式学习还使**跨机构分析无需数据共享**成为可能：**[[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch 等（2026）]]**经联邦聚合跨机构训练一个多任务学业风险模型，使原始学习者数据留在本地、只有模型参数被共享 —— 这是集中式[[learning-analytics|学习分析]]的一种协作式、隐私保全的替代方案，在捕捉跨机构模式的同时保持数据主权。

- **限制导师能看到什么。** 对于[[ocr-handwriting-recognition|手写识别]]，让学生把照片裁剪到他们想获得帮助的那道题。完整的相机视野可能包含姓名、另一名学生的试卷或一段私人笔记。还要单独检查照片、提取出的文本以及任何笔迹记录随后会怎样处理。

- **移除身份，而不是管理身份。**[[intelligent-tutoring|AI Tutor Pro]]的设计使学生无需账户、也不留下任何画像：其隐私模型是一项设计选择，直接消除身份风险，而非在事后加以治理（[[owston-ai-tutor-pro-pedagogy-privacy-trust-2026|Owston，2026]]）。多数隐私建议要求机构去审计、最小化并取得同意；这是一种成本更低的结构性替代方案，适用于任何无需知道学习者是谁的工具。

- **去标识化的是视频，而不只是记录。** 在讨论敏感话题时，对每名学生的画面进行实时卡通化，提升了所表达的情绪基调，同时移除了可识别的面部 —— 这是一种采集端的设计，保留了同意书所无法提供的[[learning-analytics|学习分析]]信号（[[eze-anderson-worsley-cartoonification-visual-privacy-2026|Eze、Anderson 与 Worsley（2026）]]）。

- **先选定租用环境，再谈教学法。**Wells（2026）在一门社会学研究助理试点中使用大学授权的 Copilot 而非公共聊天机器人，使学生作业留在机构的 Microsoft 365 环境之内，并以一个五单元培训模块与一份五项、及格线 80% 的测验作为访问门槛（[[wells-genai-research-assistant-sociology-2026|Wells（2026）]]）。隐私控制与能力门槛作为同一项部署决定一同落地。

- **确保明确、知情的同意。**在学习者数据用于 AI 开发或改进之处，机构应透明说明收集、存储与使用 —— 且学生应有真正的选择，而非被指定的平台。

- **审计谁受到了保护。**隐私保障不应默认只保护某些学习者；[[equity-in-ai-education|公平]]要求同样的关照跨越年龄、语言、残障与社会经济界限适用。

## 关联

隐私连接到[[learning-analytics|学习分析]]（数据收集者）、[[personalized-learning|个性化学习]]（数据消费者）、[[k-12|K-12]]（更强的保护）、[[ethics|伦理]]（规范框架）、[[regulation|监管]]（法律要求）、[[governance|治理]]（机构责任）、[[equity-in-ai-education|公平]]（谁被保护）、[[pedagogical-safety|教学安全]]（儿童保护），以及[[educational-policy-ai|教育 AI 政策]]（政策回应）。它是任何负责任的教育 AI 部署都必须满足的基础性约束之一 —— 在本知识库的框定中，可信 AI 始于可信数据，原因即在此。

**注意力监测会以高风险基础设施的形式到来。** 它所需的信号是生物识别数据，而发现这些信号准确率偏低的那个基准（见[[sensor-and-gaze-analytics|传感器与注视分析]]）指出，在欧盟《人工智能法案》之下，此类系统很可能被列为高风险。作者补充说，持续监测会招来全景敞视与霍桑效应：学生为算法表演专注，而不是投入材料（[[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi 等（2027）]]）。一项效果不佳、部署成本又如此之高的能力，必须两次证明自己的合理性。

## 常见误解

- **"监考采集的是有限且已被充分理解的一块数据。"** 一份对[[remote-proctoring|监考]]系统实际采集内容的清单列出**面部图像、身份文件、包括 360 度环视的房间扫描、麦克风音频、面部识别**等等。其范围比多数同意流程所描述的更广。
- **"监考文献确立了监考的伦理。"** 一项对 **80 项研究**的综述发现，**35% 未披露其数据集，40% 只评价单一模型，30% 无法复现，只有 25%** 达到了报告标准。这份证据基础恰好在机构部署前最需要回答的那些问题上薄弱。
- **"隐私是一道合规勾选项，而不是设计约束。"** 几乎每一个个性化、预测或评价的 AI 工具都依赖学习者数据，这使数据最小化成为一个设计决定。一个离不开这些数据的工具，并没有一个可选的隐私设置，它有的是一项由设计所选定的数据依赖。
- **对数据实践的知晓并不来自看见它们。**[[bergdahl-student-epistemic-agency-ai-2026|Bergdahl（2026）]]发现，**47 名七年级学生**中有 **66%** 在[[conversational-ai|聊天机器人]]读取其写作时选择了保护性最弱的选项。另有 **47%** 把算法影响当作"只是好玩"，而这发生在**一个月前**的一堂课之后，那堂课把本班自己被记录的行为实时投影出来，学生们反应说这"很吓人"，还有几位留到课间继续使用该平台。让机制可见、却没有让代价具体的隐私教学，留下的立场并未改变。作者指出，这里的低分可能**比高分更可靠**，因为这些问题没有社会期待的标准答案，而责任与治理则容易引出听起来正确的回应。
