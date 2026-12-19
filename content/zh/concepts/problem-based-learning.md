---
title: 问题导向学习
created: "2026-08-20T06:55:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, collaborative-learning, scaffolding]
technology: [generative-ai]
discipline: [medical education, engineering education]
level: [higher ed]
confidence: high
translation_of: concepts/problem-based-learning
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_concepts: [project-based-learning, case-based-learning, active-learning, collaborative-learning, scaffolding, critical-thinking, metacognition, cognitive-offloading, authentic-assessment, generative-ai, ai-literacy, medical-education, engineering-education, higher-ed, productive-failure]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, educators-engagement-ai-pbl-review-2026, genai-simulate-patient-history-pbl-2026, learn-framework-responsible-genai-pbl-2026, ai-enhanced-pbl-chatgpt-scaffolding-2026, pbl-biomedical-engineering-genai-2026, ai-pbl-computational-thinking-2026, genai-counter-learner-groupthink-2025, dai-chatbots-problem-posing-primary-2026, jiang-chatgpt-inquiry-steam-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, rhaimi-productivemath-2025, genai-scenario-based-healthcare-education-2026, chen-osman-preservice-physics-tpack-ctd-pbl-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026]
connected_faqs: [ai-help-hurt-collaborative-learning]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **问题导向学习（PBL）**——一种以学习者为中心的教学法：学生通过努力理解并解决一个真实、往往结构不良的问题来获得知识与技能，由一名引导者指引探究而非直接传授。在 AI 时代，PBL 的结构特征——问题驱动的探究、[[collaborative-learning|协作式知识建构]]、以引导取代讲授，以及[[reflection|元认知反思]]——恰好成为[[generative-ai|生成式 AI]]的整合在教育上富有生产性、而非替代性的那些条件。

## 值得思考的问题

- 在问题导向学习中，*问题*是[[curriculum-design|课程]]的驱动力——而不是在别处讲授的内容的例证。你能回忆起某次因为先解决了一个真实的问题，而深刻学会了某件事的经历吗？
- 本页主张，PBL 的特征（问题驱动的探究、协作、引导、反思）恰恰是 AI 成为有生产性的伙伴而非捷径的条件。为什么会这样？
- AI 切断了提交的作业与产生它的努力之间的联系——即"作业作为代理"问题。评价过程而不只是产品有何帮助，又是什么让过程[[assessment|评估]]难以评价？
- PBL 起源于医学教育，部分原因在于专业能力需要适应性判断，而非例行执行。两者之间的差别是什么，AI 又如何改变我们训练的是哪一种？
- 如果 AI 现在能让更多学生触及"棘手问题"和复杂的真实案例，那么当挑战变得更容易获得时，可能会失去什么？
- PBL 情境中的 AI 应当在给出问题、给出提示、给出答案之间的界线上划在哪里？是什么决定了在任何一个时刻哪一步是正确的动作？

## 引言

PBL 起源于医学教育（McMaster University，20 世纪 60 年代），此后扩展到[[medical-education|健康专业]]、工程和[[k-12]]。学习者承担起诊断学习需求、识别资源和建构解决方案的责任，而引导者为这个过程提供支架。PBL 的独特主张是：*问题*是课程的驱动者——不是在别处讲授的内容的例证，而是内容得以学习的语境。

[[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi 与 van der Merwe（2026）]]给出一个直接比较：十段问题导向的聊天维持了对话并达到了更深的解释，而三十段结构化的流程式聊天则坍缩成问—答—谢谢并终止了。

## AI 时代的 PBL

知识库的[[research-methods-aied|研究]]表明，PBL 已成为思考有生产性的 AI 整合的一个焦点。

- **PBL 的结构条件使 AI 整合富有生产性。**[[pbl-structural-conditions-ai-2026|Rowe（2026）]]主张，PBL 的核心特征——问题驱动的探究、协作建构、引导、[[metacognition|元认知]]反思——恰恰是 AI 在[[educational-development|专业发展]]中作为伙伴、而非绕过它的捷径的那些条件。这种契合是结构性的，而非事后附会：PBL 是在 AI 出现之前就围绕这些条件设计的，其根基在于认识到专业能力要求适应性判断而非例行执行。
- **AI 提高了问题复杂度的上限。** 同一论证还认为，AI 扩展了 PBL 所能涉及的问题类别，使"棘手问题"和复杂的真实案例对以前无法触及它们的学生也可获得。
- **作业作为代理的问题。** AI 切断了提交的作业与产生它的[[student-engagement|投入]]之间的联系——PBL 恰恰有充分条件应对这个问题，因为它评价的是*过程*和所展现的理解，而不只是产品。这把 PBL 连接到[[authentic-assessment|真实性]]和[[process-oriented-assessment|过程性评价]]，以及知识库的[[cognitive-offloading|过度依赖]]文献。

