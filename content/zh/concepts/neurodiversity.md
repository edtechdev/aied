---
title: 神经多样性
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-guidance-children-under-13, ai-disabled-neurodivergent-learners]
audience: [learners, instructors, instructional designers]
level: [special education, higher ed, k 12]
confidence: high
translation_of: concepts/neurodiversity
source_updated: "2026-12-17T09:01:06-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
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
connected_concepts: [special-education, inclusive-learning, universal-design-for-learning, equity-in-ai-education, differential-effects-across-learner-groups, student-experience, personalized-learning, learning-analytics, generative-ai, cognitive-offloading, student-modeling, executive-function]
connected_articles: [adhd-video-segmentation-computing-education, ai-learning-tools-engineering-education-needs, angelier-ai-detection-pitfalls-inclusive-assessment-2026, assistive-tech-neurodivergent-higher-ed-review-2026, dabaghi-ai-dyslexia-education-review-2026, deep-adhd-ai-cognitive-emotional-ethical-2026, genai-minoritized-knowledges-disability, genai-reliance-executive-functioning-2026, gibson-neuro-inclusive-edtech-scoping-2026, neurodivergent-computing-students, seung-basham-cognitive-offloading-swld-2026, tactile-statistical-graphs-accessibility, tanji-genai-japanese-students-neurodevelopmental-2026, zhang-ai-students-disabilities-meta-analysis-2024, le-cunff-neurodivergent-students-genai-higher-ed-2027, jin-neurodivergent-teachers-llm-robot-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, syharat-supplement-not-substitute-relational-experiences-2026, zhu-metaplan-genai-metacognitive-adhd-2026]
---
*本页是英文页面的机器翻译，尚未经母语者审校。*

> **神经多样性** —— 主张自闭症、ADHD、阅读障碍与动作协调障碍等神经学差异是[[cognitive-psychology|人类认知]]的自然变异、而非待矫正之缺陷的框架。在教育中，神经多样性肯定的路径设计出能容纳并利用这些差异的学习环境，而非强迫符合单一的认知规范。

## 值得思考的问题
- 本页把神经多样性框定为神经学差异是自然变异、而非待修复的缺陷。这种框定的转变，会如何改变在你自己的环境中"帮助"一名自闭症、ADHD或阅读障碍学习者应有的样子？
- 考虑一个生成冗长文字回复的生成式AI工具。它可能帮助哪些神经多样性[[learners|学习者]]，又可能使哪些人处于不利 —— 你能想出会向任一方倾斜的设计选择吗？
- 减少[[cognitive-load-theory|认知负荷]]的AI可以支持在执行功能或社交期望上挣扎的学习者，然而鼓励依赖的AI可能削弱他们。对于某个具体的学习者，你在支持与过度依赖之间的界线画在哪里？
- 本页警告，假定一种主导沟通风格的AI工具会重演公平鸿沟。你能否回忆一次"一刀切"的工具或课堂假定所有人都以同样方式学习，以及它忽视了了什么？
- 学习者的神经类型会如何改变其行为信号在学习分析中被解读的方式？当AI在不知道某个特定大脑如何运作的情况下读取[[student-engagement|投入]]或挣扎时，会出现什么风险？
- 本页最强的证据来自一项帮助了所有人并弥合了差距的通用设计变更，而非针对某一种诊断构建的工具。为什么通用变更可能胜过按诊断开门的变更 —— 这对你如何花一笔有限的无障碍预算意味着什么？

## 引言
神经多样性范式把[[special-education|特殊教育]]与[[accessibility|可及性]]工作的目标从"修复学习者"转向"改造环境"。它与[[universal-design-for-learning|通用学习设计]]和[[inclusive-learning|包容性学习]]重叠，但更强调肯定身份与基于优势的设计，而非作为补偿的 accommodations。

在AI时代，这一框架变成一项设计检验而非口号。[[generative-ai|生成式AI]]为神经多样性学习者提供了真实的希望 —— 替代性的投入、表征与表达方式、对执行功能的支持、以及减少额外负荷 —— 也带来真实的风险，因为假定一种主导沟通风格、把支持门控于正式诊断之后、或鼓励依赖的工具，可能恰好使它们声称服务的那些学习者处于不利。本页逐类映射证据实际显示了什么，以及证据在哪里中断。

