---
connected_resources: [writing-rhetoric-studies-in-the-loop]
title: 偏见缓解
created: "2026-07-14T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-literacy, teacher-role]
technology: [generative-ai, llm]
ethics: [bias-mitigation, equity-in-ai-education, ethics]
audience: [learners, instructors]
level: [higher ed, k 12]
confidence: high
connected_faqs: [ai-bias-fairness-education]
translation_of: concepts/bias-mitigation
source_updated: "2026-12-15T20:30:00-05:00"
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
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [differential-effects-across-learner-groups, automation-bias, explainable-ai, guardrails, equity-in-ai-education, ethics, ai-ed-evaluation, automated-assessment, automated-essay-scoring, educational-measurement, knowledge-tracing, llm, generative-ai, privacy, human-in-the-loop-ai, trust, cognitive-offloading, ai-literacy, student-experience, ai-education, recommender-systems-and-learning-paths]
connected_articles: [face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning, nspa-neuro-symbolic-pedagogical-alignment-2026, ai-scoring-language-bias-physics, gender-bias-transfer-llm-writing, paternalistic-filter-llm-history-education, fair-explainable-edu-recommendations, temporal-smoothness-debiased-kt, ground-truth-reliability-aied, data-annotations-pedagogical-hints, antiskillbench-persona-skills-privacy-2026, genai-minoritized-knowledges-disability, marked-pedagogies-linguistic-bias-writing-feedback, lopez-pernas-llm-appropriate-student-support-2026, bias-representation-text-to-image-education-2026, agarwal-ethical-values-norms-aied-2026, nlp-student-evaluation-teaching-scoping-review-2026, genai-social-bias-software-engineering-education-2026, fairness-theatre-early-warning-systems-2026, hooshyar-responsible-trustworthy-educational-data-mining-2026, villegas-ch-algorithmic-bias-reweighting-2026, akinwumi-fairness-ai-tutoring-multilingual-2026, choi-beyond-biased-not-2026, albuquerque-learning-analytics-uncover-ethnic-bias-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **AI 教育中的偏见缓解** —— 对 [[intelligent-tutoring|AI 导师]]、评分器、推荐器与教育系统中不公平的、与身份模式化的行为的识别、测量与减少。偏见可以在 AI 管线的任何阶段进入 —— 训练数据、模型行为、提示、评分与部署 —— 并表现为基于语言、性别、种族、文化或其他身份特征对[[learners|学习者]]的差别对待。缓解横跨数据整理、去偏算法、[[prompt-engineering|提示设计]]、公平评分方法、[[explainable-ai|可解释性]]与评估。它是 [[equity-in-ai-education|AI 教育中的公平]] 的技术对应物，也是 [[ethics|AI 教育伦理]] 的核心关切。

## 值得思考的问题

- 偏见可以在 AI 管线的任何阶段进入 —— 训练数据、模型行为、提示、评分与部署。在读之前，你预期偏见存在于这条链的何处？本页认为它几乎处处皆可现身。有一处是你没想到的？
- [[research-methods-aied|研究]] 显示，AI [[physics-education|物理]] 评分系统性低估那些文本解释语言质量较低的学生 —— AI 给语言打分，而非理解。为何一个总体上与人类评分者吻合良好的系统，仍可能持续地惩罚非母语者或不太流利的写作者？
- 一项研究发现，一个带性别偏见的提示使学生的作文表现出更大的“能动性缺口”与更多性别刻板的内容 —— 偏见从工具转移进了学习者自己的作品。这对“偏见不只是一种不公平的分数、而是一股能重塑学生产出与自我认知的力量”说明了什么？
- 另一项研究显示，当用学生属性个性化时，大语言模型会以符合刻板印象的方式转移[[feedback|反馈]] —— 对“marked”学生过度使用赞扬、扣留批评，即便作文完全相同。“温和地”有偏见的反馈为何可能比一个明显错误的分数更有害，因为它更难被察觉？
- 缓解横跨数据整理、去偏算法、中性提示设计、公平评分方法、可解释性与人类监督。你认为哪一个单一的缓解杠杆会对你依赖的 AI 系统带来最大改变，而你需要审计什么才知道它起了作用？
- 中性提示在很大程度上避免了诱发性别分化的语言 —— 这说明提示设计是一个实用的缓解手段。但如果偏见可以通过数据、评分或部署被重新引入，为何只修提示是一个不完整的答案？

## 引言

偏见缓解之所以重要，是因为 [[ai-education|教育中的 AI]] 并非中立：用主导语言与文化数据训练的系统能系统性地使边缘化学习者处于劣势，从惩罚非母语写作者的 AI 评分，到对不同群体给出不同回答的 [[llm|大语言模型]] 导师。偏见是一个横贯性的关切，出现在 [[automated-assessment|自动评分]]、[[automated-essay-scoring|自动作文评分]]、[[knowledge-tracing|知识追踪]]、推荐系统与 [[conversational-ai|对话式 AI]] 导师中。

[[solyst-youth-systematic-evaluation-genai-2026|Solyst 等人（2026）]]表明，偏见缓解可以被教授，而不只是被工程化：被提示去质询一个文生图模型输出的青少年，产出了关于代表性的系统性评估，而在干预之前，他们索取人物图像的请求偏向白人。

在 AI 与人类评分的文献中，公平是被审视得最少的维度：在被综述的十二项研究中，十项对人口、语言或社会偏见缄口不言，而性别是唯一被检验的维度（[[xu-recentering-humans-ai-assisted-writing-scoring-2026|Xu、Lu 与 Abdi，2026]]）。

## 偏见的来源

本知识库的研究记录了偏见在管线的多个点上进入：

- **语言与评分偏见：** [[ai-scoring-language-bias-physics|基于 AI 的物理评分]] 系统性低估那些文本解释语言质量较低的学生对概念的理解 —— AI 给语言打分，而非理解，惩罚非母语者或不太流利的写作者。这是 [[automated-assessment|自动评分]] 中一个直接的效度与公平失败。
- **大语言模型辅助写作中的性别偏见转移：** [[gender-bias-transfer-llm-writing|被污染的合作]] 显示，当学生使用一个带性别偏见的大语言模型提示写作时，其作文表现出显著更大的能动性缺口与更多性别刻板的职业建议（N=123）；偏见转移是不对称的，压制了面向女性作文的能动性。一项验证研究（N=1,600 篇大语言模型作文，R²=.399）确认带性别偏见的提示诱发性别分化的语言。
- **差别拒绝与认识论不公：** [[paternalistic-filter-llm-history-education|家长式过滤器]] 审计了四个作为历史导师的大语言模型（1,800 条回应），暴露出一层“家长式过滤器”：模型对不同学习者差别地拒绝、软化或重构敏感内容 —— 一种具有直接公平意涵的认识论不公。
- **[[learning-analytics|学习分析]] 中的选择偏倚：** [[temporal-smoothness-debiased-kt|去偏知识追踪]] 处理源于非随机练习推荐的选择偏倚：用标准经验风险在观察日志上训练，会产生有偏的精通估计，并在自适应推荐循环中放大误差。
- **数据与标注偏倚：** [[data-annotations-pedagogical-hints|数据标注]] 与 [[ground-truth-reliability-aied|金标准可靠性]] 研究考察 AI 模型背后的标签与评分者间可靠性如何携带偏见 —— 并论证不应把 κ > 0.8 当作一个二元认可戳。

- **身份检测带有文化偏见。** [[ji-de-identification-personally-identifiable-information-2025|Ji 等人（2025）]]用双尾 Mann-Whitney U 检验跨文化群体测试姓名级 PII 检测：现成基线对非洲姓名的召回率为 0.7647–0.9244，与其他群体存在显著差距，而微调后的 GPT-4o-mini 在四种文化间为 0.9748–0.9840，无显著差异——偏见存在于基线检测器中，而不在微调后的模型里。

- **被边缘化的知识：** [[genai-minoritized-knowledges-disability|生成式 AI 与被少数化的知识]] 记录了训练数据与模型行为如何边缘化非主导知识体系与残障视角。
- **符合刻板印象的[[ai-feedback-quality|自动化反馈]]（Marked [[pedagogy|Pedagogies]]）：** [[marked-pedagogies-linguistic-bias-writing-feedback|Tan 等人（2026）]] 显示，四个广泛使用的大语言模型在用学生属性 —— 种族、族裔、英语学习者身份、学习障碍、成就或动机 —— 个性化反馈时，会以符合刻板印象的方式系统性转移写作反馈，对 marked 学生产生正面反馈偏倚与反馈扣留偏倚（过度赞扬、实质性批评更少、假定能力有限），即便作文完全相同。“Marked Words”集中度指标为审计这类自动化反馈中的偏见提供了一个具体方法。
- **文生图工具中的视觉偏倚：** [[bias-representation-text-to-image-education-2026|Alon、Hadar Shoval 与 Levkovich（2026）]] [[meta-analysis-systematic-review|系统综述]] 了 31 项同行评审研究（2023—2025），关于教育中使用 AI 生成文生图的偏见与表征。用一套六部分分析框架（性别；种族、族裔与社会经济地位；文化与宗教；年龄；身体与（残）障；内容），他们发现偏见表征无处不在 —— 图像频繁以白人、男性、西方、瘦削、非残障的人物为中心，而与年龄、身体、能力相关的多样性则大体被忽视。多数研究依赖图像审计与 [[qualitative-research|质性]] 方法，少有实验性或基于干预的设计，揭示了教育研究在测量与回应视觉偏见上的显著盲区。

- **[[ai-avatars-and-synthetic-instructors|虚拟化身]]身份线索复制了线下偏见。** 在两个实验（N = 396）中，白人虚拟化身 —— 以及在 STEM 情境中的亚裔男性化身 —— 被评为更可信、更能干，而年长的黑人女性化身受到惩罚；STEM 与程序性任务放大了偏见，反思性与人际性任务则减弱了它（[[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis & Kyriakidou-Zacharoudiou（2026）]]）。
- **非歧视作为一项核心伦理价值。** [[agarwal-ethical-values-norms-aied-2026|Agarwal 等人（2026）]] 这篇对 25 篇文章的 [[meta-analysis-systematic-review|系统综述]]，把非歧视（使用偏见/歧视/多样性等定义的条目）识别为 [[ai-education|教育 AI]] 六大主要伦理价值之一，与数据管护、人类监督、善意、可解释性与教育适切性并列。该综述指出这些价值紧密耦合且可能冲突 —— 如非歧视 对 数据管护 —— 产生伦理困境，且没有任何关于非歧视的规范直接面向终端用户，使学习者在伦理文献中大体处于被动。
- **AI 辅助组队中的分配偏倚。** [[genai-social-bias-software-engineering-education-2026|Entezami 等人（2026）]] 展示了偏见如何进入评分与反馈之外的课堂任务：三个大语言模型把 28 名学生的软件工程班分入四个团队时，把男性路由到界面设计（而非核心开发）的频率比女性至少低 80%（GPT-5.2 OR < 0.01），且国籍独立于能力改变分配。提供技能信息有所缓解但不能消除它 —— 99.2% 基于技能的分配与两个金标准团队之一一致，然而性别仍在同样有效的选项之间起决定作用（OR 2.53 GPT-4.1、2.81 GPT-5.2、1.43 DeepSeek）—— 而并行的图像生成使单人图像偏向男性与浅肤色（性别 V = 0.64 与 0.65；肤色 V = 0.57 与 0.61），多人图像则相对均衡。

- **子群审计可以在自动化编码器中记录同等性** —— [[ye-fine-tuned-bert-coding-comparison-gpt4-2026|Ye、Borman 与 Borman（2026）]]发现一个微调后的 BERT 作文编码器在受刻板印象威胁的学生中准确率为 0.92、在未受威胁学生中为 0.94，两组召回率均为 0.98。性别准确率聚集在 0.95 对 0.93，免费或减价午餐群体为 0.95 对 0.94，而[[multilingual-learning|英语学习者]]（8%）与有个别化教育计划的学生（10%）因亚样本太小而被排除在子群分析之外。

**汇总准确率可以掩盖一个找不到困难学生的模型。** [[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar 等人（2026）]]在一个爱沙尼亚队列上训练了三个模型家族，并用两种方式划分数据。在平衡集上，三个家族表现相当。在不平衡划分中，125 名学生低于第一四分位数、328 名高于它，决策树、贝叶斯网络与随机森林在 80% 精确率下对低表现者的召回率分别为 8%、12% 与 16%，只有神经符号模型超过了 50%。

## 缓解方法

本知识库的研究展示了若干互补的策略：

- **公平感知建模：** [[fair-explainable-edu-recommendations|混合 HKG-GRU 框架]] 把 **组分布鲁棒优化（GroupDRO）** 与可解释性及反事实稳定性整合起来，在 Moodle 日志（152 名学生，约 150k 次互动）上评估。它表明推荐系统可以被训练成公平而透明的，而不只是准确的。
- **去偏估计量：** [[temporal-smoothness-debiased-kt|时间平滑双鲁棒（TSDR）学习]] 把一个倾向模型与一个误差插补模型结合，只要其一正确就保持无偏，以从知识追踪的精通估计中移除选择偏倚。
- **提示层面的缓解：** [[gender-bias-transfer-llm-writing|性别偏见研究]] 显示，中性提示在很大程度上避免了诱发性别分化的语言，因此提示设计是一个实用的缓解杠杆。
- **方言不变性训练：** [[nspa-neuro-symbolic-pedagogical-alignment-2026|Fang 与 Liu（2026）]] 显示，训练方言不变性胜过事后打补丁：去掉风格迁移的对比项几乎使反事实翻转率增至三倍（4.3% 到 11.8%），非标准方言的假阴性缺口扩大十个百分点，却只花掉 0.8 的 Macro-F1，并把非洲裔美国人白话英语的假阴性削减 18.4 个百分点。
- **经验证的、语言无关的评分：** 应对 [[ai-scoring-language-bias-physics|评分偏见]] 需要把概念理解与语言质量分开的评分，并审计分数中的语言偏见。
- **全管线审计：** [[antiskillbench-persona-skills-privacy-2026|人格—技能审计]] 以及家长式过滤器这类系统审计，显示了在部署前跨身份条件审计模型的价值。
- **在分析可规模化之处，公平性测量大体缺失。** 一项对 421 项把自然语言处理应用于[[teacher-role|教学]]学生评估的研究的 PRISMA-ScR 范围综述发现，只有 8 项研究（1.9%）使用了形式化的公平性指标，18 项涉及机构使用风险，而研究局限出现在 70.5%、隐私保护出现在 42.3%。作者把这种并存读作 [[llm|大语言模型]] 采用拓宽了技术 repertoire 而验证与负责任使用报告未同比例增长（[[nlp-student-evaluation-teaching-scoping-review-2026|Eicher & da Silva（2026）]]）。
- **组规模不是弱势的代理：** 六种事后公平性方法中有两种把修正导向了本已占优的群体，因为它们用组规模来定义弱势；按观察到的差距重新指派弱势使一种方法改变了方向，却让另一种方法的零预测依旧翻转 —— 这是对事后缓解所能宣称之限度的限制（[[fairness-theatre-early-warning-systems-2026|McConvey 等人（2026）]]）。
- **提示词中立并不能消除图像生成中的刻板印象，只是把它挪了位置。** 在一场[[graduate-education|研究生]]媒体研讨课上，学生写的提示词里没有任何性别信息，而一句泛泛的「一位正在授课的教授」在三轮生成中都返回了穿西装的白人男教授，女性要到第四、第五轮才出现。空着的类别是从训练分布填进来的，而不是从措辞里填进来的。点名主题反而改变了画面：加上「论女性主义」之后，学者换成了一张口号海报。中立的提示是针对[[generative-ai|模型先验]]的诊断工具，而不是修正它的办法（[[hu-gender-bias-ai-media-literacy-postgraduate-2026|Hu，2026]]）。

[[villegas-ch-algorithmic-bias-reweighting-2026|Villegas-Ch 等人（2026）]]在两个预测数据集上比较了重加权与对抗式去偏，发现两者都不占优：对抗训练提高了 ASSISTments 上的准确率，却同时扩大了两种差距度量，而在 OULAD 中这一模式反转。

## 横跨 AI 管线的缓解

偏见缓解不是单一修复，而是一个横跨管线的持续过程：

1. **数据整理** —— 多样化训练数据，并审计标签中基于身份的缺口与不公标注。
2. **[[llm-training-and-fine-tuning|模型训练]]** —— 应用去偏与公平感知的目标（如 GroupDRO、双鲁棒估计量）。
3. **提示与系统设计** —— 设计中性提示与不对 [[learner-identity|学习者身份]] 差别回应的系统。
4. **评分与评估** —— 验证自动化评分测量的是理解，而非语言或人口学代理。
5. **评估与审计** —— 跨身份条件（语言、性别、文化）审计模型，并要求可解释性以浮现偏见。
6. **人类监督** —— 保留 [[human-in-the-loop-ai|人在回路]] 的审查，尤其是对低置信度或高风险案例。

## 与相关概念的关系

偏见缓解是 [[equity-in-ai-education|公平]] 得以操作化的技术机制，也是 [[ethics|伦理]] 与负责任 AI 设计的核心要求。它关联到 [[ai-ed-evaluation|AIED 评估]]（偏见作为一项评估判据）、[[educational-measurement|教育测量]] 与 [[assessment-validity|评估效度]]（评分中的公平）以及 [[privacy|隐私]]（作为一项相关的负责任 AI 关切）。它也关联到 [[cognitive-offloading|过度依赖]]（因为有偏见的系统在被过度信任时尤其有害）与 [[ai-literacy|AI 素养]]（帮助用户识别并质疑有偏见的 AI）。

## 实践启示

- **审计整条管线：** 偏见可以在数据、模型、提示、评分与部署阶段进入 —— 在它们每一处都加以缓解。
- **跨身份条件测试：** 评估 AI 导师、评分器与推荐器在语言、性别、文化与残障上的差别行为。
- **在评分中把理解与语言分开：** 自动化评分绝不能因学生展示的概念理解而惩罚非母语者或不太流利的写作者。
- **让系统可解释：** 对 AI 决策的透明性对检测并纠正偏见至关重要。
- **结合技术与人类的缓解：** 把去偏算法与人在回路监督配对，尤其对高风险或低置信度案例。

本页所谈的一切都是系统内部的偏见。[[automation-bias|自动化偏见]] 谈的是阅读其输出的人身上的偏见——接受一条如果独自抵达就会质疑的建议——而且即便模型准确，它依然存在。

## 常见误解

- **“偏见是评分与反馈的问题。”** 偏见进入**评分之外的任务类别**：三个 LLM 把 **28 名学生的软件工程班分入四个团队，把男性路由到某个团队的频率比**参照分布**至少低 80%**。组队携带的偏见，在量级上与评分相当。
- **“提供相关技能就能消除偏见。”** 提供技能**减少但未消除**它：**99.2% 的基于技能的分配匹配了两个金标准团队之一，然而性别仍在同样有效的选项之间决定取舍（OR 2.53**）。近乎完美的任务匹配与性别效应并存，因此在主要标准上的准确率不是公平的证据。
- **“一种缓解方法就足够了。”** 研究展示的是**互补的策略**，其中包括公平感知建模，因为在组建阶段进入的偏见，不会被针对输出文本的修复所处理。