把 GenAI 支持的 PBL 与项目导向学习合并考察的三层级元分析，把产品与解题表现单独放在一个模型中，正是因为它测量的是人机协作产出、而非内化的学习，而这个估计正是审阅者报告的最大值（g = 1.958），却只建立在六项研究之上，并带有跨越零的近似 95% 预测区间 [−0.740, 4.656]——即上面那条"作业作为代理"告诫的[[quantitative-research|定量]]形式（[[chen-pbl-pjbl-genai-meta-analysis-2026|Chen 等人 2026]]）。
- **ChatGPT 作为[[scaffolding|适应性支架]]。**[[ai-enhanced-pbl-chatgpt-scaffolding-2026|La Sunra 等人（2026）]]展示了整合进一个 AI 增强 PBL 框架中作为适应性支架的 ChatGPT，如何提升 K-12（120 名八年级学生）中的[[critical-thinking|批判性思维]]和[[personalized-learning|个性化学习]]。这把 AI 当作 PBL 内部的支持，而非答题机器。
- **注入争议的智能体可以对抗群体思维。** 一个生成式 AI 智能体在跨专业 PBL 环节的三个固定时点发声，引入争议性视角；学生报告说，反驳它给了他们一个社会可接受的开口方式，而分歧本身即便在他们拒绝智能体回应时也激发了反思（[[genai-counter-learner-groupthink-2025|Wiss 等人（2025）]]）。
- **来自师范生培养的准实验证据。**[[chen-osman-preservice-physics-tpack-ctd-pbl-2026|Chen 和 Osman（2026）]]把一个为期八周的 AI 支持 CTD-PBL 模块与传统教学进行对比，对象为 130 名三年制师范[[physics-education|物理]]教师（每组 65 人），DeepSeek 通过任务特定的提示模板用作有边界的支架——生成教学设想、组织资源、比较讲解、同伴[[feedback|反馈]]提示与修订规划——并且每一项 AI 输出都必须在进入教学人工物之前，通过内容准确性、教学适当性、可行性和[[ethics|伦理]]的核验。模块组报告出更高的后测[[tpack|TPACK]]（M = 4.04 vs. 3.40, d = 1.02）和更高的感知到的[[problem-solving|协作式问题解决]]（M = 3.62 vs. 3.05, d = 0.88），而最大的交互效应落在共享知识建构和社会调节上——正是上面结构论证所预测的、AI 应当强化而非绕开的那些协作过程维度。作者明确指出，AI 并未被分离为自变量：这种差异性变化附属于整个条件——问题导向的任务、结构化协作、[[teacher-role|教师]]支架、[[peer-assessment|同伴反馈]]和反思性修订——而两项结果都是[[self-report-measures|自报]]的感知，而非观察到的实践。
- **负责任使用框架。**[[learn-framework-responsible-genai-pbl-2026|Uden & Hwang（2026）]]推进了受神经科学启发的 **LEARN** 框架（[[lifelong-learning|终身学习]]、投入、主动加工、反思、神经科学设计），用以在 PBL 内部对生成式 AI 的使用进行伦理锚定，对抗[[cognitive-offloading|认知卸载]]和诚信侵蚀。
- **领域实现。**[[engineering-education|生物医学工程]]的 PBL 框架用 GenAI 做摘要和编程支持，并附带可复现包（[[pbl-biomedical-engineering-genai-2026|Nnamdi 等人 2026]]）；AI 支持的 PBL 在[[educational-robotics|机器人教育]]中增强[[computational-thinking|计算思维]]（[[ai-pbl-computational-thinking-2026|面向计算思维的 AI 支持 PBL]]）；而支持生成式 AI 的虚拟病人用于病史采集教学（[[genai-simulate-patient-history-pbl-2026|Mool 等人 2026]]）。
- **证据综合。**[[educators-engagement-ai-pbl-review-2026|Amdan 等人（2026）]]在[[human-ai-collaboration|人机交互]]框架下，[[meta-analysis-systematic-review|系统综述]]了 50 项（2015–2024）关于教育者在 PBL 中与 AI 交互的研究。
- **情境式 PBL 中的 GenAI。**[[genai-scenario-based-healthcare-education-2026|Neto 及其同事（2026）]]在他们对医疗教育中 GenAI 的系统综述里，把问题导向学习列入情境式方法，发现[[prompt-engineering|提示设计]]起着教学规范的作用，且混合式人机协作优于完全自动化的方法。该综述强调，生成内容与教学框架之间需要更强的对齐，以及 PBL 情境中更可复现的提示实践。

- **分阶段撤除工具，把最终选择变成一个判断任务。** 在 [[abril-jimenez-human-centred-engineering-genai-2026|Abril-Jimenez 等（2026）]] 的研究中，105 名二年级工程专业学生借助 GenAI 探索问题并构建原型，随后在工具被刻意限制、评价标准事先设定的条件下选定一个方案。作者把这番限制——而非工具——归功于批判性评价的发生。

- **AI 可以承担导师的知识传授，但承担不了小组学习的社会调节。** 在一项为期四周的药理学准实验中，[[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty 与 Rao（2026）]]发现，AI 中介的 PBL 与引导者主导的学业增益相当（组间 p = 0.474），而引导者主导的小组在小组动力（26.51 对 24.74，p = 0.035）和批判性思维（14.75 对 13.09，p < 0.001）上保留了优势。