## 研究涵盖什么
两篇综述界定了该领域的形状，且都描述了碎片化而非整合。

[[assistive-tech-neurodivergent-higher-ed-review-2026|一篇PRISMA-ScR范围综述（Rempel等人，2026）]]检索了五个数据库与十年文献（2015–2025），从766条记录筛出40项关于[[higher-ed|高等教育]]中神经多样性学生数字辅助技术的实证研究。该领域已围绕[[generative-ai|生成式AI]]重组 —— 40项研究中有15项 —— 沉浸式格式以11项居次。其核心批判是一项设计批判：围绕正式诊断组织的个体 accommodations 与神经类型专属工具，无法应对横跨神经类型的功能差异，因此它转而推荐通用设计与参与式开发。它还指出，最具沉浸感的工具最不可规模化。
- **小学课堂呈现同样的集中。** 一项针对神经包容[[k-12|小学课堂]]教育技术的范围综述（筛选 3,340 条记录，纳入 93 项研究）发现，证据集中在自闭症学习者与个体化的学业和认知支持上，而社交、沟通与同伴互动结果被忽视，教育价值主要由研究者而非课堂使用者来验证（[[gibson-neuro-inclusive-edtech-scoping-2026|Gibson、Tervola 与 Goodacre（2026）]]）。