考试成绩证据如今与那些设计论证并列，而其设计本身无法分离出 AI。在一项 121 名四年级急诊医学学生的自身对照研究中，两个教学阶段的期末考试成绩为：ChatGPT 辅助的 PBL 期间 68.97，此前为 60.23，平均差 8.74（95% CI 7.16–10.31），通过率从 55.4% 升至 78.5%（[[cheng-chatgpt-problem-based-learning-emergency-medicine-2026|Cheng 等，2026]]）。作者明确指出，PBL 与 ChatGPT 是一同引入的，顺序固定，且主题不同，因此增益归属于整个条件，而非模型。

## PBL 与相关教学法的关系

PBL 与[[project-based-learning|项目导向学习]]密切相关——两者都以学习者为中心、由问题/情境驱动——但 PBL 围绕一个结构不良的*问题*，其解决需要探究与知识建构；而项目导向学习围绕产出一个有形的*成果*或项目。PBL 还与案例式和[[inquiry-based-learning|探究式学习]]同源，后者共享问题驱动、引导主导的结构。在知识库的映射中，支持有生产性的 AI 整合的结构性论证，适用于任何共享这些特征的教学法，而不只是 PBL。

[[case-based-learning|案例式学习]]是更近的邻居：它从一份准备好的案例与一个明确的教学目标出发，而 PBL 让问题更开放、探究由学生主导。

## PBL 为何对 AI 整合重要

因为 PBL 把过程、协作和所展现的理解置于成果产出之前，它天然是[[ai-literacy|负责任的 AI 使用]]的栖息地：学生*与* AI 作为伙伴一起学习，而不是*从* AI 作为替代品那里获取。引导者的角色和问题的设计，成为决定 AI 是支持学习还是取代学习的杠杆——这正是贯穿知识库反复出现的那些[[human-in-the-loop-ai|人类监督]]与评价设计关切。

### 生产性失败与 PBL

[[productive-failure|生产性失败（PF）]]与 PBL 共享[[constructivist|建构主义]]核心——[[learners|学习者]]先接触问题再接受讲授——但结构不同：PF 刻意延后讲授和支架，直到学习者*在*努力生成解决方案*之后*；而 PBL 把引导嵌入全程。AI 时代的 PF 文献直接启发 AI 在问题导向情境中应有的行为：[[kim-ai-productive-failure-adult-2026|Kim 等人（2026）]]表明，AI 应在 PF 各阶段以非指导性支持保全[[desirable-difficulties|生产性挣扎]]；[[puech-pedagogical-steering-llm-productive-failure-2025|Puech 等人（2025）]]证明[[llm|大语言模型（LLM）]][[intelligent-tutoring|导师]]可以被引导去保留答案、并引出多种解法尝试；而[[rhaimi-productivemath-2025|ProductiveMath]]用 AI 协助设计高质量的 PF/PBL 式问题。那个设计问题——AI 何时该给出问题、提示或答案——是两种[[pedagogy|教学法]]共有的。

## 实践启示

教师可以在学生打开 AI 之前设定评价标准，并在最终选择时收回工具，使在候选中挑选成为被评估的任务，而不是生成一个候选。

当 AI 承担内容传递时，教师可以明确指派一位引导者对小组动态与批判性思维负责，因为在药理学试验中，那些正是不匹配 AI 中介条件的结果。

教学设计者可以用任务特定模板与一个核验步骤来约束助手，使生成的教案设想、资源或解释在进入制品之前必须通过准确性、教学适切性与可行性检查。

评估设计者可以给探究记录、提示、修订与连续尝试打分，而不是只给提交的制品打分，因为打磨过的制品不再显示产出它的努力。

课程设计者可以把共享知识建构与社会调节任务写入小组序列，因为职前物理研究发现其最大效应落在这两个过程维度上。

教师发展者可以培训引导者判断助手何时应给出问题、提示或答案，借鉴生产性失败的发现，即非指导性支持保全了生产性挣扎。

## 常见误解

- **"PBL 的结果应当与项目导向学习的结果合并。"** 那项三层元分析把**产品与解题表现放在单独的模型**中，正是因为它测量的是**人机协作**，而非学习者自己的推理。把它们合并，就是把一个共同产出的制品归到学生名下。
- **"协作增益是使用 AI 的副作用。"** 一项研究发现更高的感知协作式问题解决（**M = 3.62 vs. 3.05, d = 0.88**）与共享问题解决（**3.40, d = 1.02**），其中**最大的交互效应落在共享知识建构与社会调节**上，正是设计所预测的那些协作过程维度。机制是结构化的协作，而不是工具。
- **"带 AI 的 PBL 主要是节省引导者的时间。"** 可测量的增益在于过程质量，且落在那些只有小组结构为此设计时才存在的维度上。一个加入 AI 却未结构化共享知识建构的 PBL 实施，不应期待同样的效应。