[[dabaghi-ai-dyslexia-education-review-2026|对AI用于阅读障碍的跨学科综述（Dabaghi、D'Urso与Sciarrone，2026）]]涵盖2018–2024年的72项研究，发现AI被用于检测、辅助支持与[[personalized-learning|个性化]]，这些脉络平行演进而非走向整合，且该领域更多由技术机会而非整合的教育理论驱动。其检测研究（[[sensor-and-gaze-analytics|EEG]]、眼动追踪、[[machine-learning|机器学习]]模型）对早期干预显示出诊断前景，但常需要专门设备与受控条件，这限制了在普通课堂中的使用。这是整条脉络持续未通过的那个实践检验：支持必须嵌入学生实际在修的课程。

一项一手研究观察的是使用本身，而不是事后调查它。[[le-cunff-neurodivergent-students-genai-higher-ed-2027|Le Cunff、Dommett 与 Compton（2027）]]让 24 名学生（12 名神经多样性、12 名神经典型）在 Microsoft Copilot 中概括资料，并对自己会话的回放做口头叙述。两组都做了概括、溯源、改写与核查，理由却不同。神经多样性参与者说出了自己的加工需求，用这个工具节省精力、应对执行功能要求，把它描述为学业工作的[[scaffolding|脚手架]]，其中一些人还把人机互动拟人化；而神经典型者的叙述则围绕速度与便利展开。

## 课堂中的自闭症与ADHD
[[neurodivergent-computing-students|一项对24名神经多样性计算专业学生（自闭症和/或ADHD）与20名神经典型同龄人的调查]]，含四次深入访谈，发现对缺乏清晰结构或带有模糊期望的作业有显著不适 —— 而在协作[[active-learning|主动学习]]中适合神经典型学习者的同样结构，可能把神经多样性同龄人排除在外。作者将其呈现为初步的，且是首批把神经多样性声音置于[[cs-education|计算教育]]中心的研究之一 —— 这同时也是对证据之稀少的一种度量。

[[adhd-video-segmentation-computing-education|视频分段研究（Pimenova、Begel及同事，2026）]]是本页最强的单一结果。把[[video-education|教学视频]]当作事后处理问题 —— 把它们切成单条指令的片段并配固定停顿以减少额外负荷 —— 在一项被试内设计（17名ADHD、10名非ADHD）中改善了所有人的表现，且ADHD参与者的错误与迟疑降到与非ADHD同龄人持平。一项无需诊断、无需披露、无需单独工具的均衡化改变，是通过自动化内容转换实现[[universal-design-for-learning|通用设计学习]]的现有最干净的证明。

## 特定学习障碍、阅读障碍与认知外包
[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang等人（2024）]]汇总了29项针对残障学生AI干预的（准）实验研究，发现总体为中等正向效应（Hedges' g = 0.588，95% CI [0.349, 0.826]），跨来自41个独立样本的239个效应量。有两处细节比标题更重要。第一，效应因残障类别而异：特定学习障碍、智力与发展障碍或耳聋学生显示更大效应（g = 0.952），而自闭症谱系障碍学生较小（g = 0.368），尽管作者报告该差异不具统计显著性。第二是发表偏倚：Egger检验显著（β = 2.837，p < .001），且剪补法把合并估计降至g = 0.2694，仍为正。"神经多样性学生"不是一个总体，跨类别合并的效应不是对其中任何一个的承诺。

风险侧有它自己的文献。[[seung-basham-cognitive-offloading-swld-2026|Seung与Basham（2026）]]论证，生成式AI把认知外包从一种外围学习辅助变成了高阶认知过程的委派，这对有学习障碍的学生尤其后果重大。这些学习者最可能被提供那条捷径，而如果被委派的过程正是任务的意义所在，他们又最不可能从中受益。

## 执行功能与依赖
[[genai-reliance-executive-functioning-2026|Klarin、Hoff与Daukantaitė（2026）]]把依赖定义得狭窄 —— 偏好生成式AI而非自己的努力或[[teacher-role|教师]]支持，加上没有它难以启动功课 —— 并在两个瑞典社区青少年样本中检验（849名初中生，分析n = 735；898名高中生，分析n = 839）。执行功能困难经由[[technology-acceptance-model|感知有用性]]与习惯性使用通向依赖，在两个样本中均如此，间接效应较小（初中样本中β = .10，95% CI [.06, .14]；高中样本中β = .08，95% CI [.04, .12]）。实践解读：最需要在启动上获得支持的学生，正是那类一个方便工具最容易成为默认路线而非选项之一的人 —— 而这里的效应量小到足以说明这是一个设计关切，而非一种诊断。

## 设计告诫
- **人类温暖与可定制性是设计任务书的一部分。** 在一项针对 18 名使用 AI 演示反馈工具的本科生的定性研究中，神经多样性学生更常要求人类温暖与可定制的视觉选项，而两组都希望系统解释它检测到了什么（[[pieterson-inclusive-ai-neurodivergent-neurotypical-2026|Pieterson 等人，2026]]）。该研究规模小且为自我认同，因此应视为设计信号，而非人群估计。
- **按诊断开门的支持排除了它未点名的学习者。** [[meta-analysis-systematic-review|范围综述]]的批判直接适用于AI功能的部署方式：如果一个功能由 accommodations 信函解锁，有功能差异但无诊断的学习者永远见不到它。
- **检测驱动的流程会阻碍合法的 accommodations 使用。** 当某项语言技术充当神经多样性学习者有效的 accommodation 时，一刀切的禁令或阻碍其合法使用的检测驱动流程会引发平等议题：[[ai-detection|检测]]文献所记录的这起被撤销的不端行为案件涉及一名自闭症谱系支持项目中的学生（[[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier（2026）]]）。
- **工具可以在认识论上排除人，而不只是做得差。** [[genai-minoritized-knowledges-disability|Tali-Otmani（2026）]]论证，以英语为中心、西方中心的训练数据使非霸权式的认识方式边缘化，并把残障学习者的处境置于该批判的中心 —— 这是对"包容性"AI仍可能编码"谁的知识算数"的警告。
- **行为信号被不认识学习者的系统读取。** 在[[learning-analytics|学习分析]]与[[student-modeling|学习者建模与自适应教学]]中对[[student-engagement|投入]]、挣扎或注意力的解读，假定了一种规范的反应模式；关于该假定的公平证据见[[differential-effects-across-learner-groups|不同学习者群体间的差异效应]]。
- **依赖是设计的结果，而非学习者的失败。** 鉴于上述依赖路径，对任何AI功能应问的问题是：它是否替代了该作业存在以培养的高阶过程 —— 这正是Seung与Basham为学习障碍所提出的要点。

## 实践指引
教学设计者可以让支持成为课程的通用特征，而不是由诊断证明解锁的东西。分段、清晰结构与明确角色能触及需要它们的学习者，而无需披露。

教师可以先看视频，再把它切分成带停顿的单指令片段。同样的改动缩小了差距：ADHD 参与者的错误降到与其同伴相当的水平，且每一位学习者都受益。

教师发展者可以向教职工说明支持与替代之间的区别。依赖从执行功能困难经由便利而增长，因此一个主动发起学业任务的工具也可能成为默认路径。

评估设计者可以审查检测器驱动的流程，看它们遏制了哪些合法的调整。一刀切的禁止可能惩罚的正是神经多样性学生被准予的那种辅助使用。

管理者可以审计分析是否用单一的规范性模式来解读参与与挣扎。分析可能编码一种关于学习者应如何回应的规范性假设，这首先是一个公平问题，然后才是个体问题。

研究者可以让神经多样性学习者参与设计那些声称服务他们的功能。多项综述都指向参与式开发，因为课堂效度大多由研究团队评判。

## 证据薄弱之处
- **这里几乎一切都是单组的。** 残障元分析没有神经典型对照组，因此它确立的是干预有帮助，而非它们对这个群体帮助不同。
- **样本很小。** 计算研究24名学生、四次访谈；ADHD视频研究17人与10人；阅读障碍综述72项研究且脉络仍未耦合。
- **类别边界在各研究间不同，** 因此跨研究比较"同一个"神经类型受限 —— 而元分析中的类别间差异被报告为不显著。
- **该领域自己的综述者把它描述为技术驱动的，** 这意味着干预证据在设计指导最强之处恰恰薄弱。

- **现在有了一项针对生成式 AI 使用的对照研究。**[[tanji-genai-japanese-students-neurodevelopmental-2026|Tanji 等人（2026）]]调查了 477 名有与没有神经发育障碍的日本大学生与研究生，发现两组在每周使用、自评技能、感知益处或支持需求上没有显著差异。只有语音与图像交互在 DD 组略高，因此上文那个单组差距现在有了一个直接的对照。

**教学立场本身可以成为设计目标。** 一项针对 21 名年轻成年人（其中 10 人有智力与发展障碍）的小型用户研究发现，神经多样性参与者把一个由[[llm|大语言模型]]驱动的机器人当作可教的伙伴，给它的反馈与环境指引都多于神经典型参与者（[[jin-neurodivergent-teachers-llm-robot-2026|Jin 等（2026）]]）。该研究在模拟家居中进行，而非课堂，但它提示：面向神经多样性学习者的设计任务书里，应当包含[[agency|能动性]]，而不只是任务支持。

## 关联
神经多样性连接到[[special-education|特殊教育]]、[[inclusive-learning|包容性学习]]、[[universal-design-for-learning|通用学习设计]]与[[equity-in-ai-education|公平性]]。它为AI如何被部署以服务[[student-experience|学生体验]]、以及[[assessment|评估]]和素养项目如何设计得在认知变异性上公平，两者都提供信息。关于这些发现如何与其他学习者群体 —— 语言、性别、社会经济地位、地理 —— 并列，见[[differential-effects-across-learner-groups|不同学习者群体间的差异效应]]。

[[deep-adhd-ai-cognitive-emotional-ethical-2026|Deep、Ghosh 与 Natoli]]对 28 项关于面向 ADHD 大学生的人工智能研究的综述，把证据分为支持、预测与伦理三类。预测是最薄的一环：一个瞳孔测量模型达到 AUROC 0.856，而一个 SVM 分类器只达到 66.1 至 68.8% 的准确率，低于临床可用水平。执行功能的权衡是这里的伦理核心——一个替代某项要求的工具，也可能吸收掉本可培养该项能力的练习（[[executive-function|执行功能]]）。

## 常见误解
- **"神经多样性研究只是 [[ai-education|AIED]] 的一个小众角落。"** 该领域已**围绕[[generative-ai|生成式 AI]]重新组织：40 项研究中有 15 项**，沉浸式形式以 11 项居次。文献是随技术移动的，而不是围绕稳定的问题累积起来的。
- **"给阅读障碍的 AI 越多，支持就越好。"** [[dabaghi-ai-dyslexia-education-review-2026|关于 AI 用于阅读障碍的跨学科综述（Dabaghi、D'Urso 与 Sciarrone，2026）]]覆盖 **2018-2024 年的 72 项研究**，发现 AI 被用于范围很广的目的。应用的广度并不构成其中任何一项有效的证据。
- **"accommodations 是神经多样性学习者的正确框架。"** [[neurodivergent-computing-students|一项对 24 名神经多样性计算专业学生与 20 名神经典型同伴的调查]]加上四次深度访谈发现，他们的需求属于**通用设计要求**：结构化的作业、小而稳定的团队、明确的角色，而不是在获得诊断之后才被授予的个别调整。
